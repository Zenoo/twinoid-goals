const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { test } = require('node:test');

const packageRoot = resolve(process.env.PACKAGE_ROOT ?? resolve(__dirname, '..'));

test('the package exposes goals through CommonJS and ESM', async () => {
  const manifestPath = resolve(packageRoot, 'package.json');
  const manifest = require(manifestPath);
  const requirePackage = createRequire(manifestPath);
  const goals = requirePackage('twinoid-goals');
  const entry = resolve(packageRoot, 'dist/TwinoidGoals.js');
  const { alphabounce } = await import(pathToFileURL(entry).href);

  assert.equal(requirePackage.resolve('twinoid-goals'), entry);
  assert.equal(manifest.main, 'dist/TwinoidGoals.js');
  assert.equal(manifest.types, 'dist/TwinoidGoals.d.ts');
  assert.equal(existsSync(resolve(packageRoot, 'TwinoidGoals.js')), false);
  assert.equal(existsSync(resolve(packageRoot, 'TwinoidGoals.d.ts')), false);
  assert.equal(alphabounce, goals.alphabounce);
  assert.equal(goals.default.alphabounce, alphabounce);
  assert.equal(requirePackage('twinoid-goals/TwinoidGoals'), goals);
  assert.equal(requirePackage('twinoid-goals/TwinoidGoals.js'), goals);
  assert.equal(alphabounce.get('planets').id, 'planets');
  assert.deepEqual(alphabounce.getUnlocked('planets', 0), []);
  assert.ok(alphabounce.getUnlocked('planets', 1000).length > 0);
  assert.match(readFileSync(resolve(packageRoot, manifest.types), 'utf8'), /declare const alphabounce:/);
});
