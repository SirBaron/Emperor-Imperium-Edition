# Starter New Unit Mod Template

A complete, validated starter mod showing how to add a custom unit in *Emperor: Imperium Edition* `v0.7.7+` using zero copyrighted assets.

## What It Demonstrates
- **New buildable unit** (`ATFieldMedic`) registered under `[UnitTypes]`
- **`RepairInfantry = TRUE`** — automatically heals damaged friendly infantry nearby
- **`VoiceSet = ATInfantry`** — routes unit voice lines without needing custom voice bags
- **`WeaponFireSfx`** — custom weapon sound hook (drop `.wav` or `.mp3` into `SFX/`)
- **Custom Turret → Bullet → Warhead** chain (passes built-in `--validate-mod`)
- **Loose modern assets** — swap `artini.txt` placeholder with your own `3ddata/Units/<name>.glb` and `3ddata/Textures/<name>.png`
- **`strings/overrides.txt`** — plain-text display name and tooltip
- **`ai/overrides.ini`** — custom skirmish AI pacing

## Install & Validate
1. Extract into `<Emperor Imperium Edition>/Mods/StarterNewUnit/`.
2. Enable it in **Main Menu → Mods** (stack it on top of **Starter Balance Template** to test multi-mod priority!).
3. Click **Validate Mod** or run:
   ```text
   render --validate-mod <path-to-DATA> StarterNewUnit
   ```
