// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.nrajpk.com',

  integrations: [react()],

  // Every page is still prerendered. The adapter only runs the one route
  // that opts out (src/pages/api/profile-pdf.js), which hands out the PDF
  // after the download form is filled in. The PDF itself lives in private/
  // and is bundled with that function, never served as a public file.
  adapter: vercel({ includeFiles: ['./private/Nikhil-Raj-PK-CV.pdf'] }),

  // The old public PDF link now leads to the page with the form. (/cv and
  // /cv/ are redirected by src/pages/cv/[...path].js: a redirect here would
  // only match /cv without the slash.)
  redirects: {
    '/Nikhil-Raj-PK-CV.pdf': '/profile',
  },

  // The site's own three families, downloaded at build and served from this
  // domain instead of fonts.googleapis.com: no third-party request and no
  // render-blocking stylesheet on first paint. The faces are unchanged.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Instrument Sans',
      cssVariable: '--font-instrument-sans',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});