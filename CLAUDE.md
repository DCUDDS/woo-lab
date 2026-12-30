# Woo Lab 홈페이지 관리 규칙

이 저장소는 대구가톨릭대학교 제약공학과 우미란 교수 연구실(Woo Lab) 홈페이지다.
경상국립대학교 약학대학 PRECISE Lab(천승현 교수) 홈페이지 구조를 그대로 가져와 내용만 바꾼 것이다.
사용자는 GitHub과 코딩에 익숙하지 않다. 설명은 쉬운 한국어로 하고, git 용어(커밋, 푸시, 브랜치)를 쓸 때는 한 번씩 풀어서 말한다.

## 처음 받았을 때 확인할 것 (완료되면 이 구역을 지운다)
아래 항목은 임시 값이거나 비어 있다. 사용자에게 한 번에 묶어서 묻고, 답을 받은 항목부터 채운다.
- 연구실 이름: 현재 임시로 "Woo Lab". 다른 이름(약자 포함)을 원하면 6개 HTML의 title·로고 alt·brand-fallback·footer, index.html hero-label과 "Our Focus" 블록, 본문 속 "Woo Lab"을 모두 바꾼다.
- 로고: images/lab-logo.png 파일이 아직 없어서 헤더에 글자 "Woo Lab"이 대신 표시된다(onerror 처리). 로고 이미지를 받으면 그 이름으로 저장한다(투명 배경 PNG, 가로형).
- people.html: [직위 입력], [이전 경력 입력], [학위 입력] 자리, PI 사진(images/piprofile.jpg — 없으면 이니셜 MW 표시), 연구원 카드 2개(지금은 예시).
- contact.html: [건물명·호실 입력], [이메일 입력], [전화번호 입력]. 이메일·전화는 원래 양식처럼 <a href="mailto:...">, <a href="tel:+82-...">로 넣는다. 지도는 현재 "대구가톨릭대학교 효성캠퍼스" 검색어로 되어 있으니, 건물을 알려주면 그 건물 좌표(q=위도,경도&z=18)로 바꾼다.
- publications.html: PubMed에서 저자 "Woo MR" + 소속(한양대 약대, 대구가톨릭대 제약공학과, Georgia Tech)으로 찾은 논문과 공동연구자 홈페이지에 실린 논문 27편을 넣어 두었다. 동명이인이 섞였거나 빠진 논문이 있는지 사용자에게 확인받는다. 공동 제1저자·교신저자 표시는 아직 반영하지 않았다.
- 연구 분야 5개(research.html)와 About 문구(index.html)는 위 논문을 바탕으로 작성한 초안이다. 사용자가 실제 연구 방향과 다르다고 하면 그에 맞게 고친다.
- 이미지: research-*.jpg, research-framework.jpg, home-hero.jpg는 아직 PRECISE Lab 그림을 임시로 둔 상태다. 사용자가 GPT로 새로 만들어 주면 교체한다(아래 '이미지' 참고). 연구 모식도는 PRECISE Lab 글자가 들어 있으므로 반드시 교체해야 한다.

## 기본 작업 방식
- 사이트는 다중 페이지 구조: index.html(히어로 + About + Research Areas 요약 + Latest News), research.html, people.html, publications.html, news.html, contact.html + 공용 style.css, script.js + images/ 폴더. GitHub Pages가 main 브랜치를 배포한다.
- 헤더(로고 + 메뉴)와 푸터는 6개 HTML 파일에 같은 마크업이 각각 들어 있다. 메뉴·로고·푸터를 바꿀 때는 6개 파일을 모두 수정한다. 현재 페이지 메뉴에는 class="active" aria-current="page"를 붙인다.
- 스타일은 style.css, 스크립트(구 주소 index.html#research 등의 리다이렉트, 논문 번호·연도별 개수 자동 생성)는 script.js에서만 수정한다.
- 요청을 받으면 수정 → 브라우저(Playwright)로 바뀐 페이지를 데스크톱 1400px, 모바일 390px 화면 확인 → main에 바로 커밋·푸시한다. main에 직접 푸시할 수 없는 환경이면 작업 브랜치에 푸시한 뒤 풀 리퀘스트를 만들고, 사용자에게 GitHub에서 "Merge pull request" 버튼을 누르는 방법을 알려준다.
- 결과가 달라지는 정보(저자 순서, 직위, 어느 사진을 바꿀지 등)가 모호할 때만 질문한다.
- 기존 마크업·클래스·들여쓰기 양식을 그대로 따른다. 새 양식을 만들지 않는다.
- 커밋 메시지는 영어 한 줄로 무엇을 바꿨는지 쓴다.
- 작업이 끝나면 무엇을 바꿨는지 한국어로 2~3줄 보고하고, 사이트 반영까지 1~2분 걸린다고 알려준다.

## Publications
- publications.html. 연도별 <details class="publication-year"> 블록 안의 <div class="publication"> 항목. 최신 논문이 맨 위.
- 항목 구조: .pub-number(빈 div, 자동 번호) + .pub-title(저자. 제목.) + .pub-info(<em>저널</em>. 연도;권(호):페이지.)
- 본인 이름은 <strong>Mi Ran Woo</strong>, 공동 제1저자는 * (페이지 아래 "* Co-first authors." 안내가 있다).
- DOI, PMID, 제목만 주어져도 PubMed/Crossref에서 서지정보를 확인해 채운다. 확인되지 않는 정보는 지어내지 말고 묻는다.
- 해당 연도 블록이 없으면 기존 블록을 복제해 만들고, 최신 연도 블록만 open.

## People
- people.html. 기존 멤버 카드 마크업을 복제해 추가·수정한다. 졸업·퇴임은 기존에 Alumni 구역이 있으면 그쪽으로 옮기고, 없으면 어떻게 할지 묻는다.
- 멤버 사진은 images/people/영문이름.jpg, 카드의 이니셜(member-fallback)도 함께 바꾼다.

## 이미지
- 사진은 긴 변 1200px 이하 JPG(품질 85 내외, 가능하면 300KB 이하)로 변환해 images/ 아래에 영문 소문자-하이픈 파일명으로 저장. 새 멤버 사진은 images/people/.
- "이 이미지로 바꿔줘"면 새 파일로 교체하고, 이전 파일은 다른 곳에서 참조하지 않는지 확인한 뒤 삭제한다. 그림 내용이 바뀌면 img의 alt 설명도 새 그림에 맞게 고친다.
- 모든 img에 alt를 단다.
- 새 그림 생성 프롬프트는 저장소의 IMAGE_PROMPTS.md에 있다. 사용자가 다른 그림을 원하면 같은 스타일로 프롬프트를 새로 써 준다.

## 연구 모식도·일러스트
- 연구 모식도 images/research-framework.jpg (가로로 긴 그림, 약 1880×830 — 글자가 많은 그림이라 1200px 규칙의 예외. research.html 소개글 아래와 index.html Research Areas 요약 블록의 <figure class="research-framework">). 흐름: Drug candidates → Formulation design(01~04 + AI) → Patient benefit.
- 홈 상단 사진 images/home-hero.jpg (약 1980×790 — 히어로 전체 폭에 깔리므로 1200px 규칙의 예외). index.html의 .hero-wrap 안 <figure class="hero-image">. 데스크톱(1101px 이상)은 사진이 히어로 아래쪽 전체 폭에 깔리고, 흰색 그라데이션으로 왼쪽(글 영역)은 흐린 워터마크·오른쪽은 선명하게 보인다. 그래서 사진의 중요한 내용은 오른쪽 절반에 있어야 한다. 1100px 이하는 사진이 글 위 띠로 올라간다.
- 분야별 그림 images/research-{oral,lai,nano,topical,ai}.jpg (1200×800, research.html 각 .research-item의 <figure class="research-image">). 01 Oral Bioavailability, 02 Long-acting Injectables, 03 Nanoparticle & Micelle Carriers, 04 Topical & Transdermal, 05 AI-driven Formulation Design. 세로 목록이며 짝수 항목은 그림이 왼쪽.
- 분야별 그림·모식도 스타일: 귀여운 3D 클레이 미니어처 일러스트(밝은 배경 위에 노트북 화면의 분석 그래프 + 제형/약 + 연구 주제 요소). 사진 장면이나 추상 이미지는 쓰지 않는다. 사용자가 AI(GPT)로 생성해 제공한다.
- Formulation Platforms & Methods(research.html): 3열×2행. 1행 Platform(Solid Dispersion & Inclusion, Lipid-based Systems, Polymeric Carriers), 2행 Method(Particle Engineering, Characterization & PK, Machine Learning & QbD, 윗선 브론즈). 카드는 아이콘 + 구분 라벨 + 제목 + 설명 + 키워드 칩. 아이콘 images/approach-{sd,lipid,polymer,particle,charac,ml}.svg (64×64 색 채운 플랫 아이콘, 아래 색상만 사용).
- 색상: --main #174A45, --accent #B5844A, --gray #6F7774, --line #E3E7E5. 보조 틸 #2E6B64 #5E938B #A9C8C2 #DCEAE7 #F2F7F6, 보조 브론즈 #D9B98C #F3E7D6 #8C6334. 연구실 색을 바꾸고 싶다고 하면 style.css의 :root 변수와 SVG 아이콘 색을 함께 바꾸고, 그림 프롬프트의 색 지정도 바꿔 준다.

## News
- news.html. 논문 게재, 수상, 과제 선정, 멤버 합류 등은 요청 시 news.html의 news-list에 기존 형식으로 추가한다(최신이 위, 날짜는 "MAR 2027" 형식).
- index.html의 Latest News 블록에도 같은 항목이 복사되어 있으므로 함께 수정한다(최신 2~3개만 유지).
