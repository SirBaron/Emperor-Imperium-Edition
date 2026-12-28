# Tactical Rebalance Mod (Starter Pack)

A ready-made, non-destructive **partial override mod** for *Emperor: Imperium Edition* (`v0.7.1+`), inspired by the community balance ideas in [GitHub issue #118](https://github.com/SirBaron/Emperor-Imperium-Edition/issues/118). Contains **zero retail copyrighted assets** — it only patches the specific `rules.txt` and `artini.txt` values below.

## Install & Activate

1. Download [`TacticalRebalance-Mod.zip`](../TacticalRebalance-Mod.zip) and extract it so the folder sits at:
   ```text
   <Emperor Imperium Edition>/Mods/TacticalRebalance/
     model/rules.txt
     model/artini.txt
     README.md
   ```
2. Launch *Emperor: Imperium Edition*.
3. Open **Settings → Enhanced → Gameplay & selection → Active mod (`Mods/`)** and choose **`TacticalRebalance`** *(or launch with `--mod TacticalRebalance`)*.
4. Start a Skirmish or Campaign battle.

> **LAN Multiplayer:** All players in a LAN match must activate the same mod folder (the engine automatically hashes `Mods/<ModName>/` into the LAN content hash to prevent desyncs).

## What This Mod Changes

| Feature | Change |
| :--- | :--- |
| **Restored Advanced Windtraps** | Adds buildable `ATAdvWindtrap`, `HKAdvWindtrap`, and `ORAdvWindtrap` (uses retail unused `*_UpgrdWindtrap` 3D models via `artini.txt`; requires upgraded ConYard, Tech 3, `450` cost, `+250` power, `2400` HP). |
| **Harkonnen Engineer** | Gains `Repair = TRUE` (repairs damaged friendly vehicles & cures Leech larvae) plus `700` HP while keeping `Engineer = TRUE` building capture/repair. |
| **Advanced Carryalls (All 3 Houses)** | `ATADVCarryall`, `HKADVCarryall`, and `ORADVCarryall` gain `Repair = TRUE` flying mobile vehicle repair support, `1200` HP, `CanSelfRepair = 1`, and `1600` cost. Undamaged units remain airliftable. |
| **Harkonnen ADP** | Boosted spice-field survivability (`2200` HP, `CanSelfRepair = 1`, `1350` cost, `600` build time, faster `HKADPGun` reload `8`). |
| **Ordos EITS** | Equipped with a reusable homing anti-air + anti-ground missile turret (`OREITSMissileTurret` / `OREITSMissile_B`, `260` dmg, `10`-tile range, `30`-tick reload), `1900` HP, `1600` cost, `8.5` speed. |
| **Ordos Specialist Roster** | Faster/cheaper `ORDustScout`, beefier shielded `ORLaserTank` / `ORAPC` / `ORDeviator`, faster `ORKobra`, tougher `ORChemical` / `ORMortar` / `ORSaboteur`. |
| **General Balance** | Tuned `ATKindjal`, `ATSniper`, `ATTrike`, `HKFlame`, and `HKInkVine`. |
| **Superweapons & Repair Range** | Faster `ATHawkWeapon` (`3800` ticks) & `ORBeamWeapon` (`5200` ticks), longer `HawkStrikeDuration` (`600`) & `LightningDuration` (`375`), `RepairTileRange = 12`. |
| **Expanded Bonus Crates** | Adds `CrateGift = TRUE` across 15 additional House and Subhouse units. |

## Customizing It Yourself

Open `model/rules.txt` and `model/artini.txt` in any text editor — every number is commented and uses standard retail *Emperor: Battle for Dune* keys. See:
- [`MODDING_GUIDE.md`](../../MODDING_GUIDE.md) — Step-by-step modding guide, recipes, and current capabilities.
- [`MODDING_RULES.md`](../../MODDING_RULES.md) — Complete `RULES.TXT` & `ARTINI.TXT` key reference.

## Not Yet Moddable via Pure `rules.txt`

These 3 ideas from `#118` live in C++ simulation logic rather than `rules.txt` today:
- **Atreides Engineer infantry-medic healing** (`Repair = TRUE` repairs vehicles/aircraft and cures Leeches, not infantry).
- **Direct damage on Atreides Hawk Strike** (only `HawkStrikeDuration` and `BuildTime` are data-driven).
- **Direct damage on Ordos Chaos Lightning** (only `LightningDuration` and `BuildTime` are data-driven).
