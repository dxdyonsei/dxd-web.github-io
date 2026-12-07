export type CvRow = { year?: string; title: string; place?: string; sub?: string[] };
export type CvSection = { ko: string; en: string; rows: CvRow[] };

export const cv: CvSection[] = [
  { ko: '경력', en: 'Academic Position', rows: [
    { year: '2024', title: 'Assistant Professor', place: 'Yonsei University', sub: ['Department of Architecture and Architectural Engineering', 'Engineering Artificial Intelligence Research Institute'] },
    { year: '2022', title: 'Lecturer in Architecture', place: 'Harvard Graduate School of Design' },
    { title: 'CGBC Fellowship', place: 'Harvard Center for Green Buildings and Cities' },
  ] },
  { ko: '학력', en: 'Education', rows: [
    { year: '2022', title: 'Doctor of Design', place: 'Harvard Graduate School of Design' },
    { year: '2018', title: 'Master of Design', place: 'Harvard Graduate School of Design' },
    { year: '2016', title: 'Master of Science', place: 'Carnegie Mellon University' },
    { year: '2013', title: 'Bachelor of Architecture', place: 'Korea National University of Arts' },
  ] },
  { ko: '자격', en: 'License & Certificate', rows: [
    { year: '2021', title: 'WELL AP' },
    { year: '2021', title: 'LEED AP BD+C' },
    { year: '2019', title: 'Higher Education Teaching Certificate' },
    { year: '2013', title: 'Royal Institute of British Architects (RIBA) Part II' },
    { year: '2010', title: 'Royal Institute of British Architects (RIBA) Part I' },
  ] },
  { ko: '학회 활동', en: 'Service', rows: [
    { year: '2022', title: 'BTES', place: "Building Technology Educators' Society" },
    { year: '2021', title: 'KOBSIE, Board of Directors', place: 'Korean Building Scientists and Engineers Association in US' },
    { year: '2019', title: 'WID, Member', place: 'Womxn in Design at Harvard GSD' },
    { year: '2019', title: 'ASHRAE, Technical Committee', place: 'American Society of Heating, Refrigerating and Air-Conditioning Engineers' },
    { year: '2018', title: 'IBPSA / IBPSA-Boston, Member', place: 'International Building Performance Simulation Association' },
    { year: '2018', title: 'KSEA, Member', place: 'Korean-American Scientists and Engineers Association' },
    { year: '2018', title: 'TODAM, Board of Directors', place: "Harvard Korean Scholars' Research Talk Organization" },
  ] },
  { ko: '학술 참여', en: 'Participation', rows: [
    { year: '2026', title: 'ASim 2026 — 6th Asia Conference of IBPSA', place: 'Singapore · 4 papers' },
    { year: '2026', title: 'Global Fashion Management Conference 2026', place: 'Korean Hanok architecture paper' },
    { year: '2025', title: 'Building Simulation 2025 — 19th IBPSA Conference', place: 'Brisbane, Australia · 2 papers' },
    { year: '2025', title: 'Hallym BRAIN (Building Regional AI Network) Conference', place: 'AI-driven urban design paper' },
    { year: '2025', title: 'Architectural Institute of Korea Autumn Conference', place: 'RAG LLM for green building materials' },
    { year: '2024', title: 'ASim 2024 — IBPSA-Asia Conference', place: 'Data Science for Performance-Driven Design Class' },
    { year: '2023', title: 'Building Simulation 2023 — 18th IBPSA Conference', place: 'Shanghai, China' },
    { year: '2020', title: 'STEM Journal Club', place: 'Faculty Training and Professional Development' },
    { year: '2020', title: 'Building Performance Analysis Conference and SimBuild', place: 'ASHRAE & IBPSA-USA' },
    { year: '2019', title: 'Building Simulation 2019 — 16th IBPSA Conference', place: 'Rome, Italy' },
    { year: '2019', title: 'Harvard DDes Conference', place: 'Main Conference Organizer & Panel Discussion Coordinator' },
    { year: '2018', title: 'Building Performance Analysis Conference and SimBuild', place: 'ASHRAE & IBPSA-USA' },
    { year: '2017', title: 'Greenbuild 2017 International Conference and Expo' },
    { year: '2017', title: 'IBPSA 2017 International Conference' },
    { year: '2016', title: 'Fourth Annual Energy Careers Symposium', place: 'Scott Institute for Energy Innovation' },
    { year: '2015', title: 'ACADIA 2015 Conference', place: 'Computational Ecologies' },
    { year: '2015', title: 'ISSHBE 2015 Symposium', place: 'Predictive Modeling Network for Sustainable Human-Building Ecosystems' },
  ] },
  { ko: '편집위원', en: 'Editorial Board', rows: [
    { title: 'Built Environment and Power Systems', place: 'Editorial Board Member · Solarlits' },
    { title: 'Architectural Research', place: 'Editor · Springer Nature' },
  ] },
  { ko: '논문 심사', en: 'Invited Reviews', rows: [
    { title: 'Energy and Buildings' },
    { title: 'Building and Environment' },
    { title: 'Building Simulation' },
    { title: 'International Building Performance Simulation Association (IBPSA)' },
    { title: 'Sustainable Energy Technologies and Assessments' },
    { title: 'Science of the Total Environment' },
    { title: 'Journal of Architectural Engineering (ASCE)' },
  ] },
];
