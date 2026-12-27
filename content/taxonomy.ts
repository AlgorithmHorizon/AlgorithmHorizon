import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: 'Computer Science', slug: 'computer-science', description: 'Algorithms, data structures, computation and the ideas underneath every program you will ever run.' },
  { name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'How modern AI systems are built, trained and evaluated — and where their real limits are.' },
  { name: 'Programming', slug: 'programming', description: 'Languages, APIs, debugging and the craft of writing code that stays correct as it grows.' },
  { name: 'Web Development', slug: 'web-development', description: 'Browsers, rendering, performance and the modern web platform, from first byte to final pixel.' },
  { name: 'Cybersecurity', slug: 'cybersecurity', description: 'Encryption, authentication, attacks and defences: how digital systems stay private and trustworthy.' },
  { name: 'Data & Databases', slug: 'data-and-databases', description: 'Storage engines, indexes, queries and the trade-offs behind every system that remembers anything.' },
  { name: 'Systems & Networks', slug: 'systems-and-networks', description: 'Operating systems, the internet, distributed systems and the machinery that connects the world.' },
  { name: 'Software Engineering', slug: 'software-engineering', description: 'Version control, testing, architecture and how large software is built without falling apart.' },
];

export const authors = [
  {
    name: 'AlgorithmHorizon Editorial Team',
    slug: 'algorithmhorizon-editorial-team',
    initials: 'AH',
    bio: 'The AlgorithmHorizon Editorial Team writes long, evidence-based explainers on computer science and technology. Every article is researched, structured for genuine understanding, and illustrated with artwork generated for that piece.',
  },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
