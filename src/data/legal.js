import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“NatixTV”, “we”, “us”)` : 'NatixTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'NatixTV Terms of Service: Orders, Screens & Use',
    metaDescription: 'NatixTV terms of service in plain words: how an order is confirmed, what a screen means, household use, refunds and support, before you subscribe.',
    description: 'The rules that apply to this website and to every NatixTV plan you buy.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms apply to everyone who uses ${domain} and to every subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service you receive', p: ['NatixTV gives you access to an internet television service. After your order is confirmed we send login details, which you enter into a compatible player app built by another company. We do not make or control those apps.', 'The channel and VOD line-up changes over time. If one channel matters to you, ask the [team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['Orders are placed by writing to us on WhatsApp, either directly or via the [pricing page](/pricing/) and the [order form](/order/), which only prepare the message. This website itself does not take payments.', facts.paymentMethods.length ? `Accepted methods: ${facts.paymentMethods.join(', ')}.` : 'When you order, the team tells you in the chat which payment methods are open to you.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play at the same time. The player can be installed on more devices than that, but no more than the allowed number can stream together.', 'A login is for your own household. Passing it to people outside your home, reselling it or publishing it is not allowed, and lines used like that may be suspended. Resale is only possible through the official [reseller programme](/reseller/).'] },
      { h: '5. Fair use', p: ['Do not use the service for unlawful purposes, interfere with how it runs, record or redistribute streams, or work around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim for a stable service, but what you experience also depends on your internet connection, your device and third-party apps outside our control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. The way to report a concern is described in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Limits of liability', p: ['To the extent the law permits, NatixTV is not liable for indirect or consequential losses resulting from use of the service. Your statutory consumer rights are not affected.'] },
      { h: '10. Updating these terms', p: ['We may update these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Applicable law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Applicable law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Getting in touch', p: [`For questions about these terms, message us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'NatixTV Privacy Policy: Data We Keep and Why',
    metaDescription: 'NatixTV privacy policy: no accounts, no tracking cookies, forms that only open WhatsApp, the little subscription data we hold and how to use your rights.',
    description: 'What this website and the NatixTV team collect, the reason for it, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} treats personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not save what you type in its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data, such as your IP address, browser type and the pages requested, in order to deliver the site safely.'] },
      { h: '3. Cookies and browser storage', p: ['We use no advertising or analytics cookies. The site keeps a single session flag in your browser so that the WhatsApp tip stays closed after you dismiss it. If this changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you message us on WhatsApp we can see your number, your profile name and what you write. We use this to reply, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept while they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is shared only with providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Changes', p: ['This policy may change. The “last updated” date shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'NatixTV Refund Policy: 5-Day Fault Window',
    metaDescription: 'NatixTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Steps and conditions explained.',
    description: 'When a NatixTV plan can be refunded and how to ask for it.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you can request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [lag](/blog/fix-iptv-lag/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money is returned', p: ['Approved refunds go back through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy affects the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'NatixTV DMCA & Copyright Notice Policy',
    metaDescription: 'NatixTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with NatixTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['NatixTV respects content owners and expects customers to do the same. We read every copyright notice and act on valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described well enough for us to locate it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not mean they endorse us.'] },
    ],
  },
};
