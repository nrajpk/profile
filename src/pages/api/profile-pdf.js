// The profile PDF, handed out only after the download form is filled in.
// This is the site's one route that runs on the server (a Vercel Function);
// every page stays prerendered. Each download writes one line to the Vercel
// runtime logs: time, name, company and email or phone. On the Hobby plan
// Vercel keeps those logs for one hour.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cvPdf } from '../../data/site.js';
import { checkDownload, clean } from '../../scripts/download-check.js';

export const prerender = false;

const reply = (status, error) =>
  new Response(JSON.stringify({ error }), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

// The PDF ships with the function (includeFiles in astro.config.mjs) and is
// read from the project root, in development and on Vercel alike. Kept in
// memory while the function stays warm.
let pdf;
const loadPdf = async () => (pdf ??= await readFile(join(process.cwd(), 'private', cvPdf)));

export async function POST({ request }) {
  let form;
  try {
    form = Object.fromEntries(await request.formData());
  } catch {
    return reply(400, 'Please fill in the form and try again.');
  }

  // The hidden field is empty for people; bots tend to fill every field.
  if (clean(form.website, 200)) return reply(400, 'Something went wrong. Please try again in a moment.');

  const { details, error } = checkDownload(form);
  if (error) return reply(400, error);

  console.log(JSON.stringify({ event: 'profile_pdf_download', at: new Date().toISOString(), ...details }));

  try {
    return new Response(await loadPdf(), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${cvPdf}"`,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (err) {
    console.error(JSON.stringify({ event: 'profile_pdf_missing', message: String(err) }));
    return reply(500, 'The PDF is unavailable right now. Please try again later.');
  }
}

// Visiting the address directly leads back to the page with the form.
export function GET() {
  return new Response(null, { status: 303, headers: { Location: '/profile' } });
}
