(function () {
  'use strict';

  var WHATSAPP_NUMBER = '50422902700'; // Número real proporcionado por el cliente (+504 2290-2700).

  /* ============ Header: sombra al hacer scroll ============ */
  var navbar = document.getElementById('navbar');
  function onScroll() { navbar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ Menú hamburguesa (móvil) ============ */
  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');
  function closeMenu() { navMenu.classList.remove('is-open'); hamburger.setAttribute('aria-expanded', 'false'); }
  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }
  hamburger.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) closeMenu();
  });
  navMenu.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });

  /* ============ Scroll reveal ============ */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ============ Cotizador de experiencias (modal) ============ */
  var bookingOverlay = document.getElementById('bookingOverlay');
  var bookingModal = document.getElementById('bookingModal');
  var bookingClose = document.getElementById('bookingClose');
  var bookingKind = document.getElementById('bookingKind');
  var bookingService = document.getElementById('bookingService');
  var bookingDate = document.getElementById('bookingDate');
  var bookingSlot = document.getElementById('bookingSlot');
  var bookingName = document.getElementById('bookingName');
  var bookingNotes = document.getElementById('bookingNotes');
  var bookingSummary = document.getElementById('bookingSummary');
  var bookingSubmit = document.getElementById('bookingSubmit');

  // Fecha mínima en hora LOCAL, no UTC (toISOString() convierte a UTC y en
  // Honduras, UTC-6, bloquearía el día actual entre medianoche y las 6 a.m.).
  var now = new Date();
  var localISO = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  bookingDate.min = localISO;

  // Catálogo leído de una sola fuente de verdad: los botones "Reservar esta
  // experiencia" de las tarjetas del menú (data-name / data-type / data-duration).
  var TREATMENTS = Array.prototype.map.call(document.querySelectorAll('[data-book-service]'), function (btn) {
    return { name: btn.dataset.name, type: btn.dataset.type, duration: btn.dataset.duration };
  });

  function populateServices() {
    var kind = bookingKind.value;
    var previousValue = bookingService.value;
    bookingService.innerHTML = '';
    TREATMENTS.filter(function (t) { return t.type === kind; }).forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t.name;
      opt.dataset.duration = t.duration;
      opt.textContent = t.name + ' — ' + t.duration;
      bookingService.appendChild(opt);
    });
    var stillExists = Array.prototype.some.call(bookingService.options, function (o) { return o.value === previousValue; });
    if (stillExists) bookingService.value = previousValue;
  }
  bookingKind.addEventListener('change', function () { populateServices(); updateSummary(); });

  function updateSummary() {
    var selectedOption = bookingService.options[bookingService.selectedIndex];
    var hasService = bookingService.value !== '';
    var hasName = bookingName.value.trim() !== '';
    var hasDate = bookingDate.value !== '';

    bookingSubmit.disabled = !(hasService && hasName && hasDate);

    if (!hasService) {
      bookingSummary.textContent = 'Selecciona un tratamiento para ver el resumen.';
      return;
    }
    var lines = [
      'Experiencia: ' + (bookingKind.value === 'pareja' ? 'En Pareja' : 'Individual'),
      'Tratamiento: ' + bookingService.value + ' (' + selectedOption.dataset.duration + ')',
    ];
    if (bookingDate.value) lines.push('Fecha: ' + bookingDate.value);
    if (bookingSlot.value) lines.push('Horario: ' + bookingSlot.value);
    if (bookingName.value.trim()) lines.push('Nombre: ' + bookingName.value.trim());
    if (bookingNotes.value.trim()) lines.push('Notas: ' + bookingNotes.value.trim());
    bookingSummary.textContent = lines.join('\n');
  }
  [bookingService, bookingDate, bookingSlot, bookingName, bookingNotes].forEach(function (el) {
    el.addEventListener('input', updateSummary);
    el.addEventListener('change', updateSummary);
  });

  function openBooking(prefillName, prefillType) {
    if (prefillType) bookingKind.value = prefillType;
    populateServices();
    if (prefillName) bookingService.value = prefillName;
    updateSummary();
    bookingOverlay.classList.add('is-open');
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    bookingClose.focus();
  }
  function closeBooking() {
    bookingOverlay.classList.remove('is-open');
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
  }

  populateServices();

  document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
    btn.addEventListener('click', function () { openBooking(''); });
  });
  document.querySelectorAll('[data-book-service]').forEach(function (btn) {
    btn.addEventListener('click', function () { openBooking(btn.dataset.name, btn.dataset.type); });
  });
  bookingClose.addEventListener('click', closeBooking);
  bookingOverlay.addEventListener('click', closeBooking);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bookingModal.classList.contains('is-open')) closeBooking();
  });

  bookingSubmit.addEventListener('click', function () {
    if (bookingSubmit.disabled) return;
    var selectedOption = bookingService.options[bookingService.selectedIndex];
    var lines = [
      'Hola, quisiera reservar la siguiente experiencia en el Spa InterContinental Tegucigalpa:',
      'Experiencia: ' + (bookingKind.value === 'pareja' ? 'En Pareja' : 'Individual'),
      'Tratamiento: ' + bookingService.value + ' (' + selectedOption.dataset.duration + ')',
      'Fecha: ' + bookingDate.value,
    ];
    if (bookingSlot.value) lines.push('Horario: ' + bookingSlot.value);
    lines.push('Nombre: ' + bookingName.value.trim());
    if (bookingNotes.value.trim()) lines.push('Notas: ' + bookingNotes.value.trim());
    var text = encodeURIComponent(lines.join('\n'));
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank', 'noopener');
  });
})();
