/* ============================================================
   VALDA · Talavera vertical — rail-torre
   Marcador de "ascensor" que sube con el scroll + nombre de nivel.
   ============================================================ */
(function () {
  'use strict';

  var rail = document.querySelector('.tower-rail');
  var cab = document.querySelector('.tower-rail__cab');
  var nameEl = document.querySelector('.tower-rail__name');
  var mini = document.querySelector('.tower-mini');
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-level]'));

  if (!cab) return;

  var reducing = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function levelName() {
    for (var i = sections.length - 1; i >= 0; i--) {
      if (sections[i].getBoundingClientRect().top < window.innerHeight * 0.4) {
        return sections[i].getAttribute('data-level');
      }
    }
    return '';
  }

  var ticking = false;
  function update() {
    ticking = false;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    // cab recorre la altura útil del rail (resta el radio del marcador)
    var railH = rail ? rail.clientHeight : undefined;
    if (railH) {
      var travel = railH - 10;
      cab.style.transform = 'translateY(' + (p * travel) + 'px)';
    }

    var name = levelName();
    if (nameEl && name) nameEl.textContent = name;
    if (mini && name) mini.textContent = name;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }

  if (reducing) {
    window.addEventListener('scroll', update, { passive: true });
  } else {
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  window.addEventListener('resize', update, { passive: true });

  // nivel inicial
  update();
})();

/* ============================================================
   VALDA · forms visuales (sin backend).
   Sustituye el flujo de send_mail.php del sitio original.
   ============================================================ */
(function () {
  'use strict';

  var form = document.querySelector('form#contact');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var resp = document.querySelector('#response');

    if (form.checkValidity() === false) {
      form.classList.add('was-validated');
      return;
    }

    if (resp) {
      resp.innerHTML =
        '<p class="form-ok">¡Gracias por tu interés! Un asesor te contactará en breve para agendar tu visita.</p>';
    }
    form.reset();
    form.classList.remove('was-validated');
  });
})();