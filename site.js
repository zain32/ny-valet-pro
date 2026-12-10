/* =====================================================================
   SITE SETTINGS: fill these in once and they update every page.

   Anything left empty:
   - when previewing locally, shows as a dashed placeholder so you can see what's missing
   - on the live site, is hidden (with the row, stat or line it sits in), so nothing fake goes live
   ===================================================================== */
const SITE = {
  phone: '(516) 450-0000',
  email: 'nyvaletpro@gmail.com',
  instagram: 'https://www.instagram.com/nyvaletpro/',
  instagramHandle: '@nyvaletpro',
  web3formsKey: 'c0e2c2c2-1af5-4093-98b6-c0f0e62d1cb3', // Web3Forms access key (public by design); requests go to nyvaletpro@gmail.com
};

/* ---------- Nothing below needs editing ---------- */

// Local preview = show placeholders; anywhere else = hide what's missing
const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';

// Fill in [data-site] elements. On the live site, an empty one is removed along with the
// nearest ancestor named in data-hide-empty (or just itself if that attribute is blank).
document.querySelectorAll('[data-site]').forEach(el => {
  const v = SITE[el.dataset.site];
  if (v) {
    el.textContent = v;
    el.classList.remove('ph');
  } else if (!IS_LOCAL && el.hasAttribute('data-hide-empty')) {
    const sel = el.dataset.hideEmpty;
    (sel ? el.closest(sel) : el)?.remove();
  } else {
    el.textContent = el.dataset.ph || '[To add]';
    el.classList.add('ph');
  }
});

// Build links (tel:, mailto:, web) from the same settings; no link if the detail is missing
document.querySelectorAll('[data-href]').forEach(el => {
  const kind = el.dataset.href;
  const raw = SITE[el.dataset.link || el.dataset.site];
  if (!raw) {
    el.removeAttribute('href');
    if (!IS_LOCAL && el.hasAttribute('data-hide-empty')) {
      const sel = el.dataset.hideEmpty;
      (sel ? el.closest(sel) : el)?.remove();
    }
    return;
  }
  el.href = kind === 'tel' ? 'tel:' + raw.replace(/[^\d+]/g, '') : kind === 'mailto' ? 'mailto:' + raw : raw;
  if (kind === 'url') { el.target = '_blank'; el.rel = 'noopener'; }
});
