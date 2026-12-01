import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rewriteHref } from '../lib/links.mjs';

const root = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));

function rewriteNode(node, ctx) {
  if (!ctx.fileURL || typeof node.url !== 'string') return;
  const dir = path.dirname(fileURLToPath(ctx.fileURL));
  const next = rewriteHref(node.url, dir, root);
  if (next !== node.url) ctx.setField(node, 'url', next);
}

/** レポート同士の相対リンクと、logs へのリンクを公開 URL に合わせる。 */
export function rewriteLocalLinks() {
  return {
    name: 'rewrite-local-links',
    link: rewriteNode,
    definition: rewriteNode,
    image: rewriteNode,
  };
}

/** 横に長い表を、画面幅の中でスクロールできるように包む。 */
export function wrapTables() {
  return {
    name: 'wrap-tables',
    element: {
      filter: ['table'],
      visit(node, ctx) {
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-scroll'] },
          children: [],
        });
      },
    },
  };
}
