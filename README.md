# 🎮 Super Muhib Bros.

**A chunky, hand-drawn style platform adventure — 20 levels, 5 worlds, 5 bosses, 68 costumes, an unbeatable AI pilot and a built-in level editor.**

**By Yasin Ullah — dedicated to Muhib Ullah.**

> ⚡ **One file, zero dependencies.** The entire game is a single `index.html` (about 8,300 lines, ~356 KB) using plain HTML, CSS and JavaScript with a 2D canvas. No framework, no backend, no accounts, no build step for the web version. It runs in a browser, installs as a PWA, ships as a signed Android APK, and as a portable Windows `.exe`.

---

## 📚 Contents

**Part 1 — English**
1. [What this app is](#1-what-this-app-is)
2. [What is inside (at a glance)](#2-what-is-inside-at-a-glance)
3. [Quick start](#3-quick-start)
4. [Controls](#4-controls)
5. [Hero moves & physics](#5-hero-moves--physics)
6. [The in-game HUD](#6-the-in-game-hud)
7. [Screens & modules](#7-screens--modules)
8. [Campaign structure: worlds, levels, bosses](#8-campaign-structure-worlds-levels-bosses)
9. [Tiles, blocks, items & power-ups](#9-tiles-blocks-items--power-ups)
10. [Enemies](#10-enemies)
11. [Scoring, coins & the economy](#11-scoring-coins--the-economy)
12. [Daily bonus & daily missions](#12-daily-bonus--daily-missions)
13. [The Wardrobe (shop) & the 68 costumes](#13-the-wardrobe-shop--the-68-costumes)
14. [Upgrades](#14-upgrades)
15. [Achievements, career stats & leaderboard](#15-achievements-career-stats--leaderboard)
16. [Endless Chaos mode](#16-endless-chaos-mode)
17. [AI Pilot & Spectate mode](#17-ai-pilot--spectate-mode)
18. [Level Studio](#18-level-studio)
19. [Settings reference](#19-settings-reference)
20. [Save data, backup & reset](#20-save-data-backup--reset)
21. [Audio & haptics](#21-audio--haptics)
22. [PWA & offline mode](#22-pwa--offline-mode)
23. [Android app (APK)](#23-android-app-apk)
24. [Windows app (portable EXE)](#24-windows-app-portable-exe)
25. [Automated builds & releases](#25-automated-builds--releases)
26. [Project structure](#26-project-structure)
27. [Local development](#27-local-development)
28. [Data model & profile anatomy](#28-data-model--profile-anatomy)
29. [Security, privacy & fairness](#29-security-privacy--fairness)
30. [Accessibility, responsiveness & performance](#30-accessibility-responsiveness--performance)
31. [Troubleshooting](#31-troubleshooting)
32. [Credits](#32-credits)

**Part 2 — اردو (Urdu)**
1. [یہ ایپ کیا ہے](#اردو-1--یہ-ایپ-کیا-ہے)
2. [ایک نظر میں سب کچھ](#اردو-2--ایک-نظر-میں-سب-کچھ)
3. [شروعات کیسے کریں](#اردو-3--شروعات-کیسے-کریں)
4. [کنٹرول](#اردو-4--کنٹرول)
5. [ہیرو کی چالیں](#اردو-5--ہیرو-کی-چالیں)
6. [اسکرین پر معلومات (HUD)](#اردو-6--اسکرین-پر-معلومات-hud)
7. [تمام اسکرینیں اور حصے](#اردو-7--تمام-اسکرینیں-اور-حصے)
8. [20 لیول، 5 دنیادیں، 5 باس](#اردو-8--20-لیول-5-دنیادیں-5-باس)
9. [ٹائیل، بلاک، آئٹم اور طاقتیں](#اردو-9--ٹائیل-بلاک-آئٹم-اور-طاقتیں)
10. [دشمن](#اردو-10--دشمن)
11. [سکور، سکے اور معیشت](#اردو-11--سکور-سکے-اور-معیشت)
12. [روزانہ تحفہ اور مشن](#اردو-12--روزانہ-تحفہ-اور-مشن)
13. [دکان اور 68 کپڑے](#اردو-13--دکان-اور-68-کپڑے)
14. [اپ گریڈ](#اردو-14--اپ-گریڈ)
15. [اعزازات، اعداد و شمار اور لیڈر بورڈ](#اردو-15--اعزازات-اعداد-و-شمار-اور-لیڈر-بورڈ)
16. [لامتناہی موڈ](#اردو-16--لامتناہی-موڈ)
17. [اے آئی پائلٹ اور تماشا موڈ](#اردو-17--اے-آئی-پائلٹ-اور-تماشا-موڈ)
18. [لیول اسٹوڈیو](#اردو-18--لیول-اسٹوڈیو)
19. [ترتیبات](#اردو-19--ترتیبات)
20. [محفوظ ریکارڈ، بیک اپ اور ری سیٹ](#اردو-20--محفوظ-ریکارڈ-بیک-اپ-اور-ری-سیٹ)
21. [آواز اور کمپن](#اردو-21--آواز-اور-کمپن)
22. [آف لائن اور انسٹال](#اردو-22--آف-لائن-اور-انسٹال)
23. [اینڈرائیڈ ایپ](#اردو-23--اینڈرائیڈ-ایپ)
24. [ونڈوز ایپ](#اردو-24--ونڈوز-ایپ)
25. [خودکار بلڈ اور ریلیز](#اردو-25--خودکار-بلڈ-اور-ریلیز)
26. [فائلیں کہاں ہیں](#اردو-26--فائلیں-کہاں-ہیں)
27. [مقامی طور پر چلانا](#اردو-27--مقامی-طور-پر-چلانا)
28. [ریکارڈ کی ساخت](#اردو-28--ریکارڈ-کی-ساخت)
29. [حفاظت اور رازداری](#اردو-29--حفاظت-اور-رازداری)
30. [آسانی، موبائل اور رفتار](#اردو-30--آسانی-موبائل-اور-رفتار)
31. [مسائل کا حل](#اردو-31--مسائل-کا-حل)
32. [تعارف و شکریہ](#اردو-32--تعارف-و-شکریہ)

---

# Part 1 — English

## 1. What this app is

Super Muhib Bros. is a **complete single-player platform game** in the classic side-scrolling tradition: run right, jump on goofy enemies, smash bricks, collect coins and Golden Star-Coins, reach the flagpole, and fight a boss at the end of every world.

Everything in the game is generated in code — the character art, the levels, the bosses, the sound effects and the menus. There are no downloaded images, no external game engine, no server and no login. Progress is stored locally on the device.

| Fact | Value |
| --- | --- |
| Title | Super Muhib Bros. |
| Author | Yasin Ullah |
| Dedicated to | Muhib Ullah |
| Genre | 2D side-scrolling platformer |
| Campaign | 20 levels across 5 worlds (4 levels per world, 4th is a boss) |
| Bosses | 5 (one per world) |
| Costumes | 68, all cosmetic, unlocked with in-game coins |
| Achievements | 15 |
| Daily missions | 3 per day, refreshed by date |
| Modes | Adventure (campaign), Endless Chaos, Level Studio, AI Spectate |
| Platforms | Any modern browser, installable PWA, Android 7.0+, Windows 10/11 (64-bit) |
| Controls | Keyboard, touch (multi-touch virtual pad), Bluetooth/USB gamepad |
| Save system | On-device database with JSON export/import |
| Internet needed? | No (after the page/PWA is loaded once) |
| Languages in game | English UI (fully playable without reading much text) |
| Backend / accounts | None |

## 2. What is inside (at a glance)

- **Title Hub** with hero preview, save-engine status, dedication badge, live stats, daily bonus and four big play buttons.
- **World Map** with 5 world tabs + a Custom tab, 20 level cards, star ratings, best score and best time, locks and boss cards.
- **Full platformer engine** — variable-height jumping, coyote time, jump buffering, wall-slide, wall-jump, crouch, Ground-Pound shockwave, Spicy Fireballs, moving platforms, springs, checkpoints, lava and ice.
- **3 power states + 1 invincibility state** — Small Muhib, Big Muhib, Spicy (fire) Muhib and Disco Star.
- **5 enemy types** with distinct behaviour and five different ways to defeat them (stomp, shell bowling, fireball, ground-pound, block bump).
- **5 bosses** with individual HP, jump attacks, minion summons and unique projectiles.
- **Endless Chaos** — an infinite, procedurally generated run that grows every stage and keeps your score and lives.
- **AI Pilot** — a built-in expert that can clear stages for you, with "Perfect Guard", recovery teleports, time banking, auto-continue and auto-retry.
- **Level Studio** — a 60×15 tile editor with 20 tools, 3 templates, undo, play-test, save, edit, delete and JSON export/import.
- **Daily systems** — a +25 coin daily bonus and three daily missions with claimable rewards.
- **68-costume wardrobe** with 5 rarity tiers, animated previews, filters and equip/buy flows.
- **15 achievements**, career statistics and a local top-20 leaderboard.
- **18 settings** covering difficulty, speed, assists, touch ergonomics, sound, haptics, HUD extras, sandbox unlock and telemetry.
- **Persistent save** using a browser database with a memory fallback, plus JSON backup/restore/reset.
- **Procedural audio** — 22 distinct sound effects generated with the Web Audio API; no music files.
- **Cross-platform packaging** — PWA, signed Android APK (no internet permission, immersive, back-button aware) and a portable Electron EXE, all produced automatically by GitHub Actions.
- **A hidden easter egg** — hold the Play button for 10 seconds.

## 3. Quick start

### Play in a browser
1. Open `index.html` in Chrome, Edge, Firefox or Safari. (A local server is recommended: `python -m http.server 8000`, then visit `http://localhost:8000`.)
2. Press **Play Adventure**.
3. Move with **← →** or **A / D**, jump with **Space / W / ↑**, pause with **P / Esc**.

### Install as an app (PWA)
1. Serve the folder over `http://` or `https://` (service workers do not run from `file://`).
2. Open it in Chrome/Edge → menu → **Install app** (or the install icon in the address bar).
3. It launches full screen and keeps working offline.

### Android
Download `SuperMuhibBros-v<version>.apk` from the Releases page, allow install from your browser/file manager, tap **Install**. No internet permission is requested — the whole game is inside the APK.

### Windows
Download `SuperMuhibBros-v<version>-portable.exe`, double-click it. Nothing is installed; it starts full screen. **F11** or **Alt+Enter** toggles full screen, **F12** opens developer tools.

## 4. Controls

### Keyboard
| Action | Keys |
| --- | --- |
| Move left / right | `←` / `→` or `A` / `D` |
| Jump (hold higher) | `Space`, `↑` or `W` |
| Crouch (Big Muhib) / Ground-Pound in mid-air | `↓` or `S` |
| Spicy Fireball | `X`, `Shift` or `F` |
| Pause / resume | `P` or `Esc` |
| Restart level (full reset of the run) | `R` |
| Toggle AI Pilot (while playing or paused) | `I` |

While typing in a text box (callsign, level name), the game ignores gameplay keys.

### Touch (phones & tablets)
A floating multi-touch controller appears automatically on touch devices, sized and positioned from Settings.

- **Left cluster:** ◀ left, **Slam** (crouch / air ground-pound), right ▶
- **Right cluster:** **Fire** (Spicy Fireball) and round **Jump**
- Multi-pointer capture means pressing Jump while holding Right never drops a button.
- **Left-handed layout** mirrors the clusters; **size** (compact / medium / large) and **opacity** (30–100%) are configurable.
- Force it on or off with **On-Screen Touch Controls: AUTO / ON / OFF**.

### Gamepad
USB/Bluetooth gamepads are detected automatically:

- Left stick or D-pad = move; Down = crouch / slam
- A / B = jump; X / Y = fire; Start = pause

### Mobile system buttons
On Android, the hardware **Back** button opens the pause menu while in a level, and leaves the app from the title screen.

## 5. Hero moves & physics

The engine is deliberately "snappy" — it borrows the feel of classic 16-bit platformers and adds modern assists.

| Move | How | Details |
| --- | --- | --- |
| Run | Hold left/right | Accelerates to a max of 6.2 (7.6 with the Disco Star). Skid dust appears when turning at speed. |
| Jump | Jump button | Base velocity 12.1; **holding** the button lowers gravity, so jumps are higher. |
| Coyote time | Automatic | You can still jump for ~8 frames after walking off a ledge. |
| Jump buffering | Automatic | A jump pressed just before landing fires the moment you touch the ground. |
| Wall slide | Push into a wall while falling | Fall speed is capped at 2.5 instead of 16. |
| Wall jump | Jump while sliding | Kicks away from the wall with extra height. |
| Double-jump assist | Settings → ON | One extra mid-air flutter jump per airborne period, with a blue puff. |
| Crouch | Down on the ground as Big Muhib | Shrinks the hitbox; cannot crouch while Small. |
| Ground-Pound | Down in mid-air | Slams down at 14.2, smashes bricks, and emits a shockwave that flattens enemies within 120 px (except Chompy Broccoli) and deals **2 damage** to bosses. |
| Spicy Fireball | Fire button while Spicy | Up to 4 balls at once, bouncing up to 4 times, range ~900 px, 1 boss damage. |
| Super Spring | Land on a spring tile | Launches you very high (velocity −16.8). |
| Moving platforms | Ride them | Swept collision keeps you on top; the camera and physics stay stable. |

**Power states**

| State | How to get it | What it does |
| --- | --- | --- |
| Small Muhib | Default / after one hit from Spicy or Big | 34 px tall; can be defeated by any contact. |
| Big Muhib | Super Samosa, or "Super Samosa Start" upgrade | 48 px tall; can crouch and smash bricks by bumping them from below; survives one hit. |
| Spicy Muhib | Spicy Chili | Big plus fireballs; survives one hit, then reverts to Big. |
| Disco Star | Disco Star item | ~7 seconds of invincibility, rainbow trail, faster running; touching enemies defeats them. |

Damage order is **Spicy → Big → Small → lose a life**, with ~1.6 seconds of invulnerability after each hit. AI Pilot replaces all of this with a guaranteed parry (see §17).

## 6. The in-game HUD

Top-left group:

| Element | Meaning |
| --- | --- |
| 🚩 `1-1` | Current world-stage (or `RUN #n` in Endless, `CUSTOM` in Studio levels) |
| ❤️ number | Lives left |
| 🪙 number | Bank coins (shows `∞` after the secret cheat) |
| ⭐ `x/3` | Golden Star-Coins collected in this stage |
| 📈 number | Current score |
| ⚡ BIG / SPICY / STAR | Active power state, with a timer bar for Star |

Top-right group:

| Element | Meaning |
| --- | --- |
| ⏱ number | Stage timer; turns red and pulses below 30 |
| `00:00.0` | Speedrun stopwatch (runs even when the timer is not the threat) |
| **Auto** | Toggles Auto-Run Forward; lights green when on |
| ⛶ | Fullscreen toggle |
| 🔊 | Sound effects on/off |
| ↻ | Restart level (full run reset) |
| **AI** | Toggle AI Pilot |
| **Menu** | Pause menu |

Additional overlays:
- **Level progress strip** under the HUD (can be hidden in Settings).
- **Boss health bar** with name and `hp / maxHp`, only during boss fights.
- **Cinematic boss banner** ("Boss Showdown — KING GRUMP-TURNIP") with a sound sting when you cross into the arena.
- **AI panel** with a pulsing eye, live "intent" (e.g. `BOSS DUEL`) and detail line — visible only while the AI is flying.
- **AI takeover banner** that announces "AI PILOT ENGAGED" / "MANUAL CONTROL".

## 7. Screens & modules

### 7.1 Title Hub (home)
- Dedication badge: *By Yasin Ullah • Dedicated to Muhib Ullah*.
- Logo and subtitle: 20 levels, 5 bosses, 60+ costumes, AI Spectate.
- **Hero stage preview**: a live animated canvas of the equipped costume, the player callsign and the next stage.
- **Guide** button opens the Field Guide.
- **Stats strip**: levels cleared `x/20`, star coins `x/60`, bank coins, and the save engine in use (`IndexedDB` or `Memory` fallback).
- **Four main actions**:
  1. **Play Adventure (next level)** — continues exactly where you left off.
  2. **Endless** — starts Endless Chaos at stage 1.
  3. **Studio** — opens the level editor.
  4. **Spectate AI** — the AI plays your next campaign stage while you watch.
- **Top bar**: bank coins, total stars, fullscreen, and the **Daily +25** button (turns to "Claimed" after use).
- **Bottom tab bar**: Play • Worlds • Shop • Missions • Ranks • Settings, with a red badge on Missions showing how many rewards are ready to claim.

### 7.2 World Map
- Tabs: **W1 Wacky Meadow**, **W2 Cheese Caverns**, **W3 Snow-Cone Peaks**, **W4 Spicy Lava Kitchen**, **W5 Sky-High Fortress**, and **Custom (n)**.
- Each level card shows its number, name, 3-star rating, best score and best time.
- Locked levels show a padlock; boss levels are highlighted and crowned.
- Finishing a level unlocks the next one and records best score/time/stars without ever lowering an earlier best.
- The Custom tab lists every level you saved in the Studio; tapping one starts it.
- "Unlock All 20 Levels" in Settings ignores progression for sandbox play.

### 7.3 Field Guide (bestiary)
A single reference screen with four move/power-up cards and four enemy/boss cards, so a new player can learn the whole game without leaving it.

### 7.4 Missions
Three daily cards with progress bars, target counts, coin rewards, claim buttons and an explanatory line. Progress is saved per calendar day.

### 7.5 Shop — "Muhib's Mega Wardrobe"
See §13.

### 7.6 Ranks — career, trophies and leaderboard
See §15.

### 7.7 Settings
See §19.

### 7.8 Pause / Victory / Game Over
One modal (`modal-state`) re-used for three situations:

- **Paused** — Resume, Let AI Pilot Play / Stop AI Pilot, Settings & Controls, Restart Level, World Map, Main Menu.
- **Victory** — Next Level, Replay Level, (if AI is on) Auto-Continue or Stop Watching, World Map, Main Menu. Shows score, star coins and run time.
- **Game Over** — Try Again, (if AI is on) automatic retry or cancel, World Map, Main Menu.

The game also pauses itself when the browser tab becomes hidden, and resumes only when you press Resume.

## 8. Campaign structure: worlds, levels, bosses

Each world has 4 stages. The 4th is a boss arena. Level layouts are **deterministic** — a seeded generator produces the identical stage every time you play it, so best times are comparable.

| # | World | Theme | Stages |
| --- | --- | --- | --- |
| 1 | **Wacky Meadow** | Bright sky, green hills, friendly onboarding | 1-1 Turnip Meadow · 1-2 Pipe Dreams · 1-3 Bouncy Hills · 1-4 King Turnip's Garden |
| 2 | **Cheese Caverns** | Indigo cave, gold ground, sparkles | 2-1 Cheddar Tunnel · 2-2 Glowing Bricks · 2-3 Springy Vault · 2-4 Baron Quack's Lair |
| 3 | **Snow-Cone Peaks** | Ice, snow particles, slippery ground | 3-1 Frosty Footsteps · 3-2 Icicle Slide · 3-3 Snowball Alley · 3-4 Sir Frosty's Igloo |
| 4 | **Spicy Lava Kitchen** | Red sky, embers, lava replaces gaps | 4-1 Chili Corridors · 4-2 Sizzling Steps · 4-3 Meatball Bridges · 4-4 Chef Lava-Pot's Kitchen |
| 5 | **Sky-High Fortress** | Purple/gold sky, clouds, hardest platforming | 5-1 Cloud Hopping · 5-2 Windy Battlements · 5-3 Golden Gauntlet · 5-4 Chaos Broccoli's Throne |

**Level shape**
- Normal stages: 98–150 tiles long depending on world and stage, 15 tiles tall, 300-second limit.
- Boss stages: a fixed 68-tile arena with a 240-second limit, supply blocks, two springs, three star coins, a 1-UP block, and a full-height brick wall at the right edge so the boss cannot be jumped over (prevents a soft-lock).
- Every normal level contains 3 Golden Star-Coins, pipes, bricks and a stair-block + flagpole finish. Most stages add a checkpoint near the middle, a 1-UP block and moving platforms over wide chasms.
- World 3 ground uses ice friction (slippery). World 4 gaps become lava. Later worlds add tougher enemy mixes and faster moving platforms.

**Bosses**

| Boss | World | HP | Quip | Projectile behaviour |
| --- | --- | --- | --- | --- |
| King Grump-Turnip | 1 | 5 | "GET OFF MY LAWN!" | Single slow purple ball, 1 bounce |
| Baron Von Quack | 2 | 7 | "QUACK ATTACK!" | Single yellow ball |
| Sir Frosty-Sneeze | 3 | 9 | "ACHOO! SNOWBALL!" | Low-gravity snowball |
| Grand Chef Lava-Pot | 4 | 11 | "EXTRA SPICY MEATBALL!" | Bounces 3 times |
| Emperor Chaos-Broccoli | 5 | 13 | "EAT YOUR GREENS!" | Volley of 3 green balls |

All bosses pace inside the arena, jump-charge at you, summon a minion when fewer than 3 minions remain, and take damage from stomps, Ground-Pounds (2), fireballs (1) and the Disco Star. Defeating one awards **2000 points**, clears all projectiles and finishes the stage.

## 9. Tiles, blocks, items & power-ups

| Tile / item | Look | Effect |
| --- | --- | --- |
| Ground | Grass / ice / gold / lava crust | Solid platform |
| Ice | Pale blue | Solid but very slippery |
| Brick | Coloured brick | Big Muhib smashes it by bumping from below; Ground-Pound smashes it from above; Small Muhib just gets "BONK" |
| `?` block | Question block | One coin (+100 score) and becomes a used block |
| `P` block | Power block | Super Samosa if Small, otherwise Spicy Chili (72%) or Disco Star (28%) |
| `H` block | Green 1-UP block | Releases a 1-UP heart |
| Pipe | Green pipe | Solid obstacle, wall-jumpable |
| Spring | Red coil | Huge automatic bounce |
| Coin | Gold coin | +1 bank coin, +50 score |
| Golden Star-Coin | Star | +500 score, +5 coins, counts toward the stage's 3 |
| Checkpoint | Blue flag | Saves your respawn point; turns grey once used |
| Lava | Bubbling orange | Instant life loss |
| Flagpole | Flag | Ends the stage; higher grab = bigger bonus |
| Moving platform | Amber bar | Carries you across wide gaps |

**Collectible power-ups**

| Item | Source | Effect |
| --- | --- | --- |
| Super Samosa | `P` block while Small | Grow to Big Muhib |
| Spicy Chili | `P` block while Big | Spicy form + fireballs |
| Disco Star | Rare `P` block, or Studio | ~7 s invincibility and speed |
| 1-UP Heart | `H` block | +1 life |
| 100 run coins | Automatic | +1 life (the counter resets by 100) |
| 5-enemy combo | Automatic | +1 life |

## 10. Enemies

| Enemy | Behaviour | How to beat it |
| --- | --- | --- |
| **Grumpy Turnip** | Walks, turns at walls and ledges | Stomp, fireball, Ground-Pound, block bump, sliding shell, Disco Star |
| **Snooty Duck-Shell** | Walks; tucks into a shell when stomped | Stomp once → shell; stomp or touch the shell → it slides at 7.8 and bowls over every enemy it hits |
| **Frog-Boing** | Hops on a timer | Stomp or fireball — but mind the arc |
| **Chompy Broccoli** | Hovers up and down beside pipes; **cannot be stomped** | Spicy Fireball, Disco Star or a kicked shell — or simply jump over it |
| **Pigeon** | Flies in a sine wave, turns at level edges | Fireball, Disco Star, or time your jump |
| **Boss** | See §8 | Stomp (1), Ground-Pound (2), fireball (1), Star |

Defeating enemies builds a **combo**: each consecutive stomp without touching the ground is worth 100 × combo, and a 5× combo grants an extra life.

## 11. Scoring, coins & the economy

| Source | Points / coins |
| --- | --- |
| Coin | +50 score, +1 bank coin |
| Golden Star-Coin | +500 score, +5 bank coins |
| `?` block | +100 score, +1 coin |
| Stomp | 100 × combo |
| Shell strike / bump KO / Ground-Pound pancake | 200 / 200 / 250 |
| Fireball roast | 200 |
| Block bump KO | 200 |
| Power-up pickup | 300 |
| Boss hit / boss defeat | 2000 on defeat |
| Flagpole | 100+ based on grab height |
| Stage clear | 1000 + (remaining seconds × 10) |
| Chaos difficulty | All score gains × 1.5 |

**Coins** are permanent and global (the "bank"). Run coins reset with each new run and award a 1-UP every 100. Coins buy costumes, nothing else — there are no pay-to-win items, no ads and no real money.

**Lives:** Casual 7 · Classic 5 · Chaos 3, +2 with the Snack Pack upgrade; 99 while the secret cheat is active. Losing all lives shows Game Over; in Endless it also records your score on the leaderboard.

**Time:** the stage timer drops one unit per second. At zero you lose a life (the AI instead banks 60 extra seconds). The stopwatch is separate and is used for best times and speedrunning.

## 12. Daily bonus & daily missions

- **Daily bonus:** +25 coins, once per calendar day (local date). The button disables itself and reads "Claimed" until tomorrow.
- **Daily missions:** three fixed challenges with a daily reset:
  1. **Coin Collector** — collect 25 coins → +35 coins.
  2. **Goofy Stomper** — defeat 10 enemies by any method → +40 coins.
  3. **Stage Finisher** — clear 2 levels or Endless stages → +60 coins.
- Progress auto-updates as you play and is stored per date. When a mission is complete a toast appears; the Missions tab shows a red badge with the number of unclaimed rewards. Claiming adds the coins instantly.
- Missions that were not claimed before midnight are replaced by a fresh set the next day.

## 13. The Wardrobe (shop) & the 68 costumes

The shop is **100% cosmetic**: costumes change how Muhib looks (hat, hair, face, clothes, cape, wings, aura, trail) and never change speed, jump height, health or damage.

- Header shows your coin balance, `68 costumes`, and `owned / 68`.
- Filters: **All (68) · Common · Rare · Epic · Legendary · Mythic · Owned · Locked**, each with a live count.
- Cards are sorted by rarity then price, with an animated character preview, a rarity badge, a description and a price or "Unlocked".
- Actions: **Buy** (deducts coins, equips immediately, unlocks the "Style Icon" trophy) or **Equip Costume** for owned ones. The equipped card shows a ribbon and the button reads "Wearing It".
- Not enough coins? A toast tells you exactly how many more you need.

| Rarity | Count | Price range | Character |
| --- | --- | --- | --- |
| Common | 10 | 0 – 120 | Classic Muhib, Pajama, Beanie, Sprout, Chef, Farmer, Graduate, Painter, Fisher, Daydreamer |
| Rare | 20 | 150 – 320 | Ninja, Disco, Cowboy, Pirate, Viking, Knight, Samurai, Safari, Snow Day, Bunny, Kitty, Party, Propeller, Tin Robot, Space Sprout, Deep Diver, Turbo Racer, Busy Bee, Punk, Zen |
| Epic | 20 | 380 – 620 | King, Wizard, Witch, Santa, Jester, Gladiator, Pharaoh, Valkyrie, Cyber Runner, Boo, Pumpkin King, Funky Fungus, Banana Peel, Dino, Shark, Astro, Mummy, Giggle, Tribal Chief, Star Idol |
| Legendary | 10 | 1100 – 1600 | Emperor, Archmage, Dragonlord, Frost King, Thunder, Sun King, Moon Walker, Void Walker, Phoenix, Mecha |
| Mythic | 8 | 2200 – 4000 | Celestial, Chaos Incarnate, Galaxy, Gilded Legend, Rainbow Road, Titan, Cosmic Voyager, Supreme Muhib |

Total to own everything: **68 costumes, 51,900 coins** (Classic is free). The daily bonus, missions and normal play are the intended way to earn them.

## 14. Upgrades

Four permanent upgrades exist in the game's data and are applied by the engine:

| Upgrade | Cost | Effect |
| --- | --- | --- |
| Snack Pack (+2 Lives) | 60 | +2 starting lives in every stage |
| Coin Magnet | 90 | Coins are pulled from 90 px (instead of 32) |
| Bouncy Sneakers | 120 | +8% jump velocity |
| Super Samosa Start | 160 | Start every stage as Big Muhib |

**Important:** the current UI does not contain an upgrade shop — these four are unlocked together by the hidden easter egg (§29). They are documented here because their effects are live, and because the catalog is ready for a future shop screen.

## 15. Achievements, career stats & leaderboard

**Career stats** (lifetime, saved in the profile and shown on the Ranks screen):
- Foes stomped (total kills)
- Bosses KO'd
- Best combo
- Best Endless streak

Total coins earned is also stored in the profile, but it is not displayed on the Ranks screen.

**15 achievements**

| Achievement | Requirement |
| --- | --- |
| Turnip Squisher | Stomp your first enemy |
| Pancake Maker | KO an enemy with a Ground-Pound shockwave |
| Surprise Uppercut | KO an enemy by bumping a block from below |
| Flagpole Hero | Complete level 1-1 |
| Pocket Jingle | Hold 100+ coins in the bank |
| Star Hunter | Collect 10 Golden Star-Coins across levels |
| Spicy Chef | Roast an enemy with a fireball |
| Bowling Champ | KO an enemy with a kicked Duck-Shell |
| Bouncy Chain | Stomp 3 enemies without touching the ground |
| Turnip Tamer | Defeat King Grump-Turnip (1-4) |
| Brain Freeze | Defeat Sir Frosty-Sneeze (3-4) |
| Chaos Conqueror | Defeat Emperor Chaos-Broccoli (5-4) |
| Style Icon | Unlock any new costume |
| Level Architect | Save a custom level |
| Chaos Runner | Score 500+ in Endless Chaos |

Each unlock shows a toast with a trophy icon and plays a chime. The Ranks screen lists all 15 with a lock icon and 55% opacity until earned.

**Leaderboard** — a local top-20 table (#, player, mode/level, score, time, date). An entry is written when you complete a story level, when an Endless run ends (Game Over or leaving to the menu), and only if the score is above zero. Each new entry is a new row; the table is re-sorted by score and trimmed to 20.

## 16. Endless Chaos mode

- Starts from the **Endless** button on the Title Hub.
- Each stage is randomly generated (no two runs are identical) with a repeating world theme, and gets longer with every streak: `190 + min(80, streak × 15)` tiles.
- 360-second limit, no boss, always a flagpole at the end.
- Clearing a stage keeps your **score, lives and elapsed time**, adds +1000 plus the time bonus, opens the next stage automatically after 1.4 s, and increases enemy speed slightly.
- Game Over records the run on the leaderboard as `Endless (Stage n)` and can unlock **Chaos Runner** at 500+ points.
- Leaving mid-run to the menu also records the score, so a good run is never lost.

## 17. AI Pilot & Spectate mode

The AI Pilot is a deterministic, rule-based expert that plays the real game through the same inputs a human uses — it is not a video or a scripted demo.

**Activate it**
- **Spectate AI** on the Title Hub (plays your next campaign stage).
- The **AI** button in the HUD, or **`I`**, while playing or paused.
- **Let AI Pilot Play** in the pause menu.

**Turn it off**
- Press any movement/jump/fire key or touch a control — control returns instantly.
- Press **`I`** or the AI button again.
- Choose "Stop AI Pilot (Take Control)" in the pause menu.

**What it does**
- Scans terrain ahead for pits, lava, walls and moving platforms; jumps gaps, waits at the edge for a platform, docks onto it and hops off at the far side.
- Approaches, stomps or fireballs enemies according to type (never tries to stomp broccoli), dodges sliding shells and incoming projectiles.
- Duel bosses at range with fireballs, then closes in for a stomp.
- Detours to grab power-ups, star coins, coins and prize blocks when it is safe.
- Displays its live intent in the AI panel: `STAGE MAPPED`, `GAP JUMP`, `BOARD PLATFORM`, `STOMP TRAP`, `RANGED ROAST`, `BOSS DUEL`, `PROJECTILE DODGE`, `GRAB LOOT`, `UNSTICKING`, and more.

**Guarantees**
- **Perfect Guard:** any lethal contact is converted into a parry — enemies are defeated, boss HP is damaged and the hero is knocked upward. The AI effectively cannot be hurt.
- **Recovery:** falling into a pit or lava teleports Muhib to the nearest safe ledge with temporary invulnerability, without losing a life.
- **Time banking:** when the timer would hit zero, it is reset to 60 seconds instead of a life being lost.
- **Anti-stuck:** if progress stalls, it backs up, re-approaches, then "phase vaults" to a safe tile.
- **Loot magnet:** nearby power-ups drift into its hands, and its coin/star pickup radius is larger.

**Auto modes**
- In Spectate mode, finishing a stage shows "AI: Auto-Continuing…" and starts the next one after 2.6 s (cancel any time).
- On Game Over the AI retries the stage automatically after 3 s (cancel any time).
- At level 5-4 it reports "AI Run Complete — Stop Watching" because the campaign is finished.

**Fairness notes:** AI-assisted runs still record scores, stars and progress, and are listed on the local leaderboard under the same player name. The AI does not unlock achievements except those it genuinely performs. It is a showcase/accessibility feature, not a separate game mode.

## 18. Level Studio

Open it from the Title Hub (**Studio**) or the World Map's **Custom** tab.

**Layout**
- **Level Name** (32 chars) and **Theme** (Wacky Meadow, Cheese Caverns, Snow-Cone Peaks, Spicy Lava Kitchen, Sky-High Fortress).
- **Load Preset:** Flat Ground, Obstacle Course, Sky Islands.
- **Undo** (up to 30 steps), **Play Test**, **Save to DB**, **Reset**.
- **Palette:** Ground, Ice, Brick, ?-Coin, Power-Up, 1-UP, Pipe Top, Pipe, Spring, Coin, Star, Checkpoint, Lava, Turnip, Duck, Frog, Broccoli, Pigeon, Goal Flag, Eraser.
- **Canvas:** a 60 × 15 grid; paint by tapping or dragging. The whole board is one screen — no scrolling needed.
- **Status line:** whether a goal flag exists, how many enemies are placed, how many undo steps remain.
- **Saved Custom Levels:** cards with **Play**, **Edit**, **Del**.
- **Export Stage JSON** / **Import Stage**.

**How to build a level**
1. Pick a preset (or paint from scratch) and choose a theme.
2. Paint ground first, then gaps, platforms and hazards.
3. Place a **Goal Flag** (if you forget, one is added automatically at the end when you press Play).
4. Add enemies and power-ups, keeping a fair difficulty curve.
5. **Play Test** — starts the stage as a real run: score and lives reset to the normal start, bank coins are kept, and completing it counts as a normal level.
6. **Save to DB** — stores it under a unique id, unlocks *Level Architect*, and lists it in the Custom tab of the World Map.
7. **Export** to share the `.json`, or **Import** a level file (validated: it must be 15 rows × 60 columns).

**Notes:** custom levels are 300 s, no boss, and use the theme's visuals and physics (ice/lava included). Editing a saved level and saving again overwrites the same entry. Deleting is immediate and permanent (there is no trash can).

## 19. Settings reference

| Setting | Options / default | What it changes |
| --- | --- | --- |
| **Player Callsign** | Text, default "Muhib Ullah" | Name on the leaderboard, hub and "GO <NAME>!" popup |
| **Fullscreen Display** | Button | Enter/exit true fullscreen; an explanatory toast appears if the browser blocks it |
| **Difficulty** | Casual / **Classic** / Chaos | Lives (7/5/3), enemy speed (0.85×/1×/1.28×), score multiplier (1×/1×/1.5×) |
| **Auto-Run Forward** | OFF | Muhib runs right on his own; hold Left to brake. Also on the HUD as **Auto** |
| **Auto-Fire** | OFF | Fires automatically every 26 frames while Spicy |
| **Double-Jump Assist** | OFF | One extra mid-air jump |
| **Game Speed** | 0.75× / **1×** / 1.25× | Physics speed multiplier — slower practice or turbo runs |
| **Sound Effects** | Volume slider (75) + ON/OFF | Master SFX volume and mute; no music exists |
| **Mobile Haptic Vibration** | ON | Short vibration on jump, stomp, slam, purchase |
| **On-Screen Touch Controls** | **AUTO** / ON / OFF | AUTO shows the pad on touch devices or narrow windows |
| **Left-Handed Layout** | OFF | Swaps the D-pad and action buttons |
| **Touch Button Size** | Compact / **Medium** / Large | Virtual controller dimensions |
| **Touch Opacity** | Slider 30–100 (95) | Transparency of the virtual controller |
| **Screen Shake** | ON | Camera shake on pounds, smashes and boss hits |
| **Show Progress Bar & Speedrun Clock** | ON | Hides those two HUD extras for a clean view |
| **Unlock All 20 Levels** | OFF | Sandbox: every level is playable immediately |
| **Telemetry & Hitbox Overlay** | OFF | FPS, scale, position, velocity and hitboxes for debugging |
| **IndexedDB Inspector** | Read-only + buttons | Shows engine, database name/version and how many levels, trophies, ranks, custom stages and mission days are stored, plus Export / Import / Reset |

Every setting is saved immediately to the profile and restored on the next launch.

## 20. Save data, backup & reset

**Where it lives:** a browser database named `SuperMuhibBrosDB` (version 2) with six stores:

| Store | Key | Contents |
| --- | --- | --- |
| `profiles` | `main` | Callsign, coins, equipped/unlocked costumes, upgrades, daily-bonus date, career stats, all settings |
| `levelProgress` | `levelId` | Unlocked / completed, best score, best time, star count |
| `achievements` | achievement id | Unlock timestamp |
| `leaderboard` | auto id | Player, mode, score, time, date (top 20 kept) |
| `customLevels` | level id | Compiled grid, enemies, theme, name |
| `missions` | date key | The three missions, progress and claimed flags |

If the browser has no database support (or it is blocked), the game automatically switches to an **in-memory fallback** and the hub's "Save Engine" stat reads `Memory` — everything works for that session but will not survive a reload.

**Backup:** Settings → **Export Save JSON** downloads a file containing the export date, schema version, game/author/dedication and all six stores.

**Restore:** **Import Save JSON** validates the file (it must contain a `profiles` array), wipes the current data and writes the backup, then reloads the title screen. Invalid files show "Invalid save JSON file."

**Reset:** **Reset All Save Data** shows an inline confirmation bar first; "Yes, Wipe" clears every store and returns the game to a first-launch state (Classic costume, 0 coins, level 1-1 only). This cannot be undone — export a backup first.

**What is NOT saved:** mid-level position, active power-up, current combo, in-flight inputs. Closing the game during a level loses that attempt, but coins already collected remain in the bank, and level completion is saved at the moment the flagpole sequence finishes.

## 21. Audio & haptics

- Sound is generated live with the Web Audio API (oscillators + gain envelopes) — there are **no audio files and no background music**.
- 22 effects: jump, wall-jump, spring, ground-pound, land, coin, star coin, 1-UP, stomp, shell kick, brick smash, power-up, fireball, hurt, boss hit, boss intro, low-time warning, checkpoint, flagpole, victory fanfare, purchase and UI click.
- Volume is a 0–100 master slider; the toggle mutes everything. Both are saved.
- Haptics use the phone's vibration motor (supported browsers only): 8–12 ms on jumps and coins, 14–18 ms on stomps and springs, 28–50 ms on slams, hits and purchases.
- Audio starts on your first interaction (browser autoplay policy); the Electron build pre-authorises it.

## 22. PWA & offline mode

- `manifest.json`: standalone display, theme `#0f172a`, background `#0b1120`, any orientation, 8 icons (72–512 px), start URL `index.html`.
- `pwa-register.js` asks `version.json` for a build stamp, registers `sw.js` with that version, auto-activates waiting updates (`SKIP_WAITING`) and reloads the page once the new worker takes control.
- `sw.js` uses **Workbox 7** from a CDN: precaches the app shell, icons, manifest and offline page; uses *stale-while-revalidate* for scripts/styles and *cache-first* (60 images, 30 days) for images; falls back to `offline.html` for navigation failures.
- Because the worker comes from a CDN, the **first** load needs internet. After that the game runs fully offline.
- The Android and Windows builds deliberately strip the service-worker tag, because everything is already bundled on the device and no CDN is reachable offline.

## 23. Android app (APK)

- Native shell: a single `MainActivity` hosting a `WebView` over `WebViewAssetLoader` on the secure origin `https://appassets.androidplatform.net/assets/index.html` — so canvas, audio and local storage behave exactly like in a browser.
- **No `INTERNET` permission** is declared: the game cannot phone home, and it plays in airplane mode.
- Immersive full-screen mode (status/navigation bars hidden, swipe to reveal), screen kept awake, transparent system bars, cut-out support, no scrollbars, no zoom, no long-press menus.
- Handles rotation without restarting (`configChanges` includes orientation, screen size, density, font scale), `fullSensor` orientation, `singleTask` launch mode.
- The hardware **Back** button opens the pause menu inside a level, and exits the app from the title screen.
- Audio playback is allowed without a gesture (`setMediaPlaybackRequiresUserGesture(false)`).
- `minSdk 24` (Android 7.0), `targetSdk/compileSdk 34`, Java 17, `namespace com.yasinullah.supermuhibbros`.
- Release builds are signed with a **committed project-local key** so every update installs over the previous version and keeps saved progress. The passwords can be overridden by `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` environment variables.

## 24. Windows app (portable EXE)

- Electron 31.7.7 + electron-builder 25.1.8, output `SuperMuhibBros-v<version>-portable.exe`, x64, `requestExecutionLevel: user` (no admin rights), single-instance lock.
- Loads the bundled `www/index.html` from disk with `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true` — the page gets no Node.js access.
- Opens at 1280×720 (minimum 640×400), starts full screen, hides the menu bar, denies all new windows and any navigation outside `file://`.
- **F11** / **Alt+Enter** toggles full screen; **F12** toggles DevTools; background throttling is disabled so the game keeps full speed when unfocused.
- Autoplay policy is relaxed so the first sound is never blocked.
- Portable means no installer, no registry entries, no leftovers: delete the `.exe` to uninstall.

## 25. Automated builds & releases

`.github/workflows/build-release.yml` runs on every push to `main` and manually:

1. **Version job** — `version = 1.0.<run number>`, `versionCode = 10000 + run number`.
2. **Android job** — Java 17, Android SDK 34 + build-tools 34, Node 20, Gradle 8.9, stages assets with `packaging/prepare-web.mjs`, builds `assembleRelease`, renames to `SuperMuhibBros-v<version>.apk`.
3. **Windows job** — Node 20, stages `packaging/desktop/www`, `npm install`, sets the package version, runs `electron-builder --win portable`.
4. **Release job** — downloads both artifacts, generates release notes from the commit log via `packaging/release-notes.mjs` (install steps, controls, sizes, build table), then creates or updates the GitHub Release `v<version>` and marks it latest.

`prepare-web.mjs` also removes the PWA registration tag and injects `<meta name="app-version">`, and writes a `build-info.json` (`{version, builtAt}`) next to the staged files.

## 26. Project structure

```
.
├── index.html                     # The entire game: markup, CSS, engine, UI, saves
├── manifest.json                  # PWA manifest (name, icons, colours, standalone)
├── sw.js                          # Workbox service worker (auto-generated)
├── pwa-register.js                # Versioned service-worker registration (auto-generated)
├── offline.html                   # Offline fallback page
├── version.json                   # Build stamp used to bust the SW cache
├── icon-72…512.png, favicon.ico   # PWA / app icons
├── build pwa … .pyw               # Local PWA builder (icons, manifest, SW, injects tags)
├── packaging/
│   ├── prepare-web.mjs            # Stages files for APK/EXE, strips the SW tag
│   ├── release-notes.mjs          # Generates GitHub release notes
│   ├── android/                   # Gradle project + WebView shell + signing key
│   │   ├── app/src/main/java/com/yasinullah/supermuhibbros/MainActivity.java
│   │   ├── app/src/main/assets/www/   (generated)
│   │   ├── app/src/main/AndroidManifest.xml
│   │   ├── app/build.gradle
│   │   └── release-key.jks
│   └── desktop/                   # Electron project
│       ├── main.js
│       ├── package.json
│       └── www/                   (generated)
└── .github/workflows/build-release.yml
```

`index.html` is organised into clearly commented modules:

1. SVG icon registry (no emoji glyphs in the UI)
2. Procedural Web Audio SFX engine
3. IndexedDB save manager (v2, six stores, memory fallback, export/import)
4. Catalogs — worlds, skins, upgrades, achievements, missions
5. Level architect (seeded 20-level campaign + boss arenas + endless generator)
6. Application state, missions and save controller
7. Game engine (input, AI pilot, physics, items, enemies, bosses, flag sequence)
8. Canvas renderer (backgrounds, tiles, items, enemies, the full vector character rig)
9. UI renderers (HUD, world map, missions, guide, shop, trophies, settings, state modal)
10. Level Studio (tools, templates, compile, import/export)
11. Event wiring, pointer controls, canvas resizing and the fixed-step main loop

## 27. Local development

No framework, bundler or dependency is required for the web version.

```bash
# Option A — simplest
# Just open index.html (everything works except the PWA/service worker)

# Option B — recommended (service worker + install prompt work)
python -m http.server 8000
# then open http://localhost:8000
```

```bash
# Rebuild the PWA assets (icons, manifest, sw.js, version stamp, HTML tags)
# Requires Python 3 with Pillow and beautifulsoup4, and a logo.png at the path in the script.
python "build pwa make html app offline and installable yasin best working re-run this for updates best for html only.pyw"
```

```bash
# Stage the web files for the native shells
node packaging/prepare-web.mjs packaging/android/app/src/main/assets/www packaging/desktop/www

# Android release APK (needs JDK 17 + Android SDK 34)
cd packaging/android && gradle assembleRelease

# Windows portable EXE
cd packaging/desktop && npm install && npx electron-builder --win portable
```

A debug/automation hook is exposed on `window.SuperMuhib` (`Game`, `AI`, `AppState`, `SKINS`, `RARITY`, `Input`, `startLevel`, `buildCampaignLevel`, `buildEndlessLevel`, `setAIPilot`).

## 28. Data model & profile anatomy

The default profile is:

```js
{
  id: 'main',
  playerName: 'Muhib Ullah',
  bankCoins: 0,
  cheatUnlimited: false,
  equippedSkin: 'classic',
  unlockedSkins: ['classic'],
  upgrades: {},
  lastDailyBonus: '',
  career: { totalKills, totalCoins, bossesDefeated, bestCombo, bestEndlessStreak },
  settings: {
    difficulty, autoRun, autoFire, doubleJump, gameSpeed,
    sfxEnabled, sfxVolume, hapticsEnabled,
    touchMode, leftHanded, touchSize, touchOpacity,
    screenShake, hudExtras, unlockAll, debugOverlay
  }
}
```

- Loading merges the stored profile **over** the defaults, so a new setting never ends up `undefined` for an existing player.
- `levelProgress` entries are `{ levelId, unlocked, completed, bestScore, bestTimeMs, stars }`, with `1-1` created on first launch.
- Missions are keyed by local date (`YYYY-MM-DD`); a new day creates a fresh set and leaves older sets in the database.
- The export includes `exportedAt`, `schemaVersion`, `game`, `author`, `dedicatedTo` for traceability.

## 29. Security, privacy & fairness

- **No accounts, no tracking, no analytics, no ads, no network calls** in the game itself (only the PWA's Workbox CDN and `version.json` fetch).
- All data stays on the device. Nothing is uploaded.
- User-supplied text (callsign, level names) is HTML-escaped before being shown, preventing markup injection.
- Save import is validated before touching the database; a malformed file is rejected with a toast.
- The Android build requests **no permissions** at all (no internet, no storage, no location).
- The Electron build is sandboxed (`contextIsolation`, no Node integration) and cannot open external windows.
- Progress is editable through the browser's developer tools by design — this is a family game, not a competitive service; the leaderboard is local only.
- **Hidden easter egg:** press and hold **Play Adventure** for 10 seconds. A faint gold glow and a tiny ember appear while charging; on release it unlocks **∞ coins (999,999)**, **all 20 levels**, **all 68 costumes**, **all four upgrades**, sets starting lives to 99 and turns the coin counter into `∞`. It is not documented in the game UI.

## 30. Accessibility, responsiveness & performance

- Mobile-first layout with safe-area insets for notches and rounded corners; the whole vertical playfield is always visible.
- Canvas scales with device pixel ratio; the camera computes a scale between 0.48× and 1.8× so phones, tablets, laptops and TVs all work.
- HUD collapses gracefully: minor pills hide on very small screens (`hud-hide-xs`), the boss bar and progress strip resize with the viewport.
- Touch controls are multi-pointer safe, repositionable (3 sizes, 30–100% opacity, left-handed mode) and can be forced on/off.
- Keyboard equivalents exist for every action; gamepads work with no setup.
- Reduced visual clutter options: screen shake off, HUD extras off.
- Simple, high-contrast UI with text labels next to icons; toasts confirm every important action.
- Fixed 60 Hz physics with an accumulator capped at 4 steps per frame, so slow devices do not "teleport"; the renderer only draws tiles inside the viewport; a live FPS counter is available in telemetry mode.
- Asset-free rendering (vectors + gradients) keeps the whole game at ~356 KB and makes it load instantly.

## 31. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| No sound | Browser autoplay policy, muted tab, or SFX off | Tap the page once, unmute the tab, check SFX toggle/volume |
| Fullscreen does nothing | Browser/embedded view restriction | Open in a normal tab or use the installed PWA/EXE |
| Progress disappeared | Private/incognito mode, cleared site data, different browser/profile | Use a normal window; restore an exported save file |
| "Save Engine: Memory" | IndexedDB unavailable or blocked | Allow site data, leave private mode |
| Touch buttons missing | Touch mode OFF or a non-touch window wider than 820 px | Settings → On-Screen Touch Controls → ON |
| Game feels too fast/slow | Game Speed 1.25× / 0.75× | Settings → Game Speed |
| Too hard / too easy | Difficulty + assists | Casual difficulty, Double-Jump Assist, Auto-Run/Auto-Fire |
| Stuck on a level | Dead end or a missed jump | `R` restarts the run; AI Pilot can clear it |
| PWA won't install | Opened from `file://` or already installed | Serve over http(s); check the browser's install menu |
| Android update won't install | Different signing key or low storage | Install the APK from the same release channel; free space |
| Custom level won't import | Wrong size or malformed JSON | Must be 15 rows × 60 columns from Export Stage JSON |
| Progress on two devices differs | Saves are per device | Export/Import the save JSON to move progress |

## 32. Credits

**Super Muhib Bros.** — created, designed and built by **Yasin Ullah** (Bannu Software Solutions).
Dedicated to **Muhib Ullah**.
📱 WhatsApp: **0336-1593533**

Third-party runtime pieces: Workbox 7 (service worker toolkit, loaded from Google's CDN) for the PWA only; Electron and electron-builder for the Windows build; AndroidX WebKit for the APK. All game art, level design, audio synthesis and UI are original and self-contained.

---

# Part 2 — اردو (Urdu)

## اردو 1 — یہ ایپ کیا ہے

**سپر محب برادرز** ایک مکمل ویڈیو گیم ہے جس میں آپ دائیں طرف بھاگتے ہیں، مزاحیہ دشمنوں پر چھلانگ لگا کر اُنہیں ہراتے ہیں، اینٹیں توڑتے ہیں، سکے اور سنہری ستارے جمع کرتے ہیں، جھنڈے تک پہنچتے ہیں اور ہر دنیا کے آخر میں ایک باس سے لڑتے ہیں۔

- گیم کا سارا فن، لیول، آواز اور مینو کوڈ سے خود بنتا ہے — کوئی تصویر ڈاؤن لوڈ نہیں ہوتی، کوئی سرور نہیں، کوئی لاگ اِن نہیں۔
- 20 لیول، 5 دنیادیں، 5 باس، 68 کپڑے، 15 اعزازات اور روزانہ 3 مشن۔
- ترقی (سکے، لیول، کپڑے) اسی آلے پر محفوظ رہتی ہے۔
- انٹرنیٹ کے بغیر چلتی ہے (ایک بار کھل جانے کے بعد)۔
- موبائل، کمپیوٹر اور براؤزر — تینوں پر چلتی ہے۔

| بات | تفصیل |
| --- | --- |
| نام | سپر محب برادرز |
| بنانے والے | یاسین اللہ |
| نذر | محب اللہ کے نام |
| طرز | دائیں طرف بھاگنے والا چھلانگ کا کھیل |
| لیول | 20 (5 دنیادیں × 4) |
| باس | 5 |
| کپڑے | 68 (صرف شکل بدلتے ہیں) |
| اعزازات | 15 |
| روزانہ مشن | 3 |
| موڈ | مہم، لامتناہی، لیول اسٹوڈیو، اے آئی تماشا |
| انٹرنیٹ | ضروری نہیں |

## اردو 2 — ایک نظر میں سب کچھ

- **مرکزی صفحہ**: ہیرو کی تصویر، کھلاڑی کا نام، اگلا لیول، سکوں اور ستاروں کی گنتی، روزانہ تحفہ اور چار بڑے بٹن (کھیلیں، لامتناہی، اسٹوڈیو، تماشا)۔
- **دنیا کا نقشہ**: 5 دنیادیں + اپنے بنائے لیول؛ ہر لیول پر ستارے، بہترین سکور اور بہترین وقت۔
- **ہیرو کی چالیں**: بھاگنا، اونچی چھلانگ، دیوار سے چھلانگ، بیٹھنا، ہوا میں زور سے نیچے آنا (زمین دھماکہ)، آگ کے گولے پھینکنا۔
- **طاقتیں**: چھوٹا محب، بڑا محب (سموسہ)، تیز مرچ (آگ)، ڈسکو ستارہ (ناقابلِ شکست)۔
- **5 دشمن**: شلجم، بطخ، مینڈک، بروکلی، کبوتر — ہر ایک کو ہرانے کا اپنا طریقہ۔
- **5 باس**: ہر دنیا کے آخر میں، اپنی جان اور اپنے حملے۔
- **لامتناہی موڈ**: کبھی ختم نہ ہونے والے لیول، سکور اور زندگیاں ساتھ چلتی ہیں۔
- **اے آئی پائلٹ**: ایک ماہر مددگار جو آپ کے لیے لیول مکمل کر دیتا ہے (ہار نہیں سکتا)۔
- **اسٹوڈیو**: اپنا لیول بنائیں، آزمائیں، محفوظ کریں، دوست کو بھیجیں۔
- **روزانہ**: مفت 25 سکے اور 3 مشن۔
- **دکان**: 68 کپڑے، 5 درجے (عام سے اساطیری)۔
- **اعزازات، اعداد و شمار اور لیڈر بورڈ**۔
- **18 ترتیبات**: مشکل، رفتار، آواز، کمپن، ٹچ بٹن کا سائز، وغیرہ۔
- **محفوظ ریکارڈ**: خودکار محفوظ، بیک اپ فائل، واپس لوڈ، مکمل ری سیٹ۔
- **آف لائن**: انسٹال کرنے کے بعد بغیر انٹرنیٹ۔

## اردو 3 — شروعات کیسے کریں

1. `index.html` کھولیں (یا انسٹال شدہ ایپ/APK/EXE چلائیں)۔
2. **Play Adventure** دبائیں۔
3. بائیں/دائیں تیر یا **A / D** سے چلیں، **Space / W** سے چھلانگ لگائیں۔
4. **P** یا **Esc** سے کھیل روکیں۔
5. موبائل پر اسکرین کے بٹن خود آ جاتے ہیں: بائیں طرف چلنے کے تیر اور **Slam**، دائیں طرف **Fire** اور **Jump**۔

## اردو 4 — کنٹرول

| کام | کی بورڈ | موبائل |
| --- | --- | --- |
| بائیں / دائیں | ← → یا A / D | ◀ ▶ بٹن |
| چھلانگ (دبا کر رکھیں تو اونچی) | Space، ↑ یا W | Jump بٹن |
| بیٹھنا / ہوا میں زمین دھماکہ | ↓ یا S | Slam بٹن |
| آگ کا گولا | X، Shift یا F | Fire بٹن |
| کھیل روکنا | P یا Esc | Menu بٹن |
| لیول دوبارہ شروع | R | Menu میں Restart |
| اے آئی چالو/بند | I | HUD کا AI بٹن |

- **گیم پیڈ** (USB/بلوٹوتھ) خود پہچان لیا جاتا ہے: اسٹک/ڈی-پیڈ، A/B چھلانگ، X/Y آگ، Start روکنا۔
- **اینڈرائیڈ** میں موبائل کا بیک بٹن لیول کے اندر کھیل روک دیتا ہے اور مرکزی صفحے پر ایپ بند کرتا ہے۔

## اردو 5 — ہیرو کی چالیں

- **بھاگنا**: رفتار آہستہ آہستہ بڑھتی ہے؛ رُک کر مڑنے پر گرد اُڑتی ہے۔
- **چھلانگ**: بٹن دبا کر رکھنے سے زیادہ اونچی چھلانگ۔ کنارے سے گرنے کے فوراً بعد بھی چھلانگ ممکن ہے (کوئیوٹی ٹائم)، اور لینڈنگ سے پہلے دبایا بٹن خود کام کرتا ہے۔
- **دیوار سے چھلانگ**: دیوار سے ٹیک لگائیں تو گرنا سست ہوتا ہے، پھر چھلانگ سے اوپر چڑھیں۔
- **دوہری چھلانگ**: ترتیبات سے چالو کریں تو ہوا میں ایک اضافی چھلانگ۔
- **بیٹھنا**: صرف بڑے محب کے لیے؛ چھوٹا نہیں بیٹھ سکتا۔
- **زمین دھماکہ**: ہوا میں ↓ دبائیں — زور سے نیچے، اینٹ توڑتا ہے، قریبی دشمنوں کو کچل دیتا ہے، باس کو دو نقصان۔
- **آگ کا گولا**: تیز مرچ کی طاقت کے ساتھ؛ ایک وقت میں 4 گولے، 4 بار اُچھلتے ہیں۔
- **اسپرنگ**: سرخ اسپرنگ پر پاؤں رکھیں تو بہت اونچی چھلانگ۔
- **چلتی پلیٹ فارم**: چوڑی کھائیوں پر بنی ہوئی پلیٹ فارم خود چلتی ہے، اُس پر کھڑے رہیں۔

طاقتوں کی ترتیب: **تیز مرچ → بڑا → چھوٹا → زندگی ختم**۔ ہر چوٹ کے بعد تقریباً ڈیڑھ سیکنڈ کی حفاظت ملتی ہے۔

## اردو 6 — اسکرین پر معلومات (HUD)

- اوپر بائیں: لیول نمبر، زندگیاں، بینک کے سکے، اس لیول کے ستارے (x/3)، سکور، اور فعال طاقت (BIG / SPICY / STAR)۔
- اوپر دائیں: وقت (30 سے کم پر سرخ ہو کر دھڑکتا ہے)، اسٹاپ واچ، Auto (خود بھاگنا)، پوری اسکرین، آواز، دوبارہ شروع، AI اور Menu۔
- درمیان میں: لیول کی پیش رفت کی پٹی۔
- باس کے وقت: باس کا نام اور جان کی پٹی، اور داخل ہوتے وقت بڑا بینر۔
- اے آئی چلنے پر: ایک پینل جو بتاتا ہے اے آئی ابھی کیا کر رہا ہے۔

## اردو 7 — تمام اسکرینیں اور حصے

**مرکزی صفحہ**: ہیرو کی زندہ تصویر، نام، اگلا لیول، کلئیر شدہ لیول (x/20)، ستارے (x/60)، سکے، محفوظ کرنے کا نظام، روزانہ +25، اور نیچے 6 ٹیب: Play، Worlds، Shop، Missions، Ranks، Settings۔

**دنیا کا نقشہ**: ہر دنیا کا الگ ٹیب۔ لیول کارڈ پر نام، ستارے، بہترین سکور، بہترین وقت؛ بند لیول پر تالا؛ باس لیول پر تاج۔ آخری ٹیب **Custom** آپ کے بنائے لیول دکھاتا ہے۔

**فیلڈ گائیڈ**: ایک ہی اسکرین پر چالیں، طاقتیں، دشمن اور باس کی مختصر معلومات۔

**مشن**: تین روزانہ مشن، پیش رفت کی پٹی، انعام کا بٹن۔

**دکان**: 68 کپڑے، درجے کے مطابق چھاننے کے بٹن، خریدنا اور پہننا۔

**رینکس**: کیریئر کے اعداد، 15 اعزازات اور مقامی لیڈر بورڈ (بہترین 20)۔

**ترتیبات**: 18 آپشن (نیچے تفصیل)۔

**روکنے/جیتنے/ہارنے کی اسکرین**: ایک ہی خانہ تین حالتوں میں — Resume، اے آئی، ترتیبات، دوبارہ شروع، اگلا لیول، کوشش دوبارہ، نقشہ، مرکزی مینو۔

## اردو 8 — 20 لیول، 5 دنیادیں، 5 باس

| دنیا | نام | لیول |
| --- | --- | --- |
| 1 | واوی میڈو | ٹرنپ میڈو · پائپ ڈریمز · باؤنسی ہلز · کنگ ٹرنپ کا باغ |
| 2 | چیز غاریں | چیڈر ٹنل · چمکتی اینٹیں · اسپرنگی والٹ · بیرن کوَیک کا اڈہ |
| 3 | برفانی چوٹیاں | فراسٹی قدم · آئسیکل سلائیڈ · سنو بال گلی · سر فراسٹی کا گھر |
| 4 | تیز مرچ باورچی خانہ | چلی راہداری · چرچراتے قدم · میٹ بال پُل · شیف لاوا پاٹ کا باورچی خانہ |
| 5 | آسمانی قلعہ | بادل چھلانگ · ہوادار فصیل · سنہری میدان · کاوس بروکلی کا تخت |

- ہر دنیا کے چوتھے لیول میں باس ہے۔
- عام لیول 300 سیکنڈ، باس لیول 240 سیکنڈ۔
- ہر لیول میں 3 سنہری ستارے اور آخری جھنڈا۔ بیشتر لیول میں درمیان میں چیک پوائنٹ، 1-UP بلاک اور چلتی پلیٹ فارم بھی ہوتے ہیں۔
- لیول کا نقشہ ہر بار ایک جیسا رہتا ہے، اسی لیے بہترین وقت کا مقابلہ منصفانہ ہے۔

| باس | دنیا | جان | حملہ |
| --- | --- | --- | --- |
| کنگ گرمپ ٹرنپ | 1 | 5 | جامنی گولا |
| بیرن وون کوَیک | 2 | 7 | پیلا گولا |
| سر فراسٹی سنیزر | 3 | 9 | آہستہ گرنے والا برفانی گولا |
| شیف لاوا پاٹ | 4 | 11 | تین بار اُچھلنے والا گولا |
| ایمپرر کاوس بروکلی | 5 | 13 | ایک ساتھ تین گولے |

باس کو کچلنے، زمین دھماکے، آگ کے گولے یا ڈسکو ستارے سے ہرایا جا سکتا ہے۔ ہرانے پر 2000 پوائنٹ اور لیول مکمل۔

## اردو 9 — ٹائیل، بلاک، آئٹم اور طاقتیں

- **زمین / برف / پائپ**: ٹھوس سطح؛ برف پر پاؤں پھسلتا ہے۔
- **اینٹ**: بڑا محب نیچے سے مار کر توڑتا ہے، زمین دھماکہ اوپر سے توڑتا ہے۔
- **؟ بلاک**: ایک سکہ۔ **P بلاک**: سموسہ یا تیز مرچ یا (کبھی) ڈسکو ستارہ۔ **H بلاک**: ایک اضافی زندگی۔
- **سکہ**: 1 سکہ + 50 پوائنٹ۔ **سنہری ستارہ**: 500 پوائنٹ + 5 سکے۔
- **اسپرنگ**: بہت اونچی چھلانگ۔
- **چیک پوائنٹ**: مرنے کے بعد یہیں سے شروع؛ ایک بار استعمال پر سرمئی۔
- **لاوا**: چھوتے ہی زندگی ختم۔
- **جھنڈا**: لیول مکمل؛ جتنا اوپر پکڑیں اتنا زیادہ بونس۔
- **ڈسکو ستارہ**: تقریباً 7 سیکنڈ ناقابلِ شکست، تیز دوڑ، دشمن چھوتے ہی ختم۔

## اردو 10 — دشمن

| دشمن | حرکت | ہرانے کا طریقہ |
| --- | --- | --- |
| شلجم | چلتا ہے، دیوار/کنارے پر مڑتا ہے | کچلنا، آگ، زمین دھماکہ، نیچے سے بلاک مارنا |
| بطخ | چلتی ہے؛ کچلنے پر خول میں | پہلے کچلیں، پھر خول کو ٹھوکر دیں — چلتا خول قطار کے قطار دشمن گرا دیتا ہے |
| مینڈک | وقفے وقفے سے اُچھلتا ہے | کچلنا یا آگ |
| بروکلی | پائپ کے پاس اوپر نیچے ہوتا ہے | **کچلا نہیں جا سکتا** — آگ کا گولا یا ڈسکو ستارہ، یا اُسے چھلانگ سے بچ کر نکل جائیں |
| کبوتر | ہوا میں لہروں کی طرح اُڑتا ہے | آگ، ستارہ، یا وقت پر چھلانگ |
| باس | اپنی جان اور حملے | کچلنا (1)، دھماکہ (2)، آگ (1)، ستارہ |

مسلسل کچلنے سے **کومبو** بنتا ہے (100 × کومبو پوائنٹ) اور 5 کومبو پر ایک اضافی زندگی۔

## اردو 11 — سکور، سکے اور معیشت

- ہر سکہ 1 بینک سکہ؛ 100 سکے پر ایک اضافی زندگی۔
- ہر ستارہ 5 سکے + 500 پوائنٹ۔
- لیول مکمل: 1000 + بچا ہوا وقت × 10۔
- جھنڈے کی اونچائی کا الگ بونس۔
- باس ہرانے پر 2000۔
- **Chaos** مشکل میں سارا سکور ڈیڑھ گنا۔
- سکوں سے صرف کپڑے خریدے جاتے ہیں — کوئی اصلی پیسے، اشتہار یا جیتنے کا سودا نہیں۔
- زندگیاں: آسان 7، عام 5، مشکل 3 (اپ گریڈ کے ساتھ +2)۔

## اردو 12 — روزانہ تحفہ اور مشن

- روزانہ ایک بار **+25 سکے**؛ اسی دن دوبارہ نہیں ملتے۔
- تین روزانہ مشن:
  1. 25 سکے جمع کریں → 35 سکے
  2. 10 دشمن ہرائیں → 40 سکے
  3. 2 لیول مکمل کریں → 60 سکے
- مکمل ہونے پر مطلع کرنے والا پیغام آتا ہے؛ Missions ٹیب پر سرخ نشان بتاتا ہے کتنے انعام تیار ہیں۔
- نہ لیے گئے انعام اگلے دن نئے مشنوں کے ساتھ بدل جاتے ہیں۔

## اردو 13 — دکان اور 68 کپڑے

- تمام کپڑے **صرف شکل** بدلتے ہیں — رفتار، چھلانگ یا طاقت پر کوئی اثر نہیں۔
- چھاننے کے بٹن: سب، عام، نایاب، شاندار، عظیم، اساطیری، خریدے ہوئے، بند۔
- ہر کارڈ پر زندہ تصویر، درجہ، قیمت یا "Unlocked"؛ خریدتے ہی پہن لیا جاتا ہے۔
- سکے کم ہوں تو پیغام بتاتا ہے کتنے مزید چاہیے۔

| درجہ | تعداد | قیمت |
| --- | --- | --- |
| عام | 10 | 0 – 120 |
| نایاب | 20 | 150 – 320 |
| شاندار | 20 | 380 – 620 |
| عظیم | 10 | 1100 – 1600 |
| اساطیری | 8 | 2200 – 4000 |

تمام کپڑے خریدنے کے لیے کل **51,900 سکے** چاہیے (کلاسک مفت ہے)۔

## اردو 14 — اپ گریڈ

چار مستقل اپ گریڈ گیم میں موجود اور فعال ہیں: **+2 زندگیاں (60)**، **سکہ مقناطیس (90)**، **اونچی چھلانگ (120)**، **لیول شروع ہی بڑا محب (160)**۔ فی الحال اِن کی خریداری کا الگ خانہ نہیں — یہ چاروں خفیہ ایسٹر ایگ (Play بٹن 10 سیکنڈ دبا کر رکھنا) سے کھلتے ہیں۔ گیم میں اِن کے اثرات مکمل طور پر کام کرتے ہیں۔

## اردو 15 — اعزازات، اعداد و شمار اور لیڈر بورڈ

- **کیریئر**: کل کچلے گئے دشمن، ہرائے گئے باس، بہترین کومبو، بہترین لامتناہی سلسلہ۔
- **15 اعزازات**: پہلا دشمن، زمین دھماکہ، نیچے سے بلاک، لیول 1-1، 100 سکے، 10 ستارے، پہلا آگ کا گولا، خول سے دشمن، 3 کومبو، باس 1، باس 3، باس 5، پہلا کپڑا، پہلا اپنا لیول، لامتناہی میں 500 سکور۔
- **لیڈر بورڈ**: صرف اسی آلے پر بہترین 20 نتائج — نمبر، نام، لیول/موڈ، سکور، وقت، تاریخ۔

## اردو 16 — لامتناہی موڈ

- ہر بار نیا اور لمبا لیول، دنیا بدلتی رہتی ہے۔
- 360 سیکنڈ، کوئی باس نہیں، آخر میں جھنڈا۔
- لیول مکمل ہونے پر سکور، زندگیاں اور وقت برقرار رہتے ہیں، 1000 بونس ملتا ہے اور اگلا لیول خود شروع ہو جاتا ہے۔
- ہارنے پر سکور لیڈر بورڈ میں محفوظ ہو جاتا ہے۔

## اردو 17 — اے آئی پائلٹ اور تماشا موڈ

یہ گیم کا سب سے خاص حصہ ہے: ایک خودکار ماہر جو **اصل کھیل** کھیلتا ہے (ویڈیو نہیں)۔

- **چالو کرنے کے طریقے**: مرکزی صفحے پر *Spectate AI*، یا کھیلتے وقت **AI** بٹن / **I**، یا روکنے کے مینو سے *Let AI Pilot Play*۔
- **بند کرنے کے طریقے**: کوئی بھی حرکت/چھلانگ/آگ کا بٹن دبائیں، یا **I**، یا مینو سے *Stop AI Pilot*۔
- **کرتا کیا ہے**: آگے کی زمین دیکھتا ہے، کھائی/لاوا/دیوار/چلتی پلیٹ فارم سنبھالتا ہے، دشمن کو اُس کی قسم کے مطابق ہراتا ہے، باس سے دور سے لڑتا ہے، اور محفوظ ہو تو سکے اور طاقتیں جمع کرتا ہے۔
- **ضمانتیں**: کوئی چوٹ نہیں لگتی (Perfect Guard)، گرنے پر خود کو محفوظ جگہ پہنچا دیتا ہے، وقت ختم ہونے پر 60 سیکنڈ اضافی لے لیتا ہے، پھنسنے پر خود کو نکال لیتا ہے۔
- **تماشا موڈ**: لیول مکمل ہونے پر خود اگلا لیول، ہارنے پر خود دوبارہ کوشش (دونوں منسوخ کیے جا سکتے ہیں)۔
- اے آئی کے ساتھ کھیلے گئے لیول بھی مکمل شمار ہوتے ہیں اور سکور لیڈر بورڈ میں آتا ہے۔

## اردو 18 — لیول اسٹوڈیو

1. مرکزی صفحے سے **Studio** کھولیں۔
2. لیول کا نام لکھیں اور دنیا (تھیم) چنیں۔
3. تیار نقشوں میں سے ایک چنیں (Flat، Obstacle، Sky) یا خود بنائیں۔
4. نیچے دیے گئے 20 اوزاروں سے زمین، اینٹ، سکے، دشمن، اسپرنگ، لاوا، چیک پوائنٹ اور جھنڈا رکھیں (60 × 15 خانے)۔
5. **Play Test** سے آزمائیں۔
6. **Save to DB** سے محفوظ کریں — پھر یہ دنیا کے نقشے کے **Custom** ٹیب میں ملے گا۔
7. **Export Stage JSON** سے فائل بنا کر دوست کو بھیجیں؛ **Import** سے واپس لوڈ کریں۔
8. محفوظ لیول کو **Edit** سے بدلیں یا **Del** سے مٹائیں۔

اگر جھنڈا رکھنا بھول جائیں تو کھیلتے وقت خود آخری سرے پر لگ جاتا ہے۔

## اردو 19 — ترتیبات

1. **کھلاڑی کا نام** — لیڈر بورڈ اور پیغامات میں۔
2. **پوری اسکرین**۔
3. **مشکل** — آسان (+2 زندگیاں)، عام، Chaos (ڈیڑھ گنا سکور)۔
4. **خود بھاگنا** — ہیرو خود دائیں دوڑتا ہے، بائیں دبا کر روکیں۔
5. **خودکار آگ** — طاقت ہو تو خود گولے۔
6. **دوہری چھلانگ**۔
7. **کھیل کی رفتار** — 0.75×، 1×، 1.25×۔
8. **آواز** — والیوم اور آن/آف (موسیقی نہیں، صرف اثرات)۔
9. **کمپن** — چھلانگ، کچلنے، خریداری پر۔
10. **ٹچ بٹن** — AUTO / ON / OFF۔
11. **بائیں ہاتھ کا انتظام**۔
12. **بٹن کا سائز** — چھوٹا، درمیانہ، بڑا۔
13. **بٹن کی شفافیت** — 30 سے 100۔
14. **اسکرین کا ہلنا**۔
15. **پیش رفت پٹی اور اسٹاپ واچ** چھپائیں/دکھائیں۔
16. **تمام 20 لیول کھول دیں** (آزاد تجربہ)۔
17. **ٹیلی میٹری** — ماہرین کے لیے رفتار اور خانے دکھانا۔
18. **محفوظ ریکارڈ** — کتنے لیول/اعزاز/لیول محفوظ ہیں، بیک اپ، واپس لوڈ، ری سیٹ۔

## اردو 20 — محفوظ ریکارڈ، بیک اپ اور ری سیٹ

- سب کچھ خودکار محفوظ ہوتا ہے: نام، سکے، کپڑے، لیول، ستارے، اعزازات، مشن، اپنے لیول اور لیڈر بورڈ۔
- **Export Save JSON** سے بیک اپ فائل بنتی ہے (کمپیوٹر/موبائل پر محفوظ کریں)۔
- **Import Save JSON** سے وہی بیک اپ واپس آ جاتا ہے (پہلے موجود ریکارڈ مٹ جاتا ہے)۔
- **Reset All Save Data** سب کچھ صفر کر دیتا ہے — پہلے تصدیق مانگی جاتی ہے۔ اس کے بعد واپسی نہیں۔
- براؤزر کا پرائیویٹ موڈ یا سائٹ ڈیٹا صاف کرنا ریکارڈ مٹا سکتا ہے — پہلے بیک اپ لیں۔
- لیول کے درمیان بند کرنے پر وہ کوشش ختم ہو جاتی ہے، مگر جمع سکے محفوظ رہتے ہیں۔

## اردو 21 — آواز اور کمپن

- تمام آوازیں خود بنتی ہیں (کوئی آڈیو فائل نہیں): چھلانگ، سکہ، کچلنا، اینٹ، اسپرنگ، طاقت، چوٹ، باس، جھنڈا، جیت کی دھن، خریداری، بٹن۔
- والیوم 0–100، آن/آف محفوظ رہتا ہے۔ کوئی پس منظر موسیقی نہیں۔
- کمپن صرف اُن فونز پر جو سہارا دیتے ہیں۔

## اردو 22 — آف لائن اور انسٹال

- براؤزر میں انسٹال کرنے کے لیے: کروم/ایج مینو → **Install app**۔
- پہلی بار کھلنے کے لیے انٹرنیٹ چاہیے؛ اُس کے بعد آف لائن چلتی ہے۔
- اینڈرائیڈ اور ونڈوز والے ورژن میں پورا کھیل اندر موجود ہوتا ہے — وہ شروع سے آف لائن چلتے ہیں۔

## اردو 23 — اینڈرائیڈ ایپ

- APK انسٹال کریں؛ "نامعلوم ایپ" کی اجازت دینی پڑ سکتی ہے (یہ معمول ہے)۔
- پوری اسکرین، کوئی انٹرنیٹ اجازت نہیں، ایئرپلین موڈ میں بھی چلتی ہے۔
- بیک بٹن لیول میں کھیل روکتا ہے۔
- نیا APK پرانا نصب کر دینے سے ریکارڈ برقرار رہتا ہے۔

## اردو 24 — ونڈوز ایپ

- `.exe` ڈاؤن لوڈ کر کے ڈبل کلک کریں — نہ انسٹال، نہ ایڈمن rights۔
- پوری اسکرین میں کھلتی ہے؛ **F11** یا **Alt+Enter** سے بدلیں۔
- **F12** سے ڈویلپر ٹولز۔
- صرف ایک فائل — ڈیلیٹ کرنے سے مکمل ختم۔

## اردو 25 — خودکار بلڈ اور ریلیز

- ہر بار `main` میں تبدیلی آنے پر GitHub خودکار طور پر نیا ورژن بناتا ہے: `1.0.<نمبر>`۔
- اینڈرائیڈ APK دستخط شدہ بنتا ہے، ونڈوز کا پورٹیبل EXE بنتا ہے، اور دونوں GitHub Release میں لگ جاتے ہیں۔
- ریلیز نوٹس خودکار طور پر تیار ہوتے ہیں (کیا نیا ہوا، فائل کا سائز، انسٹال کا طریقہ، کنٹرول)۔

## اردو 26 — فائلیں کہاں ہیں

- `index.html` — پورا کھیل (سب سے اہم فائل)۔
- `manifest.json`، `sw.js`، `pwa-register.js`، `offline.html`، `version.json` — انسٹال اور آف لائن کے لیے۔
- `icon-*.png`، `favicon.ico` — آئیکن۔
- `packaging/` — اینڈرائیڈ اور ونڈوز بنانے کا سامان۔
- `.github/workflows/build-release.yml` — خودکار بلڈ۔
- `.pyw` اسکرپٹ — آئیکن، manifest اور آف لائن فائلیں دوبارہ بناتا ہے۔

## اردو 27 — مقامی طور پر چلانا

- سب سے آسان: `index.html` کھول لیں۔
- بہتر: `python -m http.server 8000` چلا کر `http://localhost:8000` کھولیں (تب انسٹال اور آف لائن بھی کام کرتے ہیں)۔
- اینڈرائیڈ/ونڈوز بنانے کا طریقہ اوپر انگریزی حصے (§27) میں ہے۔

## اردو 28 — ریکارڈ کی ساخت

- ایک مرکزی پروفائل: نام، سکے، کپڑے، اپ گریڈ، روزانہ تحفہ کی تاریخ، کیریئر، تمام ترتیبات۔
- ہر لیول کا الگ ریکارڈ: کھلا/مکمل، بہترین سکور، بہترین وقت، ستارے۔
- اعزازات، لیڈر بورڈ، اپنے لیول اور روزانہ مشن الگ محفوظ ہوتے ہیں۔
- نئے ورژن میں پرانا ریکارڈ خود بخود نئی ترتیبات کے ساتھ ملا دیا جاتا ہے، اِس لیے پرانا کھلاڑی کچھ نہیں کھوتا۔

## اردو 29 — حفاظت اور رازداری

- کوئی اکاؤنٹ، کوئی اشتہار، کوئی ٹریکنگ، کوئی ڈیٹا باہر نہیں جاتا۔
- سب کچھ آپ کے آلے میں رہتا ہے۔
- اینڈرائیڈ ایپ کوئی اجازت نہیں مانگتی۔
- ونڈوز ایپ باہر کی ونڈو نہیں کھول سکتی۔
- **خفیہ ایسٹر ایگ**: Play بٹن 10 سیکنڈ دبا کر رکھیں — سونے کی ہلکی چمک آئے گی؛ چھوڑنے پر لامحدود سکے، تمام 20 لیول، تمام 68 کپڑے، تمام اپ گریڈ اور 99 زندگیاں مل جائیں گی۔

## اردو 30 — آسانی، موبائل اور رفتار

- ہر اسکرین کے حساب سے خود ڈھلتی ہے — فون، ٹیبلٹ، لیپ ٹاپ، ٹی وی۔
- نوچ اور گول کونوں کے لیے حاشیہ محفوظ رکھا جاتا ہے۔
- ٹچ بٹن تین سائز، شفافیت، بائیں ہاتھ کے لیے۔
- ہر کام کی بورڈ سے بھی ہو سکتا ہے؛ گیم پیڈ خود پہچانا جاتا ہے۔
- اینٹی میشن کے بغیر سیدھا فن — اس لیے تیز اور ہلکا۔
- کھیل 60 فریم فی سیکنڈ کی رفتار سے چلتا ہے؛ سست فون پر بھی ٹھیک چلتا ہے۔
- صرف ضروری اینٹیں بنائی جاتی ہیں (جو اسکرین پر نظر آتی ہیں)۔

## اردو 31 — مسائل کا حل

| مسئلہ | وجہ | حل |
| --- | --- | --- |
| آواز نہیں | آواز بند / براؤزر کی پابندی | اسکرین پر ایک بار ٹیپ کریں، آواز چیک کریں |
| پوری اسکرین نہیں ہوتی | براؤزر کی پابندی | نئے ٹیب یا انسٹال شدہ ایپ میں کھولیں |
| ریکارڈ غائب | پرائیویٹ موڈ / ڈیٹا صاف | بیک اپ فائل واپس لوڈ کریں، عام ونڈو استعمال کریں |
| "Memory" لکھا ہے | محفوظ کرنے کی سہولت بند | سائٹ ڈیٹا کی اجازت دیں |
| ٹچ بٹن نہیں | ٹچ موڈ OFF | ترتیبات → ON |
| بہت تیز/سست | کھیل کی رفتار | ترتیبات سے 1× کریں |
| بہت مشکل | مشکل کی سطح | آسان + دوہری چھلانگ چالو کریں |
| لیول میں پھنس گئے | غلط چھلانگ | R سے دوبارہ، یا اے آئی چلائیں |
| PWA انسٹال نہیں ہوتی | فائل سے کھولی | http سرور سے کھولیں |
| نیا APK نہیں لگتا | مختلف دستخط / جگہ کم | اسی ریلیز سے لگائیں، جگہ خالی کریں |
| اپنا لیول لوڈ نہیں ہوتا | سائز غلط | 15 × 60 ہونا ضروری ہے |

## اردو 32 — تعارف و شکریہ

**سپر محب برادرز** — تصور، ڈیزائن اور مکمل تعمیر: **یاسین اللہ** (بنوں سافٹ ویئر سولیوشنز)۔
**محب اللہ** کے نام۔
📱 واٹس ایپ: **0336-1593533**

گیم کا سارا فن، لیول، آواز اور مینو اصلی اور اسی پروجیکٹ کا حصہ ہے۔ صرف PWA کے لیے Workbox، ونڈوز کے لیے Electron اور اینڈرائیڈ کے لیے AndroidX WebKit جیسی عام مددگار لائبریریاں استعمال ہوئی ہیں۔

---

<div align="center">

**Super Muhib Bros.** · Built by **Yasin Ullah** · Dedicated to **Muhib Ullah**
📱 WhatsApp **0336-1593533**

</div>
