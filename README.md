# MintGarden Harbor

A tiny Node.js utility that turns package scripts into a sorted JSON catalog. It lists commands without executing them.

| Item | Details |
| --- | --- |
| Developer | Dimas Utama — Balikpapan |
| Runtime | Node.js 18+, standard library only |
| CLI | `node index.js < package.json` |
| Tests | `node test.js` |
| Module | `const { catalogScripts } = require('./index.js')` |

Input is a package-style JSON object with an optional `scripts` object. Output is an array of `{ "name": "test", "command": "node test.js" }` entries, sorted by name using JavaScript's default string ordering. Names and commands retain their original whitespace.

Missing scripts produce an empty array. Invalid structures, blank script names, or blank commands fail validation. CLI errors go to stderr with exit code 1. No files are modified.

Tests use in-memory fixtures only and are independent of timezone.
