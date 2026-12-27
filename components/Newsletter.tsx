import { BASE_PATH, TOOLS_NAME, TOOLS_URL } from '@/content/site';

/** Homepage call-to-action: the free MeridianParagon tools plus the RSS feed. */
export function Newsletter() {
  return <section className="newsletter" id="tools"><div className="eyebrow">Free online tools</div>
    <h2>Read it here.<br/>Try it there.</h2>
    <p>Every article ends with five free tools matched to its topic. {TOOLS_NAME} hosts hundreds of browser-based utilities — converters, formatters, calculators, image and PDF tools — with nothing to install.</p>
    <div className="cta-row">
      <a className="cta-btn" href={TOOLS_URL} target="_blank" rel="noopener noreferrer">Open {TOOLS_NAME} ↗</a>
      <a className="cta-btn cta-btn-ghost" href={`${BASE_PATH}/rss.xml`}>Follow by RSS</a>
    </div></section>;
}
