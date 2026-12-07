// 연구과제. 여러 해에 걸친 과제는 하나로 묶었습니다. featured: true 는 홈 화면에 크게 표시됩니다.
export type Grant = {
  id: string;
  titleKo: string;
  titleEn: string;
  funderKo: string;
  funderEn: string;
  start: string; // YYYY-MM
  end: string;   // YYYY-MM
  role?: { ko: string; en: string };
  image: string;
  featured?: boolean;
};

export const grants: Grant[] = [
  {
    id: 'ketep-ess',
    titleKo: '공유형 ESS 중심 디지털 트윈·양자 최적화 기반 분산 에너지 자원 통합 운영 플랫폼',
    titleEn: 'Digital twin and quantum optimization platform for shared-ESS distributed energy resources',
    funderKo: '한국에너지기술평가원', funderEn: 'KETEP',
    start: '2026-07', end: '2028-12', role: { ko: '공동연구', en: 'Joint research' },
    image: '/images/grants/ketep-ess.jpg', featured: true,
  },
  {
    id: 'nrf-zeb',
    titleKo: 'ZEB 구현을 위한 AI 기반 에너지 생산·절감형 건축자재 응용기술 연구실',
    titleEn: 'AI-based energy-generating and energy-saving building materials lab for zero-energy buildings',
    funderKo: '한국연구재단', funderEn: 'National Research Foundation of Korea',
    start: '2025-06', end: '2028-05',
    image: '/images/grants/nrf-zeb.jpg', featured: true,
  },
  {
    id: 'heritage',
    titleKo: '기후피해 회복을 위한 건축유산정보모델 통합연계 복원 프로세스 자동화 시스템 개발 및 실증',
    titleEn: 'Automated restoration workflow with heritage building information models for climate-damage recovery',
    funderKo: '국립문화유산연구원', funderEn: 'National Research Institute of Cultural Heritage',
    start: '2026-04', end: '2028-12',
    image: '/images/grants/heritage.jpg', featured: true,
  },
  {
    id: 'quantum',
    titleKo: '가변 규모 건물 성능 데이터 범용 모델을 위한 양자컴퓨팅·양자 머신러닝',
    titleEn: 'Quantum computing and quantum machine learning for general building performance models',
    funderKo: '연세대학교 양자컴퓨터 난제도전', funderEn: 'Yonsei Quantum Computing Grand Challenge',
    start: '2024-08', end: '2026-11',
    image: '/images/grants/quantum.jpg',
  },
  {
    id: 'ai-univ',
    titleKo: 'AI 중심대학 (연세대학교)',
    titleEn: 'AI-Centered University Program (Yonsei University)',
    funderKo: '정보통신기획평가원', funderEn: 'IITP',
    start: '2026-01', end: '2028-12',
    image: '/images/grants/ai-univ.jpg',
  },
  {
    id: 'dl-bps',
    titleKo: '딥러닝 기반 건축 성능 평가 모델 개발 및 프레임워크',
    titleEn: 'Deep learning-based building performance evaluation models and framework',
    funderKo: '연세대학교', funderEn: 'Yonsei University',
    start: '2024-05', end: '2027-04',
    image: '/images/grants/dl-bps.jpg',
  },
  {
    id: 'climate',
    titleKo: '전환적 기후 변화 대응 연구와 교육',
    titleEn: 'Transformative climate change research and education',
    funderKo: '연세대학교 초학제융복합연구', funderEn: 'Yonsei Transdisciplinary Research Program',
    start: '2024-10', end: '2026-09',
    image: '/images/grants/climate.jpg',
  },
  {
    id: 'edu',
    titleKo: '기술-디자인 융합형 건축교육 연구단',
    titleEn: 'Technology-design convergence architectural education research group',
    funderKo: '한국연구재단', funderEn: 'National Research Foundation of Korea',
    start: '2026-03', end: '2027-02',
    image: '/images/grants/edu.jpg',
  },
  {
    id: 'infra',
    titleKo: 'AI 영상 판독과 잔존수명 예측 기반 지하 인프라 통합 유지관리',
    titleEn: 'AI image inspection and remaining-life prediction for underground infrastructure',
    funderKo: '중소기업기술정보진흥원', funderEn: 'TIPA',
    start: '2025-05', end: '2025-12', role: { ko: '공동연구', en: 'Joint research' },
    image: '/images/grants/infra.jpg',
  },
];

export const isOngoing = (g: Grant, now = new Date()) => {
  const [y, m] = g.end.split('-').map(Number);
  return new Date(y, m, 0) >= now;
};
export const period = (g: Grant) => `${g.start.replace('-', '.')} – ${g.end.replace('-', '.')}`;
