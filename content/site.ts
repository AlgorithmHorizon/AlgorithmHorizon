// Set NEXT_PUBLIC_SITE_URL to the real address before building,
// e.g. https://USERNAME.github.io/REPOSITORY for a GitHub Pages project site.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '');
export const SITE_NAME = 'AlgorithmHorizon';
export const SITE_TITLE = 'AlgorithmHorizon — Computer Science, Explained Properly';
export const SITE_DESCRIPTION =
  'Deep, readable guides to computer science and technology: how computers, networks, databases, AI systems and software actually work, written for curious readers everywhere.';
export const TOOLS_URL = 'https://meridianparagon.com';
export const TOOLS_NAME = 'MeridianParagon';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// Every image in this project is a local file in public/ (generated for the
// article it illustrates). There are no hotlinked or stock images.
export const imageUrl = (image: string) => absoluteUrl(image);
export const photo = (image: string) => `${BASE_PATH}${image}`;
export const photoSet = () => undefined;
