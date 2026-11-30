(function () {
  const ns = window.HotelSanMartin || {};
  const config = ns.config;
  const booking = ns.booking;

  if (!config || !booking) return;

  const todayISO = booking.getTodayISO();

  // 1. Inicializar año actual y enlaces directos desde config
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const displayWhatsapp = document.getElementById('display-whatsapp');
  if (displayWhatsapp) {
    displayWhatsapp.textContent = config.whatsappDisplay;
  }

  const defaultWhatsAppUrl = booking.buildWhatsAppUrl(config.whatsappNumber, {});
  document.querySelectorAll('[data-whatsapp-direct]').forEach(function (link) {
    link.setAttribute('href', defaultWhatsAppUrl);
  });

  document.querySelectorAll('[data-booking-direct]').forEach(function (link) {
    link.setAttribute('href', config.bookingUrl);
  });

  document.querySelectorAll('[data-whatsapp-room]').forEach(function (link) {
    const roomName = link.getAttribute('data-whatsapp-room');
    link.setAttribute(
      'href',
      booking.buildWhatsAppUrl(config.whatsappNumber, { roomType: roomName })
    );
  });

  // Configurar mínimo de fecha = hoy en todos los date inputs
  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    input.setAttribute('min', todayISO);
  });

  // 2. Header sticky y botón flotante de WhatsApp al scrollear
  const header = document.getElementById('site-header');
  const whatsappFloat = document.querySelector('.whatsapp-float');
  function updateScrollChrome() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    if (whatsappFloat) {
      whatsappFloat.classList.toggle('is-visible', window.scrollY > 360);
    }
  }
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });

  // 3. Menú móvil accesible
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    function closeMobileNav() {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }

    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });
  }

  // 4. Barra rápida del Hero (WhatsApp + Booking con fechas)
  const quickForm = document.getElementById('quick-booking-form');
  const heroCheckIn = document.getElementById('hero-checkin');
  const heroCheckOut = document.getElementById('hero-checkout');
  const heroGuests = document.getElementById('hero-guests');
  const heroBookingBtn = document.getElementById('hero-booking-btn');
  const quickError = document.getElementById('quick-bar-error');

  function syncHeroBookingHref() {
    if (!heroBookingBtn) return;
    const url = booking.buildBookingUrl(config.bookingUrl, {
      checkIn: heroCheckIn ? heroCheckIn.value : '',
      checkOut: heroCheckOut ? heroCheckOut.value : '',
      guests: heroGuests ? heroGuests.value : '',
    });
    heroBookingBtn.setAttribute('href', url);
  }

  syncHeroBookingHref();
  [heroCheckIn, heroCheckOut, heroGuests].forEach(function (el) {
    if (!el) return;
    el.addEventListener('change', function () {
      if (quickError) quickError.hidden = true;
      if (el === heroCheckIn && heroCheckOut && heroCheckIn.value) {
        heroCheckOut.setAttribute('min', heroCheckIn.value);
      }
      syncHeroBookingHref();
    });
  });

  if (quickForm) {
    quickForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const checkIn = heroCheckIn ? heroCheckIn.value : '';
      const checkOut = heroCheckOut ? heroCheckOut.value : '';
      const guests = heroGuests ? heroGuests.value : '2';

      const validation = booking.validateStayDates(checkIn, checkOut, todayISO);
      if (!validation.valid) {
        if (quickError) {
          quickError.textContent = validation.error;
          quickError.hidden = false;
        }
        return;
      }

      if (quickError) quickError.hidden = true;
      const waUrl = booking.buildWhatsAppUrl(config.whatsappNumber, {
        checkIn,
        checkOut,
        guests,
      });
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 5. Botones "Consultar esta habitación" -> scroll al formulario y preselección
  const inquiryRoomSelect = document.getElementById('inq-room');
  const contactSection = document.getElementById('contacto');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquirySuccess = document.getElementById('inquiry-success');

  document.querySelectorAll('[data-select-room]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const room = btn.getAttribute('data-select-room');
      if (inquiryForm && inquirySuccess) {
        inquiryForm.hidden = false;
        inquirySuccess.hidden = true;
      }
      if (inquiryRoomSelect && room) {
        inquiryRoomSelect.value = room;
        inquiryRoomSelect.classList.remove('field-highlight');
        void inquiryRoomSelect.offsetWidth;
        inquiryRoomSelect.classList.add('field-highlight');
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 6. Formulario de consulta completo
  const inqName = document.getElementById('inq-name');
  const inqContact = document.getElementById('inq-contact');
  const inqCheckIn = document.getElementById('inq-checkin');
  const inqCheckOut = document.getElementById('inq-checkout');
  const inqGuests = document.getElementById('inq-guests');
  const inqNotes = document.getElementById('inq-notes');
  const inquiryError = document.getElementById('inquiry-error');
  const successName = document.getElementById('success-name');
  const successSummary = document.getElementById('success-summary');
  const successWhatsappBtn = document.getElementById('success-whatsapp-btn');
  const resetInquiryBtn = document.getElementById('reset-inquiry-btn');

  if (inqCheckIn && inqCheckOut) {
    inqCheckIn.addEventListener('change', function () {
      if (inqCheckIn.value) {
        inqCheckOut.setAttribute('min', inqCheckIn.value);
      }
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameVal = inqName ? inqName.value.trim() : '';
      const contactVal = inqContact ? inqContact.value.trim() : '';
      const checkInVal = inqCheckIn ? inqCheckIn.value : '';
      const checkOutVal = inqCheckOut ? inqCheckOut.value : '';
      const guestsVal = inqGuests ? inqGuests.value : '2';
      const roomVal = inquiryRoomSelect ? inquiryRoomSelect.value : '';
      const notesVal = inqNotes ? inqNotes.value.trim() : '';

      [inqName, inqContact, inqCheckIn, inqCheckOut].forEach(function (field) {
        if (field) field.removeAttribute('aria-invalid');
      });

      if (!nameVal) {
        if (inqName) {
          inqName.setAttribute('aria-invalid', 'true');
          inqName.focus();
        }
        if (inquiryError) {
          inquiryError.textContent = 'Por favor ingresá tu nombre y apellido.';
          inquiryError.hidden = false;
        }
        return;
      }

      if (!contactVal) {
        if (inqContact) {
          inqContact.setAttribute('aria-invalid', 'true');
          inqContact.focus();
        }
        if (inquiryError) {
          inquiryError.textContent = 'Indicá un teléfono o email para poder responderte.';
          inquiryError.hidden = false;
        }
        return;
      }

      const dateCheck = booking.validateStayDates(checkInVal, checkOutVal, todayISO);
      if (!dateCheck.valid) {
        if (inqCheckOut) inqCheckOut.setAttribute('aria-invalid', 'true');
        if (inquiryError) {
          inquiryError.textContent = dateCheck.error;
          inquiryError.hidden = false;
        }
        return;
      }

      if (inquiryError) inquiryError.hidden = true;

      const inquiryPayload = {
        name: nameVal,
        contact: contactVal,
        checkIn: checkInVal,
        checkOut: checkOutVal,
        guests: guestsVal,
        roomType: roomVal,
        notes: notesVal,
      };

      const messagePreview = booking.buildWhatsAppMessage(inquiryPayload);
      const waUrl = booking.buildWhatsAppUrl(config.whatsappNumber, inquiryPayload);

      if (successName) successName.textContent = nameVal;
      if (successSummary) successSummary.textContent = messagePreview;
      if (successWhatsappBtn) successWhatsappBtn.setAttribute('href', waUrl);

      inquiryForm.hidden = true;
      if (inquirySuccess) inquirySuccess.hidden = false;
    });
  }

  if (resetInquiryBtn && inquiryForm && inquirySuccess) {
    resetInquiryBtn.addEventListener('click', function () {
      inquiryForm.reset();
      inquirySuccess.hidden = true;
      inquiryForm.hidden = false;
      if (inqName) inqName.focus();
    });
  }

  // 7. Reveal progresivo al hacer scroll
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }
})();
