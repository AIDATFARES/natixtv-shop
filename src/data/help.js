/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'NatixTV Help: Getting Started, Plan to First Channel',
    metaDescription: 'NatixTV getting started: choose a plan, get your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. Real help on WhatsApp, 24/7.',
    intro: 'Your first day with the service, from picking a plan to the first channel on your screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/), or fill in the [order form](/order/). Both open WhatsApp with your choice already typed, so you only press send.',
          'A team member replies, agrees the price and the payment method with you, and activates your line. Nothing is paid on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'Your details come as one of three types: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players, since groups, the guide and the VOD shelves all load through it. An M3U link works in almost every player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address printed on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'NatixTV plays inside player apps made by other developers, and the best one depends on your screen. The team recommends one for your exact model when you order.',
          'Install it, then open the [guide for your device](/installation/). You can use the same player on several devices; your plan only limits how many play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive, and one stray space after the password is enough to cause an error. The first sync downloads the channel list and the guide, so allow a minute or two.',
          'Once it finishes, star the channels you open every day so they stay at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Running the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access comes back in that same chat, free of charge. Choose a plan only if the picture convinces you. The [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'NatixTV Fixes: Buffering, Login Errors, Empty Guide',
    metaDescription: 'NatixTV troubleshooting: quick fixes for buffering, a refused login, an empty TV guide, a dead channel or a crashing app, with the team on WhatsApp 24/7.',
    intro: 'The fixes we hand out most often. If none of them works, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the screen and the router, and swap Wi-Fi for a network cable if you can. Pause game downloads, cloud backups and any other streams in the house.',
          'Also count your screens: a phone or a spare TV left playing uses one of them. The [lag guide](/blog/fix-iptv-lag/) goes through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Type the details again by hand rather than pasting them. Look for capital letters, a zero where a letter O belongs, and a server address missing its “http://” or its port number.',
          'Still refused? Take a photo of the error and send it from the [contact page](/contact/). The team checks your line and re-sends the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings and run “Refresh EPG” or “Update guide” once.',
          'Some players only fill the guide when you sign in with Xtream Codes. If you are on an M3U link, ask the team whether another login type would suit your app better.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Try two or three other channels first. If they play, the fault belongs to that one channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router, then follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Fire TV Stick a nearly full drive is the most common cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'NatixTV Billing: Renewals, Screens, 5-Day Refunds',
    metaDescription: 'NatixTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewing, adding screens, asking for a refund and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans do not renew by themselves, because this website stores no card details. Message the team before your plan ends, then choose the next length in that chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need another screen? Send your current plan details from the [contact page](/contact/). The team explains how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'A login is meant for your own household. Do not post it online or pass it to people outside your home: shared lines can be stopped, and every extra viewer uses one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
