import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'vitest';

const website = fileURLToPath(new URL('../', import.meta.url));
const packages = fileURLToPath(new URL('../../../packages/', import.meta.url));

test('generates API pages for every public workspace package', async () => {
  const entries = await readdir(packages, { withFileTypes: true });
  const apiIndex = await readFile(path.join(website, 'dist/api/index.html'), 'utf8');

  await Promise.all(entries.filter((item) => item.isDirectory()).map(async (entry) => {
    const manifest = JSON.parse(await readFile(path.join(packages, entry.name, 'package.json'), 'utf8'));
    if (manifest.private === true) return;

    const page = await readFile(path.join(website, 'dist/api', entry.name, 'index.html'), 'utf8');
    assert.ok(apiIndex.includes(`/std/api/${entry.name}/`), `Missing API index link for ${manifest.name}`);
    assert.ok(page.includes(manifest.name), `Missing API page for ${manifest.name}`);
    assert.ok(page.includes('packages/'), `Missing API definitions for ${manifest.name}`);
  }));
});

test('links package overviews and symbols in the API sidebar in both locales', async () => {
  await Promise.all(['', 'fr/'].map(async (locale) => {
    const page = await readFile(path.join(website, 'dist', locale, 'api/index.html'), 'utf8');
    const sidebar = page.match(/<nav class="sidebar[\s\S]*?<\/nav>/)?.[0];
    assert.ok(sidebar);
    await Promise.all([
      ['core-type', ['AnyFunction', 'ObjectLike', 'assertType']],
      ['object-id', ['ObjectId', 'objectId', 'meta']],
      ['shadow-storage', ['$globalStorage', 'globalStorage', 'globalFor']],
    ].map(async ([name, symbols]) => {
      const target = await readFile(path.join(website, 'dist', locale, 'api', name, 'index.html'), 'utf8');
      assert.ok(sidebar.includes(`href="/std/${locale}api/${name}/"`));
      for (const symbol of symbols) {
        assert.ok(sidebar.includes(`href="/std/${locale}api/${name}/#${symbol}"`), `Missing sidebar link ${name}#${symbol}`);
        assert.ok(target.includes(`id="${symbol}"`), `Missing target ${name}#${symbol}`);
      }
    }));
    assert.ok(sidebar.includes(`href="/std/${locale}api/shadow-storage/namespaces/storage/"`));
  }));
});

test('keeps similarly named storage symbols distinct and linked', async () => {
  const page = await readFile(path.join(website, 'dist/api/shadow-storage/index.html'), 'utf8');
  assert.match(page, /id="globalstorage">\$globalStorage/);
  assert.match(page, /id="globalstorage-1">globalStorage/);
  assert.match(page, /href="\/std\/api\/shadow-storage\/#globalstorage-1"/);
});

test('links API definitions to repository source in a linked worktree', async () => {
  const page = await readFile(path.join(website, 'dist/api/object-id/index.html'), 'utf8');
  assert.match(page, /href="https:\/\/github\.com\/w5s\/std\/blob\/main\/packages\/object-id\/src\/objectId\.ts#L\d+"/);
  assert.ok(page.includes('href="/std/api/core-type/#objectlike"'));
});

test('preserves case-sensitive legacy API anchors', async () => {
  const core = await readFile(path.join(website, 'dist/api/core-type/index.html'), 'utf8');
  const object = await readFile(path.join(website, 'dist/api/object-id/index.html'), 'utf8');
  const storage = await readFile(path.join(website, 'dist/api/shadow-storage/index.html'), 'utf8');
  for (const anchor of ['AnyFunction', 'ObjectLike', 'JSONValue', 'WritableKeys']) {
    assert.ok(core.includes(`id="${anchor}"`), `Missing legacy anchor ${anchor}`);
  }
  assert.ok(object.includes('id="ObjectId"'));
  assert.ok(storage.includes('id="$globalStorage"'));
  assert.ok(storage.includes('id="globalStorage"'));
});

test('builds guide and translated API routes under the configured base', async () => {
  const home = await readFile(path.join(website, 'dist/index.html'), 'utf8');
  const frenchHome = await readFile(path.join(website, 'dist/fr/index.html'), 'utf8');
  assert.ok(home.includes('href="./docs/getting-started/introduction/"'));
  assert.ok(home.includes('href="./api/"'));
  assert.ok(home.includes('src="/std/img/stripes.svg"'));
  assert.ok(home.includes('href="/std/docs/category/getting-started/"'));
  assert.ok(home.includes('href="/std/blog/"'));
  assert.ok(frenchHome.includes('href="/std/fr/docs/category/getting-started/"'));
  assert.ok(home.includes('href="https://github.com/w5s/std/edit/main/apps/website/src/content/docs/index.mdx"'));
  await readFile(path.join(website, 'dist/fr/api/object-id/index.html'), 'utf8');
});

test('renders all homepage principles with their images and lists', async () => {
  const home = await readFile(path.join(website, 'dist/index.html'), 'utf8');
  const features = [...home.matchAll(/<article class="homepage-feature">([\s\S]*?)<\/article>/g)];
  assert.equal(features.length, 5);
  for (const [index, [title, image]] of [
    ['Standardized', 'stripes'],
    ['Simple', 'circle'],
    ['Stable', 'infinity'],
    ['Safe', 'jewel'],
    ['Slim', 'feather'],
  ].entries()) {
    const feature = features[index][1];
    assert.ok(feature.includes(`src="/std/img/${image}.svg"`));
    assert.ok(feature.indexOf('<img') < feature.indexOf(`<h2>${title}</h2>`));
    assert.equal([...feature.matchAll(/<li>/g)].length, 3);
  }
});

test('uses the logo without repeating the site title visually', async () => {
  await Promise.all(['', 'fr/'].map(async (locale) => {
    const home = await readFile(path.join(website, 'dist', locale, 'index.html'), 'utf8');
    const siteTitle = home.match(/<a href="[^"]+" class="site-title sl-flex"[^>]*>([\s\S]*?)<\/a>/);
    assert.ok(siteTitle);
    assert.match(siteTitle[1], /<img[^>]*\salt(?:=""|(?=\s|>))/);
    assert.match(siteTitle[1], /<span class="sr-only"[^>]*>W5S Standard Library<\/span>/);
  }));
});

test('provides synchronized package-manager tabs on installation guides', async () => {
  const page = await readFile(path.join(website, 'dist/docs/packages/error/overview/index.html'), 'utf8');
  assert.match(page, /data-sync-key="package-manager"/);
  for (const manager of ['yarn', 'pnpm', 'npm']) {
    assert.match(page, new RegExp(`role="tab"[^>]*>${manager}</`));
  }
});

test('redirects legacy API pages to their corresponding symbols', async () => {
  const redirect = await readFile(path.join(website, 'dist/api/object-id/function/objectId/index.html'), 'utf8');
  const frenchRedirect = await readFile(path.join(website, 'dist/fr/api/core-type/interface/Tag/index.html'), 'utf8');
  assert.ok(redirect.includes('url=/std/api/object-id/#objectid-1'));
  assert.ok(frenchRedirect.includes('url=/std/fr/api/core-type/#tag'));
});

test('preserves guide category pages and links in both locales', async () => {
  await Promise.all(['', 'fr/'].flatMap((locale) =>
    ['getting-started', 'packages', 'core', 'error', 'numeric', 'task', 'time'].map(async (category) => {
      const page = await readFile(path.join(website, 'dist', locale, 'docs/category', category, 'index.html'), 'utf8');
      assert.match(page, /<main\b/);
      assert.match(page, /href="\.\.\//);
    })));
});

test('preserves guide sidebar category labels and order in both locales', async () => {
  await Promise.all(['', 'fr/'].map(async (locale) => {
    const page = await readFile(path.join(website, 'dist', locale, 'docs/getting-started/introduction/index.html'), 'utf8');
    const labels = [...page.matchAll(/<span class="group-label"[^>]*><span[^>]*>([^<]+)<\/span>/g)]
      .map((match) => match[1]);
    assert.deepEqual(labels.slice(0, 9), [
      'Guides',
      'Getting started',
      'Packages',
      'Error',
      'Core',
      'Numeric',
      'Task',
      'Time',
      'API',
    ]);
  }));
});

test('preserves blog archive, author and tag routes', async () => {
  await Promise.all(['', 'fr/'].flatMap((locale) =>
    ['archive', 'authors', 'tags', 'tags/docusaurus', 'tags/facebook', 'tags/hello'].map(async (route) => {
      const page = await readFile(path.join(website, 'dist', locale, 'blog', route, 'index.html'), 'utf8');
      assert.match(page, /<main\b/);
    })));
});
