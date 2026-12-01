import fs from 'node:fs';

/**
 * README の見出しと、最初の見出しから次の見出しまでの本文を取る。
 * アーカイブの手書きリストはサイト側で作り直すので、ここには含めない。
 * @param {string} readmePath
 */
export function readmeLead(readmePath) {
  const raw = fs.readFileSync(readmePath, 'utf8');
  const lines = raw.split(/\r?\n/);
  let title = 'AI Survey Report';
  /** @type {string[]} */
  const leadLines = [];
  let seenTitle = false;

  for (const line of lines) {
    if (!seenTitle) {
      const match = /^#\s+(.+?)\s*$/.exec(line);
      if (match) {
        title = match[1];
        seenTitle = true;
      }
      continue;
    }
    if (/^#{1,6}\s/.test(line)) break;
    if (line.trim() === '') {
      if (leadLines.length > 0) break;
      continue;
    }
    leadLines.push(line.trim());
  }

  return { title, lead: leadLines.join('') };
}
