# CrispUI — Free CC0 16x16 Pixel UI & 9-Slice Theme Starter (`v1.1.0`, Godot 4 + Unity)

A complete free CC0 **Warm Parchment** 16x16 modular pixel UI theme — crisp nearest-neighbor `8px`/`6px`/`3px` 9-slice panels, 4-state buttons, inventory slots, zero-bleed HP/MP/XP bars, sliders, checkboxes, hand-authored circular radio buttons, 16 semantic pixel icons, and ready-to-drop Godot 4 `.tres` resources (`6` `StyleBoxTexture` + `1` unified `crispui_theme.tres` `Theme`).

![CrispUI 5 Themes Preview](./preview_5_palettes.png)

- **Try all 5 themes live in your browser (GitHub Pages):** https://dajabonite.github.io/crispui-godot-starter/
- **Full 5-Palette Pro Kit (Warm Parchment, Cozy Wood, Midnight Slate, Forest RPG, Retro CRT — 185+ PNGs + 35 Godot 4 `.tres` files, `$9.99` base -> `-30%` Launch Sale `$6.99 USD` through Dec 31 via [Launch Sale #239430](https://itch.io/s/239430/december-launch-sale-30-off)):** https://repopreflight.itch.io/crispui-pixel-ui-kit

## What's New in `v1.1.0`
- **Clean `8px` / `6px` / `3px` 9-Slice Specs:** `panel_9slice` (`48x48`) and `dialogue_box_9slice` (`64x48`) use `8px` borders (`10x8` content margin) with corner rivets strictly inside `[0..7]`; 4-state buttons (`48x24`) use `6px` borders (`10x6` content margin); `bar_frame` (`64x12`) uses a `3px` border paired with exact `58x6` segmented fills (`bar_fill_hp`, `bar_fill_mp`, `bar_fill_xp`) for zero border bleed.
- **Control & Contrast Fixes:** Hand-authored 16x16 pixel-grid circular radio buttons, clean button hover bevel lift, high-contrast `slot_locked`, and dedicated semantic icon palettes (gold coins/keys, ruby hearts, sapphire gems, steel gear/sword) across all 5 themes.
- **Interactive RPG Workbench (`index.html`):** Live 5-palette switcher, 9-slice RPG dialogue mockup, 5-slot icon inventory, interactive HP/MP/XP gauges, pixel controls, and `1x`/`2x`/`3x` live 9-slice resize inspector.

## Included Free CC0 Files (`01_warm_parchment/`)
- `slices/` — 19 crisp RGBA PNG controls (9-slice panels, dialogue box, 4 button states, 3 slot states, HP/MP/XP bars, checkboxes, radios, sliders)
- `icons/` & `icons_16x16.png` — 16 pixel icons (`heart`, `coin`, `star`, `shield`, `sword`, `potion`, `key`, `gem`, `lock`, `gear`, `sound_on`, `sound_off`, `check`, `cross`, `arrow_right`, `bag`)
- `godot_theme/` — 7 ready-to-drop Godot 4 `.tres` resources (`crispui_theme.tres` unified `Theme` + 6 `StyleBoxTexture` files: `panel.tres`, `dialogue_box.tres`, `button_normal.tres`, `button_hover.tres`, `button_pressed.tres`, `button_disabled.tres`)
- `atlas_sheet.png` & `atlas_metadata.json` — combined 256x256 spritesheet + exact 9-slice border coordinates (`8px`/`6px`/`3px`) for Unity Sprite Editor

## Quick Setup
- **Godot 4 (`res://crispui/01_warm_parchment/`):**
  1. Copy `01_warm_parchment/` into your Godot project at `res://crispui/01_warm_parchment/` (all `.tres` resources reference `res://crispui/01_warm_parchment/slices/<name>.png`).
  2. In **Project Settings -> Rendering -> Textures -> Canvas Textures -> Default Texture Filter**, set **Nearest** for crisp pixel-art scaling.
  3. Assign `res://crispui/01_warm_parchment/godot_theme/crispui_theme.tres` to a root `Control` node's **Theme** property (or use the individual `StyleBoxTexture` `.tres` files in **Theme Overrides**).
- **Unity:** Import PNGs with **Filter Mode: Point (no filter)** and **Compression: None**, then apply the `border_l/t/r/b` values from `atlas_metadata.json` in Sprite Editor.

## License & Transparency
- **License:** CC0 1.0 Universal — unlimited commercial and non-commercial game use, no attribution required.
- **How it was made:** Every PNG sprite, 9-slice frame, and Godot `.tres` resource was generated deterministically with custom Python/Pillow pixel-grid code (zero generative AI image diffusion; zero scraped art). The generation scripts, interactive workbench, and documentation were authored with AI coding assistance and verified with automated pixel/9-slice/resource tests.
