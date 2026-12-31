// === [ANCHOR: UI_VISTA_ADAPTABLE_PC_MOVIL] ===
(function() {
  const KEY = 'nexus_modo_vista';
  if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, 'PC');

  function aplicarModo(modo) {
    let vp = document.querySelector('meta[name="viewport"]');
    if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; document.head.appendChild(vp); }
    const esChico = Math.min(window.screen.width, window.innerWidth) < 1024;
    if (modo === 'PC' && esChico) {
      vp.setAttribute('content', 'width=1280, initial-scale=' + (window.screen.width / 1280).toFixed(3) + ', maximum-scale=2.0, user-scalable=yes');
      document.documentElement.classList.add('forzar-vista-pc');
    } else {
      vp.setAttribute('content', 'width=device-width, initial-scale=1.0');
      document.documentElement.classList.remove('forzar-vista-pc');
    }
    const btn = document.getElementById('btnToggleVistaNexus');
    if (btn) btn.innerHTML = modo === 'PC' ? '🖥️ Vista PC <span style="opacity:.75;font-weight:600;">(Tocar: Móvil)</span>' : '📱 Vista Móvil <span style="opacity:.75;font-weight:600;">(Tocar: PC)</span>';
  }

  aplicarModo(localStorage.getItem(KEY) || 'PC');

  window.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'btnToggleVistaNexus';
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;bottom:14px;right:14px;z-index:9998;background:rgba(15,23,42,0.92);color:#38bdf8;border:1.5px solid #38bdf8;border-radius:99px;padding:8px 14px;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,0.45);backdrop-filter:blur(6px);transition:opacity .45s ease, transform .3s ease;';
    document.body.appendChild(btn);
    aplicarModo(localStorage.getItem(KEY) || 'PC');

    let tm;
    const despertar = () => {
      btn.style.opacity = '1'; btn.style.pointerEvents = 'auto'; btn.style.transform = 'translateY(0)';
      clearTimeout(tm);
      tm = setTimeout(() => { btn.style.opacity = '0.15'; btn.style.transform = 'translateY(4px)'; }, 5000);
    };
    despertar();
    ['touchstart', 'pointerdown', 'scroll'].forEach(ev => window.addEventListener(ev, despertar, { passive: true }));

    btn.onclick = () => {
      const next = (localStorage.getItem(KEY) || 'PC') === 'PC' ? 'MOVIL' : 'PC';
      localStorage.setItem(KEY, next);
      aplicarModo(next);
      despertar();
    };
  });
})();
// === [END: UI_VISTA_ADAPTABLE_PC_MOVIL] ===