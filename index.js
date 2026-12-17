'use strict';

const fs = require('node:fs');

function catalogScripts(manifest) {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    throw new TypeError('Manifest must be an object');
  }

  const scripts = Object.hasOwn(manifest, 'scripts') ? manifest.scripts : {};
  if (!scripts || typeof scripts !== 'object' || Array.isArray(scripts)) {
    throw new TypeError('Scripts must be an object');
  }

  return Object.keys(scripts).sort().map((name) => {
    if (!name.trim()) {
      throw new TypeError('Script name must be nonempty');
    }
    const command = scripts[name];
    if (typeof command !== 'string' || !command.trim()) {
      throw new TypeError(`Script ${JSON.stringify(name)} must have a nonempty command`);
    }
    return { name, command };
  });
}

if (require.main === module) {
  try {
    const manifest = JSON.parse(fs.readFileSync(0, 'utf8'));
    process.stdout.write(`${JSON.stringify(catalogScripts(manifest), null, 2)}\n`);
  } catch (error) {
    process.stderr.write(`Harbor: ${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = { catalogScripts };
