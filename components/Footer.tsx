import Link from 'next/link';
import { BASE_PATH, SITE_NAME, TOOLS_NAME, TOOLS_URL } from '@/content/site';
import { topics, topicPath } from '@/content/taxonomy';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">A</span> {SITE_NAME}.</Link>
      <p>Long, evidence-based explainers on computer science and technology — how the systems you use every day actually work, written for readers everywhere.</p>
      <div className="socials"><a href={TOOLS_URL} target="_blank" rel="noopener noreferrer">{TOOLS_NAME} — free online tools ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest articles</Link><Link href="/topics/">All topics</Link><Link href="/about/">About us</Link><a href={TOOLS_URL} target="_blank" rel="noopener noreferrer">Free tools ↗</a></div>
    <div><h4>Topics</h4>{topics.slice(0, 6).map((topic) => <Link key={topic.slug} href={topicPath(topic.name)}>{topic.name}</Link>)}</div>
    <div><h4>The details</h4><Link href="/contact/">Contact</Link><Link href="/privacy-policy/">Privacy policy</Link><Link href="/terms/">Terms of use</Link><Link href="/disclaimer/">Disclaimer</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span><span>Tools by <a href={TOOLS_URL} target="_blank" rel="noopener noreferrer">{TOOLS_NAME}</a> · Computer science, explained properly.</span></div></div></footer>;
}
