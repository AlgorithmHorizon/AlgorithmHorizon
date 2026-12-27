import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';

const description = "Important limitations on the educational content published by AlgorithmHorizon.";

export const metadata = pageMetadata({ title: "Disclaimer", description, path: '/disclaimer/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: "Disclaimer", description, url: absoluteUrl('/disclaimer/') },
    breadcrumbs([['Home', '/'], ["Disclaimer", '/disclaimer/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Disclaimer</span></div>
    <header className="article-header"><span className="tag">Please read</span><h1>Disclaimer</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>AlgorithmHorizon publishes educational material about computer science and technology. It is written to help you understand systems, not to replace professional judgement in your own situation.</p>
      <h2 className="article-h2">Not professional advice</h2>
      <p>Security, engineering and operational decisions depend on context we cannot see. Before applying guidance to production systems, financial decisions, or safety-critical work, verify it against primary documentation and, where appropriate, qualified professionals.</p>
      <h2 className="article-h2">Examples and benchmarks</h2>
      <p>Code examples are simplified for teaching. Performance figures, where given, illustrate orders of magnitude under stated conditions; your hardware, data and workload will differ. Always measure your own system.</p>
      <h2 className="article-h2">External links</h2>
      <p>Links to external tools and references, including <a className="article-link" href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a>, are provided for convenience. We do not control those sites and their inclusion is not a guarantee of any outcome.</p>
      <h2 className="article-h2">Corrections</h2>
      <p>If you find an error, we want to fix it. See the <Link className="article-link" href="/contact/">contact page</Link> for how to report one.</p>
    </div></div>
  </div></main>;
}
