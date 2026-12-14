import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc';

const packagesDirectory = fileURLToPath(new URL('../../packages/', import.meta.url));
const websiteDirectory = path.dirname(fileURLToPath(import.meta.url));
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

export default defineConfig({
  base: '/std',
  integrations: [
    react(),
    starlight({
      description: 'A collection of type safe, functional style packages for building great applications and libraries',
      locales: {
        fr: { label: 'Français', lang: 'fr' },
        root: { label: 'English', lang: 'en' },
      },
      logo: { alt: 'W5S standard library', src: './static/img/logo.svg' },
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
            packageOptions: { gitRevision: 'main' },
            readme: './api-readme.md',
            router: 'module',
          },
        }),
      ],
      sidebar: [
        { items: [{ autogenerate: { directory: 'docs' } }], label: 'Guides' },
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
