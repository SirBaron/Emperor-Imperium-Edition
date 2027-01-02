================================================================================
  EMPEROR: IMPERIUM EDITION — COMMUNITY TRANSLATIONS
================================================================================

This folder contains loose UTF-8 translation files for all 425 menu,
HUD, skirmish, campaign, LAN, and settings strings added by Imperium Edition.
(The original 2001 game text and voice lines come from your own retail discs.)

FILES
  template.txt   Every English UI key with blank values — copy this to start
                 or propose a new language.
  de.txt         Deutsch (German)
  fr.txt         Français (French)
  es.txt         Español (Spanish)
  it.txt         Italiano (Italian)
  pt.txt         Português (Portuguese)
  pl.txt         Polski (Polish)
  nl.txt         Nederlands (Dutch)

FILE FORMAT
  - Plain UTF-8 text, one entry per line:
        English Key = Translated Text
  - Lines starting with `#` or `;` are comments.
  - Leave a value blank (`Key =`) to keep the built-in default translation.
  - Keep `\n` and `%d` / `%s` placeholders intact where present.

HOW TO TEST YOUR EDITS LIVE IN-GAME
  1. Edit `Translations/<lang>.txt` (for example `Translations/de.txt`).
  2. Start the game — OR if already in-game, switch languages in
     Settings -> Interface -> Menu & UI language to reload immediately.
  3. Any non-empty line in `Translations/<lang>.txt` overrides the built-in
     string automatically (including `en.txt` for English phrasing tweaks).

HOW TO SUBMIT TO GITHUB
  Option A (Pull Request):
    Fork https://github.com/SirBaron/Emperor-Imperium-Edition, edit the file
    under `Translations/`, and open a Pull Request.
  Option B (GitHub Issue):
    Attach your edited `.txt` file (or paste the changed lines) to an issue at
    https://github.com/SirBaron/Emperor-Imperium-Edition/issues

Thank you for helping improve Emperor: Imperium Edition!
