// Print-quality check for editorial pages. Injected by check.sh; writes a JSON report to <body data-check>.
// Errors: orphan, wrapped-label, overflow, off-scale-type, off-family, not-crisp, low-dpi-image.
// Warnings: loose-page, off-scale-space.
(async () => {
  await document.fonts.ready;
  const PX_PER_MM = 96 / 25.4;
  const root = getComputedStyle(document.documentElement);
  const tok = (name) => root.getPropertyValue(name).trim();
  const toPx = (v) => v.endsWith('pt') ? parseFloat(v) * 96 / 72 : v.endsWith('mm') ? parseFloat(v) * PX_PER_MM : parseFloat(v);
  const r1 = (n) => Math.round(n * 10) / 10;
  const mm = (px) => r1(px / PX_PER_MM);

  const typeScale = ['--t-display', '--t-numeral', '--t-title', '--t-head', '--t-body', '--t-small', '--t-hand'].map((t) => r1(toPx(tok(t))));
  const spaceScale = ['--s-1', '--s-2', '--s-3', '--s-4', '--s-5', '--s-6', '--s-7', '--line', '--page-x'].map((t) => toPx(tok(t))).filter((n) => !isNaN(n));
  const pages = [...document.querySelectorAll('.page')];
  const pageNo = (el) => pages.indexOf(el.closest('.page')) + 1;
  const where = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : '';
    return `p${pageNo(el)} ${el.tagName.toLowerCase()}${cls}`;
  };
  const snippet = (el) => el.textContent.replace(/\s+/g, ' ').trim().slice(0, 60);
  const errors = [], warnings = [];
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

  // --- line analysis: group the words of a block into rendered lines
  function lineWords(el) {
    const words = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      // skip text owned by a nested block
      let p = node.parentElement, nested = false;
      while (p && p !== el) { if (getComputedStyle(p).display !== 'inline') { nested = true; break; } p = p.parentElement; }
      if (nested) continue;
      const re = /\S+/g; let m;
      while ((m = re.exec(node.textContent))) {
        const range = document.createRange();
        range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
        const rects = range.getClientRects();
        if (rects.length) words.push({ w: m[0], top: rects[0].top, h: rects[0].height });
      }
    }
    const lines = [];
    for (const w of words) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(w.top - last.top) < w.h * 0.5) last.words.push(w.w);
      else lines.push({ top: w.top, words: [w.w] });
    }
    return lines;
  }

  const textBlocks = [...document.querySelectorAll('body *')].filter((el) =>
    ownText(el) && getComputedStyle(el).display !== 'inline' && !el.closest('script,style'));

  for (const el of textBlocks) {
    const cs = getComputedStyle(el);
    const lines = lineWords(el);
    if (el.querySelector('br')) continue; // intentional line breaks
    if (el.classList.contains('eyebrow') && lines.length > 1) errors.push(['wrapped-label', where(el), snippet(el)]);
    else if (lines.length > 1 && lines[lines.length - 1].words.length === 1) errors.push(['orphan', where(el), `“…${lines[lines.length - 1].words[0]}” — ${snippet(el)}`]);
  }

  // --- type: every text-bearing element uses a scale size and an allowed family
  for (const el of document.querySelectorAll('body *')) {
    const hasText = ownText(el) || (getComputedStyle(el).display === 'inline' && el.textContent.trim());
    if (!hasText || el.closest('script,style')) continue;
    const cs = getComputedStyle(el);
    const size = r1(parseFloat(cs.fontSize));
    if (!typeScale.some((s) => Math.abs(s - size) < 0.15)) errors.push(['off-scale-type', where(el), `${r1(size * 72 / 96)}pt — ${snippet(el)}`]);
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    if (!['Newsreader', 'Nanum Pen Script'].includes(fam)) errors.push(['off-family', where(el), `${fam} — ${snippet(el)}`]);
  }

  // --- crisp: vector marks only
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    const bad = [];
    for (const pseudo of [cs, getComputedStyle(el, '::before'), getComputedStyle(el, '::after')]) {
      if (pseudo.backgroundImage.includes('gradient')) bad.push('gradient');
      if (parseFloat(pseudo.opacity) < 1) bad.push('opacity');
      if (pseudo.boxShadow !== 'none') bad.push('shadow');
      if (pseudo.filter !== 'none') bad.push('filter');
      for (const prop of ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderLeftColor', 'borderRightColor']) {
        const m = pseudo[prop].match(/rgba\([^)]*,\s*([\d.]+)\)/);
        if (m && +m[1] > 0 && +m[1] < 1) bad.push('alpha ' + prop);
      }
    }
    if (bad.length) errors.push(['not-crisp', where(el), [...new Set(bad)].join(', ')]);
    if (el.tagName === 'IMG' && el.naturalWidth) {
      const dpi = el.naturalWidth / (el.getBoundingClientRect().width / 96);
      if (dpi < 300) errors.push(['low-dpi-image', where(el), `${Math.round(dpi)} dpi`]);
    }
  }

  // --- fit: content inside the page, and pages not left half-empty
  for (const pg of pages) {
    const content = pg.querySelector('.content');
    if (!content) continue;
    const cb = content.getBoundingClientRect().bottom;
    let lastBottom = content.getBoundingClientRect().top;
    for (const k of content.children) lastBottom = Math.max(lastBottom, k.getBoundingClientRect().bottom);
    // any box (not just top-level blocks) painting past the content area; report the outermost one
    const past = new Set([...content.querySelectorAll('*')].filter((el) =>
      !el.closest('.lines > i, .hand') && el.getBoundingClientRect().height > 0 &&
      el.getBoundingClientRect().bottom > cb + PX_PER_MM * 0.5));
    for (const el of past) if (!past.has(el.parentElement)) errors.push(['overflow', where(el), `${mm(el.getBoundingClientRect().bottom - cb)}mm past the bottom`]);
    const gap = cb - lastBottom;
    if (gap > PX_PER_MM * 25) warnings.push(['loose-page', `p${pageNo(pg)}`, `${mm(gap)}mm empty at the bottom`]);
  }

  // --- spacing: gaps, margins, paddings come from the scale
  const off = new Map();
  for (const el of document.querySelectorAll('.page *')) {
    const cs = getComputedStyle(el);
    for (const prop of ['rowGap', 'columnGap', 'marginTop', 'marginBottom', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight']) {
      const v = Math.abs(parseFloat(cs[prop]));
      if (!v || isNaN(v) || v < 3) continue; // ignore 0 and hairline nudges
      if (v > 30 * PX_PER_MM) continue;     // positioning (cover offsets), not spacing
      if (prop === 'marginTop' && el.parentElement && getComputedStyle(el.parentElement).display === 'flex') {
        // an auto margin pushing the element to the end of its flex parent
        const pr = el.parentElement.getBoundingClientRect(), pcs = getComputedStyle(el.parentElement);
        const end = pr.bottom - parseFloat(pcs.paddingBottom) - parseFloat(pcs.borderBottomWidth);
        if (Math.abs(el.getBoundingClientRect().bottom + parseFloat(cs.marginBottom) - end) < 2) continue;
      }
      if (cs.display === 'inline' && prop.startsWith('padding')) continue;
      if (spaceScale.some((s) => Math.abs(s - v) < 0.6)) continue;
      const key = `${prop} ${mm(v)}mm`;
      if (!off.has(key)) off.set(key, where(el));
    }
  }
  for (const [k, w] of off) warnings.push(['off-scale-space', w, k]);

  document.body.setAttribute('data-check', JSON.stringify({ pages: pages.length, errors, warnings }));
})();
