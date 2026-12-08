import bibtexParse from 'bibtex-parse-js';
import raw from '../data/publications.bib?raw';

export type Pub = {
  key: string;
  kind: 'journal' | 'conference' | 'report';
  year: number;
  title: string;
  authors: string;
  venue: string;
  detail: string;
  doi?: string;
  url?: string;
  cover?: string;
  pdf?: string;
  selected: boolean;
};

const clean = (s = '') => s.replace(/\\&/g, '&').replace(/--/g, '–').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();

function kindOf(type: string): Pub['kind'] {
  const t = type.toLowerCase();
  if (t === 'article') return 'journal';
  if (t === 'inproceedings' || t === 'conference') return 'conference';
  return 'report';
}

/** "Han, Jung Min and Malkawi, Ali" -> "Han, J. M., Malkawi, A." */
function fmtAuthors(s: string) {
  if (clean(s).trim() === 'DXD Lab') return '';
  return clean(s)
    .split(/\s+and\s+/)
    .map((a) => {
      if (a === 'others') return 'et al.';
      const [last, first = ''] = a.split(',').map((x) => x.trim());
      const ini = first.split(/[\s-]+/).filter(Boolean).map((p) => (p.endsWith('.') ? p : p[0] + '.')).join(' ');
      return ini ? `${last}, ${ini}` : last;
    })
    .join(', ');
}

export function getPublications(): Pub[] {
  const entries = bibtexParse.toJSON(raw) as { citationKey: string; entryType: string; entryTags: Record<string, string> }[];
  return entries
    .map((e) => {
      const f: Record<string, string> = {};
      for (const [k, v] of Object.entries(e.entryTags)) f[k.toLowerCase()] = v;
      const vol = [f.volume, f.number ? `(${clean(f.number)})` : ''].join('');
      const detail = [vol, f.pages ? clean(f.pages).replace('--', '–') : ''].filter(Boolean).join(', ');
      return {
        key: e.citationKey,
        kind: kindOf(e.entryType),
        year: Number(clean(f.year)),
        title: clean(f.title),
        authors: fmtAuthors(f.author ?? ''),
        venue: clean(f.journal ?? f.booktitle ?? f.institution ?? f.publisher ?? ''),
        detail,
        doi: f.doi ? clean(f.doi) : undefined,
        url: f.url ? clean(f.url) : undefined,
        cover: f.cover ? clean(f.cover) : undefined,
        pdf: f.pdf ? clean(f.pdf) : undefined,
        selected: clean(f.keywords).includes('selected'),
      } satisfies Pub;
    })
    .sort((a, b) => b.year - a.year);
}
