<p align="center">
  <img src="media/header_banner.png" alt="Emperor: Imperium Edition — Native 64-bit C++ &amp; Vulkan 1.2 Engine" width="100%">
</p>

<h1 align="center">EMPEROR: IMPERIUM EDITION</h1>

<p align="center">
  <strong>A native 64-bit C++ &amp; Vulkan 1.2 engine remaster for <em>Emperor: Battle for Dune</em> (2001)</strong><br>
  True widescreen HD &bull; Optional 8X HD overhaul &bull; Built-in 4-CD / ISO extractor &bull; Built-in GitHub auto-updater &bull; Zero retail assets included
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RELEASE-v0.6.16_(ALPHA)-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Release v0.6.16 Alpha"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/PLATFORM-WINDOWS_%26_LINUX_x64-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Windows and Linux x64"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RENDERER-VULKAN_1.2-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Vulkan 1.2"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><img src="https://img.shields.io/badge/ISSUES-GITHUB_ISSUES-c88a2e?style=for-the-badge&amp;labelColor=120d08" alt="GitHub Issues"></a>
  <img src="https://img.shields.io/badge/ASSETS-ZERO_RETAIL_FILES-8f7a52?style=for-the-badge&amp;labelColor=120d08" alt="Zero Retail Files">
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><strong>Download Latest Release (v0.6.16 Alpha)</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><strong>Report Bugs / GitHub Issues</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#quick-start--installation"><strong>Quick Start</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#modding"><strong>Modding</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#v0616-release-packages--checksums"><strong>Checksums</strong></a>
</p>

<p align="center">
  <img src="media/eie_hero_loop.gif" alt="Emperor: Imperium Edition Live Gameplay Loop" width="90%">
</p>

> **Distribution Repository (Binaries Only):** This public repository is the **official home** for *Emperor: Imperium Edition* &mdash; compiled release packages, documentation, checksums, media, auto-updates, and bug reports via **[GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues)**. Source code is not published here.
>
> **Mouse controls changed in v0.5:** *Classic 2001* (left-click gives orders) is now the default. The menu asks once; *Modern* (right-click gives orders) is also under Settings &rarr; Controls. **Since v0.5.2 the keyboard follows the original game**, so some keys have moved. Please report bugs on **[GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues)**.

---

## Classic 2001 Meets Modern Vulkan

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="media/eie_card_split_2001_vs_hd.jpg" alt="Classic 2001 Original vs Imperium HD" width="100%"><br>
      <strong>CLASSIC 2001 vs. IMPERIUM HD</strong><br>
      <sub>Instant switching between original 2001 visuals and the optional 8X HD overhaul &mdash; true widescreen &amp; ultrawide with zero stretching.</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="media/eie_card_conquest.jpg" alt="Battle for Arrakis Conquest Mode" width="100%"><br>
      <strong>BATTLE FOR ARRAKIS CONQUEST</strong><br>
      <sub>Dynamic planetary conquest with full save/load, AI turn playback, 3D attack arrows, and ending cinematics alongside the 3-House Story Campaign (Early Alpha).</sub>
    </td>
  </tr>
</table>

---

## Key Features

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="media/eie_feat_toggle.gif" alt="Instant 2001 to 8X HD Toggle" width="100%"><br>
      <strong>INSTANT 2001 &harr; 8X HD TOGGLE</strong><br>
      <sub>Switch between authentic 2001 art and upscaled 3D models, terrain, cliffs, and repainted HUD icons anytime in Settings &rarr; Graphics.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="media/eie_feat_conquest.gif" alt="Dynamic Planetary Conquest" width="100%"><br>
      <strong>CONQUEST, SKIRMISH &amp; CAMPAIGN</strong><br>
      <sub>Battle for Arrakis Conquest, Skirmish, 4P LAN Multiplayer &amp; Co-op, 39 Imperial Honours achievements, and the 3-House Story Campaign (Early Alpha).</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="media/eie_feat_worm_radial.gif" alt="Shai-Hulud and Gamepad-Friendly Radial Menu" width="100%"><br>
      <strong>SHAI-HULUD &amp; GAMEPAD RADIAL</strong><br>
      <sub>Re-rigged sandworm breach animations &amp; sand VFX, plus a Gamepad-friendly Astrolabe radial build menu with live build progress arcs.</sub>
    </td>
  </tr>
</table>

- **Native 64-bit C++17 &amp; Vulkan 1.2 Engine** &mdash; No Wine, no `Game.exe`, no SafeDisc driver workarounds on Windows 10/11 or Linux x86\_64. Runs cleanly on baseline x86-64 CPUs (`glibc >= 2.34`) and Mesa/Intel Vulkan drivers (including SteamOS &amp; Bazzite).
- **Built-In GitHub Auto-Updater** &mdash; Checks GitHub Releases directly from the main menu (**Update Available** dialog with live progress) or from the command line (`--check-updates`, `--update`, `--install-art`). Automatically upgrades older unversioned `RC1` HD Art Packs to **v2** and cleans up superseded `.tga` and empty cloth weight files.
- **Built-In One-Click 4-CD / ISO Extractor** &mdash; Unpacks genuine physical CDs 1&ndash;4 or `.iso`/`.bin` images directly (powered by bundled MIT-licensed `unshield` and `libmspack`/`mscab`) with a live progress bar and physical disc swap prompts &mdash; zero legacy 2001 `Setup.exe` needed.
- **v1.00 &amp; v1.09 Retail Support** &mdash; Runs cleanly from base v1.00 retail discs out of the box; the official v1.09 patch (`EM109EN.exe`) installs from the main menu without Wine, and you can choose the 1.09 or 1.00 unit rules.
- **Battle for Arrakis for Two over the LAN** &mdash; Rival Houses on the same planet: orders in turns, battles in real time. Join the other player's attack, lead the defenders against it, or take their home sector to win.
- **4-Player LAN Skirmish &amp; Experimental 2-Player LAN Co-op Campaign** &mdash; Built-in lobby with player color swatches, AI difficulty toggles &amp; two-way Co-op/Skirmish switch, drop-in reconnection, clickable `GIVE TO ALLY (O)` transfer &amp; `Shift+F1&ndash;F4` tactical ping bar, shared allied fog/repairs/refineries/helipads/carryalls, clickable strategic map &amp; in-game chat (`Enter`), Co-op campaign saves, multi-core simulation, atomic save/load, and custom MP3 soundtrack support (`Overrides/Music/`).
- **Self-Contained Drop-In Release** &mdash; Windows archive bundles Python 3.12, Pillow, SDL2, and replaceable LGPL FFmpeg DLLs. Zero external runtime installs required.

### Sandworms &mdash; 3 Models to Choose From

<p align="center">
  <a href="media/eie_sandworm_film.mp4"><img src="media/eie_feat_worm_film.gif" alt="Film (David Lynch 1984) sandworm swallowing a harvester &mdash; one of three sandworm models" width="80%"></a><br>
  <strong>SHOWN HERE: 1 OF 3 OPTIONS &mdash; FILM (DAVID LYNCH 1984)</strong><br>
  <sub>In-game recording at normal speed. Click it to open the full-quality video.</sub>
</p>

Pick your worm under *Settings &rarr; Enhanced &rarr; Sandworm model*:

1. **Original 2001** &mdash; the worm from the original game.
2. **Original remastered** &mdash; the original worm in higher detail, generated from your own game files. This is the default.
3. **Film (David Lynch 1984)** &mdash; a new worm with a three-part mouth, as shown above.

---

## HD Gallery

<table>
  <tr>
    <td width="50%"><img src="media/shot_battle_hd.jpg" alt="Atreides vs Harkonnen HD Battle" width="100%"></td>
    <td width="50%"><img src="media/shot_sandworm_hd.jpg" alt="Shai-Hulud Sandworm Breach" width="100%"></td>
  </tr>
  <tr>
    <td width="50%"><img src="media/shot_radial_menu.jpg" alt="Gamepad-Friendly Astrolabe Radial Menu" width="100%"></td>
    <td width="50%"><img src="media/shot_main_menu.jpg" alt="Arrakis Main Menu" width="100%"></td>
  </tr>
</table>

---

## Required Base Game

<table>
  <tr>
    <td width="32%" align="center" valign="middle">
      <img src="media/eie_req_classic.jpg" alt="Emperor: Battle for Dune (2001) Required" width="100%">
    </td>
    <td width="68%" valign="top">
      <p><strong>A legal copy of <em>Emperor: Battle for Dune</em> (2001) is REQUIRED.</strong></p>
      <p><em>Emperor: Imperium Edition</em> ships with <strong>zero copyrighted game assets</strong> &mdash; no retail models, textures, audio, music, maps, or cutscenes. The engine verifies that your own original PC files are present on startup and will not run without them.</p>
      <ul>
        <li><strong>Supported editions:</strong> Retail <strong>v1.00</strong> (4 CDs / ISOs) or patched <strong>v1.09</strong></li>
        <li><strong>No legacy Setup.exe required:</strong> Built-in GUI extractor unpacks physical CDs 1&ndash;4 or <code>.iso</code> / <code>.bin</code> images directly</li>
        <li><strong>Read-only retail data:</strong> Your original <code>DATA/</code> folder is never modified (saves go under <code>DATA/saves/</code>)</li>
      </ul>
    </td>
  </tr>
</table>

---

## Quick Start &amp; Installation

### Option 1 &mdash; One-Click Setup from Physical CDs 1&ndash;4 or `.iso` / `.bin` Files (No `Setup.exe`!)
1. Extract **`EmperorImperium-v0.6.16-Engine-win64.zip`** (Windows) or **`EmperorImperium-v0.6.16-Engine-linux-x86_64.tar.gz`** (Linux) anywhere you like.
2. Double-click **`Play Emperor Imperium Edition.exe`** (Windows) or **`Emperor Imperium Edition.sh`** (Linux).
3. When prompted, choose **Extract from CDs / ISOs**, then select your folder of `.iso`/`.bin` files, individual images, or optical drive (`D:\` / `/run/media/...`).
4. A live progress bar unpacks **CD 1 (Install)** and guides you through swapping **CD 2 (Atreides)**, **CD 3 (Harkonnen)**, and **CD 4 (Ordos)** &mdash; then launches straight into the game!

### Option 2 &mdash; Drop-In Alongside an Existing Install
Extract the **`Emperor Imperium Edition/`** folder directly inside (or alongside) your existing *Emperor: Battle for Dune* folder (next to `Game.exe` and `DATA/`), then double-click:
- **Windows:** `Play Emperor Imperium Edition.exe` *(or `Play Emperor Imperium Edition.bat` for console logs)*
- **Linux:** `Emperor Imperium Edition.sh`

### Option 3 &mdash; Optional 8X HD Art Pack (v2 &mdash; Native DDS, 6&times; Smaller!)
Install both compact HD Art Pack v2 archives automatically via the in-game **Update** dialog (or run with `--install-art`), or download them directly below and extract them over your **`Emperor Imperium Edition/`** folder (directly into **`Overrides-HD/`**). Works identically on Windows and Linux. **Upgrading from an older HD Art Pack (`RC1`)?** Just extract v2 straight over it &mdash; the launcher and updater automatically prune superseded `.tga` and unused cloth weight files to reclaim ~5.4 GiB.

---

## Modding

*Emperor: Imperium Edition* supports lightweight, non-destructive modding without touching your retail `DATA/` archives.

### Gameplay &amp; Balance (`Overrides/rules.txt` &amp; `Overrides/artini.txt`)
Imperium Edition uses **100% standard retail *Emperor: Battle for Dune* (2001 / v1.09) `RULES.TXT` and `ARTINI.TXT` keys** &mdash; zero hidden custom keys.

1. Create an **`Overrides/`** folder in your *Emperor Imperium Edition* folder.
2. Drop in a **`rules.txt`** (and/or **`artini.txt`**). You can supply **either** a full modified file **or** a tiny partial override containing only the sections and keys you want to change:
   ```ini
   [General]
   MinWormRideWaitDelay = 125

   [ATMinotaurus]
   Cost = 1000
   Health = 950
   ```
3. Works identically in both **Original 2001** and **8X HD** modes. Malformed files log a warning instead of crashing, and **`Overrides/rules.txt`** is automatically included in the **LAN content hash** so modded and unmodded peers cannot accidentally desync.

- **Full Key Reference &amp; Guide:** [`MODDING_RULES.md`](MODDING_RULES.md)
- **Retail Files Not Redistributed:** We do not bundle retail `RULES.TXT` or `ARTINI.TXT`. Write a small partial override (recommended) or extract your own copy from `DATA/MODEL0001.RFD` / `MODEL0002.RFD`.

### Music &amp; Custom Art
- **Custom Soundtrack:** Drop `.mp3` files into **`Overrides/Music/`**.
- **Custom 3D Models &amp; Textures:** Mirror retail paths (`Units/`, `Buildings/`, `Textures/`) inside **`Overrides-HD/`**.

---

## v0.6.16 Release Packages &amp; Checksums

All files verified against [`SHA256SUMS.txt`](SHA256SUMS.txt). **HD Art Pack v2** stays at `v0.3` and is attached to this release for first-time installers.

### What's New in v0.6.16 (Alpha)
- **Invisible models, bonus crates &amp; stuck launch fix** ([issue 63](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/63)):
  - Retail 16-bit/32-bit TGAs whose pixels all have `alpha == 0` now promote non-magenta pixels to opaque `255`, fixing invisible Original Art `FRCamp` domes/canopies and `TLFleshVat` maggots.
  - Added 3D bonus crate rendering (`Buildings/G_Crates_H0.xbf`, scaled cleanly to tile proportions) and pre-decoded all `CrateGift` units (plus `ORDeviator`) for active houses so bonus-crate units never spawn invisible.
  - Removed the buzzing `ready` sound clip from `ReadyToPlace` (keeping clean `eva_build_complete`).
  - Fixed the Windows sharing-violation race in `shell.hpp` (never deletes `shell.scene` on an empty read), added `ESC` cancel after 4 seconds on stuck loading screens, and added a 90-second timeout + visible failure notice in `frontend.py`.
- **Production building Guard defaults** ([issue 65](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/65)): unit-producing buildings (Barracks, Factories, Hangars, Starports, and subhouse producers) now default to **Guard ON** for newly trained units — toggleable ON/OFF per building via `G`, the sidebar Guard shield button, or the radial menu, persisted in saves and synced in LAN multiplayer, with overhead Guard shield icon (when selected &amp; ON) and `GUARD: ON/OFF` in the selection card.
- **Tleilaxu Flesh Vat animation** ([issue 66](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/66)): wired full combined rigid-node + vertex-morph animation (`fv_maggot`, `?bubble`, `?blood`) for `TL_Fleshvat_H0.XBF` in both Original 2001 and HD modes — continuously breathing in `stationary` when powered &amp; idle, and looping active `move` when training either `TLContaminator` or `TLLeech`.
- **Fremen Fedaykin thumper summon delay** ([issue 67](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/67)): deploying a Fedaykin on sand now plants a thumper for a `MinWormRideWaitDelay`-driven countdown (~4–10s) with rhythmic sand-ripple VFX, `thumper_deploy_1` / `thumper_single_*` / `worm_rumble_1` SFX, golden-sand progress bar, and `CANCEL` button before the worm breaches (cancels cleanly on move, attack, stop, or re-deploy; persisted in saves and LAN snapshots).
- **`Overrides/rules.txt` modding support &amp; guide** ([issue 68](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/68)): added crash-safe partial/full `Overrides/rules.txt` and `Overrides/artini.txt` override merging in both Original 2001 and HD modes, automatic LAN content-hash sync, and published the full key reference in [`MODDING_RULES.md`](MODDING_RULES.md).

### Previous: v0.6.15 (Alpha)
- **Guard status icon** ([issue 62](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/62)): restored the orange Guard shield status icon above unit health bars whenever a friendly unit is in Guard mode — works in both Classic circular and Modern horizontal bar styles, displays cleanly even on unselected guarding units in `Selected / Damaged` mode, stacks cleanly below control group digits, and highlights/toggles the sidebar Guard button when selected units are guarding (with `eva_guard_on` / `eva_guard_off` voice feedback).

### Previous: v0.6.14 (Alpha)
- **Unit &amp; building size-scaled overhead health rings &amp; bars** ([issue 61](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/61)): Classic 2001 continuous gradient circular health rings and Modern horizontal bars now project each entity's real world-space radius across 8 compass points at `topY` through the live camera — scaling smoothly from infantry to light/heavy vehicles, mini windtraps, barracks, factories, and sandworms, and scaling dynamically with camera rotation and zoom. Ring stroke thickness, arc smoothness, and the 5 integrated APC passenger pips scale proportionally, while staying strictly above units and buildings so they never clip into terrain or occlude them.

### Previous: v0.6.13 (Alpha)
- **APC boarding fix** ([issue 57](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/57)): infantry no longer stop short at the flock-crowding radius outside boarding range, automatically undeploy/unburrow before boarding, ignore collision/blocking with their target APC, and can board both stationary and moving APCs cleanly. Fixed the `else if` ordering bug where selecting an Engineer or Advanced Carryall swallowed APC boarding clicks, and added `BOARD APC (X/5)` hover feedback.
- **Atreides Repair Vehicle &amp; action-clip animation fix** ([issue 58](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/58)): fixed the root-cause bug in `findActionMesh` (it split `houseKey` on `'#'` instead of `'_'`, returning `SIZE_MAX` for every colored/auto House skin — affecting `ATRepairUnit`, `ATMinotaurus`, `ATRocketTurret`, `TLFleshVat`, and `Carryall` clips). Action clips now also load from the animated HD override XBF (`64,284` verts matching the OG 28-node rig frame-for-frame), repair vehicles turn to face their damaged target, and welding arcs fire from the extended front arm tips.
- **HD infantry scale fix** ([issue 59](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/59)): normalized rigged HD infantry heights to a cohesive `[35.0, 38.5]` human scale (fixing undersized `ATSniper` from `26.82` to `35.00` and oversized Generals/Militia).
- **Health bars moved above units &amp; buildings** ([issue 60](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/60)): moved Classic 2001 continuous gradient circular health rings and the 5 integrated APC passenger pips strictly above each entity (`e.y + height`), so they neither clip into terrain nor occlude the unit or building.

### Previous: v0.6.12 (Alpha)
- **Classic 2001 health rings terrain-clipping fix** ([issue 54](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/54)): moved Classic continuous gradient circular health rings out of the terrain depth-tested 3D ring pass and onto the 2D HUD overlay using flat horizontal world-space projection (`e.y + 1.5f`) with readable screen-space stroke thickness — keeping authentic isometric perspective while eliminating cliff plunging and terrain clipping.
- **APC passenger capacity pips** ([issue 55](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/55)): integrated 5 framed passenger slots onto the bottom rim of each friendly APC's round health bar (gold-filled when occupied, recessed dark slate when empty), added a 5-pip row in Modern bar style, and added `APC CARGO X/5` to the selection details panel.
- **Advanced Carryall deploy-only dropoff** ([issue 56](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/56)): issuing normal Move orders while carrying a unit no longer auto-drops the load on arrival — the Advanced Carryall stays hovering with its cargo until explicitly deployed (`D`, clicking the Deploy/Drop button, or clicking the loaded Carryall itself). Redirecting or issuing Stop (`S`) mid-descent cancels the drop and resumes carrying.

### Previous: v0.6.11 (Alpha)
- **Imperial Unit Compendium / Unit Briefings** ([issue 53](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/53)): restores all 56 original retail unit briefings directly read-only from the player's own `DATA/` archives (`UI0001.RFD`, `STRINGS0001.RFD`, `MODEL0001.RFD`, `3DDATA0001.RFD`) — accessible from the main menu (**Compendium**) and the Campaign **Tech Level Unlocked** modal. Includes faction filter tabs (`ALL`, `ATREIDES`, `HARKONNEN`, `ORDOS`, `SUBHOUSES`, `GENERAL`), Tech Level ordering, framed unit icons (`56/56`), official Mentat lore text, live `rules.txt` combat telemetry, and capability badges. Zero retail assets bundled.
- **Classic 2001 isometric continuous health rings** ([issue 51](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/51)): Classic mode now renders health rings directly in 3D ground-projected isometric perspective around each unit and building, scaled to object radius with a continuous unsegmented arc, smooth green → yellow → red colour gradient, dark missing-HP track, and concentric cyan shield arc.
- **Atreides Repair Vehicle arms animation fix** ([issue 52](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/52)): hoisted the `repair arms out` / `hold` / `in` XBF animation branch above `cm.walkerMeshId` so the vehicle's `move` clip no longer shadows it, fixed double-subtracted vertical offset, and kept dynamic updates active for parked repair vehicles.

### Previous: v0.6.10 (Alpha)
- **Summoned Worm (`WormRider`) fix** ([issue 48](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/48)): loads and animates the authentic retail `Units/worm_H0.XBF` model (rigid + vertex morph animation across `move start`, `move`, and `fire 0` clips with the Fedaykin rider and reins) instead of the frozen upright wild sandworm tower. Properly equips retail `WormRiderGun` (`Worm_B`, 1000 dmg melee devour, `disableIfDeployed` cleared, reach floor `2.75` cells), sets `Health = 10000`, `Size = 3` crush/swallow footprint, and `prefersCrush = true` on summon, and cleanly restores `FRAdvFremen` stats and weapons on dismount.
- **Carryall harvester pickup fix** ([issue 49](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/49)): fixed the pickup dwell reset loop where moving Harvesters drove out of pickup radius before latching (added tracking + hysteresis and pauses the Harvester once the Carryall descends overhead), subtracted `acm.restMinY` in `appendPoseAnim` so pickup/dropoff clips no longer snap vertically, clamped transition clips (`flytohover`, `startpickup`, `endpickup`) smoothly, and aligned carried Harvester heading to the Carryall.
- **Frigate placeholder removal** ([issue 50](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/50)): gated the legacy geometric Frigate hull and cyan-blue ventral thruster cone behind `if (!world.frigateAnim.loaded)` so they no longer poke out of the real 3D Starport Frigate.

### Previous: v0.6.9 (Alpha)
- **Campaign Overview Map overhaul** ([issue 46](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/46)): loads the exact 33 retail Westwood territory polygon shapes and starting locations read-only from `DATA/UI0001.RFD` (`frontend/campaign.xbf`) with polygon hit-testing, pairs them with the full 3D Arrakis globe from Battle for Arrakis and smaller passing Guild Heighliners/House ships, and places `Giedi Prime`, `Draconis IV`, and `Caladan` right beside each House's starting jump point.
- **Separate Action Camera window** ([issue 47](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/47)): mission action cameras now open in their own floating House-themed window beside the radar so the minimap stays visible at all times.
- **Classic 2001 circular health rings** ([issue 38](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/38)): restored the 24-segment circular health ring with 8-pip dividers and concentric shield arc as the default (`OE_HEALTH_STYLE=0`), with Modern bars still selectable under *Settings &rarr; Interface*.
- **Classic Windtrap energy panels** ([issue 45](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/45)): restored House-tinted scrolling plasma panels on Classic 2001 Windtraps (Atreides violet-white, Harkonnen fiery orange-yellow, Ordos emerald).
- **Restored unit, building &amp; Starport animations:**
  - **Starport Frigate** ([issue 40](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/40)): renders active landing/takeoff/hover/fly Frigates with thruster wash VFX.
  - **Tleilaxu Flesh Vat** ([issue 36](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/36)), **Atreides Rocket Turret** ([issue 37](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/37)), and **Atreides Minotaurus** ([issue 42](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/42)): wired retail XBF training/firing clips.
  - **Repair vehicle** ([issue 41](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/41)): plays `repair_out`/`repair_hold`/`repair_in` animations with weld arc beam and sparks.
  - **Spinning repair icon** ([issue 39](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/39)): draws the rotating golden wrench indicator above buildings currently under repair.
- **Carryalls &amp; Neutral Tower lightcones:**
  - **Carryall pickup/dropoff pacing** ([issue 44](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/44)): smoother altitude rate, pickup/dropoff dwell, and retail XBF phase clips.
  - **Carryall selection &amp; voice fix** ([issue 43](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/43)): non-Advanced Carryalls are skipped on friendly single-click and use Carryall voice lines instead of Kindjal lines.
  - **Neutral spotlight tower sweep direction** ([issue 35](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/35)): fixed inverted lightcone `sweepYaw` sign.

### What's New in v0.6.8 (Alpha)
- **Combine control groups with `Shift + 0–9`** ([issue 32](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/32)): pressing `Shift + 0–9` now merges your currently selected units into that group without duplicates (and selects the combined group). Dead units are pruned automatically.
- **More responsive Modern mouse selection** ([issue 32](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/32)): increased Modern click tolerance, scaled pick radii and double-click distance for HiDPI/4K screens, cleared stray left-drags on right-click, and added a small-drift fallback so slight mouse movement during a click no longer swallows unit/building selection.
- **Full minimap / radar interactivity** ([issue 32](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/32)): right-click the radar to issue Move orders (or cancel an armed command), left-click the radar while Attack-Move (`A`), Superweapon, or Teleport/Projector deploy is armed (or `Ctrl + Shift + Left-Click`) to target anywhere on the map, and see clear feedback when clicking an offline radar.
- **Customizable hotkeys in *Settings &rarr; Controls*** ([issue 32](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/32)): Repair (`K`), Sell (`L`), Upgrade (`U`), Attack-Move (`A`), Deploy/Unload (`D`), Guard (`G`), Stop (`S`), and Scatter (`X`) can now be rebound live in both the main menu and in-game settings (and the *Tutorial / Controls* card reflects your active binds).
- **Smoother HD infantry animations** ([issue 32](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/32)): added smooth `0.16s` crossfade blending between clips, speed-matched Walk vs Run cycles, continuous clip clocks, and full-duration staggered idle fidgets.

### What's New in v0.6.7 (Alpha)
- **Ambient circling birds no longer render as black squares** ([issue 31](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/31)): vulture and seagull flocks now load before the texture decode pass so their wing alpha cutouts decode properly on every map (including maps with no pre-placed bird object such as `#M25 GM Aprit Chard S 2`) in both HD and Classic 2001 modes, and defensive guards prevent empty `0×0` texture slots from ever being flagged opaque or passed to Vulkan.

### What's New in v0.6.6 (Alpha)
- **Rapid double/triple-clicking no longer deselects your units** ([issue 30](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/30)): click tolerance now scales with screen resolution (fixing 1440p/4K HiDPI drift), small twitch-drags on empty ground in Classic 2001 mode still issue the move order, and dragging an empty selection box no longer wipes your current selection.
- **No more false "Renderer Error (code 1)" popup after closing the game on Windows** ([issue 30](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/30)): clean exits now wait up to 8 seconds for Vulkan teardown instead of terminating the renderer after 3 seconds, and never trigger a bogus crash dialog or `crash.log` once a clean exit was requested.

### What's New in v0.6.5 (Alpha)
- **Refineries now start with a Carryall** alongside their free harvester on spice maps, as in the original ([issue 26](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/26)).
- **Building and unit animations no longer slow down when idle** ([issue 27](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/27)): Construction Yard conveyor belts run smoothly at constant powered speed, building idle animations tick at the original 25 Hz instead of stepping at 8 Hz, and stationary HD infantry and cloth animations run at 25 Hz as well.
- **Ordos Mortar hunkered animation fixed on the original 2001 model** ([issue 28](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/28)): model visibility events (`FXDataHeader`) are honoured, rigid attachments follow the pose without doubling, and morph frames stay strictly inside the active clip range.
- **Idle animations, circling birds, and battle time-of-day lighting** ([issue 25](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/25)):
  - Idle vehicles sweep their turrets, powered defensive turrets scan their sectors, Palaces and neutral map props animate cleanly in their stationary clip at 25 Hz, and HD infantry play full fidgets periodically.
  - Ambient vultures and seagulls from retail maps now soar overhead with double-sided wings and never block ground tiles; Skirmish spawns neutral decorative props from the map, plus cosmetic circling bird flocks when Weather is enabled.
  - New **Battle lighting / time of day** setting under *Settings &rarr; Enhanced &rarr; Lighting &amp; shadows* (`Map default`, `Random (Day / Dusk / Night)` default, `Daytime`, `Dusk / Sunset`, `Nighttime`), honouring retail `test.lit` presets and glowing building windows at dusk and night.
- **Missing FX and volumetric light cones restored** ([issue 29](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/29)):
  - Ordos Windtraps discharge crackling emerald-cyan energy arcs, sparks, and glow wisps when powered (in both Classic 2001 and HD modes).
  - Ordos Chemical Troopers leave toxic green chemtrails while moving and vent subtle pack mist when idle (in both Classic 2001 and HD modes).
  - Volumetric light cones extracted directly from the original models now shine from units, powered buildings, and sweeping neutral spotlight towers in all lighting styles.

### What's New in v0.6.4 (Alpha)
- **Battle for Arrakis for two over the LAN.** Two people lead rival Houses on the same planet, the computer leads the third. Host it with **HOST BATTLE FOR ARRAKIS (2 HOUSES)** on the LAN page.
  - The Houses give their orders in turns. Battles are fought in real time.
  - When one player attacks a sector the other does not hold, the other can **join the attack, lead the defenders or stay out**. Wind Pass is too narrow for a joint attack.
  - When the players attack each other it is one against one. The defender can also settle it by the odds.
  - **Take the other player's home sector first and you win.** Holding 18 sectors or all three spaceports counts as well.
  - The host's computer saves the war. You can continue it from the lobby, and a player who drops out can join again.
- **New setting "Game speed (single player)"** under *Settings &rarr; Controls*, 1 to 8 as in the original, also during a battle. The standard is 6, the same speed as the original.
- **LAN battles run at the original's speed.** They were a quarter too fast.

### What's New in v0.6.3 (Alpha)
- **Every campaign battle starts where the original has it** ([issue 22](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/22)). In the first mission of all three Houses the enemy base stands on the far side of the map again. Attackers come in from the side of the territory they attack from, with an MCV. Defenders have a base from the start.
- **You choose where to attack from:** select the target, then click one of your own territories next to it.
- **Territories remember what happened there.** The base you leave behind, the area you explored, the spice that was harvested and the craters are still as you left them when you fight there again.
- **Shells, rockets and bombs leave craters that stay,** in all battles.
- **Soldiers and vehicles that stand on a map from the start keep their post.** The computer used to send them all at you as its first attack.
- Reserves and reinforcements from neighbouring territories, which the campaign map promises, now reach the battle.
- Missions in which you defend start with 2500 credits, as in the original. It was 5000.
- Restarting a campaign battle after loading it from a savegame brings back the same start.

### What's New in v0.6.2 (Alpha)
- **The final battle of all three Houses can be played.** In v0.6 and v0.6.1 it was lost the moment it started. **The attack in the Harkonnen civil war** had the same fault. In both your MCV now stands ready, as in the original.
- **Flames, gas and sonic waves hit everything along their way** and keep hitting while they pass, as in the original. Sonic tanks, flamers and gas are much stronger now. Your own units in the way are hurt as well.
- **Ordos air mines work,** ink puddles can be seen, poison only the enemy and burn when they are shot at, and dust scouts dig themselves in when they have nothing to do.
- **Groups answer with the voices of their House,** and units have their own words for deploying, packing up, unloading and boarding.
- Campaign: an enemy base that a mission sets up no longer appears on top of your own starting point, opening squads keep to the technology level, and units from your reserves arrive with experience.
- No more short stalls when a computer player sends its whole army or sells its base, or when you order or select a very large group. On Linux the memory used by a battle is given back in the menu, up to 1.4 GB with HD art.
- The sounds for incoming money and restored power no longer play by mistake at the start of a second battle.

### What's New in v0.6.1 (Alpha)
- **Battle for Arrakis no longer freezes.** Since v0.5 the game hung for good in nearly every war, as soon as the chronicle reported a sector taken from Atreides or Ordos. **Wars that froze when you opened them load again.**
- **Captured buildings and vehicles take the colour of their new owner.** So does everything a side in the campaign has from another House.
- Somebody who joins a running network game with a House that is already taken gets a colour of their own on every screen.
- A save with other side colours can be loaded in the middle of a battle.
- Battle for Arrakis: a failed autosave is always reported, spice blooms pay before they fade, and on Hard and Mentat the map no longer calls a sector safe when a rival next door can recruit and strike.

### What's New in v0.6 (Alpha)

#### Reported on GitHub
- **The Harkonnen gunship flies in one piece** ([issue 19](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/19)). It played its own explosion while flying. All aircraft and walkers now use the flying, hovering and walking animations of their original models.
- **Colours for computer players** ([issue 20](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/20)). Each opponent in the skirmish lobby has a colour button. AUTO gives the House's colour, or a free one if somebody has it already. Units, buildings, radar and results match.
- **Two sub-houses for each player in network games** ([issue 21](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/21)).

#### Controls and display of the original that were missing
- **Walls are drawn as a line,** section by section, then built and paid for piece by piece.
- **Soldiers take cover under fire** and crawl; order the same move twice quickly to make them run.
- **Sandstorms** form on worlds with spice, wear down what they pass and carry off soldiers and light vehicles.
- **Names when pointing:** rest the pointer on something for a moment.
- **A list of past messages** in the pause menu.
- **All battle options in the network lobby,** and three ways for the computer to play: attacker, defender or balanced.

#### Building and buying
- **You pay while something is being built** instead of the whole price at the start.
- **Barracks, factory and hangar each build on their own,** and more buildings of a kind work faster.
- **The starport works like the original's:** stock, basket, LAUNCH button and a frigate that needs 100 seconds.
- **Captured buildings work for you,** including the other House's units and buildings.
- **Worlds without spice** pay every side regularly instead of offering refineries that have nothing to do.

#### Campaign
- **Many missions that got stuck now finish:** the first Harkonnen and Ordos missions, several Tleilaxu and Smuggler missions and about 26 Ordos battles that stayed open after the enemy was beaten.
- **The finale of all three Houses** no longer destroys your army in the first minute or wins itself.
- Reinforcements, raids and convoys come in where the original brings them in, and drive on to their goal.
- **Battle saves load from the main menu again** and count for the campaign.

#### Battle
- **Tanks shoot while they drive** where the original's do, and every unit and turret fires at its original pace, full volleys included.
- **Experienced soldiers can return to the barracks,** which then trains better soldiers.
- Palace weapons, repairs, upgrades, experience, splash damage and high ground follow the original's rules.
- **The computer has a real economy:** up to six refineries, a base that keeps growing, walls, turrets where they are needed, and several production lines at once.

#### Speed, updates and downloads
- Large HD battles run faster, and vehicles no longer all vanish when about 200 are on screen.
- The updater goes on where a broken download stopped and checks for enough room first.

### What's New in v0.5.3 (Alpha)

#### Controls of the original that were missing
- **Waypoint routes** (Z or the new WAY button): click to lay up to 16 points, click an earlier one to make a loop, right-click to finish. Then select units and click a point to send them along the route. Routes are saved with the game.
- **Turn a building before placing it:** hold the mouse button and drag to where the front should face, or press `-` and `=`.
- **Units cheer** (C).
- **Diplomacy screen** (Tab in Classic, Shift+Tab in Modern): alliances, kills and who gets your chat. It needs at least three players and is not available in the campaign. The command wheel is on the other of the two keys.
- **Chat to chosen players** with `\`, after ticking them on the diplomacy screen.

#### Campaign
- **Enemies attack who they are meant to attack.** In several missions, groups stood at the map edge or attacked you instead of their real target.
- **Mission air strikes work.** The strike on the Fremen village in the first Atreides attack mission did nothing.
- **Side tasks count.** Ignoring one now leads to the follow-up mission and debriefing for a failed task. Before, it could count as done.
- The time to your next reinforcements is shown beside the sidebar.

#### Battle
- **Crates work as in the original:** they appear all through a skirmish, at most four at a time, and vanish after a while. They hold credits, a cloak, a random unit, the whole map, a promotion, or nothing.
- "... has been defeated!" appears when a player has lost everything.
- Copies made by the Ix Projector last four minutes, not 30 seconds.

#### Spoken announcements
- Many lines of the original were silent and now play: superweapons, stolen and captured buildings, leech attacks, harvesters under attack, reinforcements, retreat, the starport countdown, victory and defeat.
- Ordos heard "Construction started" when a building was ready. This is fixed.

#### Licence
- The licence no longer forbids decompiling. It asks you not to reuse the engine or its code in another project.

### What's New in v0.5.2 (Alpha)

#### Story campaign
- **Enemies no longer destroy their own base.** In the first Atreides mission the Harkonnen shot their own buildings from the opening scene on ([issue 18](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/18)). Many missions split one House into several sides, and the engine wrongly treated those sides as enemies of each other. They are now neutral, as in the original.
- **Expect some missions to be harder.** This affected many missions, including the final one. Those enemies now fight you instead of each other.

#### Controls
- **The original keys, in both Classic and Modern:** D deploy, S stop, G guard, X scatter, T same type, P all units, H base, F follow, J formation, K/L/U repair/sell/upgrade, E/Q/W/I build tabs, Space last alert, F1-F10 saved views and more. *Tutorial / Controls* in the main menu lists them all.
- **The original mouse orders:** Ctrl+Shift+click attack-move, Ctrl+click force attack (also on the ground), Alt+click force move, and clicking a selected MCV deploys it.
- **The camera tilts when you zoom**, as in the original. You can turn this off under *Settings → Controls*.
- **Double-click range:** *Settings → Enhanced → Gameplay & selection* selects the same type on the whole screen or within 5, 10, 15 or 20 cells.

**Keys that moved:**

| Action | Before | Now |
| :--- | :--- | :--- |
| Attack-move | V | A |
| Tactical pause | P | Pause or Shift+P |
| Quick save / load | F5 / F9 | Shift+F5 / Shift+F9 |
| Ally pings | F1-F4 | Shift+F1-F4 |
| Move the view with WASD | on | off, turn on under *Settings → Controls* |

#### Menus
- *Settings → Enhanced* is now split into five submenus: Gameplay & selection, HD art & models, Battle effects, Lighting & shadows, Terrain.

#### Fixes
- The Atreides Minotaurus and Harkonnen Inkvine Catapult now turn to face an enemy in range. Before, they never fired if they stood still facing away.

### What's New in v0.5.1 (Alpha)

#### Official 1.09 patch
- **Install it from the main menu, no Wine or Proton needed.** Put `EM109EN.exe` in Downloads or the game folder and the menu offers it by itself. You can also press *Install the 1.09 patch* and choose the file, or drop it onto the window ([issue 13](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/13)).
- Your original game files are not changed. The 1.09 files go into a separate `Patch-1.09` folder.
- **Choose the unit rules:** *Settings → Enhanced → Unit rules version* switches between 1.09 and 1.00 from the next battle. Both skirmish maps added by 1.09 work with either.
- LAN players need the same patch and the same rules choice.

#### Units and effects
- **Vehicles tilt with the ground** they drive over, as in the original game ([issue 17](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/17)).
- **Optional blood stains, off by default:** *Settings → Enhanced → Blood stains*. Choose 30 seconds, 75 seconds, 4 minutes or permanent.

#### Fixes
- Mech torsos no longer trail behind when the legs turn ([issue 14](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/14)).
- The attacking sandworm no longer sways from side to side. It rises, arcs over its prey and sinks in one slow movement.
- Checking for updates no longer fails with "rate limit exceeded". No GitHub token is needed ([issue 16](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/16)).

### What's New in v0.5 (Alpha)

#### Controls
- **Classic 2001 mouse controls:** left-click selects and gives orders, right-click deselects or cancels, and holding both buttons while moving the mouse turns the view.
- **Modern controls** (right-click gives orders) are still there. The gamepad is unchanged.
- The *Tutorial / Controls* page shows both styles side by side.

#### Fixes
- **Shadows no longer trail behind moving units**, and **units move smoothly** at any frame rate ([issue 12](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/12)).
- Fixed a crash that could occur with 16 or more units on screen.
- Mission dialogue is shown as large, centred subtitles with the speaker's name.

#### Story Campaign
Checked against the original game and all 228 mission scripts, and rebuilt where it differed.
- Original territories, turn order, rival attacks, storms, expiring missions, forced defences, technology levels, minor-House alliances and losing conditions.
- Territories without a mission are now ordinary battles, with the original money, starting units and reinforcements.
- *Surrender* is now *Retreat* in battles for a territory: get ten units to the retreat point within three minutes and they survive as a reserve force.
- Scripted cameras, scout reports, briefings, alliance messages, map music and side colours match the original.

#### Conquer Arrakis
- **Fair rules:** the same order limits for every House, three ways to win, and the odds shown are the odds rolled.
- **Four difficulty levels** that change how well rivals think, never their income.
- **Worthwhile rewards** for every location, with richer places better guarded.
- **New planet and screens:** a natural surface with ice caps, canyons and spice sands, clear map markers, turn and battle reports, and a help page.

#### Sandworms
- **Three models** under *Settings → Enhanced → Sandworm model*: *Original 2001*, *Original remastered* (generated from your own game files) and a new *Film* worm.
- Worms rise slowly, open their mouth around their prey and swallow it whole. Sand is thrown high, drifts away and glints in the sun.

| Package | Type | Size | SHA-256 Prefix | Download |
| :--- | :--- | :---: | :--- | :---: |
| **`EmperorImperium-v0.6.16-Engine-win64.zip`** | Windows x64 Engine | `101.6 MiB` | `410175f3d9f8770b…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.6.16/EmperorImperium-v0.6.16-Engine-win64.zip) |
| **`EmperorImperium-v0.6.16-Engine-linux-x86_64.tar.gz`** | Linux x86\_64 Engine | `31.2 MiB` | `6a0408652f49f01c…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.6.16/EmperorImperium-v0.6.16-Engine-linux-x86_64.tar.gz) |
| **`EmperorImperium-v0.3-HD-Pack-1-Models.zip`** | Optional HD 3D Models (v2) | `73.0 MiB` | `119e63d49e238457…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.6.16/EmperorImperium-v0.3-HD-Pack-1-Models.zip) |
| **`EmperorImperium-v0.3-HD-Pack-2-Textures-Part1.zip`** | Optional HD Textures (v2, DDS) | `521.4 MiB` | `b1b7ac227f0da0a0…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.6.16/EmperorImperium-v0.3-HD-Pack-2-Textures-Part1.zip) |
| **`SHA256SUMS.txt`** | Combined Release Checksums | `<1 KB` | &mdash; | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.6.16/SHA256SUMS.txt) |

### System Requirements
- **Windows:** Windows 10/11 64-bit, Vulkan 1.2 capable GPU &amp; current driver. Everything else is bundled.
- **Linux:** 64-bit distro with `glibc >= 2.34` (Ubuntu 22.04+/24.04, Linux Mint 21/22+, Debian 12+, Fedora 35+, SteamOS, Bazzite, Arch, CachyOS) with Vulkan 1.2, `python3`, `python-pillow`, `SDL2 >= 2.0.18`, `libvulkan`, and `zlib`. Replaceable LGPL Bink-only FFmpeg 7.1.1 &amp; `libmpg123` 1.32.10 libraries are bundled in `renderer/`.

---

## Legal &amp; Third-Party Notices

*Emperor: Imperium Edition* is an independent, non-commercial fan project by **SirBaron**. It is not affiliated with, endorsed by, or sponsored by Westwood Studios, Electronic Arts, or Herbert Properties LLC / the Dune estate.

- Proprietary Freeware License: [`LICENSE.txt`](LICENSE.txt)
- Open-Source Components (SDL2, FFmpeg LGPL, libmpg123, zlib, Vulkan Headers, Python 3.12, Pillow, unshield, libmspack): [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt)
- Bug Reports &amp; Releases: **[GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues)** &bull; **[GitHub Releases](https://github.com/SirBaron/Emperor-Imperium-Edition/releases)**

### Development Note

*Emperor: Imperium Edition* is directed, designed, curated, and tested by **SirBaron**, built with the assistance of modern AI coding and asset-upscaling tools — without which a solo fan project of this scale would not have been possible. Every feature, visual pass, and build is personally reviewed and tested before release.
