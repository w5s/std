import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc';

const packagesDirectory = fileURLToPath(new URL('../../packages/', import.meta.url));
const websiteDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = fileURLToPath(new URL('../../', import.meta.url));
const packages = readdirSync(packagesDirectory, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .filter((entry) => {
    const manifest = JSON.parse(readFileSync(path.join(packagesDirectory, entry.name, 'package.json'), 'utf8'));
    return manifest.private !== true;
  })
  .map((entry) => path.join(packagesDirectory, entry.name));

const oldApiPaths = {
  '/api/core-type/function/assertType': '/api/core-type/#asserttype',
  '/api/core-type/interface/ExpectAssertionObject': '/api/core-type/#expectassertionobject',
  '/api/core-type/interface/ExpectFunction': '/api/core-type/#expectfunction',
  '/api/core-type/interface/Tag': '/api/core-type/#tag',
  '/api/core-type/interface/TestEachFunction': '/api/core-type/#testeachfunction',
  '/api/core-type/interface/TestEachFunctionReturn': '/api/core-type/#testeachfunctionreturn',
  '/api/core-type/interface/TestingLibrary': '/api/core-type/#testinglibrary',
  '/api/object-id/function/objectId': '/api/object-id/#objectid-1',
  '/api/shadow-storage/function/globalFor': '/api/shadow-storage/#globalfor',
  '/api/shadow-storage/function/shadowStorageFor': '/api/shadow-storage/#shadowstoragefor',
  '/api/shadow-storage/interface/Storage': '/api/shadow-storage/#storage',
  '/api/shadow-storage/namespace/Storage': '/api/shadow-storage/namespaces/storage/',
};
const redirects = Object.fromEntries(
  Object.entries(oldApiPaths).flatMap(([from, to]) => [
    [from, `/std${to}`],
    [`/fr${from}`, `/std/fr${to}`],
  ]),
);

function apiSymbolSidebar() {
  return {
    hooks: {
      async 'config:setup'({ astroConfig, command, config, updateConfig }) {
        if (command === 'preview' || command === 'sync') return;

        const apiDirectory = path.join(fileURLToPath(astroConfig.srcDir), 'content/docs/api');
        const packageItems = new Map(await Promise.all(packages.map(async (directory) => {
          const manifest = JSON.parse(await readFile(path.join(directory, 'package.json'), 'utf8'));
          const packageName = path.basename(directory);
          const packagePath = `/api/${packageName}/`;
          const flatPage = path.join(apiDirectory, `${packageName}.md`);
          const page = await readFile(existsSync(flatPage) ? flatPage : path.join(apiDirectory, packageName, 'index.md'), 'utf8');
          const groups = [];
          let currentGroup;
          let fence;
          for (const line of page.split('\n')) {
            const fenceMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
            if (fenceMatch) {
              if (!fence) fence = fenceMatch[1];
              else if (fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) fence = undefined;
              continue;
            }
            if (fence) continue;
            const section = line.match(/^## (Interfaces|Type Aliases|Variables|Functions|Classes|Enumerations)$/);
            if (section) {
              currentGroup = { collapsed: true, items: [], label: section[1] };
              groups.push(currentGroup);
            } else if (line.startsWith('## ')) {
              currentGroup = undefined;
            } else if (currentGroup) {
              const symbol = line.match(/^### ([\w$]+)(?:\(\))?$/);
              if (symbol) currentGroup.items.push({ label: symbol[1], link: `${packagePath}#${symbol[1]}` });
            }
          }
          return [manifest.name, { groups: groups.filter((group) => group.items.length), packagePath }];
        })));

        updateConfig({
          sidebar: config.sidebar.map((item) => {
            if (!('items' in item) || item.label !== 'API') return item;
            return {
              ...item,
              items: item.items.map((group) => {
                if (!('items' in group) || !packageItems.has(group.label)) return group;
                const { groups, packagePath } = packageItems.get(group.label);
                const hasOverview = group.items.some((entry) => 'link' in entry && entry.link === packagePath);
                return {
                  ...group,
                  items: [
                    ...(hasOverview ? [] : [{ label: 'Overview', link: packagePath }]),
                    ...group.items,
                    ...groups,
                  ],
                };
              }),
            };
          }),
        });
      },
    },
    name: 'api-symbol-sidebar',
  };
}

function legacyApiAnchors() {
  // The old API used case-sensitive symbol names as fragment identifiers.
  async function addAnchors(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    await Promise.all(entries.map(async (entry) => {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await addAnchors(file);
      } else if (entry.name.endsWith('.md')) {
        const markdown = await readFile(file, 'utf8');
        let inApi = false;
        const updated = markdown.replaceAll(/^(## .+|### [\w$]+(?:\(\))?)$/gm, (heading) => {
          if (heading.startsWith('## ')) {
            inApi = /^## (Interfaces|Type Aliases|Variables|Functions|Classes|Namespaces|Enumerations)$/.test(heading);
            return heading;
          }
          const name = heading.slice(4).replace(/\(\)$/, '');
          return !inApi || (name === name.toLowerCase() && !name.includes('$'))
            ? heading
            : `<span id="${name}"></span>\n\n${heading}`;
        });
        if (updated !== markdown) await writeFile(file, updated);
      }
    }));
  }
  return {
    hooks: {
      async 'config:setup'({ astroConfig, command }) {
        if (command === 'preview' || command === 'sync') return;
        await addAnchors(path.join(fileURLToPath(astroConfig.srcDir), 'content/docs/api'));
      },
    },
    name: 'legacy-api-anchors',
  };
}

export default defineConfig({
  base: '/std',
  integrations: [
    react(),
    starlight({
      components: { Footer: './src/components/Footer.astro', Header: './src/components/Header.astro' },
      customCss: ['./src/styles/custom.css'],
      description: 'A collection of type safe, functional style packages for building great applications and libraries',
      editLink: { baseUrl: 'https://github.com/w5s/std/edit/main/apps/website/' },
      favicon: '/img/favicon.ico',
      locales: {
        fr: { label: 'Français', lang: 'fr' },
        root: { label: 'English', lang: 'en' },
      },
      logo: { alt: '', replacesTitle: true, src: './static/img/logo.svg' },
      plugins: [
        starlightTypeDoc({
          entryPoints: packages,
          tsconfig: '../../tsconfig.json',
          typeDoc: {
            entryFileName: 'index',
            entryPointStrategy: 'packages',
            excludeScopesInPaths: true,
            gitRevision: 'main',
            mergeReadme: true,
            packageOptions: {
              basePath: projectDirectory,
              disableGit: true,
              displayBasePath: projectDirectory,
              externalSymbolLinkMappings: {
                '@w5s/core-type': {
                  ObjectLike: '/std/api/core-type/#objectlike',
                },
              },
              gitRevision: 'main',
              sourceLinkTemplate: 'https://github.com/w5s/std/blob/{gitRevision}/{path}#L{line}',
            },
            readme: './api-readme.md',
            router: 'module',
          },
        }),
        legacyApiAnchors(),
        apiSymbolSidebar(),
      ],
      sidebar: [
        {
          items: [
            { items: [{ autogenerate: { directory: 'docs/getting-started' } }], label: 'Getting started' },
            {
              items: [
                { items: [{ autogenerate: { directory: 'docs/packages/error' } }], label: 'Error' },
                { items: [{ autogenerate: { directory: 'docs/packages/core' } }], label: 'Core' },
                { items: [{ autogenerate: { directory: 'docs/packages/num' } }], label: 'Numeric' },
                { items: [{ autogenerate: { directory: 'docs/packages/task' } }], label: 'Task' },
                { items: [{ autogenerate: { directory: 'docs/packages/time' } }], label: 'Time' },
              ],
              label: 'Packages',
            },
          ],
          label: 'Guides',
        },
        typeDocSidebarGroup,
        { items: [{ autogenerate: { directory: 'blog' } }], label: 'Blog' },
      ],
      social: [{ href: 'https://github.com/w5s/std', icon: 'github', label: 'GitHub' }],
      title: 'W5S Standard Library',
    }),
  ],
  publicDir: './static',
  redirects,
  site: 'https://w5s.github.io',
  vite: { resolve: { alias: { '@site': websiteDirectory } } },
});
