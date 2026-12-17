const PALETTES = {"01_warm_parchment": {"label": "Warm Parchment", "fillHex": "#f6e8cc", "accentHex": "#d45c44", "textColor": "#3a271c", "isLight": true}, "02_cozy_wood": {"label": "Cozy Wood", "fillHex": "#6a422c", "accentHex": "#f0c456", "textColor": "#faeed6", "isLight": false}, "03_midnight_slate": {"label": "Midnight Slate", "fillHex": "#1e2438", "accentHex": "#f4b85c", "textColor": "#eef2fc", "isLight": false}, "04_forest_rpg": {"label": "Forest RPG", "fillHex": "#223e2c", "accentHex": "#f2cc66", "textColor": "#ecf8e8", "isLight": false}, "05_retro_crt": {"label": "Retro CRT", "fillHex": "#0c1c18", "accentHex": "#80f6cc", "textColor": "#c4ffe8", "isLight": false}};
const ICON_NAMES = ["heart", "coin", "star", "shield", "sword", "potion", "key", "gem", "lock", "gear", "sound_on", "sound_off", "check", "cross", "arrow_right", "bag"];
const DIALOGUES = [
  {
    speaker: "Elder Bram",
    meta: "Quest Giver · 8px 9-Slice",
    portrait: "star",
    text: "The 9-slice borders stay razor sharp at every integer scale. Equip an item or test the vitality bars below."
  },
  {
    speaker: "Merchant Pip",
    meta: "Quartermaster · Godot 4 .tres",
    portrait: "coin",
    text: "Drop crispui_theme.tres onto your root Control node and enable Nearest texture filtering for zero-blur UI."
  },
  {
    speaker: "Forge Sprite",
    meta: "Toolkit · Unity JSON Ready",
    portrait: "gem",
    text: "Switch palettes above to preview Warm Parchment, Cozy Wood, Midnight Slate, Forest RPG, and Retro CRT live."
  }
];
const SLOTS = [
  { id: 0, icon: "potion", label: "Health Potion x3", locked: false },
  { id: 1, icon: "sword", label: "Iron Blade (Equipped)", locked: false },
  { id: 2, icon: "shield", label: "Oak Buckler", locked: false },
  { id: 3, icon: "key", label: "Dungeon Key", locked: false },
  { id: 4, icon: "lock", label: "Vault Slot (Locked)", locked: true }
];
const PRESETS = {
  compact: { label: "Compact", w: 64, h: 36 },
  standard: { label: "Standard", w: 80, h: 44 },
  wide: { label: "Wide", w: 96, h: 40 }
};

const state = {
  theme: "01_warm_parchment",
  dialogueIdx: 0,
  slot: 1,
  gridOverlay: false,
  mode: "16bit",
  hp: 80,
  mp: 65,
  xp: 50,
  vol: 75,
  scale: 2,
  preset: "standard",
  sliceKind: "panel_9slice",
  selectedIcon: "sword",
  status: "Ready in Warm Parchment"
};

const imgCache = new Map();

function assetPath(rel) {
  return `palettes/${state.theme}/${rel}`;
}

function loadImg(src) {
  if (imgCache.has(src)) {
    return imgCache.get(src);
  }
  const p = new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
  imgCache.set(src, p);
  return p;
}

async function drawNineSlice(canvas, src, border, natW, natH, scale) {
  const im = await loadImg(src);
  const sw = im.naturalWidth;
  const sh = im.naturalHeight;
  const w = Math.max(border * 2 + 4, natW);
  const h = Math.max(border * 2 + 4, natH);
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const b = border;
  const mw = Math.max(1, sw - b * 2);
  const mh = Math.max(1, sh - b * 2);

  // Corners
  ctx.drawImage(im, 0, 0, b, b, 0, 0, b * scale, b * scale);
  ctx.drawImage(im, sw - b, 0, b, b, (w - b) * scale, 0, b * scale, b * scale);
  ctx.drawImage(im, 0, sh - b, b, b, 0, (h - b) * scale, b * scale, b * scale);
  ctx.drawImage(im, sw - b, sh - b, b, b, (w - b) * scale, (h - b) * scale, b * scale, b * scale);

  // Tileable horizontal edges & center
  for (let x = b; x < w - b; x += mw) {
    const cw = Math.min(mw, w - b - x);
    ctx.drawImage(im, b, 0, cw, b, x * scale, 0, cw * scale, b * scale);
    ctx.drawImage(im, b, sh - b, cw, b, x * scale, (h - b) * scale, cw * scale, b * scale);
    for (let y = b; y < h - b; y += mh) {
      const ch = Math.min(mh, h - b - y);
      ctx.drawImage(im, b, b, cw, ch, x * scale, y * scale, cw * scale, ch * scale);
    }
  }

  // Tileable vertical edges
  for (let y = b; y < h - b; y += mh) {
    const ch = Math.min(mh, h - b - y);
    ctx.drawImage(im, 0, b, b, ch, 0, y * scale, b * scale, ch * scale);
    ctx.drawImage(im, sw - b, b, b, ch, (w - b) * scale, y * scale, b * scale, ch * scale);
  }
}

function snapPct(val, minVal) {
  const clamped = Math.max(minVal, Math.min(100, val));
  return Math.round(clamped / 5) * 5;
}

function renderTabs() {
  const tabs = document.getElementById("tabs");
  tabs.innerHTML = "";
  Object.entries(PALETTES).forEach(([k, info]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab" + (k === state.theme ? " active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", k === state.theme ? "true" : "false");

    const swPair = document.createElement("span");
    swPair.className = "sw-pair";
    const s1 = document.createElement("span");
    s1.className = `sw sw-fill-${k}`;
    const s2 = document.createElement("span");
    s2.className = `sw sw-acc-${k}`;
    swPair.appendChild(s1);
    swPair.appendChild(s2);

    const lbl = document.createElement("span");
    lbl.textContent = info.label;

    btn.appendChild(swPair);
    btn.appendChild(lbl);
    btn.addEventListener("click", () => {
      state.theme = k;
      state.status = `Switched to ${info.label}`;
      render();
    });
    tabs.appendChild(btn);
  });
}

function renderDialogue() {
  const d = DIALOGUES[state.dialogueIdx];
  document.getElementById("portraitSlotBg").src = assetPath("slices/slot_selected.png");
  document.getElementById("portraitIcon").src = assetPath(`icons/icon_${d.portrait}.png`);
  document.getElementById("speakerName").textContent = d.speaker;
  document.getElementById("dialogueMeta").textContent = d.meta;
  document.getElementById("dialogueText").textContent = d.text;
}

function renderInventory() {
  const grid = document.getElementById("invGrid");
  grid.innerHTML = "";
  SLOTS.forEach((slot) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSel = slot.id === state.slot;
    btn.className = "slot-btn" + (slot.locked ? " is-locked" : "");
    btn.disabled = slot.locked;
    btn.setAttribute("aria-pressed", isSel ? "true" : "false");
    btn.setAttribute("aria-label", slot.label);

    const bg = document.createElement("img");
    bg.className = "slot-frame";
    bg.width = 48;
    bg.height = 48;
    bg.alt = "";
    bg.src = slot.locked
      ? assetPath("slices/slot_locked.png")
      : (isSel ? assetPath("slices/slot_selected.png") : assetPath("slices/slot_empty.png"));

    const ico = document.createElement("img");
    ico.className = "slot-icon";
    ico.width = 32;
    ico.height = 32;
    ico.alt = "";
    ico.src = assetPath(`icons/icon_${slot.icon}.png`);

    btn.appendChild(bg);
    btn.appendChild(ico);
    if (!slot.locked) {
      btn.addEventListener("click", () => {
        state.slot = slot.id;
        state.status = `Selected ${slot.label}`;
        render();
      });
    }
    grid.appendChild(btn);
  });
  document.getElementById("invCaption").textContent = `Slot: ${SLOTS[state.slot].label}`;
}

function renderButtons() {
  const row = document.getElementById("btnRow");
  row.innerHTML = "";
  [
    { label: "Play", disabled: false },
    { label: "Equip", disabled: false },
    { label: "Locked", disabled: true }
  ].forEach((spec) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pix-btn" + (spec.disabled ? " is-disabled" : "");
    btn.disabled = spec.disabled;

    const img = document.createElement("img");
    img.width = 96;
    img.height = 48;
    img.alt = "";
    img.src = spec.disabled ? assetPath("slices/button_disabled.png") : assetPath("slices/button_normal.png");

    if (!spec.disabled) {
      btn.addEventListener("mouseenter", () => { img.src = assetPath("slices/button_hover.png"); });
      btn.addEventListener("mouseleave", () => { img.src = assetPath("slices/button_normal.png"); });
      btn.addEventListener("mousedown", () => { img.src = assetPath("slices/button_pressed.png"); });
      btn.addEventListener("mouseup", () => { img.src = assetPath("slices/button_hover.png"); });
      btn.addEventListener("click", () => {
        if (spec.label === "Play") {
          state.xp = snapPct(state.xp + 10 > 100 ? 20 : state.xp + 10, 10);
          state.status = `Quest step! XP at ${state.xp}%`;
        } else {
          state.status = `Equipped ${SLOTS[state.slot].label}`;
        }
        render();
      });
    }

    const sp = document.createElement("span");
    sp.textContent = spec.label;
    btn.appendChild(img);
    btn.appendChild(sp);
    row.appendChild(btn);
  });
}

function renderBars() {
  const defs = [
    { key: "hp", icon: "heart", fill: "bar_fill_hp.png" },
    { key: "mp", icon: "gem", fill: "bar_fill_mp.png" },
    { key: "xp", icon: "star", fill: "bar_fill_xp.png" }
  ];
  defs.forEach((d) => {
    const val = state[d.key];
    document.getElementById(`${d.key}Val`).textContent = val;
    document.getElementById(`${d.key}Icon`).src = assetPath(`icons/icon_${d.icon}.png`);
    document.getElementById(`${d.key}Frame`).src = assetPath("slices/bar_frame.png");
    document.getElementById(`${d.key}Fill`).src = assetPath(`slices/${d.fill}`);
    const inner = document.getElementById(`${d.key}Inner`);
    inner.className = `fill-inner fill-w-${val}`;
    const track = document.getElementById(`${d.key}Track`);
    track.setAttribute("aria-valuenow", String(val));
  });
}

function renderControls() {
  const chkBtn = document.getElementById("chkBtn");
  chkBtn.setAttribute("aria-checked", state.gridOverlay ? "true" : "false");
  document.getElementById("chkImg").src = state.gridOverlay
    ? assetPath("slices/checkbox_on.png")
    : assetPath("slices/checkbox_off.png");

  const rad16 = document.getElementById("rad16Btn");
  const radCrisp = document.getElementById("radCrispBtn");
  rad16.setAttribute("aria-checked", state.mode === "16bit" ? "true" : "false");
  radCrisp.setAttribute("aria-checked", state.mode === "crisp" ? "true" : "false");
  document.getElementById("rad16Img").src = state.mode === "16bit"
    ? assetPath("slices/radio_on.png")
    : assetPath("slices/radio_off.png");
  document.getElementById("radCrispImg").src = state.mode === "crisp"
    ? assetPath("slices/radio_on.png")
    : assetPath("slices/radio_off.png");

  document.getElementById("pxTrack").src = assetPath("slices/slider_track.png");
  document.getElementById("pxGrabber").src = assetPath("slices/slider_grabber.png");
  document.getElementById("pxVal").textContent = state.vol;
  document.getElementById("pxGrabber").className = `px-slider-grabber grab-${state.vol}`;
}

function renderInspector() {
  document.querySelectorAll("[data-scale]").forEach((btn) => {
    const s = Number(btn.getAttribute("data-scale"));
    btn.classList.toggle("active", s === state.scale);
  });
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    const p = btn.getAttribute("data-preset");
    btn.classList.toggle("active", p === state.preset);
  });
  document.querySelectorAll("[data-slice-kind]").forEach((btn) => {
    const k = btn.getAttribute("data-slice-kind");
    btn.classList.toggle("active", k === state.sliceKind);
  });

  const pr = PRESETS[state.preset];
  const inspCanvas = document.getElementById("inspCanvas");
  drawNineSlice(inspCanvas, assetPath(`slices/${state.sliceKind}.png`), 8, pr.w, pr.h, state.scale);
  document.getElementById("inspReadout").textContent =
    `${pr.label} · ${pr.w}x${pr.h} @ ${state.scale}x = ${pr.w * state.scale}x${pr.h * state.scale}px · 8px corners`;
}

function renderIcons() {
  const grid = document.getElementById("iconGrid");
  grid.innerHTML = "";
  ICON_NAMES.forEach((iname) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "icon-cell" + (iname === state.selectedIcon ? " active" : "");
    btn.setAttribute("aria-label", `Inspect icon_${iname}.png`);

    const img = document.createElement("img");
    img.width = 32;
    img.height = 32;
    img.alt = iname;
    img.src = assetPath(`icons/icon_${iname}.png`);

    const span = document.createElement("span");
    span.textContent = iname.replace("_", " ");

    btn.appendChild(img);
    btn.appendChild(span);
    btn.addEventListener("click", () => {
      state.selectedIcon = iname;
      renderIcons();
    });
    grid.appendChild(btn);
  });
  document.getElementById("iconReadout").textContent = `icon_${state.selectedIcon}.png (16x16)`;
  document.getElementById("iconSheet").src = assetPath("icons_16x16.png");
}

function renderFrames() {
  const hud = document.getElementById("hudStage");
  hud.className = `hud-stage theme-${state.theme}` + (state.gridOverlay ? " with-grid" : "");
  document.getElementById("activeThemeTag").textContent = PALETTES[state.theme].label;
  document.getElementById("hudStatus").textContent = `${state.status} · ${PALETTES[state.theme].label}`;

  const hudCanvas = document.getElementById("hudBgCanvas");
  const hudW = Math.max(48, Math.floor((hud.clientWidth || 560) / 2));
  const hudH = Math.max(48, Math.floor((hud.clientHeight || 420) / 2));
  drawNineSlice(hudCanvas, assetPath("slices/panel_9slice.png"), 8, hudW, hudH, 2);

  const dlg = document.getElementById("dialogueFrame");
  const dlgCanvas = document.getElementById("dlgBgCanvas");
  const dlgW = Math.max(48, Math.floor((dlg.clientWidth || 520) / 2));
  const dlgH = Math.max(48, Math.floor((dlg.clientHeight || 120) / 2));
  drawNineSlice(dlgCanvas, assetPath("slices/dialogue_box_9slice.png"), 8, dlgW, dlgH, 2);
}

function render() {
  renderTabs();
  renderDialogue();
  renderInventory();
  renderButtons();
  renderBars();
  renderControls();
  renderInspector();
  renderIcons();
  requestAnimationFrame(renderFrames);
}

function bindInteractiveBars() {
  ["hp", "mp", "xp"].forEach((key) => {
    const track = document.getElementById(`${key}Track`);
    const updateFromPointer = (ev) => {
      const rect = track.getBoundingClientRect();
      const ratio = (ev.clientX - rect.left) / Math.max(1, rect.width);
      state[key] = snapPct(Math.round(ratio * 100), 10);
      state.status = `${key.toUpperCase()} set to ${state[key]}%`;
      renderBars();
      document.getElementById("hudStatus").textContent = `${state.status} · ${PALETTES[state.theme].label}`;
    };
    let dragging = false;
    track.addEventListener("pointerdown", (ev) => {
      dragging = true;
      track.setPointerCapture(ev.pointerId);
      updateFromPointer(ev);
    });
    track.addEventListener("pointermove", (ev) => {
      if (dragging) updateFromPointer(ev);
    });
    track.addEventListener("pointerup", () => { dragging = false; });
    track.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight" || ev.key === "ArrowUp") {
        ev.preventDefault();
        state[key] = snapPct(state[key] + 5, 10);
        renderBars();
      } else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") {
        ev.preventDefault();
        state[key] = snapPct(state[key] - 5, 10);
        renderBars();
      }
    });
    document.getElementById(`${key}Dec`).addEventListener("click", () => {
      state[key] = snapPct(state[key] - 10, 10);
      state.status = `${key.toUpperCase()} set to ${state[key]}%`;
      renderBars();
      document.getElementById("hudStatus").textContent = `${state.status} · ${PALETTES[state.theme].label}`;
    });
    document.getElementById(`${key}Inc`).addEventListener("click", () => {
      state[key] = snapPct(state[key] + 10, 10);
      state.status = `${key.toUpperCase()} set to ${state[key]}%`;
      renderBars();
      document.getElementById("hudStatus").textContent = `${state.status} · ${PALETTES[state.theme].label}`;
    });
  });
}

document.getElementById("promptBtn").addEventListener("click", () => {
  state.dialogueIdx = (state.dialogueIdx + 1) % DIALOGUES.length;
  state.status = `Dialogue: ${DIALOGUES[state.dialogueIdx].speaker}`;
  render();
});

document.getElementById("chkBtn").addEventListener("click", () => {
  state.gridOverlay = !state.gridOverlay;
  state.status = `Pixel grid ${state.gridOverlay ? "enabled" : "hidden"}`;
  render();
});

document.getElementById("rad16Btn").addEventListener("click", () => {
  state.mode = "16bit";
  state.status = "Mode: 16-Bit";
  render();
});

document.getElementById("radCrispBtn").addEventListener("click", () => {
  state.mode = "crisp";
  state.status = "Mode: Crisp";
  render();
});

document.getElementById("pxSlider").addEventListener("input", (ev) => {
  state.vol = snapPct(parseInt(ev.target.value, 10), 0);
  renderControls();
});

document.querySelectorAll("[data-scale]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.scale = Number(btn.getAttribute("data-scale"));
    renderInspector();
  });
});

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.preset = btn.getAttribute("data-preset");
    renderInspector();
  });
});

document.querySelectorAll("[data-slice-kind]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.sliceKind = btn.getAttribute("data-slice-kind");
    renderInspector();
  });
});

window.addEventListener("resize", () => requestAnimationFrame(renderFrames));
bindInteractiveBars();
render();
