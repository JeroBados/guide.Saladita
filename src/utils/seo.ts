import { SITE, withBase } from './base';
import places from '../data/places.json';
import spots from '../data/surf-spots.json';
import { contentDateModified } from './meta';

const site = `${SITE}${withBase('')}`;

export function buildJsonLd(lang: 'en' | 'es') {
  const pageUrl = lang === 'en' ? site : `${site}/es`;
  const org = {
    '@type': 'Organization',
    // The same node the main site declares, so Google reads one business.
    '@id': `${SITE}/#organization`,
    name: 'Saladita Rentals',
    url: `${SITE}/`,
    logo: `${SITE}/icon.png`,
    sameAs: ['https://g.page/r/CYqtyrmCETElEBM', 'https://www.instagram.com/saladita_rentals/'],
  };

  const destination = {
    '@type': 'TouristDestination',
    '@id': `${pageUrl}#la-saladita`,
    name: 'La Saladita',
    description:
      lang === 'en'
        ? 'A growing surf town in Guerrero, Mexico, with one of the longest left-hand waves in Mexico and an international crowd. About 40 minutes from Zihuatanejo airport (ZIH).'
        : 'Pueblo surfero en crecimiento en Guerrero, México, con una de las izquierdas más largas de México y turismo internacional. A unos 40 minutos del aeropuerto de Zihuatanejo (ZIH).',
    url: pageUrl,
    geo: { '@type': 'GeoCoordinates', latitude: 17.842, longitude: -101.7686 },
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Guerrero, México' },
    includesAttraction: spots.map((s) => ({
      '@type': 'TouristAttraction',
      name: s.name[lang],
      description: `${s.badge[lang]}. ${s.summary[lang]}`,
      url: `${pageUrl}#${s.id}`,
      geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
    })),
  };

  const eats = places
    .filter((p) => ('slots' in p && Array.isArray(p.slots) && p.slots.length > 0) || ('slot' in p && p.slot))
    .map((p) => ({
      '@type': p.id === 'hacienda-cafe' ? 'GroceryStore' : 'FoodEstablishment',
      name: p.name,
      description: p.desc[lang],
      url: `${pageUrl}#${p.id}`,
      address: { '@type': 'PostalAddress', addressLocality: p.id === 'angelinas' ? 'Los Llanos' : 'La Saladita', addressRegion: 'Guerrero', addressCountry: 'MX' },
    }));

  const page = {
    '@type': 'WebPage',
    '@id': pageUrl,
    url: pageUrl,
    inLanguage: lang,
    dateModified: contentDateModified(),
    author: { '@id': org['@id'] },
    publisher: { '@id': org['@id'] },
    about: { '@id': destination['@id'] },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, page, destination, ...eats],
  };
}
