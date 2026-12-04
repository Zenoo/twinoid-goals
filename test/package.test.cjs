const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { test } = require('node:test');

const packageRoot = resolve(process.env.PACKAGE_ROOT ?? resolve(__dirname, '..'));
const packed = Boolean(process.env.PACKAGE_ROOT);

test('the packed package contains exactly four files at its root', { skip: !packed }, () => {
  assert.deepEqual(readdirSync(packageRoot).sort(), [
    'README.md',
    'TwinoidGoals.d.ts',
    'TwinoidGoals.js',
    'package.json',
  ]);
});

test('the package exposes goals through CommonJS and ESM', async () => {
  const manifestPath = resolve(packageRoot, 'package.json');
  const manifest = require(manifestPath);
  const requirePackage = createRequire(manifestPath);
  const goals = requirePackage('twinoid-goals');
  const entryPath = packed ? 'TwinoidGoals.js' : 'dist/TwinoidGoals.js';
  const typesPath = packed ? 'TwinoidGoals.d.ts' : 'dist/TwinoidGoals.d.ts';
  const entry = resolve(packageRoot, entryPath);
  const { alphabounce } = await import(pathToFileURL(entry).href);

  assert.equal(requirePackage.resolve('twinoid-goals'), entry);
  assert.equal(manifest.main, entryPath);
  assert.equal(manifest.module, entryPath);
  assert.equal(manifest.types, typesPath);
  assert.equal(alphabounce, goals.alphabounce);
  assert.equal(goals.default.alphabounce, alphabounce);
  assert.equal(requirePackage('twinoid-goals/TwinoidGoals'), goals);
  assert.equal(requirePackage('twinoid-goals/TwinoidGoals.js'), goals);
  assert.equal(requirePackage('twinoid-goals/dist/TwinoidGoals.js'), goals);
  assert.equal(alphabounce.get('planets').id, 'planets');
  assert.deepEqual(alphabounce.getUnlocked('planets', 0), []);
  assert.ok(alphabounce.getUnlocked('planets', 1000).length > 0);
  assert.match(readFileSync(resolve(packageRoot, manifest.types), 'utf8'), /declare const alphabounce:/);
});
