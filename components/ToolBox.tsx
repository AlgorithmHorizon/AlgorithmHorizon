import type { ToolLink } from '@/content/posts';
import { TOOLS_NAME, TOOLS_URL } from '@/content/site';

/**
 * The closing tool box rendered at the end of every article: five free
 * tools from MeridianParagon, chosen to match the article's subject and
 * rotated across the catalogue so every tool is linked over time.
 */
export function ToolBox({ tools }: { tools: ToolLink[] }) {
  return (
    <aside className="tool-box" aria-label={`Free tools from ${TOOLS_NAME}`}>
      <div className="tool-box-head">
        <span className="eyebrow">Try it yourself</span>
        <h2>Five free tools for this topic</h2>
        <p>
          Reading is only half of it. These free tools on{' '}
          <a href={TOOLS_URL} target="_blank" rel="noopener noreferrer">{TOOLS_NAME}</a>{' '}
          run in your browser — open one and experiment with what you just read.
        </p>
      </div>
      <ul className="tool-grid">
        {tools.map((tool) => (
          <li key={tool.url}>
            <a href={tool.url} target="_blank" rel="noopener noreferrer">
              <strong>{tool.name}</strong>
              <span>{tool.blurb}</span>
              <em>Open tool ↗</em>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
