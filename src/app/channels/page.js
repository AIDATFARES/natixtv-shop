import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NatixTV Channels: 50,000+ Live TV & 200,000+ VOD';
const description =
  'NatixTV channels: the best IPTV subscription for sport, news, kids and world TV, with 50,000+ channels and 200,000+ VOD movies & series in 4K.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & VOD"
        title="NatixTV channels: 50,000+ live channels and 200,000+ VOD titles"
        lead="NatixTV sorts its channels by type and country, so live sport, news, children’s TV and world packages are quick to reach. All of it comes with every [plan](/pricing/), in 4K or Full HD, with the programme guide included."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="The channel list as a player shows it" id="gallery-title">
            Each capture below comes from a player app signed in to the service: live games beside the guide, networks and local stations, premium drama and VOD shelves. Slide the strip sideways and open any image full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own TV?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check first that your <Link href="/devices/">device</Link> is supported.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five areas behind a single login" id="groups-title">
            Channel names and packages change over time, so instead of a list that goes out of date, this is how the line-up is organised. Looking for one particular channel? [Ask us](/contact/) or search for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/sections/nt-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What you will see on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K and the rest in Full HD. Your connection and TV set the limit, as the <Link href="/blog/fix-iptv-lag/">lag guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide that fills in.</strong> What is on now and next for each channel, in players that support EPG. Grid empty? Try this <Link href="/support/troubleshooting/#blank-guide">quick fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Is your favourite channel on the list?"
        text="Ask before you buy, or see for yourself in a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'Choose a NatixTV plan' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
