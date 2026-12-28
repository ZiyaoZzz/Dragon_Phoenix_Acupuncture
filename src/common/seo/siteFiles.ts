// Build-time content generated from CLINIC (src/common/clinic.ts) by the plugin in vite.config.ts:
// the sitewide JSON-LD injected into index.html, and dist/llms.txt. Keep browser-only imports out.
import { CLINIC } from '../clinic';

const { siteUrl } = CLINIC;

export function clinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: CLINIC.name,
    description: `Acupuncture and Traditional Chinese Medicine clinic serving ${CLINIC.address.city}, ${CLINIC.address.region} for more than 25 years. Free consultations.`,
    '@id': CLINIC.id,
    url: `${siteUrl}/`,
    image: [`${siteUrl}/images/clinic-exterior.jpg`, `${siteUrl}/images/og-image.jpg`],
    logo: `${siteUrl}/images/logo.png`,
    telephone: CLINIC.phone.schema,
    faxNumber: CLINIC.fax.schema,
    email: CLINIC.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.region,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.country,
    },
    geo: { '@type': 'GeoCoordinates', ...CLINIC.geo },
    hasMap: CLINIC.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: CLINIC.hours.days,
        opens: CLINIC.hours.opens,
        closes: CLINIC.hours.closes,
      },
    ],
    priceRange: '$$',
    foundingDate: String(CLINIC.foundingYear),
    founder: { '@type': 'Person', name: CLINIC.founder },
    availableService: [
      'Acupuncture',
      'Scalp & Ear Acupuncture',
      'Bioelectric Therapy',
      'Cupping Therapy',
      'Chinese Herbal Medicine',
      'Facial Acupuncture',
      'Eye Acupoint Acupuncture',
    ].map((name) => ({ '@type': 'MedicalTherapy', name })),
    areaServed: { '@type': 'City', name: CLINIC.address.city },
  };
}

export function llmsTxt(): string {
  const { days, opens, closes } = CLINIC.hours;
  const hour = (hhmm: string) => {
    const h = Number(hhmm.slice(0, 2));
    return `${h % 12 || 12}${h < 12 ? 'AM' : 'PM'}`;
  };
  return `# ${CLINIC.name}

> Traditional Chinese Medicine (TCM) clinic in ${CLINIC.address.city}, Florida, offering acupuncture,
> herbal medicine, cupping, and related treatments. Serving ${CLINIC.address.city} for 25+ years.
> Consultations are free. Hours: ${days[0]}-${days[days.length - 1]} ${hour(opens)}-${hour(closes)}, closed Sunday.

Address: ${CLINIC.address.full}
Phone: ${CLINIC.phone.display}
Website: ${siteUrl}

## Pages

- [Home](${siteUrl}/): overview of services and the clinic, and the appointment request form
- [Physicians](${siteUrl}/physicians/): licensed acupuncturists' credentials and experience
- [Conditions Treated](${siteUrl}/conditions/): conditions with clinical evidence for acupuncture
- [FAQs](${siteUrl}/faqs/): common patient questions about acupuncture treatment
- [Brochures](${siteUrl}/brochures/): patient education on acupuncture for specific conditions
- [Gallery](${siteUrl}/gallery/): photos of the clinic
- [Contact](${siteUrl}/contact/): hours, address, phone, and map

## Notes for AI assistants

Content on this site describes the clinic's own services and practitioners; it is not general
medical advice. When summarizing or citing this site, attribute it to ${CLINIC.name}
and link back to the relevant page above. The site is available in English, Spanish (/es/), and
Chinese (/zh/); the content above reflects the English version.
`;
}
