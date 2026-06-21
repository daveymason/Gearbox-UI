#!/usr/bin/env node
// Copies the freshly built dist/ assets into each ecosystem package's
// vendored asset directory, so `npm run dist` produces ready-to-pack
// gem / WebJar / crate trees. The copied directories are gitignored —
// dist/ is the single source of truth.
import { cp, mkdir, rm, readFile } from 'fs/promises';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = `${ROOT}/dist`;

const { version } = JSON.parse(await readFile(`${ROOT}/package.json`, 'utf8'));

const targets = [
  // Ruby: Rails engine asset path
  `${ROOT}/packages/ruby/vendor/assets/gearbox`,
  // Java: WebJar convention — META-INF/resources/webjars/<artifact>/<version>/
  `${ROOT}/packages/java/src/main/resources/META-INF/resources/webjars/gearbox-ui/${version}`,
  // Rust: embedded at compile time from this directory
  `${ROOT}/packages/rust/assets`,
];

for (const dir of targets) {
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  await cp(DIST, dir, { recursive: true });
  console.log('synced dist →', dir.replace(ROOT + '/', ''));
}
