'use strict';

const assert = require('node:assert/strict');
const { catalogScripts } = require('./index.js');

const manifest = Object.freeze({
  scripts: Object.freeze({ test: 'node test.js', build: '  node build.js  ' })
});

assert.deepEqual(catalogScripts(manifest), [
  { name: 'build', command: '  node build.js  ' },
  { name: 'test', command: 'node test.js' }
]);
assert.deepEqual(catalogScripts({}), []);
assert.deepEqual(catalogScripts({ scripts: {} }), []);
assert.deepEqual(catalogScripts(Object.create({ scripts: { hidden: 'ignored' } })), []);

for (const value of [null, [], 'manifest', 42]) {
  assert.throws(() => catalogScripts(value), /Manifest must be an object/);
}
for (const scripts of [null, [], 'node test.js', false]) {
  assert.throws(() => catalogScripts({ scripts }), /Scripts must be an object/);
}
for (const command of ['', ' \n ', null, 7]) {
  assert.throws(() => catalogScripts({ scripts: { test: command } }), /nonempty command/);
}

for (const name of ['', ' ', '\t\n', '\u00a0']) {
  assert.throws(
    () => catalogScripts({ scripts: { [name]: 'node test.js' } }),
    { name: 'TypeError', message: 'Script name must be nonempty' }
  );
}
assert.deepEqual(catalogScripts({ scripts: { ' test ': ' node test.js ' } }), [
  { name: ' test ', command: ' node test.js ' }
]);

assert.deepEqual(catalogScripts({ scripts: { z: 'last', A: 'first' } }).map(
  (entry) => entry.name
), ['A', 'z']);

console.log('All tests passed');
