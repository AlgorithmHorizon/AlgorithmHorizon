import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = "The terms that govern reading and reusing AlgorithmHorizon articles.";

export const metadata = pageMetadata({ title: "Terms of Use", description, path: '/terms/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: "Terms of Use", description, url: absoluteUrl('/terms/') },
    breadcrumbs([['Home', '/'], ["Terms of Use", '/terms/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Terms of Use</span></div>
    <header className="article-header"><span className="tag">The rules of the road</span><h1>Terms of Use</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>By reading AlgorithmHorizon you agree to these terms. They are written to be understood, not to hide anything.</p>
      <h2 className="article-h2">Content</h2>
      <p>Articles, artwork and site design are the property of AlgorithmHorizon unless stated otherwise. You may read, link to and quote short excerpts with attribution and a link back to the original article. Republishing full articles, or presenting our work as your own, requires written permission.</p>
      <h2 className="article-h2">Code examples</h2>
      <p>Short code examples inside articles may be reused in your own projects. They are teaching examples, provided without warranty; test anything before relying on it in production.</p>
      <h2 className="article-h2">Accuracy</h2>
      <p>We work hard to be accurate and we correct verified errors, but technology changes and no publication is infallible. Articles are educational information, not professional advice for your specific situation.</p>
      <h2 className="article-h2">External tools and links</h2>
      <p>Tools linked from articles, including those at <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a>, are provided under their own terms. We are not responsible for external sites we do not operate.</p>
      <h2 className="article-h2">Acceptable use</h2>
      <p>Do not attempt to disrupt the site, scrape it in a way that degrades service for others, or misuse it unlawfully. We may update these terms; continued use after an update means you accept the revised terms.</p>
    </div></div>
  </div></main>;
}
