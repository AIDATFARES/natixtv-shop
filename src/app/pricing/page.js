import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'NatixTV Prices: IPTV Plans from $35 for 3 Months';
const description =
  'NatixTV prices: the best IPTV subscription from $35 for 3 months, with 50,000+ channels and 200,000+ VOD in 4K, 1 to 3 screens, free trial and 5-day refunds.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="NatixTV plans and prices: 3, 6 and 12 months"
        lead="Every NatixTV plan includes the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the TV guide and WhatsApp help around the clock. You only choose how long to subscribe and how many screens play together; the longer the plan, the lower the monthly cost."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Three plans" title="Pick a length, then set the screens" id="all-title">
            Change the screen switch and every card updates its price. Two screens cost 10% less than two single-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Prefer to build your plan step by step?" id="builder-title">
            Choose the screens, then the months. The total, the monthly cost and the WhatsApp message update with every click, and the button sends your exact plan to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Test it for free first" id="inc-title">
              Send the team your device and the channels you cannot miss, and trial access comes back on WhatsApp. No card and no strings. Still deciding? Our [plan guide](/blog/choose-iptv-plan/) explains how to choose.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Message us on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Thinking of reselling?</h3>
                <p>The <Link href="/reseller/">reseller programme</Link> runs on credit packs from {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Need more? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Cannot choose between two plans?"
        text="Tell us who watches and on which screens and we will name the plan that fits. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
