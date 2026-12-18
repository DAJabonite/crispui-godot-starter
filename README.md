# CrispUI — Free CC0 16x16 Pixel UI & 9-Slice Theme Starter (`v1.1.1`, Godot 4 + Unity)

A complete free CC0 **Warm Parchment** 16x16 modular pixel UI theme — crisp nearest-neighbor `8px`/`6px`/`3px` 9-slice panels, 4-state buttons, inventory slots, zero-bleed HP/MP/XP bars, sliders, checkboxes, hand-authored circular radio buttons, 16 semantic pixel icons, and ready-to-drop Godot 4 `.tres` resources (`6` `StyleBoxTexture` + `1` unified `crispui_theme.tres` `Theme`).

![CrispUI 5 Themes Preview](./preview_5_palettes.png)

- **Try all 5 themes live in your browser (GitHub Pages):** https://dajabonite.github.io/crispui-godot-starter/
- **4-Kit Winter Sale 2026 Bundle ($10.99 USD, -70% off $36.96 retail — CrispUI Pro + TalkBox + PixelMacros + AtlasLint):** https://itch.io/s/242263/godot-pixel-dev-winter-sale-2026-bundle
- **CrispUI Full 5-Palette Pro Kit ($7.99 USD Winter Sale, reg. $9.99 — Warm Parchment, Cozy Wood, Midnight Slate, Forest RPG, Retro CRT; 185+ PNGs + 35 Godot 4 `.tres`):** https://repopreflight.itch.io/crispui-pixel-ui-kit

## Godot 4 Installation (`addons/crispui_warm_parchment/`)
1. Copy `addons/crispui_warm_parchment/` into your Godot 4 project's `res://addons/crispui_warm_parchment/` folder (or install via the Godot Asset Store).
2. In **Project Settings -> Rendering -> Textures -> Canvas Textures -> Default Texture Filter**, set **Nearest** for crisp pixel-art scaling.
3. Assign `res://addons/crispui_warm_parchment/godot_theme/crispui_theme.tres` to a root `Control` node's **Theme** property (or use the individual `StyleBoxTexture` `.tres` files in **Theme Overrides**).

*(Legacy folder `01_warm_parchment/` is also kept for backward compatibility with `res://crispui/01_warm_parchment/`.)*

## Unity Setup
Import PNGs with **Filter Mode: Point (no filter)** and **Compression: None**, then apply the `border_l/t/r/b` values from `atlas_metadata.json` in Sprite Editor.

## License & AI Assistance Disclosure
- **License:** CC0 1.0 Universal (Public Domain) — unlimited commercial and non-commercial use, zero attribution required.
- **How it was made:** Every PNG sprite, 9-slice frame, icon sheet, and Godot `.tres` resource was generated deterministically with custom Python/Pillow pixel-grid code (zero generative AI image diffusion; zero scraped art). The generation scripts, interactive workbench, and documentation were authored with AI coding assistance and verified with automated pixel/9-slice/resource tests.
