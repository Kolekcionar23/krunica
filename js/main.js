/* ============================================================
   Stomatološka ordinacija KRUNICA — Ćuprija
   Minimalni vanilla JS: mobilni meni, forma, sitne interakcije.
   Sajt radi i bez JS-a — ovaj fajl samo unapređuje iskustvo.
   ============================================================ */
(function () {
  'use strict';

  var doc = document;

  /* ---------- Mobilni meni ---------- */
  function initMenu() {
    var toggle = doc.querySelector('.nav-toggle');
    var menu = doc.getElementById('site-menu');

    if (!toggle || !menu) return;

    var lastFocused = null;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Zatvori meni' : 'Otvori meni');
      menu.classList.toggle('is-open', open);
      doc.body.classList.toggle('no-scroll', open);

      if (open) {
        lastFocused = doc.activeElement;
        var first = menu.querySelector('a');
        if (first) first.focus();
      } else if (lastFocused) {
        lastFocused.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      var target = event.target;
      if (target && target.closest && target.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (menu.classList.contains('is-open')) {
        event.preventDefault();
        setOpen(false);
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (menu.classList.contains('is-open') && event.key === 'Tab') {
        var focusables = menu.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (event.shiftKey && doc.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && doc.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && menu.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* ---------- Kontakt forma ---------- */
  function initForm() {
    var form = doc.getElementById('kontakt-forma');
    if (!form) return;

    var status = doc.getElementById('form-status');
    var submitBtn = form.querySelector('[type="submit"]');
    var originalLabel = submitBtn ? submitBtn.innerHTML : '';

    var fields = {
      ime: form.querySelector('#f-ime'),
      kontakt: form.querySelector('#f-kontakt'),
      usluga: form.querySelector('#f-usluga'),
      termin: form.querySelector('#f-termin'),
      poruka: form.querySelector('#f-poruka')
    };

    var validators = {
      ime: function (value) {
        var v = value.trim();
        if (!v) return 'Molimo unesite ime i prezime.';
        if (v.length < 2) return 'Ime je prekratko.';
        return null;
      },
      kontakt: function (value) {
        var v = value.trim();
        if (!v) return 'Molimo unesite telefon ili e-poštu.';
        var isPhone = /^[0-9+\s\-()/]{6,20}$/.test(v);
        var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        if (!isPhone && !isEmail) return 'Unesite ispravan broj telefona ili e-adresu.';
        return null;
      },
      usluga: function (value) {
        if (!value) return 'Molimo izaberite uslugu.';
        return null;
      },
      termin: function () { return null; },
      poruka: function (value) {
        if (value && value.trim().length < 5) return 'Poruka je prekratka.';
        return null;
      }
    };

    function validateField(name) {
      var fieldEl = fields[name].closest('.field');
      var control = fields[name];
      var error = validators[name](fields[name].value);
      var errorText = fieldEl.querySelector('.field-error');
      fieldEl.classList.toggle('is-error', !!error);
      if (error) {
        control.setAttribute('aria-invalid', 'true');
        if (errorText) {
          var errorId = errorText.id || ('err-' + name);
          errorText.id = errorId;
          control.setAttribute('aria-describedby', errorId);
          errorText.removeAttribute('aria-hidden');
          errorText.textContent = error;
        }
      } else {
        control.removeAttribute('aria-invalid');
        if (errorText) {
          errorText.setAttribute('aria-hidden', 'true');
          errorText.textContent = '';
        }
      }
      return !error;
    }

    function validateAll() {
      var allOk = true;
      Object.keys(validators).forEach(function (name) {
        if (!validateField(name)) allOk = false;
      });
      return allOk;
    }

    function showStatus(type, message) {
      if (!status) return;
      status.hidden = false;
      status.className = 'form__status form__status--' + type;
      var text = status.querySelector('[data-status-text]');
      if (text) text.textContent = message;
      status.focus();
    }

    function clearStatus() {
      if (status) status.hidden = true;
    }

    Object.keys(fields).forEach(function (name) {
      var el = fields[name];
      if (!el) return;
      el.addEventListener('input', function () {
        var fieldEl = el.closest('.field');
        if (fieldEl && fieldEl.classList.contains('is-error')) validateField(name);
        if (status && !status.hidden) clearStatus();
      });
      el.addEventListener('blur', function () {
        var fieldEl = el.closest('.field');
        if (fieldEl && fieldEl.classList.contains('is-error')) validateField(name);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearStatus();

      if (!validateAll()) {
        var firstError = form.querySelector('.field.is-error');
        if (firstError) {
          var firstInput = firstError.querySelector('input, select, textarea');
          if (firstInput) firstInput.focus();
        }
        showStatus('error', 'Molimo ispravite označena polja.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.innerHTML =
        '<span class="btn-spinner" aria-hidden="true"></span> Pripremam upit…';

      window.setTimeout(function () {
        try {
          var subject = 'Upit sa sajta — ' +
            (fields.usluga.value ? fields.usluga.value : 'kontakt');
          var body = [
            'Ime i prezime: ' + fields.ime.value.trim(),
            'Kontakt: ' + fields.kontakt.value.trim(),
            'Usluga: ' + (fields.usluga.value || '—'),
            'Preferirani termin: ' + (fields.termin.value.trim() || '—'),
            '',
            'Poruka:',
            (fields.poruka.value.trim() || '—')
          ].join('\n');
          var mailto = 'mailto:knezcuprija@gmail.com' +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);
          window.location.href = mailto;
        } catch (err) {
          showStatus('error', 'Došlo je do greške pri slanju upita. ' +
            'Pozovite nas na 035/476-977 ili pišite na knezcuprija@gmail.com.');
        } finally {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
          submitBtn.innerHTML = originalLabel;
        }

        showStatus('success', 'Upit je pripremljen u vašem programu za e-poštu. ' +
          'Ako se e-pošta nije otvorila, pozovite nas na 035/476-977 — ' +
          'najbrži način da zakažete termin.');
      }, 400);
    });
  }

  /* ---------- Godina u footer-u ---------- */
  function initYear() {
    var els = doc.querySelectorAll('[data-year]');
    var year = String(new Date().getFullYear());
    els.forEach(function (el) {
      el.textContent = year;
    });
  }

  /* ---------- Pokretanje ---------- */
  doc.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initForm();
    initYear();
  });
})();
