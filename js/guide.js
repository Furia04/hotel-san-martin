(function () {
  const ns = window.HotelSanMartin || {};
  const config = ns.config;
  const booking = ns.booking;

  if (!config || !booking) return;

  // 1. Año actual y enlaces directos
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const defaultWaUrl = booking.buildWhatsAppUrl(config.whatsappNumber, {});
  document.querySelectorAll('[data-whatsapp-direct]').forEach(function (link) {
    link.setAttribute('href', defaultWaUrl);
  });

  // 2. Poblar datos editables desde config.js
  const wifiNetworkEl = document.getElementById('wifi-network');
  const wifiPasswordEl = document.getElementById('wifi-password');
  if (config.wifi) {
    if (wifiNetworkEl) wifiNetworkEl.textContent = config.wifi.network;
    if (wifiPasswordEl) wifiPasswordEl.textContent = config.wifi.password;
  }

  const breakfastStrip = document.getElementById('guide-breakfast-strip');
  const breakfastHours = document.getElementById('guide-breakfast-hours');
  if (config.breakfastHours) {
    if (breakfastStrip) breakfastStrip.textContent = config.breakfastHours;
    if (breakfastHours) breakfastHours.textContent = config.breakfastHours;
  }

  const addressEl = document.getElementById('guide-address-text');
  if (addressEl && config.address) {
    addressEl.textContent = config.address;
  }

  const reviewBtn = document.getElementById('guide-review-btn');
  if (reviewBtn && config.reviewUrl) {
    reviewBtn.setAttribute('href', config.reviewUrl);
  }

  // 3. Helper de copiado al portapapeles con fallback para file://
  function copyTextToClipboard(text, button, successLabel) {
    const originalLabel = button.textContent;

    function showSuccess() {
      button.textContent = successLabel;
      window.setTimeout(function () {
        button.textContent = originalLabel;
      }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(showSuccess)
        .catch(function () {
          fallbackCopy(text);
          showSuccess();
        });
    } else {
      fallbackCopy(text);
      showSuccess();
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (_) {
      // Silencioso si el navegador restringe execCommand
    }
    document.body.removeChild(textarea);
  }

  // 4. Botón Copiar clave Wi-Fi
  const copyWifiBtn = document.getElementById('copy-wifi-btn');
  if (copyWifiBtn && config.wifi) {
    copyWifiBtn.addEventListener('click', function () {
      copyTextToClipboard(config.wifi.password, copyWifiBtn, '¡Clave copiada!');
    });
  }

  // 5. Botón Copiar dirección
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn && config.address) {
    copyAddressBtn.addEventListener('click', function () {
      copyTextToClipboard(config.address, copyAddressBtn, '¡Dirección copiada!');
    });
  }

  // 6. Compartir guía por WhatsApp y copiar enlace para recepción
  const currentGuideUrl =
    window.location.protocol === 'file:'
      ? 'https://furia04.github.io/hotel-san-martin/guia.html'
      : window.location.href.split('#')[0];

  const shareWaBtn = document.getElementById('share-guide-wa-btn');
  if (shareWaBtn) {
    shareWaBtn.setAttribute(
      'href',
      booking.buildGuideShareUrl(currentGuideUrl, config.name)
    );
  }

  const copyGuideLinkBtn = document.getElementById('copy-guide-link-btn');
  if (copyGuideLinkBtn) {
    copyGuideLinkBtn.addEventListener('click', function () {
      copyTextToClipboard(currentGuideUrl, copyGuideLinkBtn, '¡Enlace copiado!');
    });
  }
})();
