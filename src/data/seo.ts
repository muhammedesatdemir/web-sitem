import { ui, contact, type Lang } from '../i18n/ui';
import { skills } from './profile';

const SITE = 'https://muhammedesatdemir.com';
export const PERSON_ID = `${SITE}/#person`;

export const personLd = (lang: Lang) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Muhammed Esat Demir',
  url: `${SITE}/`,
  jobTitle: ui[lang].role,
  description: ui[lang].home.description,
  email: `mailto:${contact.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: lang === 'tr' ? 'İstinye Üniversitesi' : 'Istinye University' },
  knowsLanguage: ['tr', 'en', 'de'],
  knowsAbout: skills.slice(0, 5).flatMap((s) => s.items.split(', ')),
  brand: { '@type': 'Brand', name: 'Demrivo', url: contact.play },
  sameAs: [contact.linkedin, contact.github, contact.play],
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'Turkish Patent Application', value: '2026/001506' },
    { '@type': 'PropertyValue', propertyID: 'IEEE Xplore', value: '11727897' },
  ],
});

export const breadcrumbLd = (items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

export const paperLd = {
  '@type': 'ScholarlyArticle',
  name: 'Leakage-Aware and Explainable Sentiment Analysis of Turkish Hotel Reviews Using Transformer Models',
  url: 'https://ieeexplore.ieee.org/document/11727897',
  author: { '@id': PERSON_ID },
};
