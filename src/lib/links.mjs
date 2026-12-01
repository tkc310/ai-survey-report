import path from 'node:path';
import { base, repoUrl } from '../../site.config.mjs';

/**
 * レポート Markdown 内の相対リンクを、公開サイトのパスか
 * リポジトリ上の logs（サイトには出さない）への URL に変える。
 * @param {string} url
 * @param {string} fromDir リンク元ファイルのディレクトリ
 * @param {string} root リポジトリルート
 */
export function rewriteHref(url, fromDir, root) {
  if (!url || /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('#') || url.startsWith('//')) {
    return url;
  }

  const hashIndex = url.indexOf('#');
  const beforeHash = hashIndex === -1 ? url : url.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : url.slice(hashIndex);
  const queryIndex = beforeHash.indexOf('?');
  const pathname = queryIndex === -1 ? beforeHash : beforeHash.slice(0, queryIndex);
  const query = queryIndex === -1 ? '' : beforeHash.slice(queryIndex);
  if (!pathname) return url;

  const isDir = pathname.endsWith('/');
  const abs = path.resolve(fromDir, pathname);
  const reportsRoot = path.join(root, 'reports');
  const relReports = path.relative(reportsRoot, abs);

  if (abs.endsWith('.md') && isInside(relReports)) {
    const noExt = relReports.slice(0, -'.md'.length).split(path.sep).join('/');
    return `${base}/reports/${noExt}/${query}${hash}`;
  }

  const relRepo = path.relative(root, abs);
  if (isInside(relRepo)) {
    const repoPath = relRepo.split(path.sep).join('/');
    if (repoPath === 'logs' || repoPath.startsWith('logs/')) {
      const kind = isDir ? 'tree' : 'blob';
      return `${repoUrl}/${kind}/main/${repoPath}${query}${hash}`;
    }
  }

  return url;
}

/** @param {string} relative path.relative の結果 */
function isInside(relative) {
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative);
}
