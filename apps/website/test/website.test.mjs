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

test('keeps similarly named storage symbols distinct and linked', async () => {
  const page = await readFile(path.join(website, 'dist/api/shadow-storage/index.html'), 'utf8');
  assert.match(page, /id="globalstorage">\$globalStorage/);
  assert.match(page, /id="globalstorage-1">globalStorage/);
  assert.match(page, /href="\/std\/api\/shadow-storage\/#globalstorage-1"/);
});

test('builds guide and translated API routes under the configured base', async () => {
  const home = await readFile(path.join(website, 'dist/index.html'), 'utf8');
  assert.ok(home.includes('href="./docs/getting-started/introduction/"'));
  assert.ok(home.includes('href="./api/"'));
  await readFile(path.join(website, 'dist/fr/api/object-id/index.html'), 'utf8');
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
