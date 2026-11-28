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

async function prerender() {
  console.log('🚀 Starting Pre-rendering for SEO...');
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found. Run "npm run build" first.`);
  }
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Create Vite dev server in middleware mode to load entry-server.jsx in Node
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom'
  });

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');

    // Read template fresh from dist/index.html on the first run, but save it into a variable
    // because dist/index.html gets replaced during the loop!
    const baseTemplate = template;

    for (const url of ROUTES) {
      const helmetContext = {};
      const { html: appHtml } = render(url, helmetContext);

      // Extract all head tags (<title>, <meta>, <link>, <script type="application/ld+json">)
      // from appHtml so they can be injected into <head>
      const headTags = [];
      const tagRegex = /<(title|meta|link|script\b[^>]*)>(.*?(?:<\/(?:title|script)>))?|<(meta|link)\b[^>]*\/?>/gis;

      // Match all head elements rendered by SEO / Helmet inside appHtml
      let match;
      const headMatches = [];
      while ((match = tagRegex.exec(appHtml)) !== null) {
        // Only pick head elements (title, meta, canonical link, ld+json script)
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

      // Clean head elements out of the body content for #root
      let cleanBodyHtml = appHtml;
      for (const tag of headMatches) {
        cleanBodyHtml = cleanBodyHtml.replace(tag, '');
      }

      let rendered = baseTemplate.replace(
        '<div id="root"></div>',
        `<div id="root">${cleanBodyHtml}</div>`
      );

      if (headMatches.length > 0) {
        // Strip the static fallback <title>...</title> from template <head>
        rendered = rendered.replace(/<title>.*?<\/title>/i, '');
        // Inject the route-specific head tags before </head>
        const injection = '    ' + headMatches.join('\n    ');
        rendered = rendered.replace('</head>', `${injection}\n  </head>`);
      }

      // Determine output file path
      // / -> dist/index.html
      // /about -> dist/about/index.html
      const relativePath = url === '/' ? 'index.html' : path.join(url.replace(/^\//, ''), 'index.html');
      const outputPath = path.resolve(distDir, relativePath);
      const outputDir = path.dirname(outputPath);

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      fs.writeFileSync(outputPath, rendered, 'utf-8');
      console.log(`  ✓ Pre-rendered: ${url} -> ${path.relative(distDir, outputPath)}`);
    }

    console.log(`✨ Successfully pre-rendered ${ROUTES.length} routes to static HTML!`);
  } finally {
    await vite.close();
  }
}

prerender().catch(err => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
