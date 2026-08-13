/* =============================================================
   VoyageAI — Partner & API Configuration
   ─────────────────────────────────────────────────────────────
   HOW TO USE
   • All partner redirect URLs live here. Never hard-code them
     in individual page scripts.
   • When a real API partnership is established, replace the
     affiliate URL with a server-side proxy call.
   • NEVER place real API keys here — this file is public.
     Keys belong in a backend environment variable (.env).
   ============================================================= */

'use strict';

const VoyageConfig = {

  /* ── Site meta ─────────────────────────────────────────── */
  siteName:    'VoyageAI',
  siteTagline: 'Compare & Discover — Book with Trusted Partners',
  supportEmail: 'support@voyageai.in',
  contactPhone: '+91 98765 43210',

  /* ── Redirect copy shown in the partner modal ──────────── */
  redirectNotice: 'You will complete your booking securely on our travel partner\'s website. VoyageAI does not process payments or issue tickets directly.',

  /* ─────────────────────────────────────────────────────────
     PARTNER LINKS
     Replace placeholder hrefs with real affiliate deep-links
     once partnership agreements are signed.
  ───────────────────────────────────────────────────────── */
  partners: {

    flights: {
      name: 'MakeMyTrip',
      logo: '✈',
      /* TODO: Replace with real MMT / Skyscanner affiliate deep-link
         Format: https://www.makemytrip.com/flights/...?affid=VOYAGEAI
         Future: Duffel API (duffel.com) or Amadeus Self-Service (amadeus.com)
                 — keep real API calls server-side, expose only a /api/flights proxy */
      url:  'https://www.makemytrip.com/flights/',
      note: 'Powered by MakeMyTrip',
    },

    hotels: {
      name: 'Booking.com',
      logo: '🏨',
      /* TODO: Replace with Booking.com affiliate link
         Format: https://www.booking.com/searchresults.html?aid=XXXXXXX&ss={destination}
         Future: Expedia Rapid API or Hotelbeds — server-side only */
      url:  'https://www.booking.com/',
      note: 'Powered by Booking.com',
    },

    trains: {
      name: 'IRCTC',
      logo: '🚂',
      /* Trains: always redirect to IRCTC unless VoyageAI becomes
         an authorised IRCTC agent (requires formal agreement).
         TODO: Apply for IRCTC Tourism Agent API when eligible */
      url:  'https://www.irctc.co.in/nget/train-search',
      note: 'Powered by IRCTC — Official Indian Railways portal',
    },

    buses: {
      name: 'redBus',
      logo: '🚌',
      /* TODO: Replace with redBus affiliate / API deep-link
         redBus API requires commercial partnership agreement */
      url:  'https://www.redbus.in/',
      note: 'Powered by redBus',
    },

    cabs: {
      name: 'Ola',
      logo: '🚖',
      /* TODO: Replace with Ola/Uber outstation affiliate link
         Deep-link format: https://olawebsite.com/booking?...
         Alternative: Savaari API for outstation */
      url:  'https://www.olacabs.com/',
      note: 'Powered by Ola',
    },

    cruise: {
      name: 'Royal Caribbean',
      logo: '🚢',
      /* TODO: Replace with cruise affiliate/commercial partner URL
         Options: Viator API, cruise line direct affiliate programs */
      url:  'https://www.royalcaribbean.com/',
      note: 'Powered by Royal Caribbean',
    },

    insurance: {
      name: 'HDFC ERGO',
      logo: '🛡',
      /* TODO: Replace with HDFC ERGO / Bajaj Allianz affiliate link
         Future: InsuranceDekho API or PolicyBazaar embed */
      url:  'https://www.hdfcergo.com/travel-insurance',
      note: 'Powered by HDFC ERGO Travel Insurance',
    },

    visa: {
      name: 'VFS Global',
      logo: '📋',
      /* TODO: Replace with VFS Global / iVisa affiliate URL */
      url:  'https://www.vfsglobal.com/',
      note: 'Powered by VFS Global',
    },

  },

  /* ─────────────────────────────────────────────────────────
     FUTURE API INTEGRATIONS (server-side only)
     ─────────────────────────────────────────────────────────
     All API calls MUST go through a backend proxy.
     Store keys in server .env, never here.

     TODO — Flights:
       Provider : Duffel (duffel.com) or Amadeus Self-Service
       Auth     : OAuth 2.0 client_credentials (server)
       Endpoint : POST /air/offer_requests  (Duffel)
                  GET  /shopping/flight-offers (Amadeus)

     TODO — Hotels:
       Provider : Expedia Rapid API or Hotelbeds
       Auth     : API key + secret (server .env only)
       Endpoint : GET  /properties/availability

     TODO — Exchange Rates:
       Provider : Open Exchange Rates (openexchangerates.org) — paid plan
                  or ExchangeRate-API (exchangerate-api.com)
       Auth     : API key in server .env
       Endpoint : GET /latest.json?app_id=KEY&base=INR
       Note     : current page uses indicative mock rates only

     TODO — Bus search:
       Provider : redBus B2B API (commercial agreement required)

     TODO — Cabs:
       Provider : Savaari API or Ola Corporate (partnership required)
  ───────────────────────────────────────────────────────── */

  /* ── Mock exchange rates (INR base, indicative only) ───── */
  /* Replace with a server-side /api/rates endpoint when ready */
  mockRates: {
    base: 'INR',
    lastUpdated: 'Indicative rates — updated periodically',
    rates: {
      USD: 0.01199, EUR: 0.01111, GBP: 0.00947,
      AED: 0.04404, SGD: 0.01620, THB: 0.41890,
      JPY: 1.82430, AUD: 0.01860, CAD: 0.01630,
      CHF: 0.01080, NZD: 0.02020, MYR: 0.05610,
      HKD: 0.09380, ZAR: 0.22000, BHD: 0.00452,
      KWD: 0.00368, QAR: 0.04367, SAR: 0.04497,
    },
    disclaimer: 'Rates are indicative and may vary at checkout. VoyageAI does not sell foreign currency. Always verify with your bank or authorised forex dealer before transacting.',
  },

};

/* Freeze so no page script can accidentally mutate partner URLs */
Object.freeze(VoyageConfig);
Object.freeze(VoyageConfig.partners);
Object.freeze(VoyageConfig.mockRates);
Object.freeze(VoyageConfig.mockRates.rates);
