import './globals.css';
import { SiteFooter, SiteHeader } from './components/site';

export const metadata = {
  title: { default: 'Adedeji Ifedayo Michael — Freelance Software Engineer', template: '%s — Codewithmonk' },
  description: 'Freelance software engineer and founder of Codewithmonk Technologies. I architect and lead custom software builds for businesses, with a focus on C#/.NET, backend systems and applied AI.',
  openGraph: { title: 'Adedeji Ifedayo Michael — Codewithmonk', description: 'Freelance software engineer building platforms for businesses.', type: 'website' },
};

export default function RootLayout({ children }) { return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html>; }
