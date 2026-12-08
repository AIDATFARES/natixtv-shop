import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Unsure which plan fits your household?</p>
            <p>Tell us your device and the channels you follow. A person answers on WhatsApp whatever the hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">NatixTV</Link> (also written Natix TV or Natix IPTV) brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the TV, stick, phone or laptop you own. <Link href="/pricing/">Plans begin at $35</Link>, with the <Link href="/support/">support team</Link> a message away at any hour.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} NatixTV. All rights reserved.</p>
          <p>Device, app and channel names are the property of their owners and are used only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
