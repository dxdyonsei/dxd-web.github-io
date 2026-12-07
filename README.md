# DXD Lab 홈페이지

연세대학교 건축공학과 DXD 연구실 홈페이지입니다. [Astro](https://astro.build)로 만든 정적 사이트이고, `main` 브랜치에 올리면 GitHub Pages로 자동 배포됩니다.

한국어 페이지는 `/`, 영어 페이지는 `/en/` 아래에 있습니다.

현재 주소: https://dxdyonsei.github.io/dxd-web.github-io/

## 내용 고치는 법

대부분은 파일 하나를 추가하거나 고치면 끝납니다. GitHub 웹사이트에서 파일을 열고 연필 아이콘으로 바로 고쳐도 됩니다.

| 하고 싶은 일 | 고칠 파일 |
| --- | --- |
| 논문 추가 | `src/data/publications.bib` 에 BibTeX 항목 추가. 홈에 띄우려면 `keywords = {selected}` |
| 구성원 추가 | `src/content/members/` 에 `이름.md` 파일 추가 (아래 예시) |
| 졸업 처리 | 그 사람 파일에서 `status: alumni` 로 바꾸고 `currentPosition` 입력 |
| 소식 추가 | `src/content/news/` 에 `날짜-제목.md` 추가 |
| 소프트웨어 추가 | `src/content/software/` 에 파일 추가 |
| 연구 분야, 연락처 | `src/data/lab.ts` |
| 색, 글꼴 | `src/styles/global.css` 맨 위 변수 |

### 구성원 파일 예시

```md
---
name: Gildong Hong
nameKo: 홍길동        # 선택. 한국어 페이지에 표시
role: ms              # phd, integrated, ms, postdoc, intern, staff
status: current       # current 또는 alumni
order: 5              # 작을수록 앞에
photo: /images/people/gildong-hong.jpg   # 선택. public/images/people/ 에 사진을 넣으세요
---

자기소개를 여기에 씁니다.
```

### 소식 파일 예시

```md
---
title: "논문이 Energy and Buildings에 게재되었습니다"
titleEn: "Paper published in Energy and Buildings"
date: 2026-12-01
tag: paper            # paper, event, award, people, etc
link: https://doi.org/...   # 선택
---

본문(선택).
```

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev     # http://localhost:4321
```

## 배포

1. GitHub 저장소 Settings > Pages 에서 Source를 **GitHub Actions** 로 선택합니다.
2. 기본값은 `SITE=https://dxdyonsei.github.io`, `BASE_PATH=/dxd-web.github-io/` 입니다. 바꾸려면 Settings > Secrets and variables > Actions > Variables 에 같은 이름으로 넣습니다.
3. `dxd.yonsei.ac.kr` 를 연결할 때는 Pages 설정에서 도메인을 입력하고, 학교 전산 담당에게 DNS CNAME 변경을 요청합니다. 이때 Variables 에 `SITE=https://dxd.yonsei.ac.kr`, `BASE_PATH=/` 를 넣습니다.
