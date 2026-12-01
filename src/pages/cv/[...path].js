// /cv became /profile. Every old address under /cv (with or without the
// trailing slash, which was the canonical form) moves there permanently.
export const prerender = false;

export function ALL() {
  return new Response(null, { status: 301, headers: { Location: '/profile' } });
}
