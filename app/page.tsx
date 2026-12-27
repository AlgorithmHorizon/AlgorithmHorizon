import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, photo, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, TOOLS_NAME } from '@/content/site';
import { pageMetadata } from '@/content/seo';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';
import { StoryExplorer } from '@/components/StoryExplorer';
import { Newsletter } from '@/components/Newsletter';

const featured = posts.find((post) => post.featured)!;
const sideStories = posts.filter((post) => post.slug !== featured.slug).slice(0, 2);

export const metadata = pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/', absoluteTitle: true });

export default function HomePage() {
  return <main id="home">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': absoluteUrl('/#organization'), name: SITE_NAME, url: absoluteUrl('/') },
      { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/'), description: SITE_DESCRIPTION, publisher: { '@id': absoluteUrl('/#organization') } },
    ] }}/>
    <section className="wrap hero"><div><div className="eyebrow">Computer science · Technology · Explained properly</div><h1>How computers<br/>actually <em>work.</em></h1><p className="hero-copy">Long, research-grade guides to algorithms, AI, networks, databases, security and software — written so a curious reader anywhere in the world can genuinely understand the machinery.</p><div className="hero-meta"><div className="avatar-stack"><span className="avatar">CS</span><span className="avatar">AI</span><span className="avatar">AH</span></div><small><strong>Made for the curious.</strong><br/>New deep-dives, added continuously.</small></div></div>
      <div className="hero-visual"><img src={photo(featured.image)} width={1200} height={860} fetchPriority="high" alt={featured.title}/><span className="hero-stamp">Featured deep-dive</span><div className="hero-caption"><span>Featured · {featured.readTime} min read</span><h3>{featured.title}</h3><Link href={`/posts/${featured.slug}/`}>Read the feature ↗</Link></div><div className="floating-note"><strong>1000</strong>article library</div></div>
    </section>
    <div className="ticker"><div className="wrap ticker-inner"><span className="ticker-label">ON OUR RADAR</span><div className="ticker-topics"><span>Artificial Intelligence</span><span>Algorithms</span><span>Cybersecurity</span><span>Databases</span><span>Networks</span><span>Software Engineering</span></div></div></div>
    <section className="wrap" id="stories"><div className="section-head"><div><div className="eyebrow">A considered collection</div><h2>Articles worth your time.</h2></div><p>Deep dives, carefully researched.</p></div>
      <div className="feature-row"><article className="feature-card"><Link className="feature-image" href={`/posts/${featured.slug}/`}><img loading="lazy" width={900} height={600} src={photo(featured.image)} alt={featured.title}/></Link><div className="feature-content"><span className="tag">{featured.category} · Featured</span><h3><Link href={`/posts/${featured.slug}/`}>{featured.title}</Link></h3><p>{featured.description}</p><div className="byline"><span className="mini">{featured.authorInitials}</span><span>{featured.author} · {featured.readTime} min read</span></div></div></article>
        <div className="feature-side">{sideStories.map((post) => <article className="mini-feature" key={post.slug}><Link href={`/posts/${post.slug}/`}><img loading="lazy" width={112} height={112} src={photo(post.image)} alt={post.title}/></Link><div><span className="tag">{post.category}</span><h3><Link href={`/posts/${post.slug}/`}>{post.title}</Link></h3><small>{post.readTime} min read · {post.date}</small></div></article>)}</div>
      </div>
      <StoryExplorer/>
    </section>
    <section className="wrap split-section"><Newsletter/><div className="editor-card" id="about"><div><div className="eyebrow">How we write</div><div className="editor-top" style={{marginTop:22}}><div className="editor-avatar">AH</div><div><strong className="editor-name">The AlgorithmHorizon Editorial Team</strong><div className="editor-sub">Evidence first. Jargon explained. No filler.</div></div></div><h3>Understanding beats memorising.</h3><p>Each article builds its subject from first principles: the problem it solves, the mechanism underneath, the trade-offs, the common mistakes, and worked examples you can follow. Then five free tools on {TOOLS_NAME} let you try it yourself.</p></div><Link className="editor-link" href="/about/">How this publication works ↗</Link></div></section>
    <section className="wrap" id="topics"><div className="section-head"><div><div className="eyebrow">Find your next rabbit hole</div><h2>Explore by topic.</h2></div><p>Follow what makes you curious.</p></div><div className="topic-strip">{topics.map((topic) => <Link className="topic" href={topicPath(topic.name)} key={topic.slug}>{topic.name}<span>{String(posts.filter((post) => post.category === topic.name).length).padStart(2, '0')} ↗</span></Link>)}</div></section>
  </main>;
}
