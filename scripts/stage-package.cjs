const { copyFileSync, mkdirSync, rmSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

const {
  name, version, description, repository, bugs, homepage, keywords, author, license, publishConfig,
} = require('../package.json');
const root = resolve(__dirname, '..');
const staging = resolve(root, 'build/package');
const js = 'TwinoidGoals.js';
const declarations = 'TwinoidGoals.d.ts';

const manifest = {
  name,
  version,
  description,
  main: js,
  module: js,
  types: declarations,
  exports: {
    '.': `./${js}`,
    './TwinoidGoals': `./${js}`,
    './TwinoidGoals.js': `./${js}`,
    './TwinoidGoals.d.ts': `./${declarations}`,
    './dist/TwinoidGoals.js': `./${js}`,
    './dist/TwinoidGoals.d.ts': `./${declarations}`,
    './package.json': './package.json',
  },
  typesVersions: {
    '*': {
      'dist/TwinoidGoals.js': [declarations],
      'dist/TwinoidGoals.d.ts': [declarations],
    },
  },
  repository,
  bugs,
  homepage,
  keywords,
  author,
  license,
  files: [js, declarations],
  publishConfig,
};

rmSync(staging, { recursive: true, force: true });
mkdirSync(staging, { recursive: true });
copyFileSync(resolve(root, 'README.md'), resolve(staging, 'README.md'));
for (const file of manifest.files) {
  copyFileSync(resolve(root, 'dist', file), resolve(staging, file));
}
writeFileSync(resolve(staging, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
