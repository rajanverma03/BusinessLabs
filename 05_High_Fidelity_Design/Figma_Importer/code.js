"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
figma.showUI(__html__, { width: 380, height: 430 });
let D;
const say = (m, p) => figma.ui.postMessage({ m, p });
const pause = () => new Promise((r) => setTimeout(r, 10));
const W = { 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" };
const font = (r) => ({ family: r.ff === "D" ? "Red Hat Display" : "Red Hat Text", style: r.ff === "T" && r.fw > 700 ? "Bold" : W[r.fw] || "Regular" });
const vars = {}, styles = {}, svgT = {}, imgH = {}, masters = {}, keyC = {}, optC = {};
let keyLabel = "", optLabel = "", noteLabel = "", noteC, shelf;
const rgb = (h) => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
const paint = (c) => {
  const [h, a] = c.split("/");
  let p = { type: "SOLID", color: rgb(h), opacity: a ? +a : 1 };
  if (!a && vars[h]) p = figma.variables.setBoundVariableForPaint(p, "color", vars[h]);
  return p;
};
const skey = (r) => [r.ff, r.fw, r.fs, r.lh, r.ls].join("_");
function shape(f, o) {
  f.name = o.n;
  f.resize(Math.max(0.01, o.w), Math.max(0.01, o.h));
  f.fills = o.gr ? [{ type: "GRADIENT_LINEAR", gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: o.gr.map(([h, p]) => ({ position: p, color: __spreadProps(__spreadValues({}, rgb(h.split("/")[0])), { a: 1 }) })) }] : o.f ? [paint(o.f)] : [];
  f.clipsContent = !!o.cl;
  if (o.b && o.bc) {
    f.strokes = [paint(o.bc)];
    f.strokeAlign = "INSIDE";
    const [a, b, c, d] = o.b;
    if (a === b && b === c && c === d) f.strokeWeight = a;
    else {
      f.strokeTopWeight = a;
      f.strokeRightWeight = b;
      f.strokeBottomWeight = c;
      f.strokeLeftWeight = d;
    }
    if (o.bd) f.dashPattern = [6, 4];
  }
  if (o.rd) f.cornerRadius = Math.min(o.rd, Math.min(o.w, o.h) / 2);
  if (o.o !== void 0) f.opacity = o.o;
  if (o.sh) f.effects = o.sh.map((s) => {
    const [h, a] = s.c.split("/");
    return { type: "DROP_SHADOW", color: __spreadProps(__spreadValues({}, rgb(h)), { a: a ? +a : 1 }), offset: { x: s.x, y: s.y }, radius: s.b, spread: s.s, visible: true, blendMode: "NORMAL" };
  });
}
async function text(o, p) {
  const t = figma.createText();
  const r = o.r;
  t.fontName = font(r[0]);
  t.characters = o.s;
  t.name = o.n;
  const st = r.every((x) => skey(x) === skey(r[0])) && styles[skey(r[0])];
  if (st) await t.setTextStyleIdAsync(st.id);
  else {
    let i2 = 0;
    for (const x of r) {
      const e = Math.min(o.s.length, i2 + x.n);
      if (e > i2) {
        t.setRangeFontName(i2, e, font(x));
        t.setRangeFontSize(i2, e, x.fs);
        t.setRangeLineHeight(i2, e, { unit: "PIXELS", value: x.lh });
        t.setRangeLetterSpacing(i2, e, { unit: "PIXELS", value: x.ls });
      }
      i2 = e;
    }
  }
  let i = 0;
  for (const x of r) {
    const e = Math.min(o.s.length, i + x.n);
    if (e > i) {
      t.setRangeFills(i, e, [paint(x.c)]);
      if (x.u) t.setRangeTextDecoration(i, e, "UNDERLINE");
    }
    i = e;
  }
  p.appendChild(t);
  if (o.al) t.textAlignHorizontal = "CENTER";
  if ((o.l || 1) > 1) {
    t.textAutoResize = "HEIGHT";
    t.resize(o.w + 1, Math.max(1, o.h));
  } else t.textAutoResize = "WIDTH_AND_HEIGHT";
  t.x = o.al && o.l === 1 ? o.x + (o.w - t.width) / 2 : o.x;
  t.y = o.y;
}
function svg(o, p) {
  let T = svgT[o.k];
  if (!T) {
    T = figma.createNodeFromSvg(D.svgs[o.k]);
    T.name = "Artwork";
    shelf.appendChild(T);
    svgT[o.k] = T;
  }
  const f = figma.createFrame();
  f.name = o.n;
  f.fills = [];
  f.clipsContent = true;
  f.resize(o.w, o.h);
  const a = T.clone();
  f.appendChild(a);
  const q = o.fit === "slice" ? Math.max(o.w / o.vw, o.h / o.vh) : Math.min(o.w / o.vw, o.h / o.vh);
  if (Math.abs(q - 1) > 1e-3) a.rescale(q);
  a.x = (o.w - o.vw * q) / 2;
  a.y = (o.h - o.vh * q) / 2;
  if (o.o !== void 0) f.opacity = o.o;
  p.appendChild(f);
  f.x = o.x;
  f.y = o.y;
  if (o.fl) {
    f.rotation = 180;
    f.x = o.x + o.w;
    f.y = o.y + o.h;
  }
}
const imageHash = (k) => imgH[k] || (imgH[k] = figma.createImage(figma.base64Decode(D.imgs[k])).hash);
async function build(o, p) {
  if (o.t === "T") return text(o, p);
  if (o.t === "S") return svg(o, p);
  if (o.t === "I") {
    const r = figma.createRectangle();
    r.name = o.n;
    r.resize(o.w, o.h);
    r.fills = [{ type: "IMAGE", imageHash: imageHash(o.k), scaleMode: "FIT" }];
    p.appendChild(r);
    r.x = o.x;
    r.y = o.y;
    return;
  }
  if (o.t === "R") {
    const i = masters[o.k].createInstance();
    p.appendChild(i);
    i.name = o.n;
    i.x = o.x;
    i.y = o.y;
    return;
  }
  if (o.t === "N" && o.h < 32) {
    const i = noteC.createInstance();
    i.setProperties({ [noteLabel]: o.s });
    p.appendChild(i);
    i.x = o.x;
    i.y = o.y;
    return;
  }
  if (o.t === "N") return build(__spreadProps(__spreadValues({}, o), { t: "F", f: "FFFFFF", b: [1, 1, 1, 1], bc: "0866EA", bd: 1, c: [{ t: "T", n: o.s, x: 9, y: 4, w: o.w - 18, h: o.h - 8, s: o.s, l: 3, r: [{ ff: "T", fw: 600, fs: 13, lh: 16.9, ls: 0, c: "0A4DAE", u: 0, n: o.s.length }] }] }), p);
  if (o.t === "K") {
    const chip = o.v === "Filter", C = chip ? optC[o.d === 1 ? "Selected" : "Default"] : keyC[`${o.v}/${o.z}/${o.d === 2 ? "Disabled" : "Default"}`];
    const i = C.createInstance();
    i.setProperties({ [chip ? optLabel : keyLabel]: o.s });
    p.appendChild(i);
    i.name = o.n;
    i.resize(o.w, o.h);
    i.x = o.x;
    i.y = o.y;
    return;
  }
  const f = figma.createFrame();
  shape(f, o);
  p.appendChild(f);
  for (const c of o.c || []) await build(c, f);
  if (o.rt) {
    const a = o.rt * Math.PI / 180;
    f.relativeTransform = [[Math.cos(a), -Math.sin(a), o.x], [Math.sin(a), Math.cos(a), o.y]];
  } else {
    f.x = o.x;
    f.y = o.y;
  }
}
async function pageFor(name) {
  let p = figma.root.children.find((x) => x.name === name);
  if (!p) {
    try {
      p = figma.createPage();
      p.name = name;
    } catch (e) {
      p = figma.currentPage;
    }
  }
  await figma.setCurrentPageAsync(p);
  return p;
}
const below = (p) => p.children.reduce((m, n) => Math.max(m, n.y + n.height + 400), 0);
async function title(s, x, y, size = 64) {
  const t = figma.createText();
  t.fontName = { family: "Red Hat Display", style: "ExtraBold" };
  t.characters = s;
  t.fontSize = size;
  t.name = "Label: " + s;
  figma.currentPage.appendChild(t);
  t.x = x;
  t.y = y;
  return t;
}
async function foundations() {
  say("Colours and text styles", 0.02);
  const cs = await figma.variables.getLocalVariableCollectionsAsync();
  let col = cs.find((c) => c.name === "Business Labs colours");
  const have = await figma.variables.getLocalVariablesAsync("COLOR");
  if (!col) col = figma.variables.createVariableCollection("Business Labs colours");
  for (const [n, h, d] of D.colors) {
    let v = have.find((x) => x.name === n && x.variableCollectionId === col.id);
    if (!v) {
      v = figma.variables.createVariable(n, col, "COLOR");
      v.setValueForMode(col.modes[0].modeId, __spreadProps(__spreadValues({}, rgb(h)), { a: 1 }));
      v.scopes = ["ALL_FILLS", "STROKE_COLOR"];
      v.description = d;
    }
    vars[h] = v;
  }
  let nc = cs.find((c) => c.name === "Business Labs spacing");
  if (!nc) {
    nc = figma.variables.createVariableCollection("Business Labs spacing");
    for (const n of [4, 8, 12, 16, 20, 28, 40, 56, 84, 110, 150]) {
      const v = figma.variables.createVariable("space/" + n, nc, "FLOAT");
      v.setValueForMode(nc.modes[0].modeId, n);
      v.scopes = ["GAP", "WIDTH_HEIGHT"];
    }
    for (const [n, r] of [["radius/pill", 99], ["radius/panel", 28], ["radius/large", 36], ["radius/field", 18]]) {
      const v = figma.variables.createVariable(n, nc, "FLOAT");
      v.setValueForMode(nc.modes[0].modeId, r);
      v.scopes = ["CORNER_RADIUS"];
    }
  }
  const ex = await figma.getLocalTextStylesAsync();
  for (const [n, r] of D.styles) {
    let s = ex.find((x) => x.name === n);
    if (!s) {
      s = figma.createTextStyle();
      s.name = n;
      s.fontName = font(r);
      s.fontSize = r.fs;
      s.lineHeight = { unit: "PIXELS", value: r.lh };
      s.letterSpacing = { unit: "PIXELS", value: r.ls };
    }
    styles[skey(r)] = s;
  }
}
function pill(name, h, pad, fs, bg, fg, line, focus) {
  const c = figma.createComponent();
  c.name = name;
  c.layoutMode = "HORIZONTAL";
  c.primaryAxisAlignItems = "CENTER";
  c.counterAxisAlignItems = "CENTER";
  c.paddingLeft = c.paddingRight = pad;
  c.paddingTop = c.paddingBottom = 8;
  c.cornerRadius = 99;
  c.fills = [paint(bg)];
  if (line) {
    c.strokes = [paint(line)];
    c.strokeWeight = 1.5;
    c.strokeAlign = "INSIDE";
  }
  if (focus) c.effects = [["FFFFFF", 4], ["0866EA", 7]].map(([h2, s]) => ({ type: "DROP_SHADOW", color: __spreadProps(__spreadValues({}, rgb(h2)), { a: 1 }), offset: { x: 0, y: 0 }, radius: 0, spread: s, visible: true, blendMode: "NORMAL" }));
  const t = figma.createText();
  t.fontName = { family: "Red Hat Display", style: "SemiBold" };
  t.characters = "Button";
  t.name = "Label";
  t.fontSize = fs;
  t.lineHeight = { unit: "PIXELS", value: Math.round(fs * 1.2) };
  t.fills = [paint(fg)];
  t.textAlignHorizontal = "CENTER";
  c.appendChild(t);
  c.primaryAxisSizingMode = "AUTO";
  c.counterAxisSizingMode = "FIXED";
  c.resize(Math.max(c.width, 10), h);
  c.primaryAxisSizingMode = "AUTO";
  return { c, t };
}
async function components(p, y) {
  say("Components", 0.05);
  shelf = figma.createFrame();
  shelf.name = "Artwork sources (keep)";
  shelf.fills = [];
  shelf.clipsContent = false;
  shelf.resize(100, 100);
  p.appendChild(shelf);
  shelf.x = -2400;
  shelf.y = y;
  await title("Components", 0, y);
  y += 160;
  const all = [];
  const T = { Primary: ["0866EA", "FFFFFF", ""], Secondary: ["FFFFFF", "07163D", "BBD3EA"], Dark: ["07163D", "FFFFFF", ""], Light: ["FFFFFF", "07163D", ""] };
  for (const ty of Object.keys(T)) for (const [z, h, pad, fs] of [["Small", 44, 20, 16], ["Default", 50, 24, 17], ["Large", 60, 32, 19]]) for (const s of ["Default", "Hover", "Focus", "Disabled"]) {
    const [bg, fg, ln] = T[ty], dis = s === "Disabled", hov = s === "Hover";
    const { c } = pill(`Type=${ty}, Size=${z}, State=${s}`, h, pad, fs, dis ? "E2EAF2" : hov ? ty === "Primary" ? "0759CF" : ty === "Dark" ? "0866EA" : bg : bg, dis ? "5F6B80" : hov && ty === "Secondary" ? "0550BF" : fg, dis ? "" : hov && ty === "Secondary" ? "0866EA" : ln, s === "Focus");
    all.push(c);
    keyC[`${ty}/${z}/${s}`] = c;
  }
  const set = figma.combineAsVariants(all, p);
  set.name = "Button";
  set.description = "Primary for the one main action on a screen. Secondary for the alternative.";
  keyLabel = set.addComponentProperty("Label", "TEXT", "Button");
  for (const c of all) c.children[0].componentPropertyReferences = { characters: keyLabel };
  set.x = 0;
  set.y = y;
  set.fills = [paint("CDE5F8")];
  set.cornerRadius = 28;
  set.layoutMode = "NONE";
  all.forEach((c, j) => {
    c.x = 40 + j % 4 * 200;
    c.y = 40 + Math.floor(j / 4) * 92;
  });
  set.resize(840, 1150);
  const os = [];
  for (const s of ["Default", "Selected"]) {
    const sel = s === "Selected";
    const { c } = pill(`State=${s}`, 46, 20, 16, sel ? "07163D" : "EDF5FC", sel ? "FFFFFF" : "07163D", "", false);
    os.push(c);
    optC[s] = c;
  }
  const oset = figma.combineAsVariants(os, p);
  oset.name = "Filter";
  oset.description = "Filters for Work and Insights.";
  optLabel = oset.addComponentProperty("Label", "TEXT", "Filter");
  for (const c of os) c.children[0].componentPropertyReferences = { characters: optLabel };
  oset.layoutMode = "NONE";
  os.forEach((c, j) => {
    c.x = 40 + j * 180;
    c.y = 40;
  });
  oset.resize(420, 126);
  oset.fills = [paint("FFFFFF")];
  oset.cornerRadius = 28;
  oset.x = 900;
  oset.y = y;
  noteC = figma.createComponent();
  noteC.name = "Review note";
  noteC.description = "Marks content that needs confirmation. Remove before launch.";
  noteC.layoutMode = "HORIZONTAL";
  noteC.paddingLeft = noteC.paddingRight = 9;
  noteC.paddingTop = noteC.paddingBottom = 4;
  noteC.fills = [paint("FFFFFF")];
  noteC.strokes = [paint("0866EA")];
  noteC.strokeWeight = 1;
  noteC.dashPattern = [4, 3];
  const nt = figma.createText();
  nt.fontName = { family: "Red Hat Text", style: "SemiBold" };
  nt.characters = "To confirm";
  nt.fontSize = 13;
  nt.lineHeight = { unit: "PIXELS", value: 16.9 };
  nt.fills = [paint("0A4DAE")];
  noteC.appendChild(nt);
  p.appendChild(noteC);
  noteC.primaryAxisSizingMode = "AUTO";
  noteC.counterAxisSizingMode = "AUTO";
  noteLabel = noteC.addComponentProperty("Label", "TEXT", "To confirm");
  nt.componentPropertyReferences = { characters: noteLabel };
  noteC.x = 900;
  noteC.y = y + 180;
  y += 1300;
  await title("Page parts", 0, y);
  y += 140;
  const ks = Object.keys(D.masters).sort((a, b) => D.masters[a].n < D.masters[b].n ? -1 : 1);
  let x = 0, rh = 0;
  const left = new Set(ks);
  const need = (o) => [...o.t === "R" ? [o.k] : [], ...(o.c || []).reduce((a, c) => a.concat(need(c)), [])];
  while (left.size) {
    let moved = false;
    for (const k of ks) {
      if (!left.has(k) || need(D.masters[k]).some((q) => left.has(q))) continue;
      moved = true;
      left.delete(k);
      const o = D.masters[k];
      const c = figma.createComponent();
      shape(c, o);
      for (const q of o.c || []) await build(q, c);
      p.appendChild(c);
      if (x + o.w > 6e3) {
        x = 0;
        y += rh + 80;
        rh = 0;
      }
      c.x = x;
      c.y = y;
      x += o.w + 80;
      rh = Math.max(rh, o.h);
      masters[k] = c;
    }
    if (!moved) throw new Error("Part order could not be resolved");
    await pause();
  }
  return y + rh + 300;
}
async function living(p, y) {
  say("Living Logo prototype", 0.12);
  await title("Living Logo prototype: click the first frame, then watch it play", 0, y);
  y += 140;
  const fr = [];
  D.seq.forEach((s, i) => {
    const f = figma.createFrame();
    f.name = `Living Logo ${String(i + 1).padStart(2, "0")} / ${s.ms} ms`;
    f.resize(480, 480);
    f.fills = [paint("CDE5F8")];
    const r = figma.createRectangle();
    r.name = "Keycap";
    r.resize(360, 360);
    r.fills = [{ type: "IMAGE", imageHash: figma.createImage(figma.base64Decode(s.png)).hash, scaleMode: "FIT" }];
    f.appendChild(r);
    r.x = 60;
    r.y = 60;
    p.appendChild(f);
    f.x = i % 11 * 520;
    f.y = y + Math.floor(i / 11) * 540;
    fr.push(f);
  });
  for (let i = 0; i < fr.length; i++) {
    const n = fr[(i + 1) % fr.length];
    if (i === fr.length - 1) await fr[i].setReactionsAsync([{ trigger: { type: "ON_CLICK" }, actions: [{ type: "NODE", destinationId: fr[1].id, navigation: "NAVIGATE", transition: null }] }]);
    else await fr[i].setReactionsAsync([{ trigger: i === 0 ? { type: "ON_CLICK" } : { type: "AFTER_TIMEOUT", timeout: Math.max(0.02, (D.seq[i + 1].ms - D.seq[i].ms) / 1e3) }, actions: [{ type: "NODE", destinationId: n.id, navigation: "NAVIGATE", transition: null }] }]);
  }
  p.flowStartingPoints = [...p.flowStartingPoints, { nodeId: fr[0].id, name: "Living Logo" }];
  return y + 1200;
}
const ORDER = ["e1", "e2", "e3", "e4", "e5", "e6", "e7"];
function target(t, cur) {
  if (t === "@menu") return cur === "menu" ? "home" : "menu";
  if (t === "@dialog" || t === "@dialog-exit") return t.slice(1);
  if (t === "@work" || t === "@contact" || t === "@work-filter") return t.slice(1);
  if (t === "@contact-err") return cur === "contact-err" ? "contact-ok" : "contact-err";
  if (t === "@next") return ORDER[ORDER.indexOf(cur) + 1] || "e2";
  if (t === "@prev") return ORDER[ORDER.indexOf(cur) - 1];
  if (t === "/") return "home";
  const [, a, b] = t.split("/");
  if (a === "services") return b ? "s-" + b : "services";
  if (a === "work") return !b ? "work" : b === "gulp-beauty" ? "case" : "case-empty";
  if (a === "insights") return b ? "article" : "insights";
  if (a === "enquiry") return "e1";
  return a === "review" ? "" : a;
}
async function run(want) {
  try {
    say("Loading fonts", 0.01);
    for (const f of ["Red Hat Display", "Red Hat Text"]) for (const s of ["Light", "Regular", "Medium", "SemiBold", "Bold"]) await figma.loadFontAsync({ family: f, style: s });
    await figma.loadFontAsync({ family: "Red Hat Display", style: "ExtraBold" });
    await figma.loadFontAsync({ family: "Red Hat Display", style: "Black" });
    await foundations();
    const ds = await pageFor("Design system and Living Logo");
    let y = await components(ds, below(ds));
    y = await living(ds, y);
    const groups = [["Reference", "Design system and Living Logo", ["ref"]], ["Desktop", "Desktop 1440", [1440]], ["Tablet", "Tablet 768 and Mobile 390, 360", [768]], ["Mobile", "Tablet 768 and Mobile 390, 360", [390, 360]]];
    const total = D.frames.length;
    let done = 0;
    for (const [g, pg, ws] of groups) {
      if (g !== "Reference" && !want.includes(g)) continue;
      const p = await pageFor(pg);
      for (const w of ws) {
        const list = D.frames.filter((f) => f.g === w);
        let top = below(p);
        await title(w === "ref" ? "Reference pages" : `${g} ${w}`, 0, top, 120);
        top += 240;
        let x = 0;
        const made = {};
        for (const o of list) {
          say(o.n, 0.15 + 0.8 * done / total);
          const f = figma.createFrame();
          shape(f, o);
          p.appendChild(f);
          f.x = x;
          f.y = top;
          for (const c of o.c || []) await build(c, f);
          x += o.w + (w === 1440 || w === "ref" ? 160 : 100);
          made[o.id.replace(/^f-/, "").replace(/-\d+$/, "")] = f;
          done++;
          await pause();
        }
        for (const o of list) {
          const cur = o.id.replace(/^f-/, "").replace(/-\d+$/, ""), f = made[cur];
          const ls = (o.L || []).filter((l) => l[4] === "@back" || made[target(l[4], cur)]);
          if (!ls.length) continue;
          const ov = figma.createFrame();
          ov.name = "Prototype links";
          ov.fills = [];
          ov.clipsContent = false;
          ov.resize(f.width, f.height);
          f.appendChild(ov);
          ov.x = 0;
          ov.y = 0;
          for (const [lx, ly, lw, lh, t] of ls) {
            const h = figma.createRectangle();
            h.name = "Link to " + (t === "@back" ? "previous screen" : target(t, cur));
            h.resize(lw, lh);
            h.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 }, opacity: 0 }];
            ov.appendChild(h);
            h.x = lx;
            h.y = ly;
            await h.setReactionsAsync([{ trigger: { type: "ON_CLICK" }, actions: [t === "@back" ? { type: "BACK" } : { type: "NODE", destinationId: made[target(t, cur)].id, navigation: "NAVIGATE", transition: { type: "DISSOLVE", easing: { type: "EASE_OUT" }, duration: 0.2 } }] }]);
          }
          ov.locked = true;
        }
        if (made.home) p.flowStartingPoints = [...p.flowStartingPoints, { nodeId: made.home.id, name: `Website ${w}` }];
      }
    }
    shelf.visible = false;
    say("Done. Open Present to click through the prototype.", 1);
    figma.notify("Business Labs design is ready");
  } catch (e) {
    say("Stopped: " + (e.message || String(e)), -1);
  }
}
figma.ui.onmessage = (m) => {
  if (m.type === "run" && m.data) {
    D = m.data;
    run(m.want || []);
  }
};
