// === [ANCHOR: UI_VISTA_ADAPTABLE_PC_MOVIL] ===
(function() {
  const KEY = 'nexus_modo_vista';
  if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, 'PC');

  window.activarHorizontalNexus = async function() {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen().catch(() => {});
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock('landscape').catch(() => {});
      }
    } catch {}
  };

  function aplicarModo(modo) {
    const vp = document.querySelector('meta[name="viewport"]');
    const esChico = Math.min(window.screen.width, window.screen.height) < 1024;
    if (modo === 'PC' && esChico) {
      if (vp) vp.setAttribute('content', 'width=1280, user-scalable=yes');
      document.documentElement.style.minWidth = '1280px';
    } else {
      if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1.0');
      document.documentElement.style.minWidth = '';
    }
    const btn = document.getElementById('btnToggleVistaNexus');
    if (btn) btn.innerHTML = modo === 'PC' ? '🖥️ Vista PC Horizontal • Cambiar a Móvil' : '📱 Vista Móvil • Cambiar a PC Horizontal';
  }

  aplicarModo(localStorage.getItem(KEY) || 'PC');

  window.addEventListener('DOMContentLoaded', () => {
    const esChico = Math.min(window.screen.width, window.screen.height) < 1024;
    const btn = document.createElement('button');
    btn.id = 'btnToggleVistaNexus';
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:99999;background:#0f172a;color:#38bdf8;border:2px solid #38bdf8;border-radius:99px;padding:12px 18px;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 8px 25px rgba(0,0,0,0.6);transition:opacity .45s ease;';
    document.body.appendChild(btn);
    aplicarModo(localStorage.getItem(KEY) || 'PC');

    let tm;
    const despertar = () => {
      btn.style.opacity = '1';
      clearTimeout(tm);
      tm = setTimeout(() => { btn.style.opacity = '0.12'; }, 5000);
    };
    despertar();
    ['touchstart', 'pointerdown', 'scroll'].forEach(ev => window.addEventListener(ev, despertar, { passive: true }));

    // Tras terminar animacion (3.6s), intentar horizontal automatico si esta en modo PC
    if (esChico && (localStorage.getItem(KEY) || 'PC') === 'PC') {
      setTimeout(() => {
        window.activarHorizontalNexus();
        const primerToque = () => {
          if ((localStorage.getItem(KEY) || 'PC') === 'PC' && window.innerHeight > window.innerWidth) {
            window.activarHorizontalNexus();
          }
          window.removeEventListener('pointerdown', primerToque);
        };
        window.addEventListener('pointerdown', primerToque, { once: true });
      }, 3600);
    }

    btn.onclick = async () => {
      const next = (localStorage.getItem(KEY) || 'PC') === 'PC' ? 'MOVIL' : 'PC';
      localStorage.setItem(KEY, next);
      aplicarModo(next);
      if (next === 'PC') {
        await window.activarHorizontalNexus();
      } else {
        try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); if (document.fullscreenElement) document.exitFullscreen(); } catch {}
      }
      despertar();
    };
  });
})();
// === [END: UI_VISTA_ADAPTABLE_PC_MOVIL] ===