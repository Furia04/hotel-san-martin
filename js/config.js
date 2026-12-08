(function (root, factory) {
  const config = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  }
  if (root) {
    root.HotelSanMartin = root.HotelSanMartin || {};
    root.HotelSanMartin.config = config;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  return {
    name: 'Hotel San Martín',
    location: 'San José de Jáchal, San Juan',
    address: 'Juan de Echegaray 387, San José de Jáchal, San Juan, Argentina',
    phoneDisplay: '02647-420431',
    phoneHref: 'tel:+542647420431',
    whatsappDisplay: '+54 9 264 447-5444',
    whatsappNumber: '5492644475444',
    bookingUrl:
      'https://www.booking.com/searchresults.es-ar.html?ss=Hotel+San+Martin+San+Jose+de+Jachal+San+Juan',
    mapsUrl:
      'https://www.google.com/maps/place/hotel+san+martin+jachal+san+juan/data=!4m2!3m1!1s0x968367b0a1b5a37b:0x9e060f4fbfe632b4',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Hotel+San+Martin,+Juan+de+Echegaray+387,+San+Jose+de+Jachal,+San+Juan&output=embed',
    checkInTime: '14:00 hs',
    checkOutTime: '10:00 hs',
    breakfastHours: '07:30 a 10:00 hs',
    wifi: {
      network: 'HotelSanMartin_Huespedes',
      password: 'Jachal2026',
    },
    reviewUrl:
      'https://www.google.com/maps/place/hotel+san+martin+jachal+san+juan/data=!4m2!3m1!1s0x968367b0a1b5a37b:0x9e060f4fbfe632b4',
    tourismPortalUrl: 'https://www.sanjuan.tur.ar/',
  };
});
