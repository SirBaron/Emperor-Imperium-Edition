# Starter Balance Mod Template

A minimal, zero-asset starter mod for *Emperor: Imperium Edition* `v0.7.7+`.

## Files
- `mod.json` — Name, author, version, and description displayed in the **Mod Manager**.
- `model/rules.txt` — Partial balance patch (only overrides keys you list).
- `strings/overrides.txt` — Plain-text unit/building display names and tooltips.

## How to Use
1. Extract into `<Emperor Imperium Edition>/Mods/StarterBalance/`.
2. Open the main menu **Mods** screen, select **Starter Balance Template**, and click **Enable**.
3. Click **Validate Mod** (or run `render --validate-mod <DATA> StarterBalance`) after editing.
4. Enable **Sandbox** in Skirmish (`F6` reveal map, `F7` instant build + 500k credits, `F8` spawn unit) to test fast.
