<p align="center">
  <img src="media/header_banner.png" alt="Emperor: Imperium Edition — Native 64-bit C++ &amp; Vulkan 1.2 Engine" width="100%">
</p>

<h1 align="center">EMPEROR: IMPERIUM EDITION</h1>

<p align="center">
  <strong>A native 64-bit C++ &amp; Vulkan 1.2 engine remaster for <em>Emperor: Battle for Dune</em> (2001)</strong><br>
  True widescreen HD &bull; Optional 8X HD overhaul &bull; Built-in 4-CD / ISO extractor &bull; Built-in GitHub auto-updater &bull; Zero retail assets included
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RELEASE-v0.4_(ALPHA)-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Release v0.4 Alpha"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/PLATFORM-WINDOWS_%26_LINUX_x64-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Windows and Linux x64"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><img src="https://img.shields.io/badge/RENDERER-VULKAN_1.2-d9a441?style=for-the-badge&amp;labelColor=120d08" alt="Vulkan 1.2"></a>
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><img src="https://img.shields.io/badge/ISSUES-GITHUB_ISSUES-c88a2e?style=for-the-badge&amp;labelColor=120d08" alt="GitHub Issues"></a>
  <img src="https://img.shields.io/badge/ASSETS-ZERO_RETAIL_FILES-8f7a52?style=for-the-badge&amp;labelColor=120d08" alt="Zero Retail Files">
</p>

<p align="center">
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/releases/latest"><strong>Download Latest Release (v0.4 Alpha)</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/SirBaron/Emperor-Imperium-Edition/issues"><strong>Report Bugs / GitHub Issues</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#quick-start--installation"><strong>Quick Start</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#v04-release-packages--checksums"><strong>Checksums</strong></a>
</p>

<p align="center">
  <img src="media/eie_hero_loop.gif" alt="Emperor: Imperium Edition Live Gameplay Loop" width="90%">
</p>

> **Distribution Repository (Binaries Only):** This public repository is the **official home** for *Emperor: Imperium Edition* &mdash; compiled release packages, documentation, checksums, media, auto-updates, and bug reports via **[GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues)**. Source code is not published here.
>
> **Release Note:** **v0.4 (Alpha)** will be the **last version for a while unless bug reports come in** — otherwise things will be quiet for a bit. Please report any bugs or regressions on **[GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues)**.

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
- **v1.00 &amp; v1.09 Retail Support** &mdash; Runs cleanly from base v1.00 retail discs out of the box; v1.09 patch archives load automatically as an optional overlay if present.
- **4-Player LAN Skirmish &amp; Experimental 2-Player LAN Co-op Campaign** &mdash; Built-in lobby with player color swatches, AI difficulty toggles &amp; two-way Co-op/Skirmish switch, drop-in reconnection, clickable `GIVE TO ALLY (O)` transfer &amp; `F1&ndash;F4` tactical ping bar, shared allied fog/repairs/refineries/helipads/carryalls, clickable strategic map &amp; in-game chat (`Enter`), Co-op campaign saves, multi-core simulation, atomic save/load, and custom MP3 soundtrack support (`Overrides/Music/`).
- **Self-Contained Drop-In Release** &mdash; Windows archive bundles Python 3.12, Pillow, SDL2, and replaceable LGPL FFmpeg DLLs. Zero external runtime installs required.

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
1. Extract **`EmperorImperium-v0.4-Engine-win64.zip`** (Windows) or **`EmperorImperium-v0.4-Engine-linux-x86_64.tar.gz`** (Linux) anywhere you like.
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

## v0.4 Release Packages &amp; Checksums

> **Note:** **v0.4 will be the last version for a while unless bug reports come in — otherwise things will be quiet for a bit.** If you run into any issues, crashes, or campaign quirks, please open an issue on [GitHub Issues](https://github.com/SirBaron/Emperor-Imperium-Edition/issues).

All files verified against [`SHA256SUMS.txt`](SHA256SUMS.txt). *(**v0.4** wraps up a **5-round full-engine audit &amp; fix sweep** covering Story Campaign parity vs. the 2001 retail game, `RULES.TXT` &amp; special units, Pathing &amp; AI, Vulkan 1.2 &amp; shaders, **3-mode Sandworms** including a runtime 4K Emperor worm texture synthesizer and a polished David Lynch 1984 3-petal Film worm, Audio/FMVs, Shell UI/Conquest/Gamepad, In-Game HUD/Radar/Radial Menu, Saves/`OECB7`, LAN/Co-op Netcode, and the Python Launcher/Updater/Extractor. **HD Art Pack v2** archives remain at `v0.3` and are bundled directly on this release for first-time installers.)*

### What's New in v0.4 (Alpha)
- **3-Mode Sandworms (Live Toggle in *Enhanced* Settings):**
  - **Original 2001:** Authentic classic mesh (`526` tris) and retail textures.
  - **HD Emperor (4K):** Smooth Loop-subdivided mesh (`9,184` tris) with **runtime C++ 4K texture synthesis** directly from your own legal retail `DATA/` (horizontally seamless Catmull-Rom upscale, unsharp ridges, alpha-dilated teeth, deterministic procedural micro-detail — zero copyrighted textures bundled).
  - **Film (David Lynch 1984):** Bundled procedural 3-petal unfolding maw (`27,384` tris, `96` curved ivory fangs, seamless side lips, cylindrical collar tuck, outward-facing armor bolsters, and rigid hinge animation).
- **Story Campaign &amp; `.tok` VM Parity (Round 1 &amp; 5):** Fixed `EventObjectDestroyed` latching, `SideBuildObject` refunds/scaling/ConYard checks, `AirStrike`/`AirStrikeDone`, `ObjectChangeSide` cargo transfer &amp; deviation clearing, `ShowTimer`/`HideTimer`, Harkonnen Civil War choice deferral (`confirmCivilWar`), subhouse gate conflicts, Atreides-only Fremen alliance parity, Jump Point raid protection, Phase 1/2 zero-capture stall guard, Tleilaxu betrayal (`tlBetrayed`) &amp; UI color consistency, `OECB7` campaign saves (preserving `coopPartnerFaction_`), tick `T+1` event baselining after load, external `CampaignState` preservation, `SideAIExitMap` `scriptTouchedAi_` tracking, and campaign AI attack-grace &amp; defense reserves.
- **OG `RULES.TXT`, Special Units, Pathing &amp; AI (Round 2 &amp; 5):** Wired retail `[General]` timing constants (`HarvReplacementDelay` free harvester respawn, `HawkStrikeDuration`, `LightningDuration`, `DeviateDuration`), fixed empty-harvester Carryall worm rescues (`carryMode = 1`), fixed dead Carryall cargo &amp; kill credit, stopped holograms from crushing infantry or emitting fake death FX, fixed berserk leech owner fallback, fixed non-hitscan `TLContaminator`, scaled Refinery upgrade unload rates, restricted WormRiders to sand across movement/A*/separation, removed `IMADVSardaukar` deploy trap, fixed AdvCarryall dedup/pickup safety &amp; Orni strafe orbits &amp; `orderRearmAtPad`, added manual Repair Vehicle orders, refined forward-corridor braking &amp; `handleMinRangeDeadzone` escape, fixed `aiNextAirAttackTick_` save/load, fixed `Idle`/`Guard` primary veterancy reload, eliminated AI power-death spirals &amp; `parallelFor` races, and ensured deterministic `exportDiplomacy()`.
- **Vulkan 1.2, Shaders, Audio &amp; FMVs (Round 3):** Fixed GLSL UB (`smoothstep` order in `scene.frag`), `space.frag` non-uniform `texture()` &amp; wrap seam, indexed building vertex-alpha culling, `ctx.readback` resize overrun, `applySkinned` leak, `space_pass` buffer alignment, minimized-window redraw loop, Loop subdivision non-manifold/degenerate edges, `OE_HD_WORM=2` startup parsing, `originalArt` default worm mode, FMV EOF audio tail drain, pause-safe drain clock, A/V sync pacing, `stopFmv()` on battle entry, `ShellAudio` `SDL_BuildAudioCVT` conversion, RT-safe voice reclamation, case-insensitive `disks/` lookup, and standalone `audio.hpp`/`fmv_player.hpp` headers.
- **Shell UI, Conquest, HUD, Gamepad, Saves, Netcode &amp; Updater (Round 4 &amp; 5):** Fixed Settings/Skirmish `Gamepad::A`, Conquest intro hover conflict, Skirmish AI delete guard, Campaign `newCampBtn` keyboard/gamepad access, `updModalOpen` Enter/Space confirm, Ordos AI double-sabotage, Starport-lost HUD tab desync, 720p chat/badge overlap, `rangeIndicator` centering, fallback tracer/explosion &amp; worm fog-of-war leaks, `live_fog` 256 KB stack buffer, atomic `SCRIPTFOG` loading, optional backward-compatible save fields (projectile linger, `affectsBuildings`, frigate delivery, turret vet/berserk, WormRider/EITS crash, spice blooms, RR wave state), kicked-peer closing deadline, APC surrender passenger ejection &amp; cargo pruning, paused `OE_HD_WORM`/`OE_CLOTH` live updates, Windows `resource.cfg` `\r\r\n`, Linux `zenity`/`kdialog` UTF-8 &amp; headless dialog safety, updater 4-part/`rc` version parsing &amp; locked-binary rollback, and SxS manifest version generation (`0.4.0.0`).

| Package | Type | Size | SHA-256 Prefix | Download |
| :--- | :--- | :---: | :--- | :---: |
| **`EmperorImperium-v0.4-Engine-win64.zip`** | Windows x64 Engine | `80.5 MiB` | `cf4735db9543a926…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.4/EmperorImperium-v0.4-Engine-win64.zip) |
| **`EmperorImperium-v0.4-Engine-linux-x86_64.tar.gz`** | Linux x86\_64 Engine | `10.3 MiB` | `922309fbbc5236d0…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.4/EmperorImperium-v0.4-Engine-linux-x86_64.tar.gz) |
| **`EmperorImperium-v0.3-HD-Pack-1-Models.zip`** | Optional HD 3D Models (v2) | `73.0 MiB` | `119e63d49e238457…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.4/EmperorImperium-v0.3-HD-Pack-1-Models.zip) |
| **`EmperorImperium-v0.3-HD-Pack-2-Textures-Part1.zip`** | Optional HD Textures (v2, DDS) | `521.4 MiB` | `b1b7ac227f0da0a0…` | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.4/EmperorImperium-v0.3-HD-Pack-2-Textures-Part1.zip) |
| **`SHA256SUMS.txt`** | Combined Release Checksums | `<1 KB` | &mdash; | [Download](https://github.com/SirBaron/Emperor-Imperium-Edition/releases/download/v0.4/SHA256SUMS.txt) |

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
