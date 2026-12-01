#!/usr/bin/env node
/**
 * Builds the GitHub release description for a build.
 * Reads the commit log since the previous tag so users see what changed.
 *
 * Env: VERSION, VERSION_CODE, TAG, PREV_TAG, GITHUB_REPOSITORY, GITHUB_SHA,
 *      RUN_URL, ASSETS_DIR
 * Writes markdown to stdout.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const VERSION = process.env.VERSION || '0.0.0';
const VERSION_CODE = process.env.VERSION_CODE || '';
const TAG = process.env.TAG || `v${VERSION}`;
const PREV_TAG = (process.env.PREV_TAG || '').trim();
const REPO = process.env.GITHUB_REPOSITORY || '';
const SHA = (process.env.GITHUB_SHA || '').slice(0, 7);
const RUN_URL = process.env.RUN_URL || '';
const ASSETS_DIR = process.env.ASSETS_DIR || '';

const APK_NAME = `SuperMuhibBros-v${VERSION}.apk`;
const EXE_NAME = `SuperMuhibBros-v${VERSION}-portable.exe`;

function git(args) {
  try {
    return execFileSync('git', args, { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

function commitList() {
  const range = PREV_TAG ? `${PREV_TAG}..HEAD` : 'HEAD';
  let out = git(['log', range, '--no-merges', '--pretty=format:- %s (%h)']);
  if (!out) {
    // Re-runs and squash merges can leave an empty range; show the recent history instead.
    out = git(['log', '-n', '8', '--no-merges', '--pretty=format:- %s (%h)']);
  }
  const lines = out
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 25);
  return lines.length > 0 ? lines.join('\n') : '- Initial automated build.';
}

function assetSize(fileName) {
  if (!ASSETS_DIR) return '';
  const full = path.join(ASSETS_DIR, fileName);
  try {
    const mb = fs.statSync(full).size / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(mb * 1024))} KB`;
  } catch {
    return '';
  }
}

const apkSize = assetSize(APK_NAME);
const exeSize = assetSize(EXE_NAME);
const builtAt = new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC';

const notes = `# Super Muhib Bros. ${TAG}

**A chunky platform adventure by Yasin Ullah — dedicated to Muhib Ullah.**

20 levels · 5 bosses · 68 cosmetic costumes · AI spectate pilot · touch controls + keyboard.

Both downloads are the **complete game inside the app**. No internet connection, no
service worker, no CDN — everything is bundled, so it plays perfectly in airplane mode.

## What's new

${commitList()}

## Downloads

| Platform | File | Size | Runs on |
| --- | --- | --- | --- |
| 📱 Android | \`${APK_NAME}\` | ${apkSize || '—'} | Android 7.0 (API 24) and newer — phones & tablets |
| 🖥️ Windows | \`${EXE_NAME}\` | ${exeSize || '—'} | Windows 10 / 11 (64-bit) |

## Install on your phone

1. Download the **.apk** from the **Assets** section at the bottom of this page.
2. Android will warn about installing an unknown app — tap **Settings** on that prompt and
   allow your browser / file manager to install apps. This is normal for anything that does
   not come from the Play Store.
3. Tap **Install**, then **Open** (or launch *Super Muhib Bros* from your app drawer).
4. The game opens **full screen and immersive**, and keeps working with mobile data and Wi-Fi
   turned off. Coins, stars, costumes and level progress are saved on the device.

> **Updating:** just install the newer APK over the old one. Every build is signed with the
> same key, so Android keeps your saved progress.

## Run on Windows

Download \`${EXE_NAME}\` and double-click it. It is **portable**: nothing is installed, no admin
rights are needed, and it works offline because the game is inside the single .exe file.

- Starts in **full screen** — press **F11** or **Alt+Enter** to toggle.
- Move with **← →** or **A / D**, jump with **Space / W / ↑**, fire with **X / Shift / F**,
  pause with **P / Esc**, restart with **R**.

## Build details

| | |
| --- | --- |
| Version | \`${TAG}\` |
| Android version code | \`${VERSION_CODE}\` |
| Commit | \`${SHA}\` |
| Built | ${builtAt} |
${RUN_URL ? `| Build log | [workflow run](${RUN_URL}) |\n` : ''}${REPO ? `| Source | [${REPO}](https://github.com/${REPO}) |\n` : ''}
_APK and EXE are produced automatically by GitHub Actions on every commit to \`main\`._
`;

process.stdout.write(notes);
