import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { base } from '../site.config.mjs';
import { rewriteHref } from '../src/lib/links.mjs';
import { listReportFiles, sortNewest } from '../src/lib/reports.mjs';
import { readmeLead } from '../src/lib/readme.mjs';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = path.join(root, 'docs');
const reportsDir = path.join(root, 'reports');
let failed = false;

function fail(message) {
  failed = true;
  console.error(`ng: ${message}`);
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

const reports = sortNewest(listReportFiles(reportsDir));
const indexPath = path.join(dist, 'index.html');
if (!fs.existsSync(indexPath)) {
  fail('docs/index.html がありません');
} else {
  const index = read(indexPath);
  if (!index.includes('<html lang="ja">')) fail('一覧の lang が ja ではありません');
  if (!index.includes('name="viewport"')) fail('一覧に viewport がありません');
  if (!index.includes('rel="icon"')) fail('一覧にアイコンがありません');
  if (!fs.existsSync(path.join(dist, 'favicon.svg'))) fail('favicon.svg が docs にありません');
  if (!fs.existsSync(path.join(dist, '.nojekyll'))) fail('docs/.nojekyll がありません');

  const { lead } = readmeLead(path.join(root, 'README.md'));
  const snippet = lead.slice(0, 40);
  if (snippet && !index.includes(snippet)) fail('一覧に README の導入文がありません');

  const weeklies = reports.filter((item) => item.kind === 'weekly');
  const monthlies = reports.filter((item) => item.kind === 'monthly');
  assertOrder(index, weeklies, '週次');
  assertOrder(index, monthlies, '月次');

  for (const item of reports.filter((entry) => entry.kind === 'other')) {
    if (!index.includes(pageHref(item))) fail(`一覧にアドホックがありません: ${item.slug}`);
  }

  if (weeklies[0]) {
    const latestHref = pageHref(weeklies[0]);
    const latestAt = index.indexOf('class="latest"');
    const hrefAt = index.indexOf(latestHref);
    if (latestAt === -1 || hrefAt === -1 || hrefAt < latestAt) {
      fail('最新号のリンクが週次の先頭になっていません');
    }
  }
}

const readme = read(path.join(root, 'README.md'));
if (!readme.includes('https://tkc310.github.io/ai-survey-report/')) {
  fail('README に https://tkc310.github.io/ai-survey-report/ がありません');
}

if (fs.existsSync(path.join(dist, 'logs'))) fail('logs が docs に含まれています');

for (const item of reports) {
  const page = path.join(dist, 'reports', item.year, item.slug, 'index.html');
  if (!fs.existsSync(page)) {
    fail(`ページがありません: ${item.year}/${item.slug}`);
    continue;
  }
  const html = read(page);
  if (!html.includes('<html lang="ja">')) fail(`${item.slug} の lang が ja ではありません`);
  if (!html.includes('name="viewport"')) fail(`${item.slug} に viewport がありません`);
  if (!html.includes(`href="${base}/"`)) fail(`${item.slug} から一覧へ戻れません`);

  const sourcePath = path.join(reportsDir, item.year, `${item.slug}.md`);
  const source = read(sourcePath);
  if (/^\|.*\|$/m.test(source) && source.includes('|')) {
    const hasSeparator = /\|[ -:|]+\|/.test(source);
    if (hasSeparator && (!html.includes('<table') || !html.includes('table-scroll'))) {
      fail(`${item.slug} の表がスクロールできる HTML になっていません`);
    }
  }

  const localMd = [...html.matchAll(/href="([^"]+\.md)"/g)]
    .map((match) => match[1])
    .filter((href) => !/^https?:/i.test(href));
  if (localMd.length > 0) {
    fail(`${item.slug} に未変換の .md リンクがあります: ${localMd.join(', ')}`);
  }

  for (const match of source.matchAll(/\]\(([^)\s]+)\)/g)) {
    const original = match[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(original) || original.startsWith('#')) continue;
    const expected = rewriteHref(original, path.dirname(sourcePath), root);
    if (expected !== original && !html.includes(expected)) {
      fail(`${item.slug} のリンクが変換されていません: ${original} -> ${expected}`);
    }
  }
}

const htmlFiles = walk(dist).filter((file) => file.endsWith('.html'));
const expectedCount = reports.length + 1;
if (htmlFiles.length !== expectedCount) {
  fail(`HTML が ${htmlFiles.length} 件です。想定は一覧 + レポート ${reports.length} 件です`);
}

if (failed) process.exit(1);
console.log(`ok: レポート ${reports.length} 件。最新の週次は ${reports.find((item) => item.kind === 'weekly')?.slug ?? 'なし'}`);

function pageHref(item) {
  return `${base}/reports/${item.year}/${item.slug}/`;
}

function assertOrder(index, items, label) {
  let position = -1;
  for (const item of items) {
    const href = pageHref(item);
    const at = index.indexOf(href);
    if (at === -1) {
      fail(`一覧に${label}がありません: ${item.slug}`);
      continue;
    }
    if (at < position) fail(`${label}が新しい順ではありません: ${item.slug}`);
    position = at;
  }
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}
