import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = "What data AlgorithmHorizon collects, what it does not, and the choices you have as a reader.";

export const metadata = pageMetadata({ title: "Privacy Policy", description, path: '/privacy-policy/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: "Privacy Policy", description, url: absoluteUrl('/privacy-policy/') },
    breadcrumbs([['Home', '/'], ["Privacy Policy", '/privacy-policy/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Privacy Policy</span></div>
    <header className="article-header"><span className="tag">Your privacy</span><h1>Privacy Policy</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>This policy explains, in plain language, what happens to information when you read AlgorithmHorizon.</p>
      <h2 className="article-h2">What we collect</h2>
      <p>AlgorithmHorizon is a static publication. Reading an article does not require an account, and we do not ask you for personal information to read. Like almost every website, the hosting infrastructure may record standard technical logs — such as the page requested, the time, and your browser type — to operate and secure the service.</p>
      <h2 className="article-h2">Local storage on your device</h2>
      <p>Your browser may store small preferences locally, such as your light or dark theme choice and articles you bookmark. That information stays on your device; it is not transmitted to us.</p>
      <h2 className="article-h2">Cookies and advertising</h2>
      <p>If advertising or analytics services are added in the future, they may use cookies to measure traffic or show relevant ads, and this policy will be updated to describe them before they are used. You can control cookies at any time in your browser settings.</p>
      <h2 className="article-h2">External links</h2>
      <p>Articles link to external sites, including the free tools at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a>. Those sites have their own privacy policies, which govern your use of them.</p>
      <h2 className="article-h2">Your choices</h2>
      <p>You may clear local storage and cookies in your browser at any time, use private browsing, or block scripts; the articles remain readable. We do not sell personal information.</p>
    </div></div>
  </div></main>;
}
