#!/usr/bin/env node
import {mkdir, readFile, writeFile, copyFile} from 'fs/promises';
import {build} from 'esbuild';
import {dirname} from 'path';

const ROOT = new URL(import.meta.url).pathname.replace(/\/core\/build.mjs$/, '');
const DIST = `${process.cwd()}/dist`;

async function ensureDist() {
  await mkdir(DIST, { recursive: true });
}

async function buildCSS() {
  // We emit a single gearbox.css that imports Pico and includes the local overrides.
  const picoImport = "@import url('https://unpkg.com/@picocss/pico@2.*/css/pico.min.css');\n";
  const gearbox = await readFile(new URL('./gearbox.css', import.meta.url), 'utf8');
  const out = picoImport + '\n' + gearbox;
  await writeFile(`${DIST}/gearbox.css`, out, 'utf8');

  // Copy themes
  await mkdir(`${DIST}/themes`, { recursive: true });
  const themes = ['default.css','glass.css','night.css'];
  for (const t of themes) {
    const src = new URL(`./themes/${t}`, import.meta.url);
    try {
      const content = await readFile(src, 'utf8');
      await writeFile(`${DIST}/themes/${t}`, content, 'utf8');
    } catch (e) {
      // skip missing themes
      console.warn('Skipping theme', t, e.message);
    }
  }

  // Copy the icon sprite (components reference it via <use href="…/icons.svg#…">)
  try {
    await copyFile(new URL('./icons.svg', import.meta.url), `${DIST}/icons.svg`);
  } catch (e) {
    console.warn('Skipping icons.svg', e.message);
  }
}

async function buildJS() {
  await build({
    entryPoints: [ 'core/gearbox.js' ],
    bundle: false,
    minify: false,
    outfile: 'dist/gearbox.js',
    platform: 'browser',
    format: 'esm'
  });
}

async function main() {
  await ensureDist();
  await buildCSS();
  await buildJS();
  console.log('Built dist/gearbox.css and dist/gearbox.js');
}

main().catch(err => { console.error(err); process.exit(1); });
