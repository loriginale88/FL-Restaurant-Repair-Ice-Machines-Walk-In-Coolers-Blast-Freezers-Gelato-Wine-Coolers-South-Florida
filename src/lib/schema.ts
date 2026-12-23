import { business } from '../data/business';
import { cities, counties } from '../data/cities';
import { services } from '../data/services';
import { absolute } from './url';

type Site = URL | undefined;

export const businessId = (site: Site) => absolute('/#business', site);

const areaServed = () => [
  ...counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, Florida` })),
  ...cities.map((c) => ({ '@type': 'City', name: `${c.name}, Florida` })),
];

export function websiteSchema(site: Site) {
  return {
    '@type': 'WebSite',
    '@id': absolute('/#website', site),
    url: absolute('/', site),
    name: business.name,
    inLanguage: 'en-US',
    publisher: { '@id': businessId(site) },
  };
}

export function businessSchema(site: Site) {
  return {
    '@type': 'HVACBusiness',
    '@id': businessId(site),
    name: business.name,
    description: business.description,
    url: absolute('/', site),
    telephone: business.phoneSchema,
    email: business.email,
    logo: absolute('/logo.png', site),
    knowsLanguage: ['en', 'es'],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: 'EPA Section 608 Certification, Types I, II and III',
      recognizedBy: { '@type': 'GovernmentOrganization', name: 'U.S. Environmental Protection Agency' },
    },
    slogan: 'Sales, Parts, Service',
    image: absolute('/og.jpg', site),
    address: { '@type': 'PostalAddress', addressRegion: 'FL', addressCountry: 'US' },
    areaServed: areaServed(),
    // 24/7 emergency service (owner-confirmed): a technician answers around the clock.
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: business.phoneSchema,
      email: business.email,
      areaServed: 'US-FL',
      availableLanguage: [...business.languages],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Commercial kitchen equipment and refrigeration repair',
      itemListElement: [
        ...services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            url: absolute(`/services/${s.slug}/`, site),
          },
        })),
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial wine cooler sales and installation',
            url: absolute('/wine-coolers/', site),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Real-time commercial refrigeration monitoring',
            url: absolute('/equipment-monitoring/', site),
          },
        },
        ...['Quarterly', 'Monthly'].map((plan) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `${plan} preventive maintenance plan`,
            url: absolute('/services/preventive-maintenance/#plans', site),
          },
        })),
      ],
    },
  };
}

export function serviceSchema(site: Site, s: (typeof services)[number]) {
  return {
    '@type': 'Service',
    '@id': absolute(`/services/${s.slug}/#service`, site),
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: absolute(`/services/${s.slug}/`, site),
    provider: { '@id': businessId(site) },
    areaServed: areaServed(),
  };
}

/** A sales-and-installation service page (no brand names or prices in the markup). */
export function salesServiceSchema(site: Site, p: { path: string; name: string; serviceType: string; description: string }) {
  return {
    '@type': 'Service',
    '@id': absolute(`${p.path}#service`, site),
    name: p.name,
    serviceType: p.serviceType,
    description: p.description,
    url: absolute(p.path, site),
    provider: { '@id': businessId(site) },
    areaServed: areaServed(),
  };
}

export function breadcrumbSchema(site: Site, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path, site),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(site: Site, a: { path: string; headline: string; description: string }) {
  return {
    '@type': 'Article',
    '@id': absolute(`${a.path}#article`, site),
    headline: a.headline,
    description: a.description,
    url: absolute(a.path, site),
    inLanguage: 'en-US',
    author: { '@id': businessId(site) },
    publisher: { '@id': businessId(site) },
    mainEntityOfPage: absolute(a.path, site),
  };
}
