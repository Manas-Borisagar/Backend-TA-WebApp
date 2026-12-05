import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { labs } from '../src/labs.js';
import {
  SITE_URL,
  buildHomeSeo,
  buildLabSeo,
  getLabPath,
} from '../src/courseMeta.js';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, '.ssr-tmp');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadMetadata(template, seo, appHtml) {
  const safeJsonLd = seo.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n');

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(seo.title)}</title>`);

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  html = html.replace('<!--JSON_LD_SLOT-->', safeJsonLd);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  return html;
}

function buildSitemapXml(lastmod) {
  const urls = [
    {
      loc: `${SITE_URL}/`,
      changefreq: 'weekly',
      priority: '1.0',
    },
    ...labs.map((lab) => ({
      loc: `${SITE_URL}${getLabPath(lab)}`,
      changefreq: 'monthly',
      priority: '0.85',
    })),
  ];

  const entries = urls
    .map(
      (item) => `  <url>
    <loc>${escapeHtmlText(item.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  const ssrEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { render } = await import(ssrEntryUrl);

  // 1. Pre-render Course Overview ("/")
  const homeSeo = buildHomeSeo();
  const homeAppHtml = render(null);
  const homeHtml = injectHeadMetadata(template, homeSeo, homeAppHtml);
  await fs.writeFile(templatePath, homeHtml, 'utf8');

  // 2. Pre-render all 30 individual lab routes ("/labs/<slug>/index.html")
  for (const lab of labs) {
    const labPath = getLabPath(lab).replace(/^\/|\/$/g, '');
    const outDir = path.join(DIST_DIR, labPath);
    await fs.mkdir(outDir, { recursive: true });

    const labSeo = buildLabSeo(lab);
    const labAppHtml = render(lab.id);
    const labHtml = injectHeadMetadata(template, labSeo, labAppHtml);
    await fs.writeFile(path.join(outDir, 'index.html'), labHtml, 'utf8');
  }

  // 3. Write dist/sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(today), 'utf8');

  // 4. Clean temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });

  console.log(`Prerendered root + ${labs.length} lab routes and generated dist/sitemap.xml.`);
}

main().catch(async (error) => {
  console.error('Prerender failed:', error);
  await fs.rm(SSR_DIR, { recursive: true, force: true }).catch(() => {});
  process.exit(1);
});
