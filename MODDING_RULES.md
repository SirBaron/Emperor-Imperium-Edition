# Modding `RULES.TXT` & `ARTINI.TXT` — Emperor: Imperium Edition

> **Searchable Web Reference & Modding Hub:** [https://sirbaron.github.io/Emperor-Imperium-Edition/reference.html](https://sirbaron.github.io/Emperor-Imperium-Edition/reference.html)

> **New to modding Imperium Edition?** Start with the **[Modding Guide (`MODDING_GUIDE.md`)](MODDING_GUIDE.md)** for step-by-step setup, copy-paste recipes, and current capabilities, or try the ready-made **[`TacticalRebalance` starter mod](mods/TacticalRebalance/)** ([download zip](mods/TacticalRebalance-Mod.zip)).

*Emperor: Imperium Edition* reads **100% standard retail *Emperor: Battle for Dune* (2001 / v1.09) `RULES.TXT` and `ARTINI.TXT` keys**. There are no hidden or proprietary custom keys.

Starting in **v0.6.16**, you can drop a loose **`rules.txt`** (and/or **`artini.txt`**) override into an **`Overrides/`** folder to tweak balance, stats, weapons, or art references without modifying your retail `DATA/` archives.

> **Copyright Note:** Retail `RULES.TXT` and `ARTINI.TXT` are copyrighted *Emperor: Battle for Dune* data and are **not redistributed** with Imperium Edition. You can either write a small partial override file (recommended — see below) or extract your own copy from your retail `DATA/MODEL0001.RFD` / `MODEL0002.RFD`.

---

## Quick Start

Create an **`Overrides/`** folder in your *Emperor Imperium Edition* folder (right next to `DATA/` or the game folder — the engine checks `<game>/Overrides/`, `<data_parent>/Overrides/`, `<cwd>/Overrides/`, and `Overrides-HD/` in that order). You can also point directly to a file with the `OE_RULES_OVERRIDE` environment variable.

Place a file named **`rules.txt`** (case-insensitive on both Windows and Linux) inside `Overrides/`:

```ini
// Example partial Overrides/rules.txt — only list what you want to change!

[General]
MinWormRideWaitDelay = 125      // 5 seconds at 25 ticks/sec
GuardTileRange = 14

[ATMinotaurus]
Cost = 1000
Health = 950

[ATInfantry]
Cost = 40
Speed = 2.4
```

### How Override Merging Works
- **Partial OR full files:** You only need to include the sections and keys you want to change. Untouched units, buildings, weapons, and `[General]` settings keep their retail values.
- **Works in both modes:** Loose `Overrides/rules.txt` and `Overrides/artini.txt` work identically whether **HD Art** is enabled or disabled (**Original 2001** mode).
- **Special sections:**
  - `[BuildingTypes]` / `[UnitTypes]` **append** new unique entries without wiping the retail lists.
  - `Occupy`, `DeployTile`, and `DeployAngle` replace the existing footprint/deploy list for that building if present in your override.
  - Including `VeterancyLevel` replaces that unit/building's veterancy table cleanly; normal keys listed above `VeterancyLevel` update the base stats.
  - Setting a boolean key to `False` properly overrides retail `True` values.
- **Crash-safe loading:** Empty, unreadable, or oversized (`> 16 MB`) override files log a warning to stderr and are safely skipped.
- **LAN Multiplayer:** The engine automatically mixes `Overrides/rules.txt` into the LAN content hash, so modded players cannot accidentally desync against unmodded peers. Everyone in a LAN match should use the exact same `Overrides/rules.txt`.

> **Timing Tip:** *Emperor* runs its simulation at **25 ticks per second** (`100` ticks = 4 seconds, `1000` ticks = 40 seconds).

---

## `[General]` Keys

| Key | Type | Default | Description |
| :--- | :---: | :---: | :--- |
| `SpiceValue` | int | `200` | Credit value multiplier for harvested spice |
| `RepairRate` | int | `12` | Building/unit repair tick rate |
| `RearmRate` | int | `50` | Aircraft rearm rate on helipad |
| `MinCarryTileDist` | int | `10` | Minimum distance before Carryall picks up a Harvester |
| `MaxBuildingPlacementTileDist` | int | `6` | Max build placement radius from friendly structures |
| `GuardTileRange` | int | `12` | Auto-acquire radius while in Guard mode (clamped `4..32`) |
| `SuppressionDelay` | int | `200` | Ticks suppressed infantry stay down (`0..10000`) |
| `SuppressionProb` | int | `5` | 1-in-N hits triggers infantry suppression |
| `StormMinWait` / `StormMaxWait` | int | `7500` / `1500` | Base + random ticks between sandstorms |
| `StormMinLife` / `StormMaxLife` | int | `2000` / `2500` | Base + random sandstorm lifetime in ticks |
| `StormKillChance` | int | `127` | Sandstorm unit kill/pickup chance (`1..32767`) |
| `CashDeliveryWhenNoSpiceAmountMin` / `Max` | int | `10000` / `20000` | Periodic credit grant range on no-spice maps |
| `CashDeliveryWhenNoSpiceFrequencyMin` / `Max` | int | `4000` / `8000` | Ticks between no-spice credit deliveries |
| `StarportCostUpdateDelay` | int | `1500` | Ticks between Starport market price updates |
| `StarportCostVariationPercent` | int | `40` | Starport price fluctuation percentage |
| `StarportStockIncreaseProb` | int | `90` | Chance Starport restocks an item each cycle |
| `StarportStockIncreaseDelay` | int | `1000` | Ticks between Starport restock attempts |
| `StarportMaxDeliverySingle` | int | `6` | Max units per Starport order slot |
| `FrigateCountdown` | int | `2500` | Starport Frigate delivery wait (ticks) |
| `FrigateTimeout` | int | `1000` | Starport Frigate departure timeout (ticks) |
| `RepairTileRange` | int | `10` | Repair vehicle auto-scan radius |
| `WormRiderLifespan` | int | `1000` | Fedaykin WormRider duration in ticks |
| `MinWormRideWaitDelay` | int | `100` | Minimum Fedaykin thumper summon delay (`25..2500` ticks) |
| `MaxWormRideWaitDelay` | int | `2000` | Maximum Fedaykin thumper wait ceiling (ticks) |
| `WormAttractionRadius` | int | `32` | Sandworm vibration detection radius |
| `InfRockRangeBonus` | int | `2` | Extra range bonus for infantry standing on InfRock |
| `HeightRangeBonus` | int | `1` | High-ground range bonus |
| `HarvReplacementDelay` | int | `1000` | Free Harvester replacement delay (ticks) |
| `HawkStrikeDuration` | int | `500` | Atreides Hawk Strike effect duration (ticks) |
| `LightningDuration` | int | `300` | Ordos Chaos Lightning effect duration (ticks) |
| `DeviateDuration` | int | `500` | Deviator mind-control duration (ticks) |
| `CampaignAttackMoney` / `CampaignDefendMoney` | int | `5000` / `2500` | Starting credits for campaign attacks / defenses |
| `UnitValueAttacker` / `UnitValueDefender` | int | `20` / `5` | Campaign battle starting unit value budgets |
| `UnitValueReserves` | int | `20` | Campaign reserve army budget |
| `UnitValueInitialReinforcements` / `SubsequentReinforcements` | int | `20` / `10` | Campaign reinforcement wave budgets |
| `TicksBetweenReinforcements` / `Variation` | int | `6600` / `600` | Campaign reinforcement interval |
| `TicksBeforeReinforcementsForMessage` | int | `100` | Lead time before reinforcement warning announcement |
| `EasyBuildTime` / `NormalBuildTime` / `HardBuildTime` | int | `75` / `100` / `125` | Build time percentage by difficulty (`25..300`) |
| `EasyBuildCost` / `NormalBuildCost` / `HardBuildCost` | int | `50` / `100` / `125` | AI build cost percentage by difficulty (`25..300`) |

Also reads `[StormUnit] Speed` (`0..32`), `[ATHawkWeapon]` / `[ATHawkStrike] BuildTime`, and `[ORBeamWeapon]` / `[ORChaosLightning] BuildTime`.

---

## Building Section Keys

Registered under `[BuildingTypes]`.

| Category | Keys |
| :--- | :--- |
| **Identity & Tech** | `House`, `Group`, `PrimaryBuilding`, `SecondaryBuilding`, `TechLevel`, `Score`, `Selectable`, `CountsForStats`, `ExcludeFromSkirmishLose`, `ExcludeFromCampaignLose` |
| **Economy & Power** | `Cost`, `BuildTime`, `PowerUsed`, `PowerGenerated`, `DisableWithLowPower`, `DisableIfNoSpiceOnMap` |
| **Durability & Defense** | `Health` / `HitPoints`, `Armour`, `StormDamage`, `ExplosionType`, `RoofHeight`, `ViewRange`, `RangeIndicator`, `UnstealthRange`, `GetsHeightAdvantage`, `PopupTurret`, `Wall`, `AiDefence` |
| **Role Flags** | `ConYard`, `Factory`, `Barracks`, `Refinery`, `Radar`, `Starport`, `CanBePrimary`, `CanBeEngineered`, `Upgraded` / `UpgradedPrimaryRequired` |
| **Upgrades** | `UpgradeCost`, `UpgradeBuildTime` / `UpgradeTime`, `UpgradeTechLevel` |
| **Footprint & Spawning** | `Occupy`, `DeployTile`, `DeployAngle`, `GetUnitWhenBuilt`, `ObjectTypeWhenGone`, `NumInfantryWhenGone` |
| **Weapons** | `TurretAttach` (comma-separated turret section names) |

---

## Unit Section Keys

Registered under `[UnitTypes]`.

| Category | Keys |
| :--- | :--- |
| **Identity & Tech** | `House`, `UnitGroup`, `PrimaryBuilding`, `SecondaryBuilding`, `UpgradedPrimaryRequired`, `TechLevel`, `Score`, `AiThreat`, `Selectable`, `CountsForStats`, `ExcludeFromSkirmishLose`, `ExcludeFromCampaignLose` |
| **Cost & Mobility** | `Cost`, `BuildTime`, `Size`, `Speed`, `MechSpeed`, `TurnRate`, `Terrain`, `CanMoveAnyDirection`, `Mech`, `DisableIfNoSpiceOnMap` |
| **Durability & Armour** | `Health` / `HitPoints`, `Armour` (supports `Type, Pct, InfRock`), `ShieldHealth`, `CanSelfRepairShield`, `CanSelfRepair`, `StormDamage`, `ExplosionType`, `CanBeRepaired`, `CanBeSuppressed`, `CanBeDeviated`, `CantBeLeeched`, `HitSlowDownAmount`, `HitSlowDownDuration` |
| **Role Flags** | `Infantry`, `Aircraft` / `CanFly`, `Harvester`, `Carryall`, `AdvancedCarryall`, `Engineer`, `Repair`, `Saboteur`, `Infiltrator`, `APC`, `MCV`, `Projector`, `NiabTank`, `DeployInf`, `Starportable`, `CrateGift`, `AirborneMine`, `Resource`, `Lifespan` |
| **Combat & Crushing** | `TurretAttach`, `FiresWhileMoving` / `CanFireWhileMoving`, `Crushes`, `Crushable`, `PrefersCrush`, `GetsHeightAdvantage`, `GetsInfRockRangeBonus`, `ViewRange`, `TeleportSleepTime` |
| **Stealth & Worms** | `Stealth` / `Stealthed`, `StealthedWhenStill`, `UnstealthRange`, `TastyToWorms`, `WormAttraction`, `ReinforcementValue` |
| **Economy** | `SpiceCapacity`, `UnloadRate` |

---

## Turret, Bullet, Explosion & Warhead Keys

- **Turret section** (referenced by `TurretAttach`):
  - `Bullet`, `ReloadCount`, `TurretYRotationAngle`, `TurretMinYRotation`, `TurretMaxYRotation`, `TurretBulletCount`, `TurretDisableIfUnitDeployed`, `TurretDisableIfUnitUndeployed`
- **Bullet section** (referenced by Turret `Bullet`):
  - `Damage`, `MinRange`, `MaxRange`, `Speed`, `Trajectory`, `Continuous`, `Homing`, `BlastRadius`, `DamageFriendly`, `FriendlyDamageAmount`, `ReduceDamageWithDistance`, `LingerDuration`, `LingerDamage`, `AntiAircraft`, `AntiGround`, `Deviate`, `Leech`, `Infantry`, `Gassed`, `Burnt`, `Shot`, `ExplosionType`, `Warhead`
- **Explosion section** (referenced by `ExplosionType`):
  - `Damage`, `BlastRadius`, `Size`, `Lifespan`, `HomingDelay`, `DamageToTile`, `Warhead`, `Resource`, `ExplosionType`
- **Warhead section** (referenced by `Warhead`):
  - Any `<ArmourType> = <Percent>` entry (e.g. `Light = 100`, `Heavy = 50`, `Building = 25`).

---

## Veterancy Block Keys

Inside any building or unit section, each `VeterancyLevel = <scoreThreshold>` starts a new tier (bonuses inherit cumulatively from the previous tier):

- `ExtraDamage`
- `ExtraRange`
- `ExtraArmour`
- `ExtraROF` / `ExtraRateOfFire` / `RateOfFire`
- `ExtraReload` / `ExtraReloadSpeed`
- `ExtraViewRange` / `ViewRange`
- `Health` / `HitPoints`
- `Speed` *(units only)*
- `CanSelfRepair`
- `Stealth` / `Stealthed`
- `Elite` *(units only — allows returning elite infantry to barracks)*

---

## `Overrides/artini.txt`

Place a partial or full **`artini.txt`** in `Overrides/` to remap model and icon references for any unit or building section:

| Key | Description |
| :--- | :--- |
| `Xaf` | Model filename stem (engine resolves `Units/<Xaf>_H0.xbf` or `Buildings/<Xaf>_H0.xbf`) |
| `Icon` | Sidebar icon key |
| `IconGrey` | Disabled/greyed sidebar icon key |

---

## Classic 2001 Mod Compatibility (`Mods/<ModName>/`)

Starting in **v0.7.1**, *Emperor: Imperium Edition* can load classic *Emperor: Battle for Dune* (2001) mods directly from a **`Mods/<ModName>/`** folder without overwriting your retail `DATA/` files.

### Supported Layout
Drop each mod into its own subfolder inside `Mods/` (next to the launcher / `DATA/`). Both classic packed archives and loose retail-layout directories are supported:

```text
Mods/
  MyClassicMod/
    MODEL0001.RFH / MODEL0001.RFD     # Classic packed archives
    3DDATA0001.RFH / 3DDATA0001.RFD
    MAPS0001.RFH / MAPS0001.RFD
    model/rules.txt                   # Full OR partial rules.txt
    model/artini.txt                  # Full OR partial artini.txt
    3ddata/                           # Custom .xbf meshes & .tga/.png textures
    strings/                          # String overrides
    ai/                               # AI script overrides
    maps/<MapFolder>/test.xbf         # Loose skirmish/campaign maps
    SFX/AUDIO.BAG                     # Sound effects bag
    DIALOG/DIALOG.BAG                 # Voice/dialog bag
    MUSIC/music.bag                   # Music bag
```

### How It Works
- **Priority order:** Active mod files override retail `DATA/` **and** `Overrides-HD/` models/textures so custom mod `.xbf` meshes and `.tga`/`.png` textures appear faithfully even with HD Art enabled. Loose `Overrides/rules.txt` and `Overrides/artini.txt` still layer on top afterward.
- **Full or partial `rules.txt` / `artini.txt`:** Full retail replacements are detected automatically (`[BuildingTypes]` + `[UnitTypes]` present, or `artini.txt` with `>= 100` sections); smaller partial files merge onto the retail base.
- **Dynamic modded units & buildings:** New units and buildings added in a mod's `rules.txt` are automatically registered for rendering, appended to the matching faction/subhouse sidebar build tabs, and included in AI infantry/vehicle rosters.
- **Audio & maps:** Mod `SFX/AUDIO.BAG`, `DIALOG/DIALOG.BAG`, `MUSIC/music.bag`, `MAPS*.RFH`/`.RFD`, and loose `maps/<MapFolder>/test.xbf` maps are discovered automatically when the mod is active.
- **Activating a mod:**
  - In-game: **Settings -> Enhanced -> Gameplay & selection -> Active mod (Mods/)** (takes effect on the next battle).
  - Command line: `--mod <ModName>` or `--mod "/path/to/mod"`.
- **LAN Multiplayer:** The active mod name, relative file list/sizes, and key `rules.txt` / `artini.txt` / `.rfh` contents are hashed into the LAN content hash to prevent desyncs.

---

## Other Mod Folders

- **Custom Soundtrack:** Drop `.mp3` files into `Overrides/Music/` (see main [`README.md`](README.md)).
- **Custom 3D Models & Textures:** Place replacements in `Overrides-HD/` mirroring the archive folder structure (`Units/`, `Buildings/`, `Textures/`).
