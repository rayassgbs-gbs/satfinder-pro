/* SatFinder Pro — Cross-Platform PWA (Android & iOS) */
(() => {
  "use strict";

  const STORAGE_KEY = "satfinder_pro_state_v1";

  const CITIES = [
    { name: "الجزائر العاصمة", lat: 36.7538, lon: 3.0588, decl: 2.2 },
    { name: "وهران", lat: 35.6971, lon: -0.6308, decl: 1.0 },
    { name: "قسنطينة", lat: 36.3650, lon: 6.6147, decl: 3.1 },
    { name: "عنابة", lat: 36.9000, lon: 7.7667, decl: 3.4 },
    { name: "سطيف", lat: 36.1898, lon: 5.4108, decl: 2.8 },
    { name: "تلمسان", lat: 34.8783, lon: -1.3150, decl: 0.7 },
    { name: "بجاية", lat: 36.7509, lon: 5.0567, decl: 2.7 },
    { name: "باتنة", lat: 35.5559, lon: 6.1741, decl: 2.9 },
    { name: "بسكرة", lat: 34.8449, lon: 5.7248, decl: 2.8 },
    { name: "ورقلة", lat: 31.9493, lon: 5.3250, decl: 2.5 },
    { name: "تمنراست", lat: 22.7850, lon: 5.5228, decl: 2.0 },
    { name: "تونس", lat: 36.8065, lon: 10.1815, decl: 4.1 },
    { name: "طرابلس", lat: 32.8872, lon: 13.1913, decl: 4.0 },
    { name: "الرباط", lat: 34.0209, lon: -6.8416, decl: -0.9 },
    { name: "الدار البيضاء", lat: 33.5731, lon: -7.5898, decl: -1.1 },
    { name: "القاهرة", lat: 30.0444, lon: 31.2357, decl: 4.6 },
    { name: "الرياض", lat: 24.7136, lon: 46.6753, decl: 3.3 },
    { name: "باريس", lat: 48.8566, lon: 2.3522, decl: 1.8 },
    { name: "إحداثيات مخصصة", lat: null, lon: null, decl: null }
  ];

  const DEFAULT_SATELLITES = [
    {
      id: "nilesat", name: "Nilesat 201 / Eutelsat 7W", lon: -7.0, label: "7.0°W",
      tps: [
        { freq: 11938, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S", note: "MBC / تردد قوي للالتقاط" },
        { freq: 11680, pol: "H", sr: 27500, fec: "2/3", std: "DVB-S2", note: "الجزائرية ENTV HD" },
        { freq: 11470, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S", note: "باقة عامة قوية" },
        { freq: 12054, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S", note: "قنوات منوعة" }
      ]
    },
    {
      id: "astra19", name: "Astra 1KR/1L/1M/1N", lon: 19.2, label: "19.2°E",
      tps: [
        { freq: 11362, pol: "H", sr: 22000, fec: "2/3", std: "DVB-S2", note: "ZDF HD — قوي جداً" },
        { freq: 11494, pol: "H", sr: 22000, fec: "2/3", std: "DVB-S2", note: "Das Erste HD" },
        { freq: 12012, pol: "V", sr: 29700, fec: "2/3", std: "DVB-S2", note: "باقة فرنسية" },
        { freq: 11856, pol: "V", sr: 29700, fec: "2/3", std: "DVB-S2", note: "Canal+" }
      ]
    },
    {
      id: "hotbird13", name: "Hotbird 13F/13G", lon: 13.0, label: "13.0°E",
      tps: [
        { freq: 10992, pol: "V", sr: 27500, fec: "2/3", std: "DVB-S", note: "RAI — ممتاز للفحص" },
        { freq: 11054, pol: "H", sr: 27500, fec: "5/6", std: "DVB-S", note: "إشارة عالية" },
        { freq: 11766, pol: "V", sr: 29900, fec: "3/4", std: "DVB-S2", note: "RAI HD" },
        { freq: 12520, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S2", note: "قنوات مفتوحة" }
      ]
    },
    {
      id: "badr26", name: "Badr 4/5/6/7/8 (Arabsat)", lon: 26.0, label: "26.0°E",
      tps: [
        { freq: 11919, pol: "H", sr: 27500, fec: "3/4", std: "DVB-S", note: "MBC Badr" },
        { freq: 11938, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S", note: "Rotana / قوي" },
        { freq: 11270, pol: "V", sr: 27500, fec: "5/6", std: "DVB-S", note: "MBC HD" }
      ]
    },
    {
      id: "eshail25", name: "Es'hailSat 2", lon: 25.5, label: "25.5°E",
      tps: [
        { freq: 10730, pol: "H", sr: 27500, fec: "3/4", std: "DVB-S", note: "تردد قياسي" },
        { freq: 10810, pol: "V", sr: 27500, fec: "2/3", std: "DVB-S2", note: "beIN Sports" },
        { freq: 11310, pol: "H", sr: 27500, fec: "2/3", std: "DVB-S2", note: "رياضة HD" }
      ]
    },
    {
      id: "eutelsat5w", name: "Eutelsat 5 West B", lon: -5.0, label: "5.0°W",
      tps: [
        { freq: 11013, pol: "V", sr: 29950, fec: "3/4", std: "DVB-S2", note: "TNT Multistream" },
        { freq: 11471, pol: "V", sr: 29950, fec: "3/4", std: "DVB-S2", note: "قنوات فرنسية" },
        { freq: 11509, pol: "H", sr: 29500, fec: "8/9", std: "DVB-S2", note: "تردد فحص" }
      ]
    },
    {
      id: "hispasat30", name: "Hispasat 30W-5/6", lon: -30.0, label: "30.0°W",
      tps: [
        { freq: 10890, pol: "V", sr: 27500, fec: "3/4", std: "DVB-S", note: "تردد فحص قوي" },
        { freq: 11222, pol: "H", sr: 30000, fec: "3/4", std: "DVB-S2", note: "باقة إيبيرية" }
      ]
    },
    {
      id: "eutelsat16", name: "Eutelsat 16A", lon: 16.0, label: "16.0°E",
      tps: [
        { freq: 10721, pol: "H", sr: 27500, fec: "3/4", std: "DVB-S", note: "تردد قوي" },
        { freq: 11262, pol: "H", sr: 30000, fec: "2/3", std: "DVB-S2", note: "HD باقة" }
      ]
    },
    {
      id: "turksat42", name: "Turksat 42°E", lon: 42.0, label: "42.0°E",
      tps: [
        { freq: 11977, pol: "H", sr: 27500, fec: "5/6", std: "DVB-S", note: "تردد فحص ممتاز" },
        { freq: 12380, pol: "V", sr: 27500, fec: "3/4", std: "DVB-S", note: "قنوات تركية عامة" }
      ]
    }
  ];

  // Clone default satellites so custom TPs can be persisted cleanly
  const satellites = JSON.parse(JSON.stringify(DEFAULT_SATELLITES));

  const state = {
    theme: "dark",
    lat: CITIES[0].lat,
    lon: CITIES[0].lon,
    cityIdx: 0,
    satId: "nilesat",
    tpIndex: 0,
    useDeclination: true,
    targetAz: 196.5,
    targetEl: 46.1,
    targetSkew: 13.2,
    simAz: 185.0,
    simEl: 40.0,
    simSkew: 0.0,
    strength: 0,
    quality: 0,
    snrDb: 0,
    ber: 0,
    locked: false,
    wasLocked: false,
    audioEnabled: false,
    sensorActive: false,
    arActive: false,
    activeTab: "align",
    connMode: "enigma2",
    rxLive: false,
    rxIp: "192.168.1.45",
    rxPort: 80,
    history: Array(60).fill(0)
  };

  let deferredInstallPrompt = null;
  let wakeLock = null;
  let mediaStream = null;
  let audioCtx = null;
  let beepTimer = null;
  let rxTimer = null;
  let smoothAz = null;
  let smoothEl = null;

  const $ = (id) => document.getElementById(id);

  // ---------- Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme === "light" || saved.theme === "dark") state.theme = saved.theme;
      if (typeof saved.lat === "number" && typeof saved.lon === "number") {
        state.lat = saved.lat;
        state.lon = saved.lon;
      }
      if (typeof saved.cityIdx === "number") state.cityIdx = saved.cityIdx;
      if (typeof saved.satId === "string" && satellites.some(s => s.id === saved.satId)) {
        state.satId = saved.satId;
      }
      if (typeof saved.tpIndex === "number") state.tpIndex = saved.tpIndex;
      if (typeof saved.useDeclination === "boolean") state.useDeclination = saved.useDeclination;
      if (typeof saved.rxIp === "string") state.rxIp = saved.rxIp;
      if (typeof saved.rxPort === "number") state.rxPort = saved.rxPort;
      if (saved.customTps && typeof saved.customTps === "object") {
        Object.entries(saved.customTps).forEach(([satId, list]) => {
          const sat = satellites.find(s => s.id === satId);
          if (sat && Array.isArray(list)) {
            list.forEach(tp => sat.tps.push(tp));
          }
        });
      }
    } catch {
      // Ignore storage errors in restricted private browsing
    }
  }

  function saveState() {
    try {
      const customTps = {};
      satellites.forEach(sat => {
        const def = DEFAULT_SATELLITES.find(d => d.id === sat.id);
        if (def && sat.tps.length > def.tps.length) {
          customTps[sat.id] = sat.tps.slice(def.tps.length);
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        lat: state.lat,
        lon: state.lon,
        cityIdx: state.cityIdx,
        satId: state.satId,
        tpIndex: state.tpIndex,
        useDeclination: state.useDeclination,
        rxIp: state.rxIp,
        rxPort: state.rxPort,
        customTps
      }));
    } catch {
      // Ignore storage quota errors
    }
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg, ms = 2600) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), ms);
  }

  // ---------- Astronomy & Declination Math ----------
  const degToRad = (d) => (d * Math.PI) / 180;
  const radToDeg = (r) => (r * 180) / Math.PI;

  function estimateDeclination(latDeg, lonDeg) {
    const preset = CITIES[state.cityIdx];
    if (preset && preset.decl !== null && Math.abs(preset.lat - latDeg) < 0.25 && Math.abs(preset.lon - lonDeg) < 0.25) {
      return preset.decl;
    }
    // Lightweight tilted geomagnetic dipole approximation (Magnetic North Pole ~86.3°N, -162.5°E)
    const pLat = degToRad(86.3);
    const pLon = degToRad(-162.5);
    const lat = degToRad(latDeg);
    const lon = degToRad(lonDeg);
    const dLon = pLon - lon;
    const decl = radToDeg(Math.atan2(
      Math.cos(pLat) * Math.sin(dLon),
      Math.cos(lat) * Math.sin(pLat) - Math.sin(lat) * Math.cos(pLat) * Math.cos(dLon)
    ));
    return Math.max(-35, Math.min(35, decl));
  }

  function calcPointing(latDeg, lonDeg, satLonDeg) {
    const lat = degToRad(latDeg);
    const dLon = degToRad(satLonDeg - lonDeg);

    let az = 180 + radToDeg(Math.atan2(-Math.sin(dLon), Math.cos(dLon) * Math.sin(lat)));
    az = ((az % 360) + 360) % 360;

    const r = 6371.0 / 42164.0;
    const cosGamma = Math.cos(lat) * Math.cos(dLon);
    const sinGamma = Math.sqrt(Math.max(0, 1 - cosGamma * cosGamma));
    const elev = sinGamma < 1e-6 ? 90 : radToDeg(Math.atan((cosGamma - r) / sinGamma));

    // Front-facing LNB Skew (standing in front of dish looking at LNB; CW positive)
    let skew = 0;
    if (Math.abs(Math.tan(lat)) > 1e-4) {
      skew = -radToDeg(Math.atan(Math.sin(dLon) / Math.tan(lat)));
    }
    return { az, elev, skew };
  }

  function angularDiffSigned(current, target) {
    return ((current - target + 540) % 360) - 180;
  }

  function smoothAngle(prev, next, alpha) {
    if (prev === null) return next;
    const diff = angularDiffSigned(next, prev);
    return ((prev + alpha * diff) % 360 + 360) % 360;
  }

  function cardinalArabic(az) {
    const dirs = ["شمال", "شمال شرق", "شرق", "جنوب شرق", "جنوب", "جنوب غرب", "غرب", "شمال غرب"];
    return dirs[Math.round(az / 45) % 8];
  }

  function currentSat() {
    return satellites.find(s => s.id === state.satId) || satellites[0];
  }

  function currentTp() {
    const sat = currentSat();
    return sat.tps[state.tpIndex] || sat.tps[0];
  }

  function updateTargets() {
    const sat = currentSat();
    const res = calcPointing(state.lat, state.lon, sat.lon);
    state.targetAz = res.az;
    state.targetEl = res.elev;
    state.targetSkew = res.skew;

    const decl = estimateDeclination(state.lat, state.lon);
    $("declinationVal").textContent = (decl >= 0 ? "+" : "") + decl.toFixed(1) + "°";

    $("targetAz").textContent = res.az.toFixed(1) + "°";
    $("azCardinal").textContent = cardinalArabic(res.az);
    $("targetEl").textContent = res.elev <= 0 ? "تحت الأفق" : res.elev.toFixed(1) + "°";
    $("targetSkew").textContent = (res.skew >= 0 ? "+" : "") + res.skew.toFixed(1) + "°";
    $("skewDir").textContent = Math.abs(res.skew) < 1 ? "مستقيم" : (res.skew > 0 ? "مع العقارب" : "عكس العقارب");

    $("arTargetSat").textContent = sat.label;
    $("arTargetEl").textContent = res.elev <= 0 ? "—" : res.elev.toFixed(0) + "°";

    renderCompass();
    renderElevation();
    renderLnb();
    updateArOverlay();
  }

  // ---------- Signal Calculation (Simulation when not linked to Enigma2) ----------
  function computeSimSignal() {
    if (state.targetEl <= 0) {
      state.strength = 10;
      state.quality = 0;
      state.snrDb = 0;
      state.ber = 99999;
      state.locked = false;
      return;
    }

    const azErr = Math.abs(angularDiffSigned(state.simAz, state.targetAz));
    const elErr = Math.abs(state.simEl - state.targetEl);
    const skewErr = Math.abs(state.simSkew - state.targetSkew);
    const pointingErr = Math.sqrt(azErr * azErr + (elErr * 1.15) ** 2);

    const mainLobe = Math.exp(-(pointingErr * pointingErr) / (2 * 3.8 * 3.8));
    const widePresence = Math.exp(-(pointingErr * pointingErr) / (2 * 18 * 18));
    const skewFactor = Math.max(0.45, Math.cos(degToRad(Math.min(75, skewErr))));
    const tp = currentTp();
    const fecPenalty = tp.fec === "8/9" ? 0.90 : tp.fec === "5/6" ? 0.95 : 1.0;

    const noise = (Math.random() - 0.5) * 1.6;
    state.strength = Math.min(99, Math.max(12, Math.round(18 + 30 * widePresence + 48 * mainLobe + noise)));
    const rawQ = 92 * mainLobe * skewFactor * fecPenalty + noise * 0.8;
    state.quality = Math.min(98, Math.max(0, rawQ < 6 ? 0 : Math.round(rawQ)));
    state.snrDb = state.quality === 0 ? 0 : Math.max(1.2, (state.quality / 100) * 16.4);

    const lockThreshold = tp.std === "DVB-S2" ? 42 : 34;
    state.locked = state.quality >= lockThreshold;
    state.ber = state.locked ? 0 : Math.round(14000 * (1 - state.quality / 100));

    // Gentle haptic pulse when acquiring lock on Android phones
    if (state.locked && !state.wasLocked && typeof navigator.vibrate === "function") {
      navigator.vibrate([70, 40, 120]);
    }
    state.wasLocked = state.locked;
  }

  // ---------- Theme ----------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = $("metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#f1f5f9" : "#0b1220");
    $("themeIcon").innerHTML = theme === "light"
      ? `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`
      : `<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>`;
    renderCompass();
    renderElevation();
    renderLnb();
    if (state.activeTab === "meter") renderChart();
  }

  // ---------- SVG Renderers ----------
  function renderCompass() {
    const svg = $("compassSvg");
    const cx = 140, cy = 140, r = 104;
    const azDiff = angularDiffSigned(state.simAz, state.targetAz);
    const absDiff = Math.abs(azDiff);
    const onTarget = absDiff <= 2.5;
    const color = onTarget ? "var(--success)" : absDiff <= 12 ? "var(--warning)" : "var(--accent)";

    let ticks = "";
    for (let a = 0; a < 360; a += 10) {
      const rad = degToRad(a - 90);
      const isMajor = a % 90 === 0;
      const isMid = a % 30 === 0;
      const inner = isMajor ? r - 14 : isMid ? r - 10 : r - 6;
      ticks += `<line x1="${(cx + inner * Math.cos(rad)).toFixed(1)}" y1="${(cy + inner * Math.sin(rad)).toFixed(1)}" x2="${(cx + r * Math.cos(rad)).toFixed(1)}" y2="${(cy + r * Math.sin(rad)).toFixed(1)}" stroke="var(--border-strong)" stroke-width="${isMajor ? 2.5 : isMid ? 1.5 : 1}" />`;
    }

    const satRad = degToRad(state.targetAz - 90);
    const sx = cx + (r - 22) * Math.cos(satRad);
    const sy = cy + (r - 22) * Math.sin(satRad);
    const dialRot = -state.simAz;
    const cardinals = [
      { label: "N", angle: 0, fill: "var(--danger)", weight: 800 },
      { label: "E", angle: 90, fill: "var(--text-muted)", weight: 700 },
      { label: "S", angle: 180, fill: "var(--text-muted)", weight: 700 },
      { label: "W", angle: 270, fill: "var(--text-muted)", weight: 700 }
    ];
    const cardinalMarkup = cardinals.map(c => {
      const cr = degToRad(c.angle - 90);
      const lx = cx + (r - 26) * Math.cos(cr);
      const ly = cy + (r - 26) * Math.sin(cr);
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${(-dialRot).toFixed(2)} ${lx.toFixed(1)} ${ly.toFixed(1)})" fill="${c.fill}" font-size="13" font-weight="${c.weight}">${c.label}</text>`;
    }).join("");

    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="2" />
      <g transform="rotate(${dialRot.toFixed(2)} ${cx} ${cy})">
        ${ticks}
        ${cardinalMarkup}
        <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${color}" stroke-width="3" stroke-dasharray="5 4" />
        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="10" fill="${color}" stroke="var(--bg)" stroke-width="2" />
        <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="3.5" fill="#04131f" />
      </g>
      <polygon points="${cx},${cy - r - 16} ${cx - 8},${cy - r - 2} ${cx + 8},${cy - r - 2}" fill="var(--text)" />
      <circle cx="${cx}" cy="${cy}" r="33" fill="var(--surface)" stroke="${color}" stroke-width="3" />
      <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700" font-family="monospace">${state.simAz.toFixed(0)}°</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="${color}" font-size="11.5" font-weight="700" direction="rtl">${onTarget ? "مطابق" : (azDiff > 0 ? "يسار ←" : "→ يمين")}</text>
    `;

    const badge = $("azDeltaBadge");
    badge.textContent = onTarget ? "مطابق ✓" : (azDiff > 0 ? `أدر يساراً ${absDiff.toFixed(1)}°` : `أدر يميناً ${absDiff.toFixed(1)}°`);
    badge.style.color = color;
    badge.style.borderColor = color;
  }

  function renderElevation() {
    const svg = $("elevationSvg");
    const ox = 72, oy = 128, len = 152;
    const clampedTarget = Math.max(0, Math.min(90, state.targetEl));
    const tRad = degToRad(clampedTarget);
    const cRad = degToRad(state.simEl);
    const tx = ox + len * Math.cos(tRad);
    const ty = oy - len * Math.sin(tRad);
    const cx = ox + (len - 14) * Math.cos(cRad);
    const cy = oy - (len - 14) * Math.sin(cRad);

    const diff = state.simEl - state.targetEl;
    const absErr = Math.abs(diff);
    const color = absErr <= 2 ? "var(--success)" : absErr <= 7 ? "var(--warning)" : "var(--accent)";

    svg.innerHTML = `
      <line x1="20" y1="${oy}" x2="298" y2="${oy}" stroke="var(--border-strong)" stroke-width="2" />
      <line x1="${ox}" y1="${oy}" x2="${ox}" y2="16" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4" />
      <path d="M ${ox + 100} ${oy} A 100 100 0 0 0 ${ox} ${oy - 100}" fill="none" stroke="var(--border)" stroke-width="1.5" />
      <text x="${ox + 107}" y="${oy - 4}" text-anchor="start" fill="var(--text-muted)" font-size="12">0°</text>
      <text x="${ox - 10}" y="${oy - 106}" text-anchor="end" fill="var(--text-muted)" font-size="12">90°</text>
      <line x1="${ox}" y1="${oy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="6 4" />
      <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="6.5" fill="var(--success)" />
      <text x="${(tx + 12).toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="start" fill="var(--success)" font-size="12" font-weight="700" font-family="monospace">${clampedTarget.toFixed(1)}°</text>
      <line x1="${ox}" y1="${oy}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${color}" stroke-width="4" stroke-linecap="round" />
      <g transform="translate(${ox}, ${oy}) rotate(${(-state.simEl).toFixed(1)})">
        <path d="M -8 -25 Q 10 0 -8 25" fill="none" stroke="var(--text)" stroke-width="3.5" stroke-linecap="round" />
        <line x1="0" y1="0" x2="24" y2="0" stroke="var(--text-muted)" stroke-width="2" />
        <circle cx="26" cy="0" r="3.5" fill="${color}" />
      </g>
      <text x="${ox}" y="${oy + 20}" text-anchor="middle" fill="${color}" font-size="12.5" font-weight="700" font-family="monospace">${state.simEl.toFixed(1)}°</text>
    `;

    const badge = $("elDeltaBadge");
    badge.textContent = absErr <= 2 ? "مطابق ✓" : (diff > 0 ? `اخفض ${absErr.toFixed(1)}°` : `ارفع ${absErr.toFixed(1)}°`);
    badge.style.color = color;
    badge.style.borderColor = color;
  }

  function renderLnb() {
    const svg = $("lnbSvg");
    const cx = 75, cy = 80;
    const err = Math.abs(state.simSkew - state.targetSkew);
    const color = err <= 3 ? "var(--success)" : err <= 12 ? "var(--warning)" : "var(--accent)";

    svg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="55" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="2" />
      <line x1="${cx}" y1="25" x2="${cx}" y2="135" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />
      <line x1="20" y1="${cy}" x2="130" y2="${cy}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3" />
      <g transform="rotate(${state.targetSkew.toFixed(1)} ${cx} ${cy})">
        <line x1="${cx}" y1="${cy - 45}" x2="${cx}" y2="${cy + 45}" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="5 3" />
        <circle cx="${cx}" cy="${cy + 45}" r="4.5" fill="var(--success)" />
      </g>
      <g transform="rotate(${state.simSkew.toFixed(1)} ${cx} ${cy})">
        <rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" rx="12" fill="var(--surface)" stroke="${color}" stroke-width="3" />
        <rect x="${cx - 5}" y="${cy + 12}" width="10" height="29" rx="4" fill="${color}" />
        <circle cx="${cx}" cy="${cy}" r="4" fill="var(--text)" />
      </g>
      <text x="${cx}" y="14" text-anchor="middle" fill="var(--text-muted)" font-size="11.5" font-weight="700">0°</text>
    `;

    const d = state.simSkew - state.targetSkew;
    const badge = $("skewDeltaBadge");
    badge.textContent = err <= 3 ? "مطابق ✓" : (d > 0 ? `عكس ${err.toFixed(1)}°` : `مع ${err.toFixed(1)}°`);
    badge.style.color = color;
    badge.style.borderColor = color;
  }

  function updateArOverlay() {
    const azDiff = angularDiffSigned(state.targetAz, state.simAz); // positive = target to right
    const elDiff = state.targetEl - state.simEl; // positive = target higher
    // Map ±35° horizontal FOV and ±28° vertical FOV onto container percentages
    const xPct = Math.max(10, Math.min(90, 50 + (azDiff / 35) * 40));
    const yPct = Math.max(14, Math.min(82, 50 - (elDiff / 28) * 38));
    const t = $("arTarget");
    t.style.left = xPct + "%";
    t.style.top = yPct + "%";
    const aligned = Math.abs(azDiff) <= 4 && Math.abs(elDiff) <= 4;
    t.classList.toggle("aligned", aligned);

    $("arHudAz").textContent = `AZ: ${state.simAz.toFixed(0)}° / ${state.targetAz.toFixed(0)}°`;
    $("arHudEl").textContent = `EL: ${state.simEl.toFixed(0)}° / ${state.targetEl.toFixed(0)}°`;
  }

  function renderChart() {
    const canvas = $("signalChart");
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const cs = getComputedStyle(document.documentElement);
    const borderCol = cs.getPropertyValue("--border").trim() || "#22324f";
    const mutedCol = cs.getPropertyValue("--text-muted").trim() || "#94a3b8";
    const successCol = cs.getPropertyValue("--success").trim() || "#22c55e";
    const warnCol = cs.getPropertyValue("--warning").trim() || "#f59e0b";
    const accentCol = cs.getPropertyValue("--accent").trim() || "#38bdf8";

    const w = rect.width, h = rect.height;
    const padL = 42, padR = 12, padT = 14, padB = 24;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    ctx.clearRect(0, 0, w, h);
    ctx.direction = "ltr";
    ctx.textAlign = "right";
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1;
    ctx.fillStyle = mutedCol;
    ctx.font = "11px monospace";

    for (let pct = 0; pct <= 100; pct += 25) {
      const y = padT + plotH * (1 - pct / 100);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(pct + "%", padL - 6, y + 4);
    }

    const lineCol = state.locked ? successCol : state.quality > 15 ? warnCol : accentCol;
    ctx.beginPath();
    state.history.forEach((v, i) => {
      const x = padL + (i / (state.history.length - 1)) * plotW;
      const y = padT + plotH * (1 - v / 100);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.lineTo(padL, padT + plotH);
    ctx.closePath();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = lineCol;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = mutedCol;
    ctx.font = "11.5px system-ui, sans-serif";
    ctx.fillText("جودة الإشارة اللحظية (SNR %)", w - padR, h - 6);
  }

  function updateSignalUI() {
    $("strengthPct").textContent = state.strength + "%";
    $("qualityPct").textContent = state.quality + "%";
    $("strengthBar").style.width = state.strength + "%";
    $("qualityBar").style.width = state.quality + "%";

    const qCol = state.locked ? "var(--success)" : state.quality >= 20 ? "var(--warning)" : "var(--danger)";
    $("qualityBar").style.backgroundColor = qCol;
    $("snrDb").textContent = state.snrDb.toFixed(1) + " dB";

    const pill = $("lockPill");
    pill.classList.toggle("locked", state.locked);
    $("lockText").textContent = state.locked ? "مقفول LOCK" : "غير مقفول";

    if (state.locked) {
      $("alignHint").textContent = "ممتاز! تم التقاط الإشارة بنجاح — ثبّت الصحن برفق مع مراقبة أعلى قيمة SNR.";
    } else if (state.targetEl <= 0) {
      $("alignHint").textContent = "هذا القمر تحت الأفق من موقعك الحالي ولا يمكن التقاطه.";
    } else {
      const azD = angularDiffSigned(state.simAz, state.targetAz);
      const elD = state.simEl - state.targetEl;
      const parts = [];
      if (Math.abs(azD) > 2.5) parts.push(azD > 0 ? `أدر يساراً ${Math.abs(azD).toFixed(1)}°` : `أدر يميناً ${Math.abs(azD).toFixed(1)}°`);
      if (Math.abs(elD) > 2.0) parts.push(elD > 0 ? `اخفض ${Math.abs(elD).toFixed(1)}°` : `ارفع ${Math.abs(elD).toFixed(1)}°`);
      $("alignHint").textContent = parts.length ? parts.join(" • ") : "أنت قريب جداً! عدّل زاوية اللاقط (LNB) للوصول لأعلى جودة.";
    }

    const berStr = state.locked
      ? (Math.pow(10, -4 - (state.quality / 100) * 3)).toExponential(1)
      : (state.quality > 10 ? "2.4e-2" : "1.0e-1");
    $("berVal").textContent = state.rxLive ? String(state.ber) : berStr;
    $("merVal").textContent = (state.snrDb * 0.96).toFixed(1) + " dB";

    $("rxXmlPreview").textContent =
`<e2frontendstatus>
  <e2snrdb>${state.snrDb.toFixed(2)} dB</e2snrdb>
  <e2snr>${state.quality} %</e2snr>
  <e2ber>${state.ber}</e2ber>
  <e2acg>${state.strength} %</e2acg>
</e2frontendstatus>`;
  }

  // ---------- Audio Buzzer (iOS & Android safe) ----------
  function playBeep() {
    if (!state.audioEnabled) return;
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const freq = state.locked ? 1180 + state.quality * 2.5 : 340 + state.quality * 8.5;
    osc.type = state.locked ? "sine" : "triangle";
    osc.frequency.value = freq;
    gain.gain.value = state.locked ? 0.09 : 0.06;

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const dur = state.locked ? 0.24 : 0.07;
    osc.start();
    osc.stop(audioCtx.currentTime + dur);

    const next = state.locked ? 260 : Math.max(130, 820 - state.quality * 6.8);
    clearTimeout(beepTimer);
    beepTimer = setTimeout(playBeep, next);
  }

  function toggleAudio() {
    state.audioEnabled = !state.audioEnabled;
    const btn = $("audioToggleBtn");
    btn.classList.toggle("btn-active", state.audioEnabled);
    $("audioIcon").innerHTML = state.audioEnabled
      ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>`
      : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>`;
    clearTimeout(beepTimer);
    if (state.audioEnabled) {
      playBeep();
      showToast("تم تشغيل نغمة صفير الإشارة");
    } else {
      showToast("تم إيقاف الصوت");
    }
  }

  // ---------- Wake Lock (keep screen on rooftop) ----------
  async function toggleWakeLock() {
    if (!("wakeLock" in navigator)) {
      showToast("خاصية إبقاء الشاشة مضاءة غير مدعومة في هذا المتصفح");
      return;
    }
    try {
      if (wakeLock) {
        await wakeLock.release();
        wakeLock = null;
        $("wakeLockBtn").classList.remove("btn-active");
        showToast("تم إلغاء قفل الشاشة");
      } else {
        wakeLock = await navigator.wakeLock.request("screen");
        $("wakeLockBtn").classList.add("btn-active");
        showToast("ستبقى الشاشة مضاءة أثناء الضبط");
        wakeLock.addEventListener("release", () => {
          wakeLock = null;
          $("wakeLockBtn").classList.remove("btn-active");
        });
      }
    } catch {
      showToast("تعذر تفعيل إبقاء الشاشة مضاءة");
    }
  }

  // ---------- Phone Compass & Inclinometer Sensors (Android + iOS) ----------
  function onOrientation(e) {
    let magHeading = null;
    if (typeof e.webkitCompassHeading === "number" && !Number.isNaN(e.webkitCompassHeading)) {
      // iOS Safari gives clockwise heading from magnetic/true north directly
      magHeading = e.webkitCompassHeading;
    } else if (typeof e.alpha === "number") {
      // Android Chrome deviceorientationabsolute
      magHeading = (360 - e.alpha) % 360;
    }

    if (magHeading !== null) {
      const decl = state.useDeclination ? estimateDeclination(state.lat, state.lon) : 0;
      const trueHeading = ((magHeading + decl) % 360 + 360) % 360;
      smoothAz = smoothAngle(smoothAz, trueHeading, 0.22);
      state.simAz = smoothAz;
      $("simAzSlider").value = state.simAz;
      $("simAzVal").textContent = state.simAz.toFixed(1) + "°";
      renderCompass();
    }

    // Inclinometer / Elevation from phone pitch (beta ~90° upright looking at horizon, ~135° tilted up 45°)
    if (typeof e.beta === "number" && !Number.isNaN(e.beta)) {
      const rawElev = Math.max(0, Math.min(88, e.beta - 90 > -5 && e.beta <= 180 ? e.beta - 90 : (e.beta < 90 && e.beta >= 0 ? e.beta : state.simEl)));
      if (state.arActive && e.beta >= 65 && e.beta <= 180) {
        smoothEl = smoothEl === null ? rawElev : smoothEl + 0.2 * (rawElev - smoothEl);
        state.simEl = Math.max(0, Math.min(88, smoothEl));
        $("simElSlider").value = state.simEl;
        $("simElVal").textContent = state.simEl.toFixed(1) + "°";
        renderElevation();
      }
    }

    updateArOverlay();
  }

  async function enableSensors() {
    if (state.sensorActive) {
      window.removeEventListener("deviceorientationabsolute", onOrientation, true);
      window.removeEventListener("deviceorientation", onOrientation, true);
      state.sensorActive = false;
      smoothAz = null;
      smoothEl = null;
      $("sensorBtn").classList.remove("btn-active");
      $("sensorBtnLabel").textContent = "تفعيل الحساسات";
      $("headerStatusDot").classList.remove("live");
      $("headerStatusText").textContent = state.rxLive ? "متصل بالرسيفر" : "جاهز — وضع المحاكاة";
      showToast("تم إيقاف حساسات الهاتف");
      return;
    }

    if (typeof DeviceOrientationEvent === "undefined") {
      showToast("مستشعر البوصلة غير متوفر على هذا الجهاز — استخدم المنزلقات");
      return;
    }

    try {
      // iOS 13+ requires explicit user permission request
      if (typeof DeviceOrientationEvent.requestPermission === "function") {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== "granted") {
          showToast("تم رفض صلاحية الوصول للبوصلة");
          return;
        }
      }

      if ("ondeviceorientationabsolute" in window) {
        window.addEventListener("deviceorientationabsolute", onOrientation, true);
      } else {
        window.addEventListener("deviceorientation", onOrientation, true);
      }
      state.sensorActive = true;
      $("sensorBtn").classList.add("btn-active");
      $("sensorBtnLabel").textContent = "الحساسات نشطة ✓";
      $("headerStatusDot").classList.add("live");
      $("headerStatusText").textContent = "بوصلة الهاتف نشطة";
      showToast("تم تفعيل بوصلة الهاتف! حرّك هاتفك بشكل رقم 8 للمعايرة", 3500);
    } catch {
      showToast("تعذر تفعيل الحساسات — تأكد أن الرابط HTTPS");
    }
  }

  // ---------- Camera AR ----------
  async function toggleCameraAr() {
    if (state.arActive) {
      if (mediaStream) {
        mediaStream.getTracks().forEach(t => t.stop());
        mediaStream = null;
      }
      state.arActive = false;
      $("arVideo").srcObject = null;
      $("arVideo").classList.add("hidden");
      $("arOverlay").classList.add("hidden");
      $("arPlaceholder").classList.remove("hidden");
      $("arToggleBtn").textContent = "تشغيل الكاميرا";
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("الكاميرا غير مدعومة أو تتطلب رابط HTTPS");
      return;
    }

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });
      $("arVideo").srcObject = mediaStream;
      $("arVideo").classList.remove("hidden");
      $("arOverlay").classList.remove("hidden");
      $("arPlaceholder").classList.add("hidden");
      state.arActive = true;
      $("arToggleBtn").textContent = "إيقاف الكاميرا";
      if (!state.sensorActive) enableSensors();
    } catch {
      showToast("تعذر فتح الكاميرا الخلفية — تحقق من صلاحية المتصفح");
    }
  }

  // ---------- Enigma2 / OpenWebif Live Connection ----------
  async function fetchEnigma2Signal() {
    const url = `http://${state.rxIp}:${state.rxPort}/web/signal`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2200);
    try {
      const resp = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      const xmlText = await resp.text();
      const doc = new DOMParser().parseFromString(xmlText, "text/xml");
      const getVal = (tag) => doc.getElementsByTagName(tag)[0]?.textContent?.trim() || "";
      const snrPct = parseInt(getVal("e2snr"), 10);
      const agcPct = parseInt(getVal("e2acg"), 10);
      const snrDb = parseFloat(getVal("e2snrdb"));
      const ber = parseInt(getVal("e2ber"), 10);
      if (!Number.isNaN(snrPct)) state.quality = Math.max(0, Math.min(100, snrPct));
      if (!Number.isNaN(agcPct)) state.strength = Math.max(0, Math.min(100, agcPct));
      if (!Number.isNaN(snrDb)) state.snrDb = snrDb;
      if (!Number.isNaN(ber)) state.ber = ber;
      state.locked = state.quality >= 35;
      return true;
    } catch {
      clearTimeout(timeout);
      return false;
    }
  }

  async function connectEnigma2() {
    state.rxIp = $("rxIp").value.trim() || "192.168.1.45";
    state.rxPort = parseInt($("rxPort").value, 10) || 80;
    saveState();

    const fb = $("rxFeedback");
    fb.classList.remove("hidden");
    fb.textContent = "جاري محاولة الاتصال بالرسيفر...";

    const ok = await fetchEnigma2Signal();
    if (ok) {
      state.rxLive = true;
      $("rxModePill").className = "badge badge-ok";
      $("rxModePill").textContent = "متصل حي ✓";
      $("headerStatusDot").classList.add("live");
      $("headerStatusText").textContent = `متصل بالرسيفر ${state.rxIp}`;
      fb.innerHTML = "<strong>تم الاتصال بنجاح!</strong> تُقرأ الإشارة الآن مباشرة من الرسيفر.";
      clearInterval(rxTimer);
      rxTimer = setInterval(fetchEnigma2Signal, 700);
      showToast("تم الربط بجهاز Enigma2");
    } else {
      state.rxLive = false;
      clearInterval(rxTimer);
      $("rxModePill").className = "badge badge-warn";
      $("rxModePill").textContent = "محاكاة";
      fb.innerHTML = `تعذر الوصول إلى <strong>http://${state.rxIp}:${state.rxPort}/web/signal</strong> من هذا المتصفح. الأسباب الشائعة: الجهاز ليس على نفس شبكة الواي فاي، أو المتصفح يمنع طلب HTTP من صفحة HTTPS (CORS/Mixed Content). في هذه الحالة يعمل التطبيق تلقائياً بوضع المحاكاة أو عبر تطبيق محلي.`;
    }
  }

  // ---------- Device Compatibility Checker ----------
  function renderCompatibility() {
    const isSecure = window.isSecureContext;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const checks = [
      { label: "اتصال آمن (HTTPS / localhost)", ok: isSecure, status: isSecure ? "جاهز" : "مطلوب للحساسات", level: isSecure ? "ok" : "warn" },
      { label: "تحديد الموقع (GPS)", ok: "geolocation" in navigator, status: "geolocation" in navigator ? "مدعوم" : "غير مدعوم", level: "geolocation" in navigator ? "ok" : "no" },
      { label: "البوصلة والجيروسكوب", ok: typeof DeviceOrientationEvent !== "undefined", status: isIOS ? "مدعوم (يطلب إذن)" : (typeof DeviceOrientationEvent !== "undefined" ? "مدعوم" : "غير متوفر"), level: typeof DeviceOrientationEvent !== "undefined" ? "ok" : "warn" },
      { label: "الكاميرا الخلفية (AR)", ok: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia), status: navigator.mediaDevices ? "مدعوم" : "يتطلب HTTPS", level: navigator.mediaDevices ? "ok" : "warn" },
      { label: "نغمة الصفير (Web Audio)", ok: !!(window.AudioContext || window.webkitAudioContext), status: "مدعوم", level: "ok" },
      { label: "إبقاء الشاشة مضاءة (Wake Lock)", ok: "wakeLock" in navigator, status: "wakeLock" in navigator ? "مدعوم" : "غير مدعوم", level: "wakeLock" in navigator ? "ok" : "warn" },
      { label: "Bluetooth SatFinder (Web BLE)", ok: "bluetooth" in navigator, status: "bluetooth" in navigator ? "مدعوم (Android/Chrome)" : "غير مدعوم في هذا المتصفح", level: "bluetooth" in navigator ? "ok" : "warn" },
      { label: "العمل بدون إنترنت (Service Worker)", ok: "serviceWorker" in navigator, status: "serviceWorker" in navigator ? "مدعوم" : "غير مدعوم", level: "serviceWorker" in navigator ? "ok" : "no" }
    ];

    $("compatList").innerHTML = checks.map(c => `
      <div class="compat-item">
        <span>${c.label}</span>
        <span class="badge badge-${c.level}">${c.status}</span>
      </div>
    `).join("");
  }

  // ---------- Populate Controls ----------
  function populateSelects() {
    $("satSelect").innerHTML = satellites.map(s => `<option value="${s.id}">${s.name} (${s.label})</option>`).join("");
    $("satSelect").value = state.satId;

    $("citySelect").innerHTML = CITIES.map((c, i) => `<option value="${i}">${c.name}</option>`).join("");
    $("citySelect").value = String(state.cityIdx);

    $("latInput").value = state.lat.toFixed(4);
    $("lonInput").value = state.lon.toFixed(4);
    $("declinationToggle").checked = state.useDeclination;
    $("rxIp").value = state.rxIp;
    $("rxPort").value = String(state.rxPort);
    updateRxEndpoint();
    populateTransponders();
  }

  function populateTransponders() {
    const sat = currentSat();
    if (state.tpIndex >= sat.tps.length) state.tpIndex = 0;
    $("tpSelect").innerHTML = sat.tps.map((t, i) => `<option value="${i}">${t.freq} ${t.pol} ${t.sr} (${t.fec})</option>`).join("");
    $("tpSelect").value = String(state.tpIndex);
    $("tpSatTitle").textContent = `${sat.name} (${sat.label})`;

    $("tpTableBody").innerHTML = sat.tps.map((t, i) => `
      <tr class="${i === state.tpIndex ? "active-tp" : ""}">
        <td class="mono">${t.freq}</td>
        <td class="mono">${t.pol === "V" ? "عمودي V" : "أفقي H"}</td>
        <td class="mono">${t.sr}</td>
        <td class="mono">${t.std} / ${t.fec}</td>
        <td style="color:var(--text-muted);">${t.note || "—"}</td>
        <td>
          <button type="button" data-tp="${i}" class="btn btn-sm select-tp-btn ${i === state.tpIndex ? "btn-primary" : ""}">
            ${i === state.tpIndex ? "مفعّل" : "اختيار"}
          </button>
        </td>
      </tr>
    `).join("");

    document.querySelectorAll(".select-tp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.tpIndex = Number(btn.dataset.tp);
        saveState();
        populateTransponders();
        showToast("تم اختيار التردد " + currentTp().freq);
      });
    });
  }

  function updateRxEndpoint() {
    const ip = $("rxIp").value.trim() || "192.168.1.45";
    const port = $("rxPort").value.trim() || "80";
    $("rxEndpointBox").textContent = `http://${ip}:${port}/web/signal`;
  }

  // ---------- PWA Install Handling (Android + iOS) ----------
  function setupInstallPrompt() {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (!isStandalone) {
        $("installText").textContent = "ثبّت التطبيق على شاشة هاتفك ليعمل بدون إنترنت وبملء الشاشة.";
        $("installBanner").classList.remove("hidden");
      }
    });

    if (isIOS && !isStandalone) {
      $("installText").textContent = "يمكنك تثبيت SatFinder Pro على iPhone من قائمة المشاركة في Safari.";
      $("installBtn").textContent = "كيف؟";
      $("installBanner").classList.remove("hidden");
    }

    $("installBtn").addEventListener("click", async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === "accepted") $("installBanner").classList.add("hidden");
        deferredInstallPrompt = null;
      } else {
        $("iosModal").classList.remove("hidden");
      }
    });

    $("installDismissBtn").addEventListener("click", () => $("installBanner").classList.add("hidden"));
    $("iosModalClose").addEventListener("click", () => $("iosModal").classList.add("hidden"));
  }

  // ---------- Service Worker (Offline Support) ----------
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) {
      $("offlineBadge").textContent = "غير مدعوم";
      $("offlineBadge").className = "badge badge-no";
      return;
    }
    navigator.serviceWorker.register("./sw.js").then(() => {
      $("offlineBadge").textContent = "جاهز بدون إنترنت ✓";
      $("offlineBadge").className = "badge badge-ok";
    }).catch(() => {
      $("offlineBadge").textContent = "يتطلب HTTPS";
      $("offlineBadge").className = "badge badge-warn";
    });
  }

  // ---------- Events ----------
  function bindEvents() {
    $("audioToggleBtn").addEventListener("click", toggleAudio);
    $("wakeLockBtn").addEventListener("click", toggleWakeLock);
    $("themeToggleBtn").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      saveState();
    });

    $("sensorBtn").addEventListener("click", enableSensors);
    $("arToggleBtn").addEventListener("click", toggleCameraAr);
    $("arStartBtn").addEventListener("click", toggleCameraAr);

    $("satSelect").addEventListener("change", (e) => {
      state.satId = e.target.value;
      state.tpIndex = 0;
      saveState();
      populateTransponders();
      updateTargets();
    });

    $("tpSelect").addEventListener("change", (e) => {
      state.tpIndex = Number(e.target.value);
      saveState();
      populateTransponders();
    });

    $("citySelect").addEventListener("change", (e) => {
      const idx = Number(e.target.value);
      state.cityIdx = idx;
      const c = CITIES[idx];
      if (c && c.lat !== null) {
        state.lat = c.lat;
        state.lon = c.lon;
        $("latInput").value = c.lat.toFixed(4);
        $("lonInput").value = c.lon.toFixed(4);
        saveState();
        updateTargets();
      }
    });

    const onCoordEdit = () => {
      const la = parseFloat($("latInput").value);
      const lo = parseFloat($("lonInput").value);
      if (!Number.isNaN(la) && la >= -89 && la <= 89 && !Number.isNaN(lo) && lo >= -180 && lo <= 180) {
        state.lat = la;
        state.lon = lo;
        state.cityIdx = CITIES.length - 1;
        $("citySelect").value = String(state.cityIdx);
        saveState();
        updateTargets();
      }
    };
    $("latInput").addEventListener("input", onCoordEdit);
    $("lonInput").addEventListener("input", onCoordEdit);

    $("gpsBtn").addEventListener("click", () => {
      if (!("geolocation" in navigator)) {
        showToast("تحديد الموقع غير مدعوم على هذا الجهاز");
        return;
      }
      showToast("جاري تحديد موقعك عبر GPS...");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          state.lat = pos.coords.latitude;
          state.lon = pos.coords.longitude;
          state.cityIdx = CITIES.length - 1;
          $("citySelect").value = String(state.cityIdx);
          $("latInput").value = state.lat.toFixed(4);
          $("lonInput").value = state.lon.toFixed(4);
          saveState();
          updateTargets();
          showToast(`تم تحديد الموقع (دقة ±${Math.round(pos.coords.accuracy)} م)`);
        },
        () => showToast("تعذر الحصول على GPS — اختر مدينتك من القائمة")
      );
    });

    $("declinationToggle").addEventListener("change", (e) => {
      state.useDeclination = e.target.checked;
      saveState();
    });

    $("simAzSlider").addEventListener("input", (e) => {
      state.simAz = parseFloat(e.target.value);
      $("simAzVal").textContent = state.simAz.toFixed(1) + "°";
      renderCompass();
      updateArOverlay();
    });
    $("simElSlider").addEventListener("input", (e) => {
      state.simEl = parseFloat(e.target.value);
      $("simElVal").textContent = state.simEl.toFixed(1) + "°";
      renderElevation();
      updateArOverlay();
    });
    $("simSkewSlider").addEventListener("input", (e) => {
      state.simSkew = parseFloat(e.target.value);
      $("simSkewVal").textContent = (state.simSkew >= 0 ? "+" : "") + state.simSkew.toFixed(1) + "°";
      renderLnb();
    });

    $("snapTargetBtn").addEventListener("click", () => {
      state.simAz = Math.round(state.targetAz * 2) / 2;
      state.simEl = Math.min(88, Math.max(0, Math.round(state.targetEl * 2) / 2));
      state.simSkew = Math.min(60, Math.max(-60, Math.round(state.targetSkew * 2) / 2));
      $("simAzSlider").value = state.simAz;
      $("simElSlider").value = state.simEl;
      $("simSkewSlider").value = state.simSkew;
      $("simAzVal").textContent = state.simAz.toFixed(1) + "°";
      $("simElVal").textContent = state.simEl.toFixed(1) + "°";
      $("simSkewVal").textContent = (state.simSkew >= 0 ? "+" : "") + state.simSkew.toFixed(1) + "°";
      renderCompass();
      renderElevation();
      renderLnb();
      updateArOverlay();
      showToast("تمت المحاذاة مع اتجاه القمر");
    });

    // Tabs
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        state.activeTab = tab;
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("hidden", p.id !== "tab-" + tab));
        if (tab === "meter") renderChart();
        if (tab === "ar") updateArOverlay();
      });
    });

    // Add Custom TP
    $("addTpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const freq = parseInt($("customFreq").value, 10);
      const pol = $("customPol").value;
      const sr = parseInt($("customSr").value, 10);
      const fec = $("customFec").value;
      const note = $("customNote").value.trim() || "تردد مخصص";
      const sat = currentSat();
      sat.tps.push({ freq, pol, sr, fec, std: sr >= 29000 ? "DVB-S2" : "DVB-S", note });
      state.tpIndex = sat.tps.length - 1;
      saveState();
      populateTransponders();
      e.target.reset();
      showToast("تم حفظ التردد المخصص على الهاتف");
    });

    // Receiver selection
    const connNotes = {
      ble: "<strong>Web Bluetooth لأجهزة SatFinder:</strong> متوفر حالياً على متصفح Chrome في هواتف <strong>Android</strong> وأجهزة سطح المكتب (غير مدعوم في Safari على iPhone). يتيح الاقتران المباشر بأجهزة قياس الإشارة الداعمة لـ BLE GATT.",
      gx: "<strong>أجهزة StarSat / Geant / Iris (GX / Sunplus):</strong> تستخدم هذه الأجهزة بروتوكول TCP مخصص داخل شبكة الواي فاي المنزلية (مثل بروتوكول G-MScreen). المتصفحات لا تدعم TCP خام لأسباب أمنية، لذا يتطلب ربطها تطبيق أندرويد/iOS أصلي عبر Capacitor أو Flutter.",
      compass: "<strong>وضع البوصلة والمحاذاة المستقل:</strong> يعمل على <strong>جميع الهواتف</strong> (Android وiPhone) بدون أي رسيفر أو كابل أو إنترنت — بالاعتماد على GPS والبوصلة ومقياس الميل والكاميرا."
    };

    document.querySelectorAll(".conn-option").forEach(card => {
      card.addEventListener("click", () => {
        const mode = card.dataset.conn;
        state.connMode = mode;
        document.querySelectorAll(".conn-option").forEach(c => c.classList.toggle("selected", c.dataset.conn === mode));
        if (mode === "enigma2") {
          $("enigma2Config").classList.remove("hidden");
          $("otherRxConfig").classList.add("hidden");
        } else {
          $("enigma2Config").classList.add("hidden");
          $("otherRxConfig").classList.remove("hidden");
          $("otherRxText").innerHTML = connNotes[mode] || "";
          $("bleScanBtn").classList.toggle("hidden", mode !== "ble");
        }
      });
    });

    $("rxIp").addEventListener("input", updateRxEndpoint);
    $("rxPort").addEventListener("input", updateRxEndpoint);
    $("rxConnectBtn").addEventListener("click", connectEnigma2);
    $("rxCopyBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("rxEndpointBox").textContent);
        showToast("تم نسخ رابط الرسيفر");
      } catch {
        showToast("تعذر النسخ التلقائي");
      }
    });

    $("bleScanBtn").addEventListener("click", async () => {
      if (!("bluetooth" in navigator)) {
        showToast("Web Bluetooth غير مدعوم في هذا المتصفح (جرّب Chrome على Android)");
        return;
      }
      try {
        const device = await navigator.bluetooth.requestDevice({ acceptAllDevices: true });
        showToast(`تم اختيار الجهاز: ${device.name || "Bluetooth"}`);
      } catch {
        showToast("تم إلغاء البحث عن أجهزة Bluetooth");
      }
    });

    window.addEventListener("resize", () => {
      if (state.activeTab === "meter") renderChart();
    });
  }

  // ---------- Init ----------
  loadState();
  applyTheme(state.theme);
  populateSelects();
  updateTargets();
  $("simAzVal").textContent = state.simAz.toFixed(1) + "°";
  $("simElVal").textContent = state.simEl.toFixed(1) + "°";
  $("simSkewVal").textContent = (state.simSkew >= 0 ? "+" : "") + state.simSkew.toFixed(1) + "°";
  bindEvents();
  renderCompatibility();
  setupInstallPrompt();
  registerServiceWorker();

  setInterval(() => {
    if (!state.rxLive) computeSimSignal();
    state.history.shift();
    state.history.push(state.quality);
    updateSignalUI();
    if (state.activeTab === "meter") renderChart();
  }, 500);
})();
