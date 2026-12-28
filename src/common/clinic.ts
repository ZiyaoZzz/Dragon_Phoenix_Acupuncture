// The clinic's contact details, in one place. Used by components directly (CLINIC.phone.href, ...),
// by every translation string as {{phone}}, {{fax}}, {{email}}, {{address}} (see src/i18n/index.ts),
// and at build time for the sitewide JSON-LD in index.html and for llms.txt (see vite.config.ts).
//
// Opening hours: `hours` below feeds the structured data. The human-readable wording of the hours
// is language-specific, so it lives in the translation files — if the hours change, also update:
// header.contact.hours/closed, footer.hours.schedule, contact.info.hoursWeek/hoursSun,
// homeHero.hours, hoursSection.*, and seo.contact.description (all three languages).
// Keep this file free of browser-only imports: vite.config.ts imports it.

const SITE_URL = 'https://dragonphoenixacupuncture.com';

export const CLINIC = {
  name: 'Dragon Phoenix Acupuncture',
  siteUrl: SITE_URL,
  /** JSON-LD @id of the clinic, so page-level structured data can point at the sitewide entity. */
  id: SITE_URL,
  foundingYear: 2000,
  founder: 'Xiu Feng Searcy',
  phone: { display: '(407) 932-4818', href: 'tel:+14079324818', schema: '+1-407-932-4818' },
  fax: { display: '(407) 932-2888', schema: '+1-407-932-2888' },
  email: 'dragonphoenix40@netscape.net',
  address: {
    street: '2579 Oak Street',
    city: 'Kissimmee',
    region: 'FL',
    postalCode: '34744',
    country: 'US',
    /** "2579 Oak Street, Kissimmee, FL 34744" */
    full: '2579 Oak Street, Kissimmee, FL 34744',
    /** "Kissimmee, FL 34744" */
    cityLine: 'Kissimmee, FL 34744',
  },
  geo: { latitude: 28.2729154, longitude: -81.3390036 },
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '17:00',
  },
  mapUrl: 'https://maps.app.goo.gl/Ga5r1nwyWbH2PsfE6',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14055.353746469302!2d-81.3390036!3d28.2729154!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xed674992cf3991ee!2sDragon%20Phoenix%20Acupuncture!5e0!3m2!1sen!2sin!4v1596731702074!5m2!1sen!2sin',
  /** Formspree form that emails submissions to the clinic (appointment requests and contact-page messages). */
  formEndpoint: 'https://formspree.io/f/mkgranjq',
  reviewsUrl:
    'https://www.google.com/search?q=dragon+phoenix+acupuncture+reviews#lrd=0x88dd8f626219351d:0xed674992cf3991ee,1,,,',
} as const;

/** Values every translation string can use as {{name}}. */
export const CLINIC_TRANSLATION_VARIABLES = {
  phone: CLINIC.phone.display,
  fax: CLINIC.fax.display,
  email: CLINIC.email,
  address: CLINIC.address.full,
};
