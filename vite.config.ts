import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function replaceMetaByAttr(
  html: string,
  attrName: 'name' | 'property',
  attrValue: string,
  newContent: string
): string {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${escaped}["'][^>]*>`,
    'i'
  );
  return html.replace(
    pattern,
    `<meta ${attrName}="${attrValue}" content="${newContent}" />`
  );
}

function socialPrerenderPlugin(): Plugin {
  return {
    name: 'sbd-social-html-prerender',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const rootHtml = fs.readFileSync(indexHtmlPath, 'utf8');
      const socialTitle = 'SHOE BE DOO | Official Social Hub & Sneaker World';
      const socialDescription =
        'Step into your style. Follow SHOE BE DOO official social channels for sneaker drops, lookbooks, unboxings, and showroom updates.';
      const socialUrl = 'https://shoe-be-doo.vercel.app/social';

      let socialHtml = rootHtml.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${socialTitle}</title>`
      );

      socialHtml = socialHtml.replace(
        /<link\b[^>]*\brel=["']canonical["'][^>]*>/i,
        `<link rel="canonical" href="${socialUrl}" />`
      );

      socialHtml = replaceMetaByAttr(socialHtml, 'name', 'description', socialDescription);
      socialHtml = replaceMetaByAttr(socialHtml, 'property', 'og:title', socialTitle);
      socialHtml = replaceMetaByAttr(socialHtml, 'property', 'og:description', socialDescription);
      socialHtml = replaceMetaByAttr(socialHtml, 'property', 'og:url', socialUrl);
      socialHtml = replaceMetaByAttr(socialHtml, 'name', 'twitter:title', socialTitle);
      socialHtml = replaceMetaByAttr(
        socialHtml,
        'name',
        'twitter:description',
        socialDescription
      );

      // Emit dist/social.html so Vercel cleanUrls serves /social directly with HTTP 200 and route-specific meta tags
      fs.writeFileSync(path.join(distDir, 'social.html'), socialHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), socialPrerenderPlugin()],
});
