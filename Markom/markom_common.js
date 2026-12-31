(function () {
  'use strict';

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmtRp(v) {
    const n = Number(v) || 0;
    return n > 0 ? 'Rp. ' + Math.round(n).toLocaleString('id-ID') : 'Rp. -';
  }

  function fmtRpCell(v) {
    const n = Number(v) || 0;
    return n > 0 ? 'Rp. ' + Math.round(n).toLocaleString('id-ID') : '-';
  }

  function fmtRpPlain(v) {
    const n = Number(v) || 0;
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
  }

  function badgeCls(st) {
    if (st === 'Qualified' || st === 'Sebagian') return 'is-qualified';
    if (st === 'Closing' || st === 'Closing / Mitra' || st === 'Lunas') return 'is-closing';
    if (st === 'Batal' || st === 'Dibatalkan') return 'is-batal';
    return 'is-baru';
  }

  function loadRows(key, seed) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return Array.isArray(seed) ? seed.slice() : [];
  }

  function saveRows(key, rows) {
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch (e) {}
  }

  function bindPopovers(opts) {
    const popF = document.getElementById(opts.filterPopId);
    const btnF = document.getElementById(opts.filterBtnId);
    const popC = document.getElementById(opts.calPopId);
    const btnC = document.getElementById(opts.calBtnId);
    const actMenu = document.getElementById(opts.actionMenuId);

    btnF?.addEventListener('click', e => {
      e.stopPropagation();
      popC?.classList.remove('is-active');
      popF?.classList.toggle('is-active');
    });
    btnC?.addEventListener('click', e => {
      e.stopPropagation();
      popF?.classList.remove('is-active');
      popC?.classList.toggle('is-active');
    });

    document.addEventListener('click', e => {
      if (popF && btnF && !popF.contains(e.target) && !btnF.contains(e.target)) {
        popF.classList.remove('is-active');
      }
      if (popC && btnC && !popC.contains(e.target) && !btnC.contains(e.target)) {
        popC.classList.remove('is-active');
      }
      if (actMenu && !actMenu.contains(e.target) && !e.target.closest('.mk-btn-aksi')) {
        actMenu.classList.remove('is-active');
      }
    });
  }

  function openActionMenu(menuEl, btnEl) {
    if (!menuEl || !btnEl) return;
    const rect = btnEl.getBoundingClientRect();
    menuEl.classList.add('is-active');
    menuEl.style.left = Math.max(8, rect.right - 145) + 'px';
    menuEl.style.top = (rect.bottom + 6) + 'px';
  }

  window.MarkomUI = {
    esc,
    fmtRp,
    fmtRpCell,
    fmtRpPlain,
    badgeCls,
    loadRows,
    saveRows,
    bindPopovers,
    openActionMenu
  };
})();
