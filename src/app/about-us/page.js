import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NatixTV: About the Team Behind This 4K IPTV Service';
const description =
  'NatixTV (also written Natix TV or Natix IPTV) is the best IPTV subscription for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD, 24/7 support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything is public', text: 'Prices, setup guides and [policies](/terms-of-service/) are open to read, so you can decide with the full picture.' },
  { icon: 'devices', title: 'Use what you own', text: 'The service plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'A real answer', text: 'Your message goes to a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The team behind NatixTV"
        lead="NatixTV (also written Natix TV, Natix IPTV or NatixTV IPTV) is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/nt-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we provide</h2>
            <p>
              Live channels and a VOD library arrive over your internet connection, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>How to spell the name</h2>
            <p>
              The official spelling is NatixTV, and people also type it Natix TV, Natix IPTV or NatixTV IPTV. Any of them brings you to this site. We keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit, and explain every step in plain language.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="NatixTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What you can count on" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for three home regions</h2>
          <p>
            Our viewers are in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Looking for something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>If you want to resell</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs that get cheaper per credit as they grow.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Come and say hello" text="Message the NatixTV team on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
