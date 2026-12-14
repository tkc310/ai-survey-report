import fs from 'node:fs';
import path from 'node:path';

const WEEKLY_RE = /^\d{4}-\d{2}-\d{2}\.md$/;
const MONTHLY_RE = /^\d{4}-\d{2}-summary\.md$/;

/** @param {string} filename 拡張子付きのファイル名 */
export function kindOf(filename) {
  if (WEEKLY_RE.test(filename)) return 'weekly';
  if (MONTHLY_RE.test(filename)) return 'monthly';
  if (filename.endsWith('.md')) return 'other';
  return null;
}

/**
 * コンテンツコレクションの filePath を年とスラッグに分ける。
 * `reports/2026/2026-11-28.md` と `2026/2026-11-28.md` の両方を受ける。
 * @param {string} filePath
 */
export function parseReportFile(filePath) {
  const normalized = filePath.replaceAll('\\', '/').replace(/^\.\//, '');
  const match =
    normalized.match(/(?:^|\/)reports\/(\d{4})\/([^/]+)\.md$/) ??
    normalized.match(/^(\d{4})\/([^/]+)$/);
  if (!match) {
    throw new Error(`reports の配置が想定外です: ${filePath}`);
  }
  const [, year, slug] = match;
  const kind = kindOf(`${slug}.md`);
  if (!kind) {
    throw new Error(`reports のファイル名を分類できません: ${filePath}`);
  }
  return { year, slug, kind };
}

/** @param {string | undefined} markdown @param {string} fallback */
export function titleFromMarkdown(markdown, fallback) {
  const match = markdown?.match(/^#\s+(.+)\s*$/m);
  const title = match?.[1]?.trim();
  return title || fallback;
}

/**
 * @param {string | undefined} markdown
 * @param {number} [limit]
 */
export function leadFromMarkdown(markdown, limit = 180) {
  if (!markdown) return '';
  const lines = markdown.split(/\r?\n/);
  let pastTitle = false;
  /** @type {string[]} */
  const buf = [];
  for (const line of lines) {
    if (!pastTitle) {
      if (/^#\s+/.test(line)) pastTitle = true;
      continue;
    }
    if (/^#{1,6}\s/.test(line)) break;
    if (line.trim() === '') {
      if (buf.length > 0) break;
      continue;
    }
    buf.push(line.trim());
  }
  const text = buf
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  const sentenceEnd = text.indexOf('。');
  const sentence = sentenceEnd === -1 ? text : text.slice(0, sentenceEnd + 1);
  if (sentence.length <= limit) return sentence;
  return `${sentence.slice(0, limit).trimEnd()}…`;
}

/**
 * reports/YYYY/*.md をファイルシステムから集める。一覧の手編集は不要。
 * @param {string} reportsDir
 */
export function listReportFiles(reportsDir) {
  if (!fs.existsSync(reportsDir)) return [];
  /** @type {{ year: string, slug: string, kind: string, title: string, filePath: string }[]} */
  const items = [];
  const years = fs
    .readdirSync(reportsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
    .map((entry) => entry.name);

  for (const year of years) {
    const dir = path.join(reportsDir, year);
    for (const name of fs.readdirSync(dir)) {
      const kind = kindOf(name);
      if (!kind) continue;
      const full = path.join(dir, name);
      if (!fs.statSync(full).isFile()) continue;
      const slug = name.slice(0, -'.md'.length);
      const markdown = fs.readFileSync(full, 'utf8');
      items.push({
        year,
        slug,
        kind,
        title: titleFromMarkdown(markdown, slug),
        filePath: path.posix.join('reports', year, name),
      });
    }
  }
  return items;
}

/** 年、ファイル名の降順（ISO 日付は辞書順が新しい順になる）。 */
export function sortNewest(items) {
  return [...items].sort((a, b) => {
    if (a.year !== b.year) return b.year.localeCompare(a.year);
    return b.slug.localeCompare(a.slug);
  });
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/**
 * スラッグ先頭の ISO 日付を一覧用の表記にする。日付が無ければ null。
 * @param {string} slug
 */
export function dateParts(slug) {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(slug);
  if (!match) return null;
  const [, y, m, d] = match;
  const year = Number(y);
  const month = Number(m);
  if (!d) {
    return { year, month, day: null, weekday: null, monthKey: `${y}-${m}`, label: `${year}年${month}月` };
  }
  const day = Number(d);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return { year, month, day, weekday, monthKey: `${y}-${m}`, label: `${month}/${day}（${weekday}）` };
}

/**
 * Markdown の一行を、リンク・強調・コード・出典記号を外した素の文にする。
 * @param {string} text
 */
export function plainText(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[[A-Z]{1,3}\d*\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 見出しに keyword を含む ## 節の、最上位の箇条書きを素の文で返す。
 * 箇条が太字で始まるときは、その太字の部分だけを取る。
 * @param {string | undefined} markdown
 * @param {string} keyword
 * @param {number} [limit]
 */
export function bulletsUnder(markdown, keyword, limit = 4) {
  if (!markdown) return [];
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => /^##\s/.test(line) && line.includes(keyword));
  if (start === -1) return [];
  /** @type {string[]} */
  const out = [];
  for (const line of lines.slice(start + 1)) {
    if (/^#{1,6}\s/.test(line)) break;
    const item = /^[-*]\s+(.+)$/.exec(line);
    if (!item) continue;
    const bold = /^\*\*(.+?)\*\*/.exec(item[1]);
    out.push(plainText(bold ? bold[1] : item[1]));
    if (out.length >= limit) break;
  }
  return out;
}

/** 一覧と各ページで使う、種類ごとの表示名。 */
export const KIND_LABEL = {
  weekly: '週次レポート',
  monthly: '月次サマリー',
  other: 'アドホック調査',
};
