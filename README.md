<p align="center">
  <img src="media/header_banner.png" alt="Emperor: Imperium Edition — Native 64-bit C++ &amp; Vulkan 1.2 Engine" width="100%">
</p>

<h1 align="center">EMPEROR: IMPERIUM EDITION</h1>

<p align="center">
  <strong>A native 64-bit C++ &amp; Vulkan 1.2 engine remaster for <em>Emperor: Battle for Dune</em> (2001)</strong><br>
  True widescreen HD &bull; Optional 8X HD overhaul &bull; Built-in 4-CD / ISO extractor &bull; Built-in GitHub auto-updater &bull; Zero retail assets included
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RELEASE-v0.8.9_(ALPHA)-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Release v0.8.9 Alpha"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/PLATFORM-WINDOWS_%2C_LINUX_%2C_MACOS_%26_RISCV64-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Windows, Linux, macOS, and experimental RISC-V"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RENDERER-VULKAN_1.1+-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Vulkan 1.1+"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><img src="https://img.shields.io/badge/ISSUES-GITHUB_ISSUES-c88a2e?style=for-the-badge&amp;labelColor=120d08" alt="GitHub Issues"></a>
  <img src="https://img.shields.io/badge/ASSETS-ZERO_RETAIL_FILES-8f7a52?style=for-the-badge&amp;labelColor=120d08" alt="Zero Retail Files">
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><strong>Download Latest Release (v0.8.9 Alpha)</strong></a> &bull; <a href="https://sirbaron.github.io/Emperor-Imperium-Edition/"><strong>Docs &amp; Modding Website</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><strong>Report Bugs / GitHub Issues</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#quick-start--installation"><strong>Quick Start</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#map-editor-studio"><strong>Map Editor</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#modding"><strong>Modding</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="Translations/"><strong>Translations</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#v089-release-packages--checksums"><strong>Checksums</strong></a>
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
1. Extract **`EmperorImperium-v0.8.9-Engine-win64.zip`** (Windows), **`EmperorImperium-v0.8.9-Engine-linux-x86_64.tar.gz`** (Linux x86\_64), **`EmperorImperium-v0.8.9-Engine-macos-arm64.zip`** (macOS Apple Silicon, experimental), or **`EmperorImperium-v0.8.9-Engine-linux-riscv64.tar.gz`** (Linux RISC-V `riscv64`, experimental) anywhere you like.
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

## Map Editor Studio

*Emperor: Imperium Edition* ships with a built-in, cross-platform **Map Editor Studio** for creating **Imperium-only Skirmish maps up to `1024×1024`** — no extra installs, no Wine, no 3ds Max, and zero external dependencies beyond the bundled Python 3.12 runtime.

- **Launch:** `Emperor Map Editor.exe` / `.bat` (Windows), `Emperor Map Editor.sh` (Linux), or `Emperor Map Editor.app` / `.command` (macOS).
- **2D + Live WebGL2 3D Viewport:** Switch seamlessly between **2D**, **Split**, and **3D** views with real retail biome textures, smooth contoured off-grid cliff rims, 5-tap real-time cast cliff shadows, crevice AO, wind-blown sand drifts, sparse talus boulders &amp; outcrop clusters (`Clutter` toggle), atmospheric sky domes, and sleek tactical ground markers.
- **Retail-Grade Procedural Generator &amp; 1-Click `🎲 Random`:** 6 continental canyon templates (`Balanced Basin`, `Mesa Fortress`, `Canyon Corridors`, `Open Dune Sea`, `Dual Ridge`, `Star Fortress`) across all 4 biomes (**Arrakis, Caladan, Giedi Prime, Heighliner**), `64×64` to `1024×1024`, `2–8` players, seed control, `Square` lock, and live Rock %, Cliff Height, Spice, and Dune sliders. Every seed produces a distinct, balanced, multi-tier map (`45–60%` continental rock+cliff, `~230+ wu` relief, carved winding desert canyons).
- **Full World-Building Toolkit:** 10 sculpt brushes (interpolated continuous strokes, 5 falloff curves, `Terrace`, `Erode`, `Ramp` with live slope readout), **6 rotatable Dune prefab stamps** (including a 2-tier `Fortress Mesa` citadel), 8 surface types with `Auto-Cliffs` &amp; `Border`, `GROUND TINT` painter, **Select/Move/Rotate** entity inspector (`Flatten Rock Pad Here`), **Marquee** Copy/Paste/Flip/Flatten/Fill, **Symmetry** (live brush + whole-map mirroring), **Thermal Erosion**, **Heightmap PNG Import/Export**, **1-click Auto-Fix**, and **chunked delta Undo/Redo** (even at `1024×1024`).
- **Retail-Quality Native Export:** Automatically writes smooth contoured off-grid `test.xbf` (running `smooth_cliffs` → `rock_faces.refine` → `rock_faces.ledges` → `cliff_debris` talus/clutter), artist-baked `test.cpt` (warm directional shadows, crevice AO, wind-blown sand drifts, mineral weathering, worn ramp tracks, spice halos), `map.inf`, and `test.lit` directly into **`Maps/<MapName>/`** — automatically discovered under **Skirmish → Custom Maps** (with gold **`XL`** badge above `256×256`).
- **Map Manager &amp; Sharing:** Live `160×160` thumbnail cards, Duplicate/Delete, import retail maps as editable templates, drag-and-drop **`.ZIP`** map sharing, and 1-click **▶ Playtest** in Emperor.

> **Modding Docs &amp; Full Map Editor Guide:** [`MODDING_GUIDE.md`](MODDING_GUIDE.md) &bull; [Modding Hub Website](https://sirbaron.github.io/Emperor-Imperium-Edition/modding.html)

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

- **Modding Website &amp; Searchable Reference:** [https://sirbaron.github.io/Emperor-Imperium-Edition/](https://sirbaron.github.io/Emperor-Imperium-Edition/)
- **Modding Guide &amp; Recipes:** [`MODDING_GUIDE.md`](MODDING_GUIDE.md)
- **Full Key Reference (`RULES.TXT` / `ARTINI.TXT`):** [`MODDING_RULES.md`](MODDING_RULES.md)
- **Ready-Made Example Mod (`TacticalRebalance`):** [`mods/TacticalRebalance/`](mods/TacticalRebalance/) ([download zip](mods/TacticalRebalance-Mod.zip))
- **Retail Files Not Redistributed:** We do not bundle retail `RULES.TXT` or `ARTINI.TXT`. Write a small partial override (recommended) or extract your own copy from `DATA/MODEL0001.RFD` / `MODEL0002.RFD`.

### Classic 2001 Mod Compatibility (`Mods/<ModName>/`)
Starting in **v0.7.1**, drop classic *Emperor: Battle for Dune* (2001) mods directly into **`Mods/<ModName>/`** — both packed `.RFH`/`.RFD` archives and loose retail-layout folders (`model/`, `3ddata/`, `strings/`, `ai/`, `maps/`, `SFX/`, `DIALOG/`, `MUSIC/`):
- **Automatic priority:** Active mod `.xbf` models and `.tga`/`.png` textures override both retail `DATA/` and `Overrides-HD/`.
- **Full or partial `rules.txt` / `artini.txt`:** Partial mods merge cleanly onto the retail base (preserving untouched units and veterancy tiers); new modded units/buildings are dynamically registered for rendering, sidebar build tabs, and AI rosters.
- **Audio &amp; maps:** Loads mod `SFX/AUDIO.BAG`, `DIALOG/DIALOG.BAG`, `MUSIC/music.bag`, `MAPS*.RFH`/`.RFD`, and loose `maps/<MapFolder>/test.xbf` maps.
- **Enable a mod:** **Settings &rarr; Enhanced &rarr; Gameplay &amp; selection &rarr; Active mod (`Mods/`)**, or pass `--mod <ModName>` on the command line. Mod name and key files are mixed into the **LAN content hash** to prevent multiplayer desyncs.

### Music, Custom Art &amp; Community Translations
- **Custom Soundtrack:** Drop `.mp3` files into **`Overrides/Music/`**.
- **Custom 3D Models &amp; Textures:** Mirror retail paths (`Units/`, `Buildings/`, `Textures/`) inside **`Overrides-HD/`**.
- **Community Translations (`Translations/`):** Starting in **v0.8.8**, edit any loose UTF-8 file under **[`Translations/`](Translations/)** (`de.txt`, `fr.txt`, `es.txt`, `it.txt`, `pt.txt`, `pl.txt`, `nl.txt`, `en.txt`, or copy `template.txt` for a new language) using simple `English Key = Translated Text` format. Changes load live in-game (switch languages in Settings &rarr; Interface to reload). See [`Translations/README.txt`](Translations/README.txt) to submit edits via Pull Request or GitHub Issue!

---

## v0.8.9 Release Packages &amp; Checksums

All files verified against [`SHA256SUMS.txt`](SHA256SUMS.txt). **HD Art Pack v2** remains at **`v0.8.4`** (unchanged &amp; fully compatible — existing HD Pack users only need the `v0.8.9` engine package).

### What's New in v0.8.9 (Alpha)
- **Configurable Tactical Pause Hotkey ([`#179`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/179)):** Added a dedicated **Tactical Pause** keybinding under **Settings &rarr; Controls** (`OE_KEY_TACTICAL_PAUSE`, default `Pause` / `P`), persisted in settings, respected across HUD labels/tooltips, and synced across all **407** keys in [`Translations/`](Translations/).
- **Campaign Mission 1 Enemy Atreides AI Parity ([`#180`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/180)):** Implemented retail `CAiTacticFreeUnits` (`FreeT`) behavior for `SideAIControl` mission sides in Harkonnen &amp; Ordos Mission 1 (`HKStart.tok` / `ORStart.tok`): enemy base defenders now spread out naturally from their spawn lines, periodically shift positions within `±4` tiles of their holding point, and immediately counter-attack when approaching player units enter their `16`-tile visible scan box (including units spotted by outer `ATPillBox` turrets) or attack friendly turrets/buildings — while preserving `SideAIStop` and save/load compatibility.
- **Localized Campaign Mentat, Briefing &amp; EVA Voice Audio Fix ([`#181`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/181)):** Generalized `DIALOG.BAG` clip resolution beyond English trailing `'E'` to handle German `'G'`, French `'F'`, Spanish `'S'`, Italian `'I'`, and other localized language suffixes across Mentat briefings, in-mission remarks, and `UI-G*` EVA alerts. Added UTF-16LE/BE &amp; UTF-8 BOM decoding for `DATA/Sounds/sounds.txt` and expanded Option-2 discovery for CD2–4 `DIALOG.BAG` archives (`DATA/DIALOG/*.bag`, `EMPEROR2..4/`, `CD2..4/`, and `<disc>/DIALOG/`).
- **Auto-Exit Repair Mode on Unit Click or Box-Drag ([`#182`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/182)):** While in Repair mode, clicking a friendly unit or dragging a selection box now automatically switches back to Selection mode and selects your units — while clicking a friendly building still toggles repair and barely missing a building on empty ground avoids accidental move orders.
- **Zero-Symlink Linux &amp; RISC-V Bundled Libraries ([`#172`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/172)):** Both `linux-x86_64` and `linux-riscv64` archives now ship all 6 replaceable LGPL SONAME libraries (`libavformat.so.61`, `libavcodec.so.61`, `libavutil.so.59`, `libswscale.so.8`, `libswresample.so.5`, `libmpg123.so.0`) as dereferenced regular files with **zero POSIX symlinks** (preventing `libavformat.so.61: cannot open shared object file` after Windows extraction or copying onto Batocera `/userdata`, SMB shares, FAT32, or exFAT), plus a `LD_LIBRARY_PATH` fallback in `Emperor Imperium Edition.sh`.
- **3-Player One-Way Alliance Diplomacy Fix:** Fixed `setAlliance(a, b, true)` inadvertently marking `b` as friendly toward `a` when clearing targets in asymmetric 3-player diplomacy setups.

> Full changelogs for earlier releases are available on the **[GitHub Releases](https://github.com/SirBaron/Emperor-Imperium-Edition/releases)** page.

| Package | Type | Size | SHA-256 Prefix | Download |
| :--- | :--- | :---: | :--- | :---: |
| **`EmperorImperium-v0.8.9-Engine-win64.zip`** | Windows x64 Engine | `103.1 MiB` | `600d7633164017c2…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.9/EmperorImperium-v0.8.9-Engine-win64.zip) |
| **`EmperorImperium-v0.8.9-Engine-linux-x86_64.tar.gz`** | Linux x86\_64 Engine | `32.4 MiB` | `ad1433dbd9b51909…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.9/EmperorImperium-v0.8.9-Engine-linux-x86_64.tar.gz) |
| **`EmperorImperium-v0.8.9-Engine-macos-arm64.zip`** | macOS Apple Silicon (`arm64`, MoltenVK — **experimental**; see [`#33`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/33)) | `59.9 MiB` | `0018d91526471cda…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.9/EmperorImperium-v0.8.9-Engine-macos-arm64.zip) |
| **`EmperorImperium-v0.8.9-Engine-linux-riscv64.tar.gz`** | Linux RISC-V (`riscv64` / `rv64gc` — **experimental**; see [`#172`](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/172)) | `31.6 MiB` | `0fd3180ea05792c8…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.9/EmperorImperium-v0.8.9-Engine-linux-riscv64.tar.gz) |
| **`EmperorImperium-v0.8.4-HD-Pack-1-Models.zip`** | Optional HD 3D Models (`v0.8.4`, unchanged) | `72.7 MiB` | `b93080386c5cfab0…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.4/EmperorImperium-v0.8.4-HD-Pack-1-Models.zip) |
| **`EmperorImperium-v0.8.4-HD-Pack-2-Textures-Part1.zip`** | Optional HD Textures (`v0.8.4`, DDS, unchanged) | `517.5 MiB` | `71bd2944efa69e15…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.4/EmperorImperium-v0.8.4-HD-Pack-2-Textures-Part1.zip) |
| **`SHA256SUMS.txt`** | Combined Release Checksums | `<1 KB` | &mdash; | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.8.9/SHA256SUMS.txt) |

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
