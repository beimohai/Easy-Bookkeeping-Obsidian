/*
 * Easy-Bookkeeping-Obsidian
 * Copyright (C) 2025 Bei Mohai (beimohai)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => readFile(path.join(root, name), 'utf8');
const json = async (name) => JSON.parse(await read(name));
const mode = process.argv[2];
assert.ok(['--check', '--stage'].includes(mode), 'Use --check or --stage');
const [manifest, pkg, lock, versions, notes, changelog] = await Promise.all([
  json('manifest.json'), json('package.json'), json('package-lock.json'), json('versions.json'), read('RELEASE_NOTES.md'), read('ChangeLog.md'),
]);
const version = manifest.version;
assert.match(version, /^\d+\.\d+\.\d+$/, 'Use a bare stable semver');
assert.equal(manifest.id, 'easy-bookkeeping');
assert.equal(pkg.version, version, 'package.json version mismatch');
assert.equal(lock.version, version, 'Lockfile version mismatch');
assert.equal(lock.packages[''].version, version, 'Lockfile root version mismatch');
assert.equal(versions[version], manifest.minAppVersion, 'Compatibility map mismatch');
assert.ok(notes.startsWith(`# Easy Bookkeeping ${version}\n`) || notes.startsWith(`# Easy Bookkeeping ${version}\r\n`), 'Release notes version mismatch');
assert.ok(changelog.includes(`## ${version}（`), 'Missing consolidated changelog entry');
assert.ok(notes.includes('data.json'), 'Release notes must explain preserving settings');
if (process.env.GITHUB_REF_TYPE === 'tag') assert.equal(process.env.GITHUB_REF_NAME, version, 'Tag must equal manifest version without v');

const assets = ['main.js', 'manifest.json', 'styles.css'];
const hashes = {};
for (const name of assets) {
  const bytes = await readFile(path.join(root, name));
  assert.ok(bytes.length > 0, `Empty asset: ${name}`);
  if (name === 'main.js') {
    assert.ok(bytes.includes(Buffer.from(version)), 'Bundle does not contain the release version');
    assert.ok(!bytes.includes(Buffer.from('sourceMappingURL=data:')), 'Development bundle has an inline source map');
  }
  hashes[name] = createHash('sha256').update(bytes).digest('hex');
}
if (mode === '--stage') {
  const destination = path.join(root, '.release', version);
  const pluginFolder = path.join(destination, manifest.id);
  await mkdir(pluginFolder, { recursive: true });
  const existing = await readdir(pluginFolder);
  assert.ok(existing.every((name) => assets.includes(name)), 'Unexpected files in staged plugin directory; inspect before packaging');
  for (const name of assets) {
    await copyFile(path.join(root, name), path.join(pluginFolder, name));
    assert.equal(createHash('sha256').update(await readFile(path.join(pluginFolder, name))).digest('hex'), hashes[name], `Staged hash mismatch: ${name}`);
  }
  await copyFile(path.join(root, 'RELEASE_NOTES.md'), path.join(destination, 'RELEASE_NOTES.md'));
  await writeFile(path.join(destination, 'SHA256SUMS.txt'), assets.map((name) => `${hashes[name]}  ${manifest.id}/${name}`).join('\n') + '\n');
  await writeFile(path.join(destination, 'release.json'), JSON.stringify({ version, minAppVersion: manifest.minAppVersion, assets, sha256: hashes }, null, 2) + '\n');
  console.log(`Prepared ${destination}`);
}
console.log(`Release ${version}: versions, tag (when applicable), notes, production assets, and SHA-256 verified.`);
