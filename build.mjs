// faikkobakoglu.com sayfa üreticisi. Paket gerektirmez.
// Çalıştırma: node build.mjs  →  çıktı: dist/
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, ui, projects } from './content.mjs';
import { cv, links } from './cv.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const langs = ['en', 'tr'];
const live = projects.filter((p) => p.published);

// ---------- yardımcılar ----------
const url = (lang, path) => `${ui[lang].prefix}${path}`;
const other = (lang) => (lang === 'en' ? 'tr' : 'en');

function write(path, html) {
  const file = path.endsWith('.html') ? join(out, path) : join(out, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function layout({ lang, path, title, description, body }) {
  const t = ui[lang];
  const alt = other(lang);
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name}`;
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site.domain}${url(lang, path)}">
<link rel="alternate" hreflang="en" href="${site.domain}${url('en', path)}">
<link rel="alternate" hreflang="tr" href="${site.domain}${url('tr', path)}">
<link rel="alternate" hreflang="x-default" href="${site.domain}${url('en', path)}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${site.domain}${url(lang, path)}">
<meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<header class="site-header">
  <nav class="wrap nav">
    <a class="brand" href="${url(lang, '/')}"><span class="accent">~/</span>faikkobakoglu</a>
    <div class="nav-links">
      <a href="${url(lang, '/')}#projects">/${t.nav.projects}</a>
      <a href="${url(lang, '/about/')}">/${t.nav.about}</a>
      <a href="${url(lang, '/')}#contact">/${t.nav.contact}</a>
      <span class="lang" aria-label="Language">
        <a href="${url(lang, path)}" aria-current="true" lang="${lang}">${lang}</a>
        <span aria-hidden="true">|</span>
        <a href="${url(alt, path)}" hreflang="${alt}" lang="${alt}" title="${ui[alt].langName}">${alt}</a>
      </span>
    </div>
  </nav>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer">
    <p><a href="mailto:${site.email}">${site.email}</a> · <a href="${links.github}">github</a> · <a href="${links.linkedin}">linkedin</a></p>
    <p>© ${site.year} ${site.name.toLowerCase()}</p>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- sayfalar ----------
function home(lang) {
  const t = ui[lang];
  const rows = live
    .map((p, i) => {
      const c = p[lang];
      return `    <a class="project-row" href="${url(lang, `/projects/${p.slug}/`)}">
      <div class="project-head">
        <span class="mono accent">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3>${p.name}</h3>
          <span class="mono muted small">${p.tech}</span>
        </div>
      </div>
      <p>${c.summary}</p>
      <div class="project-tail">
        <span class="badge badge-live">${t.status.live}</span>
        <span class="accent arrow" aria-hidden="true">→</span>
      </div>
    </a>`;
    })
    .join('\n');

  const body = `
<section class="wrap hero">
  <p class="mono muted"><span class="accent">$</span> ${t.heroCmd}</p>
  <h1>${t.heroTitle}</h1>
  <p class="lead">${t.heroText}</p>
  <div class="actions">
    <a class="btn btn-primary" href="#projects">${t.ctaProjects}</a>
    <a class="btn btn-ghost" href="#contact">${t.ctaContact}</a>
  </div>
</section>

<section id="projects" class="wrap section">
  <div class="section-head">
    <h2>${t.projectsTitle}</h2>
    <p class="mono muted small">${t.projectsCount(live.length)}</p>
  </div>
${rows}
</section>

<section id="about" class="band">
  <div class="wrap split">
    <div>
      <p class="mono accent small">${t.aboutLabel}</p>
      <h2>${t.aboutTitle}</h2>
    </div>
    <div class="prose">
      ${t.aboutText.map((x) => `<p>${x}</p>`).join('\n      ')}
      <p><a class="mono" href="${url(lang, '/about/')}">${cv[lang].fullCv}</a></p>
    </div>
  </div>
</section>

<section id="contact" class="wrap section split">
  <div>
    <p class="mono accent small">${t.contactLabel}</p>
    <h2>${t.contactTitle}</h2>
  </div>
  <div class="prose">
    <p>${t.contactText}</p>
    <p><a class="btn btn-primary" href="mailto:${site.email}">${site.email}</a></p>
  </div>
</section>`;
  return layout({ lang, path: '/', title: '', description: t.heroText, body });
}


function aboutPage(lang) {
  const c = cv[lang];
  const label = (k) => `<p class="mono accent small">// ${c.sections[k]}</p>`;
  const exp = c.experience
    .map(
      (e) => `<div class="cv-item">
      <div class="cv-item-head">
        <h3>${e.role} <span class="muted">– ${e.org}</span></h3>
        <span class="mono muted small">${e.period}</span>
      </div>
      <p class="muted small">${e.orgFull}</p>
      <ul>${e.items.map((i) => `<li>${i}</li>`).join('')}</ul>
    </div>`
    )
    .join('\n    ');
  const proj = c.projects
    .map(
      (p) => `<div class="cv-item">
      <div class="cv-item-head">
        <h3>${p.href ? `<a href="${url(lang, p.href)}">${p.name}</a>` : p.name}</h3>
        <span class="mono muted small">${p.meta}</span>
      </div>
      <ul>${p.items.map((i) => `<li>${i}</li>`).join('')}</ul>
    </div>`
    )
    .join('\n    ');
  const skills = c.skills.map(([k, v]) => `<dt class="mono">${k}</dt><dd>${v}</dd>`).join('\n      ');
  const edu = c.education
    .map(
      ([d, s, y]) => `<div class="cv-item-head"><h3>${d} <span class="muted">– ${s}</span></h3><span class="mono muted small">${y}</span></div>`
    )
    .join('\n    ');

  const body = `
<section class="wrap hero hero-sm">
  <p class="mono muted"><span class="accent">$</span> ${c.cmd}</p>
  <h1>${site.name}</h1>
  <p class="lead">${c.headline}</p>
  <p class="mono muted small">${c.location} · <a href="mailto:${site.email}">${site.email}</a> · <a href="${links.linkedin}">linkedin</a> · <a href="${links.github}">github</a></p>
  <div class="actions no-print">
    <button class="btn btn-ghost" type="button" onclick="window.print()">${c.printLabel}</button>
  </div>
</section>

<section class="wrap cv">
  <div class="cv-block">${label('summary')}<p class="cv-summary">${c.summary}</p></div>
  <div class="cv-block">${label('experience')}
    ${exp}
  </div>
  <div class="cv-block">${label('projects')}
    ${proj}
  </div>
  <div class="cv-block">${label('skills')}
    <dl class="cv-skills">
      ${skills}
    </dl>
  </div>
  <div class="cv-block">${label('education')}
    ${edu}
  </div>
</section>`;
  return layout({ lang, path: '/about/', title: c.pageTitle, description: c.summary, body });
}

function projectPage(lang, p) {
  const t = ui[lang];
  const c = p[lang];
  const base = `/projects/${p.slug}/`;
  const body = `
<section class="wrap hero hero-sm">
  <p class="mono small"><a class="muted" href="${url(lang, '/')}#projects">${t.backToProjects}</a></p>
  <p class="mono muted"><span class="accent">$</span> open ${p.slug}</p>
  <h1>${p.name} <span class="badge badge-live">${t.status.live}</span></h1>
  <p class="lead">${c.tagline}</p>
  <p class="prose-text">${c.intro}</p>
  <div class="actions">
    ${p.appStore ? `<a class="btn btn-primary" href="${p.appStore}">${t.download}</a>` : ''}
    <a class="btn btn-ghost" href="${url(lang, base + 'support/')}">${t.support}</a>
    <a class="btn btn-ghost" href="${url(lang, base + 'privacy/')}">${t.privacy}</a>
  </div>
  <p class="muted small">${c.availability}</p>
</section>

<section class="wrap section">
  <div class="grid">
    ${c.features.map(([h, d]) => `<div class="card"><h3>${h}</h3><p>${d}</p></div>`).join('\n    ')}
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <p class="mono accent small">// build</p>
      <h2>${c.buildTitle}</h2>
      <p class="mono muted small">${p.tech}</p>
    </div>
    <div class="prose">
      ${c.build.map((x) => `<p>${x}</p>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="wrap section">
  <p class="muted small">${c.disclaimer}</p>
</section>`;
  return layout({ lang, path: base, title: p.name, description: c.summary, body });
}

function privacyPage(lang, p) {
  const t = ui[lang];
  const base = `/projects/${p.slug}/`;
  const sections = p.privacy[lang]
    .map(([h, txt]) => (h ? `<h2>${h}</h2>\n  <p>${txt}</p>` : `<p>${txt}</p>`))
    .join('\n  ');
  const body = `
<article class="wrap doc">
  <p class="mono small"><a class="muted" href="${url(lang, base)}">← ${p.name}</a></p>
  <h1>${t.privacy}</h1>
  <p class="mono muted small">${t.lastUpdated}: ${p.privacy.updated[lang]}</p>
  ${sections}
</article>`;
  return layout({ lang, path: base + 'privacy/', title: `${t.privacy} – ${p.name}`, description: `${t.privacy} – ${p.name}`, body });
}

function supportPage(lang, p) {
  const t = ui[lang];
  const s = p.support[lang];
  const base = `/projects/${p.slug}/`;
  const body = `
<article class="wrap doc">
  <p class="mono small"><a class="muted" href="${url(lang, base)}">← ${p.name}</a></p>
  <h1>${t.support}</h1>
  <p>${s.intro}</p>
  <h2>${s.faqTitle}</h2>
  ${s.faq.map(([q, a]) => `<div class="card"><h3>${q}</h3><p>${a}</p></div>`).join('\n  ')}
  <h2>${s.contactTitle}</h2>
  <p>${s.contactText}</p>
  <p><a class="btn btn-primary" href="mailto:${p.supportEmail}">${p.supportEmail}</a></p>
  <p class="small"><a href="${url(lang, base + 'privacy/')}">${t.privacy}</a></p>
</article>`;
  return layout({ lang, path: base + 'support/', title: `${t.support} – ${p.name}`, description: s.intro, body });
}

function notFound() {
  const t = ui.en;
  const body = `
<section class="wrap hero">
  <p class="mono muted"><span class="accent">$</span> cd ??? <span class="error">— 404</span></p>
  <h1>${t.notFoundTitle}</h1>
  <p class="lead">${t.notFoundText}</p>
  <div class="actions">
    <a class="btn btn-primary" href="/">${t.home}</a>
    <a class="btn btn-ghost" href="/tr/">${ui.tr.home}</a>
  </div>
</section>`;
  return layout({ lang: 'en', path: '/', title: '404', description: t.notFoundText, body });
}

// ---------- üret ----------
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'public'), out, { recursive: true });

const pages = [];
for (const lang of langs) {
  write(url(lang, '/'), home(lang));
  write(url(lang, '/about/'), aboutPage(lang));
  pages.push(url(lang, '/'), url(lang, '/about/'));
  for (const p of live) {
    const base = `/projects/${p.slug}/`;
    write(url(lang, base), projectPage(lang, p));
    write(url(lang, base + 'privacy/'), privacyPage(lang, p));
    write(url(lang, base + 'support/'), supportPage(lang, p));
    pages.push(url(lang, base), url(lang, base + 'privacy/'), url(lang, base + 'support/'));
  }
}
write('404.html', notFound());

// sitemap.xml ve robots.txt
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.domain}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);

console.log(`✓ ${pages.length} sayfa üretildi → dist/`);
