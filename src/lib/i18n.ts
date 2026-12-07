export type Lang = 'ko' | 'en';

export const nav = [
  { key: 'research', ko: '연구', en: 'Research', path: 'research/' },
  { key: 'people', ko: '사람들', en: 'People', path: 'people/' },
  { key: 'publications', ko: '논문', en: 'Publications', path: 'publications/' },
  { key: 'software', ko: '소프트웨어', en: 'Software', path: 'software/' },
  { key: 'news', ko: '소식', en: 'News', path: 'news/' },
  { key: 'join', ko: '함께하기', en: 'Join', path: 'join/' },
] as const;

/** 언어별 경로. 한국어는 /, 영어는 /en/ 아래. */
export function href(lang: Lang, path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${lang === 'en' ? '/en' : ''}/${path}`;
}

export function asset(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export const t = (lang: Lang, ko: string, en: string) => (lang === 'ko' ? ko : en);

export const roleLabel: Record<string, { ko: string; en: string }> = {
  postdoc: { ko: '박사후연구원', en: 'Postdoctoral Researcher' },
  phd: { ko: '박사과정', en: 'PhD Student' },
  integrated: { ko: '석박통합과정', en: 'Integrated PhD Student' },
  ms: { ko: '석사과정', en: "Master's Student" },
  intern: { ko: '학부 연구 인턴', en: 'Undergraduate Intern' },
  staff: { ko: '연구원', en: 'Researcher' },
};

export const tagLabel: Record<string, { ko: string; en: string }> = {
  paper: { ko: '논문', en: 'Paper' },
  event: { ko: '행사', en: 'Event' },
  award: { ko: '수상', en: 'Award' },
  people: { ko: '사람', en: 'People' },
  etc: { ko: '소식', en: 'News' },
};

export function fmtDate(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}
