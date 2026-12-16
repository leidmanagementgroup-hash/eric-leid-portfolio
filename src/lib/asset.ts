/**
 * The site is served from a sub-path on GitHub Pages (/eric-leid-portfolio/)
 * and from "/" in development. Every file from public/ goes through asset(),
 * so paths keep working wherever the build is hosted.
 */
export const BASE = import.meta.env.BASE_URL;

export const asset = (path: string) => BASE + path.replace(/^\//, '');

/** Turns a full href inside the site ("/eric-leid-portfolio/#lavori") into a router path ("/#lavori"). */
export const toRoute = (href: string) => (href.startsWith(BASE) ? `/${href.slice(BASE.length)}` : href);
