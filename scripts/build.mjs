// Cross-platform static build script: runs Next.js export into /dist, copies .htaccess,
// and generates domain-matched static SEO/GEO files for urbanriserajendranagarvillas.in.
import {execFileSync} from 'node:child_process';
import {copyFileSync, existsSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const PRIMARY_ORIGIN = 'https://thelifescapevillas.in';
const SECONDARY_ORIGIN = 'https://urbanriserajendranagarvillas.in';
const SECONDARY_SLUG = 'urbanriserajendranagarvillas';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');

execFileSync(process.execPath, [nextBin, 'build'], {
  stdio: 'inherit',
  env: {...process.env, NODE_ENV: 'production'},
});

const htaccessSrc = path.join(root, 'public', '.htaccess');
const htaccessDst = path.join(distDir, '.htaccess');
if (existsSync(htaccessSrc)) {
  copyFileSync(htaccessSrc, htaccessDst);
}

/** Swap primary and secondary origins cleanly while keeping both domains intact in sameAs / alternate references. */
function rewriteForSecondary(content, mode) {
  if (mode === 'html') {
    const sameAsPrimary = `"sameAs":["${PRIMARY_ORIGIN}/","${SECONDARY_ORIGIN}/"]`;
    const sameAsSecondary = `"sameAs":["${SECONDARY_ORIGIN}/","${PRIMARY_ORIGIN}/"]`;
    return content
      .replaceAll(sameAsPrimary, '__SAME_AS_TOKEN__')
      .replaceAll(PRIMARY_ORIGIN, SECONDARY_ORIGIN)
      .replaceAll('__SAME_AS_TOKEN__', sameAsSecondary);
  }
  if (mode === 'llms') {
    return content
      .replace(`> Canonical URL: ${PRIMARY_ORIGIN}/`, `__CANONICAL_TOKEN__`)
      .replace(`> Also available at: ${SECONDARY_ORIGIN}/`, `__ALT_TOKEN__`)
      .replaceAll(PRIMARY_ORIGIN, SECONDARY_ORIGIN)
      .replace('__CANONICAL_TOKEN__', `> Canonical URL: ${SECONDARY_ORIGIN}/`)
      .replace('__ALT_TOKEN__', `> Also available at: ${PRIMARY_ORIGIN}/`);
  }
  return content.replaceAll(PRIMARY_ORIGIN, SECONDARY_ORIGIN);
}

const mirrorTargets = [
  {src: 'index.html', dst: `index-${SECONDARY_SLUG}.html`, mode: 'html'},
  {src: 'robots.txt', dst: `robots-${SECONDARY_SLUG}.txt`, mode: 'plain'},
  {src: 'sitemap.xml', dst: `sitemap-${SECONDARY_SLUG}.xml`, mode: 'plain'},
  {src: 'llms.txt', dst: `llms-${SECONDARY_SLUG}.txt`, mode: 'llms'},
];

for (const {src, dst, mode} of mirrorTargets) {
  const srcPath = path.join(distDir, src);
  if (!existsSync(srcPath)) continue;
  const original = readFileSync(srcPath, 'utf8');
  writeFileSync(path.join(distDir, dst), rewriteForSecondary(original, mode), 'utf8');
}
