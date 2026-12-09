import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

const ROUTES = [
  '/',
  '/about',
  '/services',
  '/how-it-works',
  '/recovery',
  '/who-we-support/older-adults',
  '/who-we-support/remote-workers',
  '/who-we-support/new-mothers',
  '/who-we-support/bereavement',
  '/safety',
  '/faqs',
  '/contact',
  '/become-a-companion',
  '/find-a-companion',
  '/privacy-policy',
  '/terms-of-service',
  '/blog',
  '/areas/chelmsford' // Draft example area page
];

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&bull;/g, '•')
    .replace(/&copy;/g, '©')
    .replace(/&eacute;/g, 'é')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)));
}

function htmlToMarkdown(html, { title, description, canonicalUrl }) {
  // Focus on <main> content if available, fallback to full html
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  let body = mainMatch ? mainMatch[1] : html;

  // Strip SVGs, scripts, styles, comments
  body = body
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  // Convert links <a ... href="...">text</a> -> [text](href)
  body = body.replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
    const cleanText = decodeHtmlEntities(text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    if (!cleanText) return '';
    const fullHref = href.startsWith('/') ? `https://unlonely.uk${href}` : href;
    return ` [${cleanText}](${fullHref}) `;
  });

  // Convert headings
  body = body
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, (_, t) => `\n\n# ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`)
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, t) => `\n\n## ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`)
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, t) => `\n\n### ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`)
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, (_, t) => `\n\n#### ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}\n\n`);

  // Convert list items and paragraphs
  body = body
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<\/section>/gi, '\n\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**');

  // Strip any remaining HTML tags
  body = body.replace(/<[^>]+>/g, ' ');
  body = decodeHtmlEntities(body);

  // Clean whitespace and collapse excessive blank lines
  const lines = body
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, idx, arr) => !(line === '' && (idx === 0 || arr[idx - 1] === '')));

  const cleanBody = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();

  const headerLines = [
    `---`,
    `title: "${(title || 'Unlonely').replace(/"/g, '\\"')}"`,
    description ? `description: "${description.replace(/"/g, '\\"')}"` : null,
    `canonical: "${canonicalUrl}"`,
    `---`,
    ''
  ].filter((x) => x !== null);

  const footerLinks = [
    '',
    '---',
    '',
    '## Key Links',
    '',
    '- [Home](https://unlonely.uk/)',
    '- [About Us](https://unlonely.uk/about)',
    '- [Services](https://unlonely.uk/services)',
    '- [Post-Op Recovery](https://unlonely.uk/recovery)',
    '- [How It Works](https://unlonely.uk/how-it-works)',
    '- [Find a Companion](https://unlonely.uk/find-a-companion)',
    '- [Become a Companion](https://unlonely.uk/become-a-companion)',
    '- [Safety & Safeguarding](https://unlonely.uk/safety)',
    '- [FAQs](https://unlonely.uk/faqs)',
    '- [Contact Us](https://unlonely.uk/contact)',
    '- [Privacy Policy](https://unlonely.uk/privacy-policy)',
    '- [Terms of Service](https://unlonely.uk/terms-of-service)',
    '- [llms.txt](https://unlonely.uk/llms.txt)',
    ''
  ].join('\n');

  return headerLines.join('\n') + cleanBody + '\n' + footerLinks;
}

async function prerender() {
  console.log('🚀 Starting Pre-rendering for SEO & AI Agents...');
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found. Run "npm run build" first.`);
  }
  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom'
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');

    for (const url of ROUTES) {
      const helmetContext = {};
      const { html: appHtml } = render(url, helmetContext);

      const tagRegex = /<(title|meta|link|script\b[^>]*)>(.*?(?:<\/(?:title|script)>))?|<(meta|link)\b[^>]*\/?>/gis;
      let match;
      const headMatches = [];
      while ((match = tagRegex.exec(appHtml)) !== null) {
        const fullTag = match[0];
        if (
          fullTag.startsWith('<title') ||
          fullTag.startsWith('<meta') ||
          (fullTag.startsWith('<link') && fullTag.includes('canonical')) ||
          (fullTag.startsWith('<script') && fullTag.includes('application/ld+json'))
        ) {
          headMatches.push(fullTag);
        }
      }

      let cleanBodyHtml = appHtml;
      for (const tag of headMatches) {
        cleanBodyHtml = cleanBodyHtml.replace(tag, '');
      }

      let rendered = baseTemplate.replace(
        '<div id="root"></div>',
        `<div id="root">${cleanBodyHtml}</div>`
      );

      const mdHref = url === '/' ? '/index.md' : `${url}/index.md`;
      const extraHeadLinks = [
        `<link rel="alternate" type="text/markdown" href="${mdHref}" />`,
        `<link rel="describedby" type="text/plain" href="/llms.txt" />`
      ];

      if (headMatches.length > 0) {
        rendered = rendered.replace(/<title>.*?<\/title>/i, '');
        const injection = '    ' + [...headMatches, ...extraHeadLinks].join('\n    ');
        rendered = rendered.replace('</head>', `${injection}\n  </head>`);
      }

      // Extract metadata for Markdown frontmatter
      const headStr = headMatches.join('\n');
      const titleMatch = headStr.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const descMatch = headStr.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
      const canonicalUrl = url === '/' ? 'https://unlonely.uk/' : `https://unlonely.uk${url}`;

      const relativePath = url === '/' ? 'index.html' : path.join(url.replace(/^\//, ''), 'index.html');
      const outputPath = path.resolve(distDir, relativePath);
      const outputDir = path.dirname(outputPath);

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(outputPath, rendered, 'utf-8');

      // Write Markdown representation alongside HTML
      const mdPath = outputPath.replace(/index\.html$/, 'index.md');
      const markdownContent = htmlToMarkdown(cleanBodyHtml, {
        title: titleMatch ? decodeHtmlEntities(titleMatch[1]) : 'Unlonely',
        description: descMatch ? decodeHtmlEntities(descMatch[1]) : '',
        canonicalUrl
      });
      fs.writeFileSync(mdPath, markdownContent, 'utf-8');

      console.log(`  ✓ Pre-rendered: ${url} -> ${path.relative(distDir, outputPath)} & ${path.relative(distDir, mdPath)}`);
    }

    console.log(`✨ Successfully pre-rendered ${ROUTES.length} routes (HTML + Markdown)!`);
  } finally {
    await vite.close();
  }
}

prerender().catch(err => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
