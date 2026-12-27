import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';
import { posts } from '@/content/posts';

const description = 'Every AlgorithmHorizon topic: computer science, artificial intelligence, programming, web development, cybersecurity, databases, systems and software engineering.';

export const metadata = pageMetadata({ title: 'Topics', description, path: '/topics/' });

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: 'Topics', description, url: absoluteUrl('/topics/') },
    breadcrumbs([['Home', '/'], ['Topics', '/topics/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Topics</span></div>
    <header className="article-header"><span className="tag">Browse the library</span><h1>Topics</h1><p>{description}</p></header>
    <div className="topic-grid">
      {topics.map((topic) => (
        <Link className="topic-card" href={topicPath(topic.name)} key={topic.slug}>
          <strong>{topic.name}</strong>
          <p>{topic.description}</p>
          <span>{posts.filter((post) => post.category === topic.name).length} articles ↗</span>
        </Link>
      ))}
    </div>
  </div></main>;
}
