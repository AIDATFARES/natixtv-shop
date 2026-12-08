/**
 * NatixTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'NatixTV',
  shortName: 'NatixTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['NatixTV IPTV', 'Natix TV', 'Natix IPTV', 'Natix TV IPTV', 'natixtv.shop'],
  contentUpdated: '2026-12-08',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.natixtv.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, films and series on the screens you already own.',
  description:
    'NatixTV is a 4K IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, 1 to 3 screens and WhatsApp help around the clock.',
  ogImage: '/og/natixtv-share.png',
  themeColor: '#090c0b',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'NatixTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, which plan would suit my household best?`,
  header: `Hi ${B}, I have a short question before I order.`,
  support: `Hi ${B}, my setup is not working and I could use some help.`,
  help: (topic) => `Hi ${B}, the help article "${topic}" left me with an open question.`,
  installation: (device) => `Hi ${B}, I am setting up the service on my ${device}. Which player do you recommend?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: `Hi ${B}, is a channel I follow part of your line-up?`,
  category: (name) => `Hi ${B}, what exactly do you have in the ${name} section?`,
  freeTrial: `Hi ${B}, I would like to test the service for free first.`,
  reseller: (credits, price) =>
    credits
      ? `Hi ${B}, I am interested in the ${credits}-credit reseller pack (${price}).`
      : `Hi ${B}, how does the reseller programme work?`,
  resellerDemo: `Hi ${B}, can you show me the reseller panel before I buy credits?`,
  footer: `Hi ${B}, I have a question for the team.`,
};
