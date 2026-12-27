import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = "AlgorithmHorizon publishes long, evidence-based explainers on computer science and technology for readers everywhere.";

export const metadata = pageMetadata({ title: "About", description, path: '/about/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: "About", description, url: absoluteUrl('/about/') },
    breadcrumbs([['Home', '/'], ["About", '/about/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></div>
    <header className="article-header"><span className="tag">About this publication</span><h1>About</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>Most technology writing sits at one of two extremes: a shallow summary that leaves you unable to answer the next question, or a reference manual that assumes you already know the field. AlgorithmHorizon exists in the space between. We write the article we wish we had found when we first asked how something works.</p>
      <h2 className="article-h2">What we publish</h2>
      <p>Every article is about computer science or technology: algorithms and data structures, artificial intelligence, programming, web development, cybersecurity, databases, operating systems, networks and software engineering. Articles are long by design. A typical piece runs several thousand words, because the honest answer to &ldquo;how does this work?&rdquo; is rarely short.</p>
      <h2 className="article-h2">How each article is built</h2>
      <ul>
        <li><strong>First principles first.</strong> We start from the problem a technology solves, not from its marketing.</li>
        <li><strong>Mechanisms, not slogans.</strong> If we say a system is fast or secure, we show the structure that makes it so.</li>
        <li><strong>Trade-offs stated plainly.</strong> Every design choice costs something; we say what.</li>
        <li><strong>Worked examples.</strong> Code, tables and step-by-step traces you can follow and reproduce.</li>
        <li><strong>Common mistakes.</strong> The misconceptions we see most often, corrected directly.</li>
      </ul>
      <h2 className="article-h2">Try it yourself</h2>
      <p>Understanding deepens when you can experiment. That is why every article ends with five free tools from <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a>, matched to the subject — formatters, converters, calculators, image and PDF utilities that run in your browser with nothing to install.</p>
      <h2 className="article-h2">Our standard</h2>
      <p>We would rather publish one article that genuinely teaches than ten that merely mention. The library is growing toward one thousand deep-dives, and every one of them is held to the same bar: accurate, structured, and worth the minutes it asks of you.</p>
    </div></div>
  </div></main>;
}
