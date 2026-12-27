import type { ReactNode } from 'react';

/** A scannable summary box for MDX articles: the ideas worth keeping. */
export function KeyPoints({ title = 'Key points', children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="key-points">
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}
