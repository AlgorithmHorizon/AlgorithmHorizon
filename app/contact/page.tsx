import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = "How to reach the AlgorithmHorizon editorial team, suggest a topic, or report a correction.";

export const metadata = pageMetadata({ title: "Contact", description, path: '/contact/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: "Contact", description, url: absoluteUrl('/contact/') },
    breadcrumbs([['Home', '/'], ["Contact", '/contact/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></div>
    <header className="article-header"><span className="tag">Get in touch</span><h1>Contact</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>We read every message that reaches us, and corrections from knowledgeable readers are one of the best ways this publication improves.</p>
      <h2 className="article-h2">Suggest a topic</h2>
      <p>If there is a computer science or technology subject you have always wanted explained properly — a protocol, an algorithm, a system you use daily but do not fully understand — we want to hear about it. The best suggestions name the question you could not find a satisfying answer to.</p>
      <h2 className="article-h2">Report a correction</h2>
      <p>Spotted an error, an outdated claim or a misleading example? Tell us the article title and the passage in question. Verified corrections are applied to the article and its update date is revised.</p>
      <h2 className="article-h2">Tools</h2>
      <p>Questions about the free tools linked at the end of our articles belong with <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a>, where the tools themselves live.</p>
      <p>Contact details are intentionally not published on this page. If you arrived here from a MeridianParagon tool or article, the channel you came from is the right way to reach us.</p>
    </div></div>
  </div></main>;
}
