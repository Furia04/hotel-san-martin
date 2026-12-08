(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HotelSanMartin = root.HotelSanMartin || {};
    root.HotelSanMartin.booking = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function getTodayISO(date) {
    const d = date ? new Date(date) : new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatDateAR(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return '';
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
    if (!match) return isoDate;
    return `${match[3]}/${match[2]}/${match[1]}`;
  }

  function validateStayDates(checkIn, checkOut, todayISO) {
    const start = (checkIn || '').trim();
    const end = (checkOut || '').trim();
    const today = todayISO || getTodayISO();

    if (!start && !end) {
      return { valid: true };
    }

    if (start && !end) {
      return {
        valid: false,
        error: 'Indicá también la fecha de salida para verificar disponibilidad.',
      };
    }

    if (!start && end) {
      return {
        valid: false,
        error: 'Indicá la fecha de entrada antes de elegir la salida.',
      };
    }

    if (start < today) {
      return {
        valid: false,
        error: 'La fecha de entrada no puede ser anterior a hoy.',
      };
    }

    if (end <= start) {
      return {
        valid: false,
        error: 'La fecha de salida debe ser posterior a la fecha de entrada.',
      };
    }

    return { valid: true };
  }

  function buildWhatsAppMessage(inquiry) {
    const data = inquiry || {};
    const lines = ['Hola Hotel San Martín, quisiera consultar disponibilidad:'];

    if (data.name && data.name.trim()) {
      lines.push(`• Nombre: ${data.name.trim()}`);
    }
    if (data.contact && data.contact.trim()) {
      lines.push(`• Contacto: ${data.contact.trim()}`);
    }
    if (data.roomType && data.roomType.trim()) {
      lines.push(`• Habitación: ${data.roomType.trim()}`);
    }
    if (data.checkIn && data.checkOut) {
      lines.push(
        `• Estadía: del ${formatDateAR(data.checkIn)} al ${formatDateAR(data.checkOut)}`
      );
    }
    if (data.guests) {
      const count = String(data.guests).trim();
      const label = count === '1' ? '1 huésped' : `${count} huéspedes`;
      lines.push(`• Huéspedes: ${label}`);
    }
    if (data.notes && data.notes.trim()) {
      lines.push(`• Comentarios: ${data.notes.trim()}`);
    }

    if (lines.length === 1) {
      return 'Hola Hotel San Martín, quisiera consultar disponibilidad y tarifas en San José de Jáchal.';
    }

    lines.push('¡Muchas gracias!');
    return lines.join('\n');
  }

  function buildWhatsAppUrl(phone, inquiry) {
    const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
    const message = buildWhatsAppMessage(inquiry);
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  function buildBookingUrl(baseUrl, options) {
    const opts = options || {};
    const url = new URL(baseUrl);
    if (opts.checkIn && opts.checkOut) {
      url.searchParams.set('checkin', opts.checkIn);
      url.searchParams.set('checkout', opts.checkOut);
    }
    if (opts.guests) {
      const numericGuests = parseInt(String(opts.guests), 10);
      if (!Number.isNaN(numericGuests) && numericGuests > 0) {
        url.searchParams.set('group_adults', String(numericGuests));
      }
    }
    return url.toString();
  }

  function buildGuideShareMessage(guideUrl, hotelName) {
    const name = (hotelName || 'Hotel San Martín').trim();
    const lines = [
      `¡Hola! Te damos la bienvenida a ${name}.`,
      'Te compartimos nuestra Guía Digital del Huésped para que tengas siempre a mano el Wi-Fi, horarios de desayuno, recomendaciones de Jáchal, emergencias y datos de check-out:',
    ];
    if (guideUrl && String(guideUrl).trim()) {
      lines.push(String(guideUrl).trim());
    }
    lines.push('Cualquier consulta, estamos en recepción las 24 hs.');
    return lines.join('\n\n');
  }

  function buildGuideShareUrl(guideUrl, hotelName) {
    const message = buildGuideShareMessage(guideUrl, hotelName);
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }

  return {
    getTodayISO,
    formatDateAR,
    validateStayDates,
    buildWhatsAppMessage,
    buildWhatsAppUrl,
    buildBookingUrl,
    buildGuideShareMessage,
    buildGuideShareUrl,
  };
});
