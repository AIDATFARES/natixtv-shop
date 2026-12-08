export const faqCategories = [
  {
    id: 'basics',
    title: 'About NatixTV',
    items: [
      { q: 'What is NatixTV?', a: 'NatixTV is an IPTV subscription: live television and on-demand films and series delivered over your own internet connection, with no dish and no cable box. You install a player app on a TV, stick, phone or computer, enter one login and the channels load. Each common screen has its own [setup guide](/installation/).' },
      { q: 'Is it written NatixTV, Natix TV or Natix IPTV?', a: 'All of them mean this service. The official spelling is NatixTV, and people also search for Natix TV, Natix IPTV, NatixTV IPTV or Natix TV IPTV (the website address is natixtv.shop). Any of those searches should bring you here.' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD with a TV guide. The [channels page](/channels/) explains how the line-up is laid out.' },
      { q: 'Do I still need a satellite dish or a cable box?', a: 'No. Everything travels over your internet line. All you need is a [supported screen](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture at home before paying anything.' },
      { q: 'Which countries is it made for?', a: 'The service is built for homes in the USA, Canada and Europe, and the line-up holds channels from around the world. Living elsewhere? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can pick 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total next to its price per month.' },
      { q: 'What is a screen?', a: 'One screen is one device playing at a given moment. You can install the player on as many devices as you wish; the plan decides how many may play together.' },
      { q: 'Is a 2-screen plan cheaper than two 1-screen plans?', a: 'Yes. It costs 10% less than two single-screen plans of the same length, which suits two people sharing a home.' },
      { q: 'Can I add a screen or extend later?', a: 'In most cases, yes. [Write to the team](/contact/) with your plan details and they will tell you how to add a screen or renew.' },
      { q: 'Will my card be charged again without me knowing?', a: 'No. This website stores no card details, so nothing renews automatically. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch it on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I use?', a: 'It depends on your screen. When you order, the team names a player that fits your exact model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Does it work outside my home?', a: 'Yes. The login works on any internet connection, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How is the login delivered?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is the setup complicated?', a: 'Not really. You install a player, type in the details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes, the EPG is part of every plan and shows up in players that support it. If it looks empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault prevents you from watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Count on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [lag guide](/blog/fix-iptv-lag/) walks through every check.' },
      { q: 'One channel refuses to start. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'All day and all night. Real people reply to WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the free trial cost anything?', a: 'No. The trial needs no card, and the team sends your test access in WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you actually watch, the TV guide, and how the picture looks on your own device and connection. Put your must-have channels in the form, and read the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you liked it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address from the sticker under the box once the team replies.' },
];

export const resellerFaq = [
  { q: 'What is a credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get access to the panel?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The NatixTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
