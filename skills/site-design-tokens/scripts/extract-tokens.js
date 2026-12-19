// Paste into the DevTools console (or run through a browser tool's JS executor)
// on the page you want to sample. Read-only: no network calls, no storage writes,
// no DOM changes. Returns a JSON string of design primitives ranked by usage.
(() => {
  const MAX_NODES = 4000;
  const counts = () => new Map();
  const bump = (m, k) => { if (k) m.set(k, (m.get(k) || 0) + 1); };
  const top = (m, n = 12) =>
    [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([value, uses]) => ({ value, uses }));

  const toHex = (rgb) => {
    const m = rgb.match(/rgba?\(([^)]+)\)/);
    if (!m) return rgb;
    const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    if (p.length >= 4 && p[3] === 0) return null; // fully transparent
    const h = (n) => Math.round(n).toString(16).padStart(2, '0');
    const hex = '#' + h(p[0]) + h(p[1]) + h(p[2]);
    return p.length >= 4 && p[3] < 1 ? hex + h(p[3] * 255) : hex;
  };

  const text = counts(), bg = counts(), border = counts(), fonts = counts();
  const sizes = counts(), weights = counts(), leading = counts();
  const radii = counts(), shadows = counts(), space = counts();

  const nodes = [...document.querySelectorAll('body, body *')].slice(0, MAX_NODES);
  for (const el of nodes) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
      bump(text, toHex(cs.color));
      bump(fonts, cs.fontFamily.split(',')[0].trim().replace(/["']/g, ''));
      bump(sizes, cs.fontSize);
      bump(weights, cs.fontWeight);
      bump(leading, cs.lineHeight);
    }
    bump(bg, toHex(cs.backgroundColor));
    if (parseFloat(cs.borderTopWidth) > 0) bump(border, toHex(cs.borderTopColor));
    if (cs.borderTopLeftRadius !== '0px') bump(radii, cs.borderTopLeftRadius);
    if (cs.boxShadow !== 'none') bump(shadows, cs.boxShadow);
    for (const p of ['paddingTop', 'paddingLeft', 'marginTop', 'rowGap', 'columnGap']) {
      const v = cs[p];
      if (v && v !== '0px' && v !== 'normal' && v !== 'auto') bump(space, v);
    }
  }

  // Author-declared CSS custom properties (same-origin stylesheets only).
  const cssVars = {};
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch (e) { continue; } // cross-origin sheet
    for (const r of rules || []) {
      if (r.selectorText === ':root' || r.selectorText === ':root, :host') {
        for (const name of r.style) if (name.startsWith('--')) cssVars[name] = r.style.getPropertyValue(name).trim();
      }
    }
  }

  return JSON.stringify({
    url: location.href,
    sampledNodes: nodes.length,
    colors: { text: top(text), background: top(bg), border: top(border) },
    typography: { families: top(fonts, 6), sizes: top(sizes), weights: top(weights, 6), lineHeights: top(leading, 8) },
    radii: top(radii, 8),
    shadows: top(shadows, 6),
    spacing: top(space, 14),
    cssVars,
  }, null, 2);
})();
