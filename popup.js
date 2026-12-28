/* ============================================================
   Popup de entrada de tailandiaentusmanos.com
   ------------------------------------------------------------
   INTERRUPTOR: una sola linea. Cuando haya fechas proximas va
   'cursos'; cuando no haya nada proximo, 'libros'.
   ============================================================ */
var POPUP = 'cursos'; // 'cursos' | 'libros'

(function () {
  'use strict';

  var ASSETS = '/regalo/assets/';
  var PATHS = ['/'];
  var DELAY_MS = 5000;
  var SUPPRESS_DAYS = 7;

  var CSS = [
    /* un solo contenedor que scrollea: el overlay. La tarjeta crece y no tiene scroll propio */
    '#tth-popup-overlay{position:fixed;inset:0;z-index:99999;background:rgba(180,80,46,.38);',
    'backdrop-filter:blur(3px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;',
    'padding:14px 8px 24px;animation:tth-fade .35s ease;font-family:Raleway,sans-serif}',
    '@keyframes tth-fade{from{opacity:0}to{opacity:1}}',
    '.tth-card{position:relative;background:#fffaf3;border:2px solid #e8853c;outline:1px solid #f0b183;',
    'outline-offset:5px;border-radius:6px;max-width:740px;width:100%;margin:0 auto;',
    'box-shadow:0 30px 80px rgba(0,0,0,.45);padding:38px 40px 30px;',
    'display:grid;grid-template-columns:235px 1fr;gap:30px;align-items:center;color:#2b2320}',
    /* la cruz queda fija a la pantalla, fuera del area que scrollea */
    '.tth-x{position:fixed;top:10px;right:10px;width:46px;height:46px;border-radius:50%;border:none;',
    'background:#E8821B;color:#fffaf3;font-size:21px;line-height:1;cursor:pointer;z-index:100001;',
    'font-family:inherit;box-shadow:0 4px 12px rgba(0,0,0,.4)}',
    '.tth-x:hover{background:#E8821B}',
    '.tth-cerrar{display:block;width:100%;margin-top:14px;padding:13px 16px;border:1.5px solid #e8853c;',
    'border-radius:4px;background:#fffaf3;color:#D06F10;font-family:inherit;font-size:.92rem;font-weight:700;',
    'letter-spacing:.03em;cursor:pointer}',
    '.tth-cerrar:hover{background:#ffe9d9}',
    '.tth-esq{position:absolute;width:74px;height:74px;pointer-events:none;opacity:.9;z-index:1}',
    '.tth-esq{display:none}',
    '.tth-esq.tl{top:4px;left:4px}.tth-esq.tr{top:4px;right:4px;transform:scaleX(-1)}',
    '.tth-portada{background:#E8821B;padding:9px;border-radius:5px;box-shadow:0 12px 30px rgba(180,80,46,.25);',
    'position:relative;z-index:2}',
    '.tth-portada .tth-fan{display:flex;align-items:flex-end}',
    '.tth-portada img{display:block;border-radius:2px;box-shadow:0 6px 16px rgba(0,0,0,.3)}',
    '.tth-portada img.c1{width:61%}',
    '.tth-portada img.c2{width:53%;margin-left:-14%;transform:rotate(3deg)}',
    '.tth-cuerpo{position:relative;z-index:2}',
    '.tth-kicker{display:block;color:#D06F10;font-weight:700;letter-spacing:.16em;font-size:.68rem;',
    'text-transform:uppercase;margin-bottom:8px}',
    '.tth-titulo{font-family:"Playfair Display",serif;font-weight:800;color:#D06F10;',
    'font-size:1.75rem;line-height:1.15;margin:0 0 4px}',
    '.tth-titulo span{display:block;font-size:.68em;font-weight:600;font-style:italic;color:#e8853c}',
    '.tth-texto{font-size:.95rem;line-height:1.55;margin:12px 0 16px}',
    '.tth-banda{display:block;width:100%;height:14px;object-fit:cover;margin-top:18px;border-radius:2px;opacity:.95}',
    '.tth-nota{font-size:.8rem;color:#6b6058;margin-top:10px}',
    '.tth-link{display:inline-block;margin-top:8px;font-size:.85rem;color:#e8853c}',
    '.tth-form{display:flex;gap:10px;flex-wrap:wrap}',
    '.tth-form input{flex:1 1 160px;padding:11px 14px;font-size:.95rem;font-family:inherit;',
    'border:1.5px solid #e8853c;border-radius:3px;background:#fffdf9;color:#9c8f7c}',
    '.tth-form button{flex:0 0 auto;padding:11px 22px;font-size:.95rem;font-weight:700;font-family:inherit;',
    'letter-spacing:.04em;color:#fffaf3;background:#E8821B;border:none;border-radius:3px;',
    'cursor:not-allowed;opacity:.85}',
    /* cursos */
    '.tth-card-cursos{grid-template-columns:200px 1fr;max-width:720px;padding:36px 34px 28px;text-align:left;gap:28px}',
    '.tth-foto{position:relative;z-index:2;border-radius:6px;overflow:hidden;box-shadow:0 14px 30px rgba(180,80,46,.22);',
    'align-self:stretch;min-height:230px}',
    '.tth-foto img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 38%}',
    '.tth-logo{display:block;width:66px;margin:0 auto 10px;opacity:.9}',
    '.tth-fechas{display:flex;flex-direction:column;gap:10px;margin:18px 0 6px;text-align:left}',
    '.tth-fecha{display:flex;align-items:baseline;gap:10px;padding:12px 16px;border:1px solid #f0b183;',
    'border-radius:4px;background:#fffdf9}',
    '.tth-fecha b{font-family:"Playfair Display",serif;color:#D06F10;font-size:1.02rem;min-width:104px}',
    '.tth-fecha span{font-size:.92rem;color:#433a35}',
    '.tth-cta{display:block;margin-top:18px;padding:15px 22px;border-radius:4px;background:#E8821B;',
    'color:#fffaf3;font-weight:700;letter-spacing:.04em;text-decoration:none;font-size:1rem}',
    '.tth-cta:hover{background:#d9663a}',
    '.tth-secundario{display:block;margin-top:14px;font-size:.85rem;color:#e8853c;text-decoration:underline}',
    '@media (max-width:640px){',
    '#tth-popup-overlay{padding:10px 8px 20px}',
    '.tth-card{grid-template-columns:1fr;padding:58px 18px 24px;gap:18px;text-align:center}',
    '.tth-card-cursos{grid-template-columns:1fr;padding:52px 16px 20px;text-align:center;gap:14px}',
    '.tth-foto{min-height:0;height:190px;max-width:100%}',
    '.tth-logo{display:none}',
    '.tth-texto{margin:10px 0 12px}',
    '.tth-fechas{gap:8px;margin:12px 0 4px}',
    '.tth-cta{margin-top:14px;padding:14px 18px}',
    '.tth-portada{max-width:200px;margin:0 auto}',
    '.tth-form{flex-direction:column}',
    '.tth-form input,.tth-form button{width:100%;flex:0 0 auto}',
    '.tth-esq{width:52px;height:52px}',
    '.tth-titulo{font-size:1.45rem}',
    '.tth-fecha{flex-direction:column;gap:2px;align-items:flex-start}',
    '.tth-fecha b{min-width:0}}'
  ].join('');

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function onHome() {
    var p = location.pathname.replace(/\/+$/, '') || '/';
    return PATHS.indexOf(p) !== -1 || PATHS.indexOf(location.pathname) !== -1;
  }

  function yaCerrado(lsKey, ssKey) {
    try {
      if (sessionStorage.getItem(ssKey) === '1') return true;
    } catch (e) {}
    try {
      var closed = localStorage.getItem(lsKey);
      if (closed && Date.now() - Number(closed) < SUPPRESS_DAYS * 864e5) return true;
    } catch (e) {}
    return false;
  }

  /* arma overlay + cruz fija + cierre por cruz, Escape y click afuera */
  function montar(html, cardClass, ariaLabel, lsKey, ssKey) {
    if (document.getElementById('tth-popup-overlay')) return;

    var css = document.createElement('style');
    css.textContent = CSS;
    document.head.appendChild(css);

    var overlay = document.createElement('div');
    overlay.id = 'tth-popup-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', ariaLabel);
    overlay.innerHTML =
      '<div class="tth-card ' + cardClass + '">' +
      '<img class="tth-esq tl" src="https://lh3.googleusercontent.com/d/1XovJfHuBgY3KZa-2Xq0othFak1fr6O2W" alt="" aria-hidden="true">' +
      '<img class="tth-esq tr" src="https://lh3.googleusercontent.com/d/1XovJfHuBgY3KZa-2Xq0othFak1fr6O2W" alt="" aria-hidden="true">' +
      html +
      '</div>';
    document.body.appendChild(overlay);

    // La cruz va colgada del body, por encima del overlay: asi queda fija a la pantalla
    // aunque la tarjeta scrollee (el backdrop-filter del overlay ancla los fixed a el).
    var xBtn = document.createElement('button');
    xBtn.className = 'tth-x';
    xBtn.type = 'button';
    xBtn.setAttribute('aria-label', 'Cerrar');
    xBtn.textContent = '✕';
    document.body.appendChild(xBtn);

    function close() {
      try {
        localStorage.setItem(lsKey, String(Date.now()));
      } catch (e) {}
      try {
        sessionStorage.setItem(ssKey, '1');
      } catch (e) {}
      overlay.remove();
      if (xBtn && xBtn.parentNode) xBtn.parentNode.removeChild(xBtn);
      css.remove();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(ev) {
      if (ev.key === 'Escape') close();
    }

    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) close();
    });
    xBtn.addEventListener('click', close);
    var btnCerrar = overlay.querySelector('.tth-cerrar');
    if (btnCerrar) btnCerrar.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  /* ---------- popup de cursos ---------- */
  function popupCursos() {
    if (yaCerrado('tth_popup_cursos_closed', 'tth_popup_cursos_visita')) return;
    setTimeout(function () {
      montar(
        '<div class="tth-foto">' +
          '<picture>' +
            '<source srcset="/images/taller-caballito.webp" type="image/webp">' +
            '<img src="/images/taller-caballito.jpg" alt="Paula dando clase en su taller de Caballito">' +
          '</picture>' +
        '</div>' +
        '<div class="tth-cuerpo">' +
          '<img class="tth-logo" src="/images/logo-full-black.png" alt="" aria-hidden="true">' +
          '<span class="tth-kicker">Formaciones</span>' +
          '<p class="tth-titulo">Curso de Iniciación<span>al Masaje Tailandés</span></p>' +
          '<p class="tth-texto">Dos días completos, 14 horas y grupo chico. No hace falta experiencia previa.</p>' +
          '<div class="tth-fechas">' +
            '<div class="tth-fecha"><b>Montevideo</b><span>13 y 14 de febrero de 2027</span></div>' +
            '<div class="tth-fecha"><b>Buenos Aires</b><span>20 y 21 de febrero de 2027</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:18px">' +
            '<a class="tth-cta" style="flex:1;margin-top:0" href="/curso-masaje-tailandes-montevideo">Curso en Montevideo</a>' +
            '<a class="tth-cta" style="flex:1;margin-top:0" href="/curso-masaje-tailandes-buenos-aires">Curso en Buenos Aires</a>' +
          '</div>' +
          '<a class="tth-secundario" href="/regalo/">Descargar los libros de regalo →</a>' +
          '<button class="tth-cerrar" type="button">Cerrar</button>' +
        '</div>',
        'tth-card-cursos',
        'Curso de Iniciación al Masaje Tailandés en Montevideo y Buenos Aires',
        'tth_popup_cursos_closed',
        'tth_popup_cursos_visita'
      );
    }, DELAY_MS);
  }

  /* ---------- popup de los libros (en standby) ---------- */
  var TEXTOS = {
    aria_label: 'Regalo: dos libros de Tailandia (Tres cuentos + Sawasdee)',
    cerrar: 'Cerrar',
    alt1: 'Portada del libro Tres cuentos de Tailandia',
    alt2: 'Portada del libro Sawasdee: tus primeras palabras en tailandés',
    kicker: 'Dos libros de regalo',
    titulo: 'Dos libros',
    titulo_span: 'de Tailandia',
    texto:
      'Tres cuentos de la tradición tailandesa, ilustrados, y Sawasdee, un libro con tus primeras palabras en tailandés. Son de regalo: dejame tu correo y los descargás en el momento.',
    nota: 'Nada de spam: una carta corta de Tailandia, de vez en cuando. Te das de baja con un clic.',
    link: 'Ver de qué se tratan los libros →'
  };

  function loadTextos(done) {
    if (!window.fetch) {
      done();
      return;
    }
    fetch('/popup-cuentos.json')
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (j) {
        if (j) {
          for (var k in TEXTOS) {
            if (typeof j[k] === 'string') TEXTOS[k] = j[k];
          }
        }
        done();
      })
      .catch(function () {
        done();
      });
  }

  function popupLibros() {
    if (yaCerrado('tth_popup_cuentos_closed', 'tth_popup_cuentos_visita')) return;
    loadTextos(function () {
      setTimeout(function () {
        montar(
          '<div class="tth-portada">' +
            '<div class="tth-fan">' +
            '<img class="c1" src="https://lh3.googleusercontent.com/d/16Q7iHonyxQXhXbAM_kXOcKJ7lffW4wqT" alt="' +
            esc(TEXTOS.alt1) +
            '">' +
            '<img class="c2" src="https://lh3.googleusercontent.com/d/1aLGBHdRLXmnLM9GAPFkvuLtaISbL_f8B" alt="' +
            esc(TEXTOS.alt2) +
            '">' +
            '</div>' +
            '</div>' +
            '<div class="tth-cuerpo">' +
            '<span class="tth-kicker">' + esc(TEXTOS.kicker) + '</span>' +
            '<p class="tth-titulo">' + esc(TEXTOS.titulo) + '<span>' + esc(TEXTOS.titulo_span) + '</span></p>' +
            '<p class="tth-texto">' + esc(TEXTOS.texto) + '</p>' +
            '<div class="tth-brevo-slot">' +
            '<!-- BREVO-EMBED-START -->' +
            '<iframe width="540" height="480" src="https://24d5549d.sibforms.com/v2/serve/MUIFAA6Cn7WyrX6IFT7p5G1cCSD5iKUS2fxEsDl9lvw4xDzo29jmp3mY_0Hu_UlGy0rW7JAr5z2Pxt92-1P1y1rGMrHRA7W33PYt7qnshXJNZaulVRuGIEygw5AtAf7Y2Gfx7g2a4cpnP_mqFNWEvmoQPNkF47RSH4kdGh7zp8r7dobB75DtfrSJgK0viStl9UE3t38F-dvZlgysCQ==" frameborder="0" scrolling="auto" allowfullscreen style="display:block;margin:0;max-width:100%;width:100%;border:0"></iframe>' +
            '<!-- BREVO-EMBED-END -->' +
            '</div>' +
            '<p class="tth-nota">' + esc(TEXTOS.nota) + '</p>' +
            '<a class="tth-link" href="/regalo/">' + esc(TEXTOS.link) + '</a>' +
            '<img class="tth-banda" src="https://lh3.googleusercontent.com/d/1yGw1wFY-g9iy9XgMnHG9CZ8Q8PaIXdfe" alt="" aria-hidden="true">' +
            '<button class="tth-cerrar" type="button">' + esc(TEXTOS.cerrar) + '</button>' +
            '</div>',
          '',
          TEXTOS.aria_label,
          'tth_popup_cuentos_closed',
          'tth_popup_cuentos_visita'
        );
      }, DELAY_MS);
    });
  }

  if (!onHome()) return;
  if (POPUP === 'libros') popupLibros();
  else popupCursos();
})();
