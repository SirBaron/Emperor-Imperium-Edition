# Modding Guide — Emperor: Imperium Edition

> **Interactive Website & Searchable Key Reference:** [https://sirbaron.github.io/Emperor-Imperium-Edition/](https://sirbaron.github.io/Emperor-Imperium-Edition/)

Welcome! *Emperor: Imperium Edition* has built-in, non-destructive modding support for balance tweaks, custom weapons, restored/new units & buildings, classic 2001 `.RFH`/`.RFD` mods, custom 3D models/textures, audio bags, maps, and soundtracks — without ever touching your retail `DATA/` folder.

- **Complete Key Reference:** [`MODDING_RULES.md`](MODDING_RULES.md) — every supported `[General]`, Building, Unit, Turret, Bullet, Explosion, Warhead, Veterancy, and `artini.txt` key.
- **Ready-Made Example Mod:** [`mods/TacticalRebalance/`](mods/TacticalRebalance/) ([download `TacticalRebalance-Mod.zip`](mods/TacticalRebalance-Mod.zip)) — a working partial mod demonstrating restored buildings, custom turrets/missiles, dual-role Engineers, mobile-repair Carryalls, balance tweaks, and expanded crate gifts.

---

## 1. Modding Layers & Load Priority

Imperium Edition loads files in this order (later layers win):

1. **Retail `DATA/`** — Your base *Emperor: Battle for Dune* v1.00 / v1.09 installation (read-only, never modified).
2. **`Overrides-HD/`** — Optional 8X HD Art Pack v2 models and DDS textures.
3. **Active Classic Mod (`Mods/<ModName>/`)** — Selected in **Settings → Enhanced → Gameplay & selection → Active mod (`Mods/`)** or via `--mod <ModName>`. Overrides both retail `DATA/` and `Overrides-HD/` so custom mod art shows faithfully even with HD Art enabled.
4. **Loose `Overrides/`** — Quick personal tweaks (`Overrides/rules.txt`, `Overrides/artini.txt`, `Overrides/Music/*.mp3`). Always layers on top of everything else.

> **LAN Multiplayer Safety:** Both `Overrides/rules.txt` and the active `Mods/<ModName>/` directory (names, sizes, and key `rules.txt` / `artini.txt` / `.rfh` contents) are mixed into the **LAN content hash**, so players with mismatched mods cannot accidentally desync.

---

## 2. Folder Layout for `Mods/<ModName>/`

Create a subfolder inside `Mods/` (next to the game launcher or `DATA/`). You can ship loose retail-layout folders, classic packed `.RFH`/`.RFD` archives, or both:

```text
Mods/
  MyMod/
    MODEL0001.RFH / MODEL0001.RFD     # Optional classic packed archives
    3DDATA0001.RFH / 3DDATA0001.RFD
    MAPS0001.RFH / MAPS0001.RFD
    model/rules.txt                   # Full OR partial rules.txt override
    model/artini.txt                  # Full OR partial artini.txt override
    3ddata/Units/                     # Custom .xbf meshes
    3ddata/Buildings/
    3ddata/Textures/                  # Custom .tga / .png textures
    strings/                          # String table overrides
    ai/                               # AI script files
    maps/<MapFolder>/test.xbf         # Custom skirmish/campaign maps
    SFX/AUDIO.BAG                     # Sound effects bag
    DIALOG/DIALOG.BAG                 # Voice/dialog bag
    MUSIC/music.bag                   # Music bag
```

### Partial vs Full `rules.txt`
- **Partial (recommended):** Include only the sections and keys you want to change. Untouched units, buildings, weapons, and `[General]` settings keep their retail values.
- **Full replacement:** Automatically detected when both `[BuildingTypes]` and `[UnitTypes]` contain a full replacement set (or `artini.txt` has `>= 100` sections).
- **Safe parsing:** Invalid, empty, or oversized (`> 16 MB`) files log a warning and are skipped instead of crashing.
- **Timing:** The simulation runs at **25 ticks per second** (`100` ticks = 4 seconds, `1000` ticks = 40 seconds).

---

## 3. Activating & Testing Your Mod

- **In-game:** **Settings → Enhanced → Gameplay & selection → Active mod (`Mods/`)** (applies on the next battle).
- **Command line:**
  - `--mod MyMod` (loads `Mods/MyMod/`)
  - `--mod "/full/path/to/MyMod"`
  - `OE_RULES_OVERRIDE=/path/to/rules.txt` (quick single-file override test)
- **Checking logs:** Launch from terminal (Linux) or `Play Emperor Imperium Edition.bat` (Windows) and look for `[rules] loaded active mod rules.txt ...`.

---

## 4. What You Can Do Right Now (With Copy-Paste Recipes)

### A. Tweak Unit / Building Stats & Balance
Only list the keys you want to change:
```ini
[ORLaserTank]
Health = 850
ShieldHealth = 400
Speed = 12.5
```

### B. Give Any Unit a Custom Turret, Homing Missile, or Weapon
You can attach a brand-new turret section, bullet section, and warhead section to an unarmed or existing unit — for example, turning the Ordos EITS into a reusable anti-air/anti-ground missile gunship:
```ini
[OREITS]
TurretAttach = OREITSMissileTurret

[OREITSMissileTurret]
Bullet = OREITSMissile_B
ReloadCount = 30
TurretYRotationAngle = 25

[OREITSMissile_B]
Damage = 260
MinRange = 1
MaxRange = 10
Speed = 16
Homing = TRUE
AntiAircraft = TRUE
AntiGround = TRUE
BlastRadius = 24
Warhead = OREITSMissile_W

[OREITSMissile_W]
Aircraft = 115
Light = 100
Medium = 85
Heavy = 75
None = 65
Building = 65
CY = 50
```

### C. Restore Unused Retail Buildings or Add New Ones
1. Add the new ID under `[BuildingTypes]` (appends without wiping retail entries).
2. Define its section in `model/rules.txt` with a valid `PrimaryBuilding`, `Cost > 0`, `BuildTime > 0`, and `Occupy` footprint.
3. Map its 3D model and sidebar icon in `model/artini.txt`.

> **Important Sidebar Rules:**
> - Set `House = AT`, `House = HK`, or `House = OR` (or a subhouse prefix: `FR`/`IM`/`IX`/`TL`/`GU`) so the engine places it on the matching faction's build tab.
> - **Avoid `"upgrd"` inside a new building's ID** (the sidebar filter hides IDs containing `"upgrd"` because retail uses those internally for mesh upgrades). Name restored windtraps e.g. `ATAdvWindtrap` and point `Xaf = AT_UpgrdWindtrap` in `artini.txt`!

```ini
// model/rules.txt
[BuildingTypes]
ATAdvWindtrap

[ATAdvWindtrap]
House = AT
PrimaryBuilding = ATConYard
UpgradedPrimaryRequired = TRUE
TechLevel = 3
Cost = 450
BuildTime = 360
PowerGenerated = 250
Health = 2400
Armour = Building
Occupy = bb
Occupy = bb
```
```ini
// model/artini.txt
[ATAdvWindtrap]
Xaf = AT_UpgrdWindtrap
Icon = icons\AT_Windtrap.tga
IconGrey = icons\grey_AT_Windtrap.tga
```

### D. Assign Special Unit Roles & Flags
Existing role flags can be mixed and matched directly in `rules.txt`:
- **`Repair = TRUE`** — Enables automatic & manual repair of damaged friendly vehicles/landed aircraft and cures Tleilaxu Leech larvae! Works on engineers (`HKEngineer`) and flying Carryalls (`ATADVCarryall` / `HKADVCarryall` / `ORADVCarryall`) too.
- **`Engineer = TRUE`** — Enables capturing/repairing buildings.
- **`ShieldHealth = <int>`** + **`CanSelfRepairShield = 1`** — Adds a regenerating hull-contour energy shield.
- **`CanSelfRepair = 1`** — Passive HP regeneration.
- **`Stealth = TRUE`** / **`StealthedWhenStill = TRUE`** — Stealth cloak.
- **`CrateGift = TRUE`** — Adds the unit to the random bonus crate unit-gift pool.
- **`VeterancyLevel = <score>`** — Customize veterancy tiers (`ExtraDamage`, `ExtraRange`, `ExtraArmour`, `ExtraROF`, `Health`, `Speed`, `CanSelfRepair`, `Stealth`, `Elite`).

### E. Custom 3D Models, Textures, Audio & Music
- **Models/Textures:** Drop `.xbf` meshes or `.tga`/`.png` textures under `Mods/<ModName>/3ddata/...` (or `Overrides-HD/` for global personal overrides).
- **Sound / Voices / Music:** Drop `SFX/AUDIO.BAG`, `DIALOG/DIALOG.BAG`, or `MUSIC/music.bag` into your mod folder. Partial `SFX/` overrides safely preserve retail voice hooks.
- **Custom Soundtrack (MP3):** Drop `.mp3` files into `Overrides/Music/`.
- **Custom Maps:** Place `maps/<MapFolder>/test.xbf` (or packed `MAPS*.RFH`/`.RFD`) inside your mod folder.

---

## 5. Current Limitations (Not Yet Exposed to `rules.txt`)

To stay transparent about what currently lives in C++ engine code rather than data files:
- **Infantry-medic healing:** `Repair = TRUE` repairs vehicles, landed aircraft, and cures Leech larvae, not infantry HP.
- **Direct damage on superweapons:** `ATHawkWeapon` (`HawkStrikeDuration`, `BuildTime`) and `ORBeamWeapon` (`LightningDuration`, `BuildTime`) do not yet expose a direct-damage key in `rules.txt`.
- **Custom shader VFX & arbitrary scripting:** New post-process shaders, custom UI panels, and custom C++ AI logic require engine-side changes.
- **Custom voice lines for brand-new unit IDs:** New unit IDs without a mapped retail hook fall back gracefully rather than registering brand-new `DIALOG.BAG` voice tables.

---

## 6. Sharing Your Mod

Package `Mods/<ModName>/` as a `.zip` containing **only your own modified files** (never redistribute copyrighted retail `DATA/`, full retail `RULES.TXT`, `ARTINI.TXT`, models, or audio). Users simply extract your zip into `Mods/` and pick it in Settings!


---

## 7. New in `v0.7.7 (Alpha)` — Complete Modding Overhaul

- **Mod Manager UI (`Main Menu → Mods`):** Discover mods with `mod.json` metadata, enable/disable, reorder load priority (higher # overrides lower #), run live validation, and open your `Mods/` folder.
- **Multi-Mod Stacking (`OE_ACTIVE_MOD=ModA,ModB`):** Stack multiple partial mods (comma/semicolon-separated) — `rules.txt`, `artini.txt`, `strings/overrides.txt`, `ai/overrides.ini`, audio bags, and loose assets all merge sequentially lowest → highest priority.
- **Loose Modern Assets:** Drop Blender binary glTF (`.glb`) models into `3ddata/Units/` or `3ddata/Buildings/`, `.png`/`.dds`/`.tga` textures/icons into `3ddata/Textures/`, and `.wav`/`.mp3` clips into `SFX/` or `DIALOG/`.
- **Plain-Text Strings (`strings/overrides.txt`):** Override display names (`ID = Name` or `ID.Name = Name`) and tooltips (`ID.Tooltip = Text`) in UTF-8 without touching binary string tables.
- **New Gameplay Hooks:**
  - `WeaponFireSfx = <clip>` on `Bullet`/`Turret` sections
  - `VoiceSet = <unitId>` on units
  - `RepairInfantry = TRUE` on units (medic healing of nearby friendly infantry)
  - Optional direct splash damage on `[ATHawkWeapon]` and `[ORBeamWeapon]` (`Damage`, `BlastRadius`, `Warhead`)
  - `ai/overrides.ini` (`[Default]`, `[Atreides]`, `[Harkonnen]`, `[Ordos]`) with `ThinkInterval`, `AttackGroupSize`, `MaxHarvesters`, `MaxWindtraps`, `MaxRefineries`, `MaxFactories`, `MaxBarracks`, `DefenceRadius`
- **Built-In Mod Validator:** Run in-game (**Mods → Validate Mod**) or headless CLI (`render --validate-mod DATA_DIR MOD_NAME_OR_PATH`, exits `0` on PASS / `1` on ERROR).
- **Mod Sandbox Mode:** Toggle **SANDBOX** in Skirmish Rules (or `--sandbox` / `OE_SANDBOX=1`) for ≥ 500,000 credits, 10× build speed, and `F6` (reveal map), `F7` (instant build), `F8` (spawn unit).
- **Starter Templates:** [`mods/StarterBalance/`](mods/StarterBalance/) ([zip](mods/StarterBalance-Mod.zip)), [`mods/StarterNewUnit/`](mods/StarterNewUnit/) ([zip](mods/StarterNewUnit-Mod.zip)), and [`mods/TacticalRebalance/`](mods/TacticalRebalance/) ([zip](mods/TacticalRebalance-Mod.zip)).

---

## 8. Imperium Map Editor Studio (`v0.8.2` — Maps up to `1024×1024`)

Create, edit, import, share, and playtest custom **Imperium-only Skirmish maps** (`64×64` up to `1024×1024`) on **Windows, Linux, and macOS** — zero extra dependencies required.

### Launching the Editor
- **Windows:** `Emperor Map Editor.exe` *(or `Emperor Map Editor.bat`)*
- **Linux:** `Emperor Map Editor.sh`
- **macOS:** `Emperor Map Editor.app` *(or `Emperor Map Editor.command`)*

### Drop-In Custom Maps (`Maps/<MapName>/`)
Saving a map in the editor writes directly into **`Maps/<MapName>/`** containing:
- `test.xbf` — Smooth contoured off-grid terrain mesh, retail cliff finishing (`smooth_cliffs`, `rock_faces.refine`, `rock_faces.ledges`), baked `cliff_debris` talus boulders &amp; clutter stones, spawns, spice blooms, and objects
- `test.cpt` — Artist-baked overlay (`≤ 2048×2048`, DXT3) with biome-calibrated directional sun shadows, crevice AO, wind-blown sand drifts, mineral rock weathering, worn ramp tracks, and terracotta spice halos (open flat sunlit sand stays transparent for HD dune ripples)
- `map.inf` — `WIDTH`, `HEIGHT`, `PLAYERS`
- `test.lit` — Sun vector &amp; terrain/model ambient/diffuse lighting

Any folder with `test.xbf` inside `Maps/` is **automatically listed in Skirmish → Custom Maps** (no `#M` prefix or mod activation needed; maps larger than `256×256` show a gold **`XL`** badge).

### Key Studio Features
- **Instant 1-Click `🎲 Random` &amp; Seed Generator:** 6 continental canyon templates (`Balanced Basin`, `Mesa Fortress`, `Canyon Corridors`, `Open Dune Sea`, `Dual Ridge`, `Star Fortress`) across **Arrakis, Caladan, Giedi Prime, and Heighliner**, `64×64`..`1024×1024`, `2–8` players, `Square` lock, Rock %, Cliff Height, Spice, and Dune sliders. Seeds are preserved when reopening `New / Gen` so you can tweak sliders on the exact same layout.
- **2D + Live WebGL2 3D Preview:** Real retail textures (with procedural fallback if `DATA/` is absent), smooth contoured cliffs, real-time 5-tap cast cliff shadows, crevice AO, wind-blown sand drifts, sparse talus &amp; outcrop clusters (`Clutter` toggle), atmospheric sky dome, and sleek tactical ground rings/chevrons.
- **Pro Sculpting &amp; Prefabs:** Continuous interpolated brushes, 5 falloff curves (`Smooth`, `Linear`, `Sharp`, `Plateau`, `Dome`), `Terrace`, `Erode`, `Ramp` (with live slope warning + `Shift+Drag` height swap), **6 rotatable Dune prefabs** (including a 2-tier `Fortress Mesa`), `Marquee` Copy/Paste/Flip/Flatten/Fill (including objects &amp; blooms), `Select/Move/Rotate` Entity Inspector (`Flatten Rock Pad Here`), 1-click Height Eyedropper, `GROUND TINT` painter, live Symmetry &amp; whole-map Mirror/Rotate, and chunked delta Undo/Redo.
- **1-Click `⚡ Auto-Fix`, Validator &amp; Sharing:** Automatically repairs missing `MapEdge` borders, blocked/border spawns, missing buildable rock pads, steep ramps, isolated spawns/blooms (via BFS pathfinding), and missing spice blooms. Export/import shareable **`.ZIP`** packages (drag-and-drop supported), import retail maps as editable starting points, or click **▶ Playtest** to save &amp; launch straight into Emperor.

> **Note:** Imperium-only maps (especially `>256×256`) are designed specifically for *Emperor: Imperium Edition* and will not load in the original 2001 `Game.exe`.
