#!/usr/bin/env node
/**
 * Stages the game's web files into a clean "www" folder for packaging.
 *
 * The repo itself is a PWA: index.html pulls in pwa-register.js, which loads the
 * Workbox service worker from a CDN. Inside the APK / EXE everything is already
 * on the device, so the service worker is pointless and its CDN import would
 * just fail offline. So we drop that one script tag and ship the rest as-is.
 *
 * Usage: node packaging/prepare-web.mjs <outDir> [<outDir> ...]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const VERSION = process.env.APP_VERSION || 'dev';

const outDirs = process.argv.slice(2);
if (outDirs.length === 0) {
  console.error('Usage: node packaging/prepare-web.mjs <outDir> [<outDir> ...]');
  process.exit(1);
}

const staticFiles = [
  'manifest.json',
  'favicon.ico',
  'icon-72.png',
  'icon-96.png',
  'icon-128.png',
  'icon-144.png',
  'icon-152.png',
  'icon-192.png',
  'icon-384.png',
  'icon-512.png',
];

function buildIndexHtml() {
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  // Remove the service-worker registration tag (PWA-only, needs the network for Workbox).
  html = html.replace(/[ \t]*<script[^>]*pwa-register\.js[^>]*>\s*<\/script>\r?\n?/gi, '');

  // Record the build version inside the document.
  const meta = `  <meta name="app-version" content="${VERSION}"/>\r\n`;
  if (!html.includes('name="app-version"')) {
    html = html.replace('</head>', `${meta}</head>`);
  }
  return html;
}

const indexHtml = buildIndexHtml();

for (const outDir of outDirs) {
  const out = path.resolve(ROOT, outDir);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });

  fs.writeFileSync(path.join(out, 'index.html'), indexHtml, 'utf8');

  for (const file of staticFiles) {
    const from = path.join(ROOT, file);
    if (fs.existsSync(from)) {
      fs.copyFileSync(from, path.join(out, file));
    }
  }

  fs.writeFileSync(
    path.join(out, 'build-info.json'),
    JSON.stringify({ version: VERSION, builtAt: new Date().toISOString() }, null, 2) + '\n',
    'utf8'
  );

  console.log(`[prepare-web] ${outDir} <- index.html + ${staticFiles.length} assets (v${VERSION})`);
}
