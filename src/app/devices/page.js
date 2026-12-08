import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NatixTV Devices: Fire TV, Smart TV, Phone & PC IPTV';
const description =
  'NatixTV works on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription for your screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="The screens that play NatixTV"
        lead="NatixTV plays inside player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device, see which app store it uses and open its [setup guide](/installation/). One plan covers them all, and its screen count sets how many play at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Is your device missing? Anything that can run a player which reads Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read how the <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure what to use?"
        text="Tell the [NatixTV team](/contact/) what is plugged into your TV and they will suggest the simplest route. The [login help](/support/getting-started/#login-details) compares the options too."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
