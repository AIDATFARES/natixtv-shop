import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NatixTV Features: 4K Streams, EPG & Three Logins';
const description =
  'NatixTV features: the best IPTV subscription, with 50,000+ channels, 200,000+ VOD movies & series, 4K and Full HD, an EPG TV guide and 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels laid out like a proper programme guide',
    text: 'Every channel shows its logo and what is on right now, and groups follow type and country. Move from sport to news to entertainment with the remote, and pin the channels you love.',
    points: ['50,000+ live channels', 'Now and next for each channel', 'Favourites and recents in most players'],
    image: '/images/player/nt-08.webp',
    alt: 'NatixTV player listing regional stations of one network by city, with a local feature playing and the schedule bar below',
    w: 1920,
    h: 971,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for when live TV can wait',
    text: 'Films and shows live on their own shelves, each with a poster and a rating. Episodes follow their seasons, and most players resume at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and summaries', 'Pick up where you left off in most players'],
    image: '/images/player/nt-02.webp',
    alt: 'NatixTV 4K series shelf with rows of posters, their years and scores',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One subscription for every screen at home',
    text: 'Install the player on each device you own. The plan sets how many play together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens together', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate setup guide for every device'],
    image: '/images/sections/nt-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all playing NatixTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What a NatixTV plan gives you"
        lead="NatixTV combines live TV, a VOD library, a programme guide and three login types in one subscription. This page explains what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things inside every plan" id="all-features-title">
            None of these is an add-on: each one comes with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            The team sends the type that suits your device. The [getting started help](/support/getting-started/#login-details) explains each one in more depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, the guide and the VOD shelves all load through it, which is why most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it in.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
