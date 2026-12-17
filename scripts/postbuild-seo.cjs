const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');
const isVercel = Boolean(process.env.VERCEL);
const siteOrigin = isVercel && process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://shrey457.github.io/Vikramshila';

const ROUTES = [
  {
    route: 'select-exam',
    title: 'Choose Your Exam | Vikramshila',
    description: 'Select your target exam — JEE (Main + Advanced) or CAT / MBA — to access curated, distraction-free YouTube lecture playlists.',
  },
  {
    route: 'dashboard',
    title: 'My Courses & Playlist Importer | Vikramshila',
    description: 'Track your lecture completion, manage enrolled playlists, and import any public YouTube playlist into Vikramshila.',
  },
  {
    route: 'exam/jee',
    title: 'JEE (Main + Advanced) Free Physics, Maths & Chemistry Courses | Vikramshila',
    description: '113 structured YouTube lecture playlists for JEE Main and Advanced across Physics, Mathematics, and Chemistry with handwritten notes.',
  },
  {
    route: 'exam/cat',
    title: 'CAT / MBA Free Quant, VARC & DILR Courses (Rodha) | Vikramshila',
    description: 'Structured CAT preparation playlists from Rodha covering Quantitative Aptitude, Geometry, Permutations & Probability, LRDI, and Reading Comprehension.',
  },
  {
    route: 'exam/neet',
    title: 'NEET Courses (Coming Soon) | Vikramshila',
    description: 'Curated NEET Physics, Chemistry, and Biology modules are coming soon to Vikramshila. Import custom YouTube playlists anytime.',
  },
  {
    route: 'exam/upsc',
    title: 'UPSC / Civil Services Courses (Coming Soon) | Vikramshila',
    description: 'Curated UPSC General Studies playlists are coming soon to Vikramshila. Import custom YouTube playlists anytime.',
  },
  {
    route: 'exam/gate',
    title: 'GATE Courses (CS & ECE Active + 7 Domains) | Vikramshila',
    description: '32 curated GATE playlists active across Computer Science & IT (CS, 15 modules) and Electronics & Communication (ECE, 17 modules), plus DA, EE, ME, CE, IN, CH, and BT.',
  },
  {
    route: 'exam/boards',
    title: 'Class 11 / 12 Boards Courses (Coming Soon) | Vikramshila',
    description: 'Curated Class 11 and 12 Board exam playlists are coming soon to Vikramshila. Import custom YouTube playlists anytime.',
  },
];

const escapeAttr = (str) =>
  str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

for (const entry of ROUTES) {
  const canonicalUrl = `${siteOrigin}/${entry.route}`;
  const safeTitle = escapeAttr(entry.title);
  const safeDesc = escapeAttr(entry.description);

  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/s,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/s,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const outDir = path.join(distDir, entry.route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated ${ROUTES.length} static SEO route entrypoints in dist/.`);
