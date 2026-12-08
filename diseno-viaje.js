/* ============================================================
   "Diseño y curaduría de viaje" - seccion + popup - Tailandia en tus manos
   ------------------------------------------------------------
   - Inyecta la seccion #diseno-curaduria despues de #experiencia-tailandia
     (si no existe, antes de #contact).
   - El popup se abre con window.tthAbrirDiseno() (boton del menu),
     con el boton "Diseñar mi viaje" de la seccion, o con cualquier
     elemento [data-abrir-diseno]. No se abre solo.
   - El formulario envia a info@tailandiaentusmanos.com via FormSubmit.
   - Textos editables en /diseno-viaje-es.json y /diseno-viaje-en.json
     (panel /admin). El idioma sale de <html lang>.
   ============================================================ */
(function () {
  'use strict';

  var FOTO = '/images/diseno/buda-canal.jpg';
  var WA = 'https://wa.me/5491125907691';
  var ENDPOINT = 'https://api.web3forms.com/submit';
  var WEB3FORMS_KEY = 'f5d1e2ad-655e-45a7-8253-63a3187a72c5';

  var ES = {
    pop_titulo: 'Diseñá tu viaje a tu manera',
    pop_sub: 'Elegí las experiencias que querrías vivir y armamos el viaje alrededor de ellas. Puedo acompañarte en Tailandia o prepararte todo para que viajes por tu cuenta.',
    pop_chips: ['Clases de Masaje Tailandés', 'Retiro de meditación', 'Cocina tailandesa', 'Muay Thai', 'Noche en una aldea del norte', 'Templos lejos del turismo', 'Playas tranquilas', 'Aprender el idioma tailandés', 'Conocer proyectos solidarios locales'],
    pop_mes: 'Mes y año', pop_mes_ph: 'Marzo 2027',
    pop_personas: 'Personas', pop_personas_ph: '2',
    pop_nombre: 'Nombre', pop_nombre_ph: 'Tu nombre',
    pop_correo: 'Correo', pop_correo_ph: 'tucorreo@mail.com',
    pop_boton: 'Diseñar mi viaje',
    pop_enviando: 'Enviando…',
    pop_nota: 'Te escribo personalmente para empezar a charlar sobre tu viaje.',
    pop_frase1: 'No vendemos paquetes.',
    pop_frase2: 'Armamos una experiencia a tu medida.',
    pop_ok_titulo: '¡Listo!',
    pop_ok_texto: 'Te escribo personalmente para empezar a charlar sobre tu viaje.',
    pop_error: 'No pudimos enviarlo desde acá. Escribime por WhatsApp y lo armamos juntos.',
    pop_error_boton: 'Abrir WhatsApp',
    pop_cerrar: 'Cerrar',
    alt_foto: 'Buda dorado gigante junto a un canal de Bangkok, al atardecer',
    aria_popup: 'Formulario: diseñá tu viaje a medida'
  };

  var EN = {
    pop_titulo: 'Design your trip, your way',
    pop_sub: 'Pick the experiences you\'d like to live and we shape the trip around them. I can travel with you in Thailand or prepare everything so you can explore on your own.',
    pop_chips: ['Thai Massage classes', 'Meditation retreat', 'Thai cooking', 'Muay Thai', 'Night in a northern village', 'Temples far from tourism', 'Quiet beaches', 'Learn the Thai language', 'Discover local community projects'],
    pop_mes: 'Month & year', pop_mes_ph: 'March 2027',
    pop_personas: 'People', pop_personas_ph: '2',
    pop_nombre: 'Name', pop_nombre_ph: 'Your name',
    pop_correo: 'Email', pop_correo_ph: 'you@mail.com',
    pop_boton: 'Design my trip',
    pop_enviando: 'Sending…',
    pop_nota: "I'll write to you personally to shape it together.",
    pop_frase1: "We don't sell packages.",
    pop_frase2: 'We build an experience made for you.',
    pop_ok_titulo: 'Done!',
    pop_ok_texto: "I'll write to you personally to start talking about your trip.",
    pop_error: "We couldn't send it from here. Write to me on WhatsApp and we'll shape it together.",
    pop_error_boton: 'Open WhatsApp',
    pop_cerrar: 'Close',
    alt_foto: 'Giant golden Buddha by a Bangkok canal at dusk',
    aria_popup: 'Form: design your tailor-made trip'
  };

  var lang = (document.documentElement.lang || 'es').toLowerCase();
  var T = lang.indexOf('en') === 0 ? EN : ES;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  function loadTextos(done) {
    if (!window.fetch) { done(); return; }
    fetch(lang.indexOf('en') === 0 ? '/diseno-viaje-en.json' : '/diseno-viaje-es.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (j) {
          for (var k in T) {
            if (typeof j[k] === 'string') T[k] = j[k];
          }
          if (j.pop_chips && j.pop_chips.length) T.pop_chips = j.pop_chips;
        }
        done();
      })
      .catch(function () { done(); });
  }

  /* ---------- estilos ---------- */
  var CSS = [
    /* ===== popup ===== */
    '#dv-overlay{position:fixed;inset:0;z-index:99999;background:rgba(43,23,20,.62);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;animation:dv-fade .3s ease;font-family:"Raleway Variable",Raleway,sans-serif}',
    '@keyframes dv-fade{from{opacity:0}to{opacity:1}}',
    '#dv-overlay .dv-card{position:relative;background:#fbf3e2;border:2px solid #a67c2e;outline:1px solid #c9a44a;outline-offset:5px;border-radius:10px;max-width:940px;width:100%;max-height:94vh;max-height:94dvh;overflow:hidden;display:grid;grid-template-columns:44% 56%;grid-template-rows:minmax(0,1fr);box-shadow:0 30px 80px rgba(0,0,0,.5);color:#2b2320}',
    '#dv-overlay .dv-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:none;background:#571c26;color:#fbf3e2;font-size:18px;line-height:1;cursor:pointer;z-index:3;font-family:inherit}',
    '#dv-overlay .dv-x:hover{background:#b4502e}',
    '#dv-overlay .dv-foto{position:relative;background-size:cover;background-position:38% 22%;min-height:0;display:flex;align-items:flex-end;overflow:hidden}','#dv-overlay .dv-foto::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(24,12,10,.85) 0%,rgba(24,12,10,.45) 42%,rgba(24,12,10,0) 68%)}',
    '#dv-overlay .dv-frase{position:relative;z-index:1;margin:0;padding:18px 24px 20px;width:100%;box-sizing:border-box;font-family:"Playfair Display",serif;font-style:italic;font-weight:600;font-size:1.35rem;line-height:1.35;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.65)}',
    '#dv-overlay .dv-panel{padding:34px 34px 26px;overflow-y:auto;min-height:0}',
    '#dv-overlay .dv-stars{text-align:center;color:#c9a44a;font-size:1.05rem;letter-spacing:.55em;margin-bottom:10px}',
    '#dv-overlay h3{font-family:"Playfair Display",serif;font-weight:800;color:#571c26;font-size:1.65rem;line-height:1.2;margin:0 0 10px;text-align:center}',
    '#dv-overlay .dv-sub{text-align:center;font-size:.92rem;line-height:1.55;color:#6b5c4d;margin:0 auto 18px;max-width:400px}',
    '#dv-overlay .dv-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:20px}',
    '#dv-overlay .dv-chip{font-family:inherit;font-size:.82rem;padding:7px 14px;border-radius:999px;border:1.5px solid #571c26;background:transparent;color:#571c26;cursor:pointer;transition:all .15s}',
    '#dv-overlay .dv-chip:hover{border-color:#b4502e;color:#b4502e}',
    '#dv-overlay .dv-chip.on{background:#571c26;color:#fbf3e2}',
    '#dv-overlay .dv-campos{display:grid;gap:12px}',
    '#dv-overlay .dv-fila{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '#dv-overlay label{display:grid;gap:5px;font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#a67c2e}',
    '#dv-overlay input{font-family:inherit;font-size:.95rem;padding:11px 14px;border:1.5px solid #c9a44a;border-radius:6px;background:#fdfaf2;color:#2b2320;width:100%;box-sizing:border-box}',
    '#dv-overlay input:focus{outline:2px solid #b4502e;outline-offset:1px}',
    '#dv-overlay input::placeholder{color:#9a8b73}',
    '#dv-overlay .dv-send{margin-top:16px;width:100%;font-family:inherit;font-size:1rem;font-weight:700;color:#fbf3e2;background:#b4502e;border:none;border-radius:8px;padding:14px;cursor:pointer;transition:background .2s}',
    '#dv-overlay .dv-send:hover{background:#96421f}',
    '#dv-overlay .dv-send:disabled{opacity:.6;cursor:wait}',
    '#dv-overlay .dv-nota{text-align:center;font-size:.78rem;color:#6b5c4d;margin:10px 0 0}',
    '#dv-overlay .dv-ok{text-align:center;padding:60px 20px}',
    '#dv-overlay .dv-ok h4{font-family:"Playfair Display",serif;color:#571c26;font-size:1.5rem;margin:0 0 10px}',
    '#dv-overlay .dv-ok p{color:#4a3c33;font-size:.98rem;line-height:1.6;margin:0 auto;max-width:340px}',
    '#dv-overlay .dv-wa{display:inline-block;margin-top:16px;background:#b4502e;color:#fbf3e2;text-decoration:none;font-weight:700;font-size:.9rem;padding:12px 22px;border-radius:8px}',
    '@media (max-width:760px){',
    '#dv-overlay .dv-card{grid-template-columns:1fr;max-height:92vh;max-height:92dvh;overflow-y:auto}',
    '#dv-overlay .dv-foto{min-height:200px;max-height:240px;background-position:50% 18%}',
    '#dv-overlay .dv-frase{font-size:1.02rem;padding:26px 18px 14px;width:100%;box-sizing:border-box}',
    '#dv-overlay .dv-panel{padding:24px 20px 20px}}',
    '@media (min-width:761px) and (max-height:760px){',
    '#dv-overlay .dv-frase{font-size:1.02rem;padding:12px 18px 14px}',
    '#dv-overlay .dv-panel{padding:20px 28px 16px}',
    '#dv-overlay h3{font-size:1.35rem;margin-bottom:6px}',
    '#dv-overlay .dv-sub{font-size:.86rem;margin-bottom:10px}',
    '#dv-overlay .dv-chips{margin-bottom:12px;gap:6px}',
    '#dv-overlay .dv-chip{font-size:.78rem;padding:5px 12px}',
    '#dv-overlay .dv-campos{gap:8px}',
    '#dv-overlay input{padding:8px 12px}',
    '#dv-overlay .dv-send{margin-top:10px;padding:11px}',
    '#dv-overlay .dv-nota{margin-top:6px}}'
  ].join('\n');

  var styleEl = null;
  function ensureCss() {
    if (styleEl) return;
    styleEl = document.createElement('style');
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);
  }

  /* ---------- popup ---------- */
  function openPopup() {
    if (document.getElementById('dv-overlay')) return;
    ensureCss();

    var chips = T.pop_chips.map(function (c, i) {
      return '<button type="button" class="dv-chip" data-chip="' + i + '" aria-pressed="false">' + esc(c) + '</button>';
    }).join('');

    var ov = document.createElement('div');
    ov.id = 'dv-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', T.aria_popup);
    ov.innerHTML =
      '<div class="dv-card">' +
        '<button type="button" class="dv-x" aria-label="' + esc(T.pop_cerrar) + '">×</button>' +
        '<div class="dv-foto" role="img" aria-label="' + esc(T.alt_foto) + '" style="background-image:url(\'' + FOTO + '\')">' +
          '<p class="dv-frase">' + esc(T.pop_frase1) + '<br />' + esc(T.pop_frase2) + '</p>' +
        '</div>' +
        '<div class="dv-panel">' +
          '<div class="dv-stars" aria-hidden="true">✦ ✦ ✦</div>' +
          '<h3>' + esc(T.pop_titulo) + '</h3>' +
          '<p class="dv-sub">' + esc(T.pop_sub) + '</p>' +
          '<div class="dv-chips">' + chips + '</div>' +
          '<form class="dv-campos" novalidate>' +
            '<div class="dv-fila">' +
              '<label>' + esc(T.pop_mes) + '<input name="mes" type="text" placeholder="' + esc(T.pop_mes_ph) + '" autocomplete="off" /></label>' +
              '<label>' + esc(T.pop_personas) + '<input name="personas" type="text" inputmode="numeric" placeholder="' + esc(T.pop_personas_ph) + '" autocomplete="off" /></label>' +
            '</div>' +
            '<label>' + esc(T.pop_nombre) + '<input name="nombre" type="text" placeholder="' + esc(T.pop_nombre_ph) + '" autocomplete="name" required /></label>' +
            '<label>' + esc(T.pop_correo) + '<input name="correo" type="email" placeholder="' + esc(T.pop_correo_ph) + '" autocomplete="email" required /></label>' +
            '<button type="submit" class="dv-send">' + esc(T.pop_boton) + '</button>' +
            '<p class="dv-nota">' + esc(T.pop_nota) + '</p>' +
          '</form>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';

    function close() {
      ov.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.dv-x').addEventListener('click', close);

    ov.querySelectorAll('.dv-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        b.classList.toggle('on');
        b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
      });
    });

    var form = ov.querySelector('form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var correo = form.correo.value.trim();
      if (!nombre || !correo || correo.indexOf('@') === -1) {
        (nombre ? form.correo : form.nombre).focus();
        return;
      }
      var elegidas = [];
      ov.querySelectorAll('.dv-chip.on').forEach(function (b) { elegidas.push(b.textContent); });
      var btn = form.querySelector('.dv-send');
      btn.disabled = true;
      btn.textContent = T.pop_enviando;

      var panel = ov.querySelector('.dv-panel');
      function ok() {
        panel.innerHTML = '<div class="dv-ok"><h4>' + esc(T.pop_ok_titulo) + '</h4><p>' + esc(T.pop_ok_texto) + '</p></div>';
      }
      function fail() {
        panel.innerHTML = '<div class="dv-ok"><h4>' + esc(T.pop_titulo) + '</h4><p>' + esc(T.pop_error) + '</p>' +
          '<a class="dv-wa" href="' + WA + '?text=' + encodeURIComponent('Hola Paula, quiero diseñar mi viaje a Tailandia. Experiencias: ' + (elegidas.join(', ') || 'a charlar') + '. Nombre: ' + nombre) + '" target="_blank" rel="noopener">' + esc(T.pop_error_boton) + '</a></div>';
      }

      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Diseñá tu viaje — nuevo pedido de ' + nombre,
          from_name: 'Web Tailandia en tus manos',
          experiencias: elegidas.join(', ') || '(ninguna marcada)',
          'Mes y año': form.mes.value.trim() || '(sin indicar)',
          personas: form.personas.value.trim() || '(sin indicar)',
          nombre: nombre,
          correo: correo,
        })
      })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http ' + r.status)); })
        .then(function (j) {
          if (j && (j.success === 'true' || j.success === true)) ok();
          else fail();
        })
        .catch(fail);
    });
  }

  /* ---------- arranque ---------- */
  function boot() {
    loadTextos(function () {
      ensureCss();
      document.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-abrir-diseno]') : null;
        if (t) { e.preventDefault(); openPopup(); }
      });
    });
  }
  window.tthAbrirDiseno = function () { loadTextos(function () { openPopup(); }); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
