/* ============================================================
   QRaft — customizable QR code generator
   100% client-side. Built on qr-code-styling.
   ============================================================ */

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    docTitle: "QRaft — QR Code Generator",
    heroTitle: 'Craft QR codes<br /><span class="grad-text">that look like you.</span>',
    heroSub: "Colors, gradients, shapes, your logo — fully customizable, free, and 100% in your browser. Nothing is ever uploaded.",
    contentTitle: "Content",
    typeUrl: "Link", typeText: "Text", typeEmail: "Email", typeTel: "Phone", typeVcard: "Contact",
    fUrl: "Your link", fText: "Your text",
    fSsid: "Network name (SSID)", fPass: "Password", fEnc: "Security", fEncNone: "None (open)", fHidden: "Hidden network",
    fEmailTo: "Recipient", fEmailSub: "Subject", fEmailBody: "Message",
    fTel: "Phone number",
    fFirst: "First name", fLast: "Last name", fOrg: "Company", fTitle: "Job title", fEmail: "Email", fWebsite: "Website",
    phText: "Write anything…", phSubject: "Subject", phMessage: "Message…", phTitle: "Designer",
    styleTitle: "Style",
    presets: "Quick presets",
    dotsLabel: "Dots", shape: "Shape", colorMode: "Color mode",
    cmSolid: "Solid", cmGradient: "Gradient",
    color: "Color", color1: "Color 1", color2: "Color 2",
    gradType: "Gradient type", gtLinear: "Linear", gtRadial: "Radial", gradAngle: "Angle",
    shSquare: "Square", shRounded: "Rounded", shDots: "Dots", shClassy: "Classy",
    shClassyR: "Classy rounded", shExtraR: "Extra rounded", shCircle: "Circle", shAuto: "Same as dots",
    cornersLabel: "Corners", cornerFrame: "Frame shape", cornerDot: "Center shape",
    bgLabel: "Background", transparent: "Transparent",
    advLabel: "Advanced", margin: "Margin", ecLevel: "Error correction",
    ecHint: "With a logo, correction is automatically set to H (30%).",
    warnLowContrast: "Low contrast between the dots and the background — native camera apps may fail to scan. Prefer dark dots on a light background.",
    warnInverted: "Inverted colors (light dots on a dark background): many native camera apps can't read them. Google Lens usually can.",
    warnBigLogo: "Large logo — always test the scan with a real camera before using this code.",
    warnTransparent: "Transparent background: make sure the code ends up on a light, plain surface.",
    logoTitle: "Logo & icons",
    uploadLogo: "Upload an image", removeLogo: "Remove logo",
    orIcon: "…or pick a simple icon",
    iconColor: "Icon color", logoSize: "Logo size", hideDots: "Clear dots behind the logo",
    exportTitle: "Download", exportSize: "Image size",
    privacyNote: "Everything happens in your browser — your data never leaves your device.",
    scanHint: "Scan me to test — always try your code before printing!",
    footerMade: "Crafted with", footerFree: "free & open source",
    presetNames: { classic: "Classic", ocean: "Ocean", sunset: "Sunset", neon: "Neon", forest: "Forest", mono: "Mono" }
  },
  fr: {
    docTitle: "QRaft — Générateur de QR Code",
    heroTitle: 'Créez des QR codes<br /><span class="grad-text">à votre image.</span>',
    heroSub: "Couleurs, dégradés, formes, votre logo — 100 % personnalisable, gratuit, et tout se passe dans votre navigateur. Rien n'est jamais envoyé.",
    contentTitle: "Contenu",
    typeUrl: "Lien", typeText: "Texte", typeEmail: "E-mail", typeTel: "Téléphone", typeVcard: "Contact",
    fUrl: "Votre lien", fText: "Votre texte",
    fSsid: "Nom du réseau (SSID)", fPass: "Mot de passe", fEnc: "Sécurité", fEncNone: "Aucune (ouvert)", fHidden: "Réseau masqué",
    fEmailTo: "Destinataire", fEmailSub: "Objet", fEmailBody: "Message",
    fTel: "Numéro de téléphone",
    fFirst: "Prénom", fLast: "Nom", fOrg: "Entreprise", fTitle: "Poste", fEmail: "E-mail", fWebsite: "Site web",
    phText: "Écrivez ce que vous voulez…", phSubject: "Objet", phMessage: "Message…", phTitle: "Designer",
    styleTitle: "Style",
    presets: "Styles rapides",
    dotsLabel: "Points", shape: "Forme", colorMode: "Mode de couleur",
    cmSolid: "Unie", cmGradient: "Dégradé",
    color: "Couleur", color1: "Couleur 1", color2: "Couleur 2",
    gradType: "Type de dégradé", gtLinear: "Linéaire", gtRadial: "Radial", gradAngle: "Angle",
    shSquare: "Carré", shRounded: "Arrondi", shDots: "Points", shClassy: "Élégant",
    shClassyR: "Élégant arrondi", shExtraR: "Très arrondi", shCircle: "Cercle", shAuto: "Comme les points",
    cornersLabel: "Coins", cornerFrame: "Forme du cadre", cornerDot: "Forme du centre",
    bgLabel: "Arrière-plan", transparent: "Transparent",
    advLabel: "Avancé", margin: "Marge", ecLevel: "Correction d'erreur",
    ecHint: "Avec un logo, la correction passe automatiquement en H (30 %).",
    warnLowContrast: "Contraste faible entre les points et le fond — les appareils photo natifs risquent d'échouer. Préférez des points foncés sur fond clair.",
    warnInverted: "Couleurs inversées (points clairs sur fond sombre) : beaucoup d'appareils photo natifs ne les lisent pas. Google Lens y arrive en général.",
    warnBigLogo: "Logo de grande taille — testez toujours le scan avec un vrai appareil photo avant d'utiliser ce code.",
    warnTransparent: "Fond transparent : veillez à placer le code sur une surface claire et unie.",
    logoTitle: "Logo & icônes",
    uploadLogo: "Importer une image", removeLogo: "Retirer le logo",
    orIcon: "…ou choisissez une icône",
    iconColor: "Couleur de l'icône", logoSize: "Taille du logo", hideDots: "Effacer les points derrière le logo",
    exportTitle: "Télécharger", exportSize: "Taille de l'image",
    privacyNote: "Tout se passe dans votre navigateur — vos données ne quittent jamais votre appareil.",
    scanHint: "Scannez-moi pour tester — vérifiez toujours votre code avant de l'imprimer !",
    footerMade: "Créé avec", footerFree: "gratuit & open source",
    presetNames: { classic: "Classique", ocean: "Océan", sunset: "Coucher de soleil", neon: "Néon", forest: "Forêt", mono: "Mono" }
  }
};

let lang = localStorage.getItem("qraft-lang");
if (!lang) {
  lang = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
}

function t(key) { return I18N[lang][key] ?? I18N.en[key] ?? key; }

function applyLang() {
  document.documentElement.lang = lang;
  document.title = t("docTitle");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key === "heroTitle") el.innerHTML = t(key);
    else el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.getElementById("lang-fr").classList.toggle("active", lang === "fr");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  buildPresets(); // re-label preset names
  if (typeof updateWarnings === "function" && document.getElementById("warn-box")) updateWarnings();
}

document.getElementById("lang-fr").addEventListener("click", () => { lang = "fr"; localStorage.setItem("qraft-lang", "fr"); applyLang(); });
document.getElementById("lang-en").addEventListener("click", () => { lang = "en"; localStorage.setItem("qraft-lang", "en"); applyLang(); });

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);

function debounce(fn, ms = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/* ---------------- content payload ---------------- */
let contentType = "url";

const wifiEscape = (s) => s.replace(/([\\;,:"])/g, "\\$1");

function buildPayload() {
  switch (contentType) {
    case "url": {
      let v = $("in-url").value.trim();
      if (!v) return "https://";
      if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = "https://" + v;
      return v;
    }
    case "text":
      return $("in-text").value || " ";
    case "wifi": {
      const ssid = wifiEscape($("in-wifi-ssid").value);
      const pass = wifiEscape($("in-wifi-pass").value);
      const enc = $("in-wifi-enc").value;
      const hidden = $("in-wifi-hidden").checked ? "H:true;" : "";
      if (enc === "nopass") return `WIFI:T:nopass;S:${ssid};;${hidden};`;
      return `WIFI:T:${enc};S:${ssid};P:${pass};${hidden};`;
    }
    case "email": {
      const to = $("in-email-to").value.trim();
      const sub = $("in-email-sub").value;
      const body = $("in-email-body").value;
      const params = new URLSearchParams();
      if (sub) params.set("subject", sub);
      if (body) params.set("body", body);
      const q = params.toString();
      return `mailto:${to}${q ? "?" + q : ""}`;
    }
    case "tel":
      return `tel:${$("in-tel").value.replace(/[^\d+]/g, "")}`;
    case "sms": {
      const num = $("in-sms-num").value.replace(/[^\d+]/g, "");
      const msg = $("in-sms-msg").value;
      return `SMSTO:${num}:${msg}`;
    }
    case "vcard": {
      const first = $("in-vc-first").value.trim();
      const last = $("in-vc-last").value.trim();
      const org = $("in-vc-org").value.trim();
      const title = $("in-vc-title").value.trim();
      const tel = $("in-vc-tel").value.trim();
      const email = $("in-vc-email").value.trim();
      const url = $("in-vc-url").value.trim();
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${last};${first};;;`, `FN:${[first, last].filter(Boolean).join(" ")}`];
      if (org) lines.push(`ORG:${org}`);
      if (title) lines.push(`TITLE:${title}`);
      if (tel) lines.push(`TEL;TYPE=CELL:${tel}`);
      if (email) lines.push(`EMAIL:${email}`);
      if (url) lines.push(`URL:${url}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
  }
  return " ";
}

/* content type switching */
document.querySelectorAll(".type-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    contentType = btn.dataset.type;
    document.querySelectorAll(".type-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".fields").forEach((f) => f.classList.toggle("hidden", f.dataset.fields !== contentType));
    update();
  });
});

/* ---------------- logo icons ---------------- */
const ICONS = {
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round"/>',
  wifi: '<path d="M2.5 9a15 15 0 0 1 19 0" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round"/><path d="M5.5 12.5a10.5 10.5 0 0 1 13 0" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round"/><path d="M8.5 16a6 6 0 0 1 7 0" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.8" fill="{C}"/>',
  mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 9L4 8V6l8 5 8-5v2z" fill="{C}"/>',
  phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" fill="{C}"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="{C}"/>',
  heart: '<path d="M12 21s-8.2-5.6-8.2-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.2 2.8C20.2 15.4 12 21 12 21z" fill="{C}"/>',
  star: '<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill="{C}"/>',
  bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="{C}"/>',
  globe: '<circle cx="12" cy="12" r="9" fill="none" stroke="{C}" stroke-width="2"/><path d="M3 12h18" fill="none" stroke="{C}" stroke-width="2"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" fill="none" stroke="{C}" stroke-width="2"/>',
  cart: '<circle cx="9" cy="21" r="1.6" fill="{C}"/><circle cx="19" cy="21" r="1.6" fill="{C}"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 7H6" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  music: '<path d="M9 18V5l12-2v13" fill="none" stroke="{C}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" fill="{C}"/><circle cx="18" cy="16" r="3" fill="{C}"/>',
  smile: '<circle cx="12" cy="12" r="9" fill="none" stroke="{C}" stroke-width="2"/><path d="M8 14a5 5 0 0 0 8 0" fill="none" stroke="{C}" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="9.5" r="1.3" fill="{C}"/><circle cx="15" cy="9.5" r="1.3" fill="{C}"/>',
};

let currentLogo = null;       // data URL of uploaded image, or null
let currentIcon = null;       // key of selected preset icon, or null

function iconDataUrl(key, color) {
  const inner = ICONS[key].replaceAll("{C}", color);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 32 32">${inner}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function buildIconGrid() {
  const grid = $("icon-grid");
  grid.innerHTML = "";
  Object.keys(ICONS).forEach((key) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "icon-btn";
    btn.dataset.icon = key;
    btn.title = key;
    btn.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[key].replaceAll("{C}", "currentColor")}</svg>`;
    btn.addEventListener("click", () => {
      if (currentIcon === key) {
        currentIcon = null;
      } else {
        currentIcon = key;
        currentLogo = null;
        $("logo-file").value = "";
      }
      refreshIconGrid();
      refreshLogoUI();
      update();
    });
    grid.appendChild(btn);
  });
}

function refreshIconGrid() {
  document.querySelectorAll(".icon-btn").forEach((b) => b.classList.toggle("active", b.dataset.icon === currentIcon));
}

function refreshLogoUI() {
  const hasLogo = !!(currentLogo || currentIcon);
  $("logo-remove").classList.toggle("hidden", !hasLogo);
  $("ec-hint").classList.toggle("hidden", !hasLogo);
  $("qr-ec").disabled = hasLogo;
}

$("logo-file").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentLogo = reader.result;
    currentIcon = null;
    refreshIconGrid();
    refreshLogoUI();
    update();
  };
  reader.readAsDataURL(file);
});

$("logo-remove").addEventListener("click", () => {
  currentLogo = null;
  currentIcon = null;
  $("logo-file").value = "";
  refreshIconGrid();
  refreshLogoUI();
  update();
});

/* ---------------- presets ---------------- */
const PRESETS = {
  classic: { dots: "square", mode: "solid", c1: "#111111", c2: "#111111", cornerSq: "square", cornerSqC: "#111111", cornerDot: "square", cornerDotC: "#111111", bg: "#ffffff" },
  ocean:   { dots: "rounded", mode: "gradient", gt: "linear", rot: 45, c1: "#0066ff", c2: "#0099cc", cornerSq: "extra-rounded", cornerSqC: "#0066ff", cornerDot: "dot", cornerDotC: "#0099cc", bg: "#ffffff" },
  sunset:  { dots: "classy-rounded", mode: "gradient", gt: "linear", rot: 120, c1: "#e63946", c2: "#f4691e", cornerSq: "extra-rounded", cornerSqC: "#e63946", cornerDot: "dot", cornerDotC: "#f4691e", bg: "#fff8f0" },
  neon:    { dots: "dots", mode: "gradient", gt: "radial", rot: 0, c1: "#7c5cff", c2: "#00ffa3", cornerSq: "dot", cornerSqC: "#7c5cff", cornerDot: "dot", cornerDotC: "#00ffa3", bg: "#0b0e17" },
  forest:  { dots: "classy", mode: "gradient", gt: "linear", rot: 90, c1: "#0e7a4a", c2: "#7fd069", cornerSq: "square", cornerSqC: "#0e7a4a", cornerDot: "square", cornerDotC: "#0e7a4a", bg: "#f4fbf4" },
  mono:    { dots: "extra-rounded", mode: "solid", c1: "#222222", c2: "#222222", cornerSq: "extra-rounded", cornerSqC: "#222222", cornerDot: "dot", cornerDotC: "#222222", bg: "#f2f2f2" },
};

function buildPresets() {
  const row = $("preset-row");
  row.innerHTML = "";
  Object.entries(PRESETS).forEach(([key, p]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-btn";
    const grad = p.mode === "gradient"
      ? `linear-gradient(135deg, ${p.c1}, ${p.c2})`
      : p.c1;
    btn.innerHTML = `<span class="preset-swatch" style="background:${grad}"></span><span>${I18N[lang].presetNames[key]}</span>`;
    btn.addEventListener("click", () => applyPreset(p));
    row.appendChild(btn);
  });
}

function applyPreset(p) {
  $("dots-style").value = p.dots;
  $("dots-color-mode").value = p.mode;
  $("dots-color1").value = p.c1;
  $("dots-color2").value = p.c2;
  if (p.gt) $("dots-grad-type").value = p.gt;
  if (p.rot !== undefined) { $("dots-grad-rot").value = p.rot; $("out-grad-rot").textContent = p.rot + "°"; }
  $("corner-sq-style").value = p.cornerSq;
  $("corner-sq-color").value = p.cornerSqC;
  $("corner-dot-style").value = p.cornerDot;
  $("corner-dot-color").value = p.cornerDotC;
  $("bg-transparent").checked = false;
  $("bg-color").value = p.bg;
  syncColorModeUI();
  update();
}

/* ---------------- QR instance ---------------- */
function buildOptions(size) {
  const mode = $("dots-color-mode").value;
  const c1 = $("dots-color1").value;
  const c2 = $("dots-color2").value;
  const gradType = $("dots-grad-type").value;
  const rot = (parseInt($("dots-grad-rot").value, 10) * Math.PI) / 180;

  const dotsColor = mode === "gradient"
    ? { gradient: { type: gradType, rotation: rot, colorStops: [{ offset: 0, color: c1 }, { offset: 1, color: c2 }] } }
    : { color: c1 };

  const bg = $("bg-transparent").checked ? "rgba(0,0,0,0)" : $("bg-color").value;

  const image = currentLogo || (currentIcon ? iconDataUrl(currentIcon, $("icon-color").value) : undefined);

  // With a logo, force H (30%) so hidden dots stay recoverable and the
  // slider's real size cap is as high as possible.
  const ecLevel = image ? "H" : $("qr-ec").value;

  // The library clamps the drawn logo so hidden dots fit the EC budget:
  // side fraction ≈ sqrt(imageSize × ecPercent). Invert that formula so the
  // slider value matches the real on-screen size (0.24 instead of H's 0.30
  // compensates the library's odd-module rounding and inner margin).
  const sideFrac = parseInt($("logo-size").value, 10) / 100;
  const imageSize = Math.min(1, (sideFrac * sideFrac) / 0.24);

  const opts = {
    width: size,
    height: size,
    type: "svg",
    data: buildPayload(),
    // Percentage-based margin so the quiet zone survives at any export size.
    margin: Math.round((size * parseInt($("qr-margin").value, 10)) / 100),
    qrOptions: {
      errorCorrectionLevel: ecLevel,
    },
    dotsOptions: { type: $("dots-style").value, ...dotsColor },
    cornersSquareOptions: {
      type: $("corner-sq-style").value || undefined,
      color: $("corner-sq-color").value,
    },
    cornersDotOptions: {
      type: $("corner-dot-style").value || undefined,
      color: $("corner-dot-color").value,
    },
    backgroundOptions: { color: bg },
    image,
    imageOptions: {
      crossOrigin: "anonymous",
      margin: Math.round(size / 120),
      imageSize,
      hideBackgroundDots: $("logo-hide-dots").checked,
    },
  };
  return opts;
}

/* ---------------- scannability warnings ---------------- */
function relLum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const chan = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan((n >> 16) & 255) + 0.7152 * chan((n >> 8) & 255) + 0.0722 * chan(n & 255);
}

function contrast(hexA, hexB) {
  const a = relLum(hexA), b = relLum(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function updateWarnings() {
  const warnings = [];
  const transparent = $("bg-transparent").checked;
  const bg = $("bg-color").value;
  const dotColors = [$("dots-color1").value];
  if ($("dots-color-mode").value === "gradient") dotColors.push($("dots-color2").value);
  dotColors.push($("corner-sq-color").value, $("corner-dot-color").value);

  if (transparent) {
    warnings.push("warnTransparent");
  } else {
    const bgLum = relLum(bg);
    const inverted = dotColors.every((c) => relLum(c) > bgLum);
    if (inverted) {
      warnings.push("warnInverted");
    } else if (Math.min(...dotColors.map((c) => contrast(c, bg))) < 2.5) {
      warnings.push("warnLowContrast");
    }
  }

  if ((currentLogo || currentIcon) && parseInt($("logo-size").value, 10) >= 35) {
    warnings.push("warnBigLogo");
  }

  const box = $("warn-box");
  box.classList.toggle("hidden", warnings.length === 0);
  box.innerHTML = warnings.map((k) => `<p><span>⚠️</span><span>${t(k)}</span></p>`).join("");
}

const PREVIEW_SIZE = 680;
const qr = new QRCodeStyling(buildOptions(PREVIEW_SIZE));
qr.append($("qr-preview"));

const update = debounce(() => {
  qr.update(buildOptions(PREVIEW_SIZE));
  updateWarnings();
}, 120);

/* wire every control */
[
  "in-url", "in-text",
  "in-wifi-ssid", "in-wifi-pass", "in-wifi-enc", "in-wifi-hidden",
  "in-email-to", "in-email-sub", "in-email-body",
  "in-tel", "in-sms-num", "in-sms-msg",
  "in-vc-first", "in-vc-last", "in-vc-org", "in-vc-title", "in-vc-tel", "in-vc-email", "in-vc-url",
  "dots-style", "dots-color-mode", "dots-color1", "dots-color2", "dots-grad-type", "dots-grad-rot",
  "corner-sq-style", "corner-sq-color", "corner-dot-style", "corner-dot-color",
  "bg-color", "bg-transparent",
  "qr-margin", "qr-ec",
  "icon-color", "logo-size", "logo-hide-dots",
].forEach((id) => {
  const el = $(id);
  el.addEventListener("input", update);
  el.addEventListener("change", update);
});

/* slider outputs + conditional UI */
$("dots-grad-rot").addEventListener("input", () => { $("out-grad-rot").textContent = $("dots-grad-rot").value + "°"; });
$("qr-margin").addEventListener("input", () => { $("out-margin").textContent = $("qr-margin").value + "%"; });
$("logo-size").addEventListener("input", () => { $("out-logo-size").textContent = $("logo-size").value + "%"; });

function syncColorModeUI() {
  const isGrad = $("dots-color-mode").value === "gradient";
  $("dots-color2-wrap").style.display = isGrad ? "" : "none";
  $("gradient-opts").style.display = isGrad ? "" : "none";
}
$("dots-color-mode").addEventListener("change", syncColorModeUI);

/* ---------------- downloads ---------------- */
document.querySelectorAll(".dl-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const ext = btn.dataset.ext;
    const size = parseInt($("export-size").value, 10);
    btn.disabled = true;
    try {
      const exportQr = new QRCodeStyling(buildOptions(size));
      await exportQr.download({ name: "qraft-code", extension: ext });
    } finally {
      btn.disabled = false;
    }
  });
});

/* ---------------- init ---------------- */
buildIconGrid();
applyLang();
syncColorModeUI();
