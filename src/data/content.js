/** Marketing content blocks. Every claim here must stay accurate for NatixTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Weekend fixtures, midweek cup nights and international windows, each with its kick-off time shown in the guide well ahead.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'The league networks plus a separate channel for many individual games, so one fixture is easy to spot on a busy night.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Race weekends and fight nights', text: 'Formula 1 feeds, boxing cards and MMA events sit in their own groups, easy to find on the days they run.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library that keeps growing', text: 'New releases next to old favourites, drawn from 200,000+ VOD titles, each with a poster, a score and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets split into seasons', text: 'Every series is divided into seasons and episodes, so you can start at episode one or pick up where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K corner', text: 'Ultra HD channels and titles are grouped together, with Full HD versions beside them for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Home and international news channels run all day, from the first bulletin of the morning to late-night developments.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and their local stations', text: 'Big US networks with regional stations listed by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Cooking, travel and music', text: 'Documentary, food, reality and music channels for the evenings when there is no game to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ networks have their own groups, and most player apps let you lock the grown-up sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for everyone on the sofa', text: 'Animated features and family titles on demand, ready for a rainy Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice opens as a ready-made message. When payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your screen](/installation/), type in the login and the channel list loads. A person is on WhatsApp if any step sticks.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'nt-01': [1920, 951], 'nt-02': [1920, 952], 'nt-03': [1920, 946], 'nt-04': [1920, 918], 'nt-05': [1920, 946],
  'nt-06': [1920, 952], 'nt-07': [1920, 951], 'nt-08': [1920, 971], 'nt-09': [1920, 947], 'nt-10': [1920, 968],
  'nt-11': [1920, 951], 'nt-12': [1920, 946],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'max-espn', tag: 'American football', image: S('nt-01'), title: 'A Monday-night game from the sports list', text: 'A sports network group on the left, the guide entries for tonight’s games, and a college football match playing in the preview.' },
  { id: 'netflix-4k', tag: '4K series', image: S('nt-02'), title: 'A shelf of 4K streaming-service series', text: 'A poster wall from an Ultra HD series category, with the category list running down the left side.' },
  { id: 'sky-sports', tag: 'Sports TV', image: S('nt-03'), title: 'Numbered sports channels with a studio show', text: 'A premium sports package listed channel by channel, and a studio discussion on air in the preview window.' },
  { id: 'hbo-originals', tag: 'Premium', image: S('nt-04'), title: 'Premium drama originals', text: 'A group of premium originals beside a dark period drama playing in the player.' },
  { id: 'mlb-package', tag: 'Baseball', image: S('nt-05'), title: 'Baseball, one entry per game', text: 'A baseball package where each fixture has its own channel, with a batter at the plate on screen.' },
  { id: 'euro-replays', tag: 'Football', image: S('nt-06'), title: 'Club football replays', text: 'A replay group with a night match in progress and the list of replay channels on the left.' },
  { id: 'anime-wall', tag: 'Anime', image: S('nt-07'), title: 'The anime section', text: 'A wall of anime posters, long-running favourites mixed with recent seasons.' },
  { id: 'cbs-stations', tag: 'Local TV', image: S('nt-08'), title: 'A network’s stations from many cities', text: 'Regional stations of one network, a local feature in the preview and the schedule bar under the picture.' },
  { id: 'uk-general', tag: 'News', image: S('nt-09'), title: 'General entertainment and news', text: 'A group of general UK channels, with a news bulletin showing in the preview next to the channel names.' },
  { id: 'tsn-hockey', tag: 'Hockey', image: S('nt-10'), title: 'Ice hockey with the timeline below', text: 'A live game in the player, a Canadian sports group beside it and the programme timeline across the bottom.' },
  { id: 'disney-shelf', tag: 'Family', image: S('nt-11'), title: 'Animation and family series', text: 'Poster tiles for a family series group, newest first, with the year and a score under each one.' },
  { id: 'f1-group', tag: 'Motorsport', image: S('nt-12'), title: 'Formula 1 and Moto GP channels', text: 'A motorsport group with several race feeds listed and a paddock interview on air.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K wherever it exists', text: 'Lots of channels and titles stream in 4K and the rest in Full HD. The result also depends on your TV and on [your internet speed](/blog/fix-iptv-lag/).' },
  { icon: 'epg', title: 'A programme guide you can use', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported players, so the evening’s schedule is one scroll away.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Put a player app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) explains which one your app wants.' },
  { icon: 'grid', title: 'A line-up that is easy to browse', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [channel list](/channels/) never feels like a wall.' },
  { icon: 'screens', title: 'A screen count you control', text: 'Install the player on as many devices as you like. [Your plan](/pricing/) sets how many can play at the same moment.' },
  { icon: 'chat', title: 'Real people on the line', text: 'Message the [support team](/support/) at any hour and someone looks at your actual setup instead of pasting a script.' },
  { icon: 'gift', title: 'Try before you decide', text: 'Request a [free trial](/free-trial/) and see the picture on your own TV and your own connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Watch NatixTV on your own screen through a [free trial](/free-trial/) before any payment.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan card](/pricing/) shows the total, the length and the screens. No lock-in and nothing added afterwards.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) protects you for 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Meant for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
