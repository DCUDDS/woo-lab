# DDS Lab 홈페이지 관리 규칙

이 저장소는 대구가톨릭대학교 제약공학과 우미란 교수 연구실(DDS Lab) 홈페이지다.
경상국립대학교 약학대학 PRECISE Lab(천승현 교수) 홈페이지 구조를 그대로 가져와 내용만 바꾼 것이다.
사용자는 GitHub과 코딩에 익숙하지 않다. 설명은 쉬운 한국어로 하고, git 용어(커밋, 푸시, 브랜치)를 쓸 때는 한 번씩 풀어서 말한다.

## 아직 남은 것 (완료되면 지운다)
- 연구원 3명(홍지호, 우상현, 최은율)의 영문 이름, 연구 주제. 홍지호의 사진(우상현 사진은 images/people/member-02.jpg, 최은율 사진은 member-03.jpg, 영문 이름을 받으면 파일명을 바꾼다). 지금은 한글 이름과 과정만 표시한다. 영문 이름을 추측해서 쓰지 않는다.
- PI의 학력·경력 중 박사학위 연도.
- 논문 25편은 PubMed·Crossref에서 확인해 넣었다(정오표와 동명이인 논문 제외). 빠진 논문이 있는지 사용자 확인이 필요하다. 교신저자 표시는 하지 않았다.
- 연구 분야 설명(research.html)은 초안이다(index.html의 About 문구는 사용자가 준 한글·영문 원문이다). 사용자가 다르다고 하면 고친다.

## 기본 작업 방식
- 사이트는 다중 페이지 구조: index.html(히어로 + About + Research Areas 요약 + Latest News), research.html, people.html, publications.html, news.html, contact.html + 공용 style.css, script.js + images/ 폴더. GitHub Pages가 main 브랜치를 배포한다.
- 헤더(로고 + 메뉴)와 푸터는 6개 HTML 파일에 같은 마크업이 각각 들어 있다. 메뉴·로고·푸터를 바꿀 때는 6개 파일을 모두 수정한다. 현재 페이지 메뉴에는 class="active" aria-current="page"를 붙인다.
- 로고는 images/lab-logo.png(투명 배경, 가로형, 파란색 마이크로니들 그림 + "DDS Lab"). 바꿀 때는 같은 이름으로 덮어쓴다.
- style.css를 수정하면 6개 HTML의 style.css?v=날짜 숫자도 함께 새 값으로 바꾼다(브라우저가 예전 파일을 보여주지 않게 하기 위함).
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

## Contact
- contact.html 지도는 성토마스관(D9) 좌표 q=35.911413,128.805766&z=18 이다. 구글 지도에는 이 건물이 옛 이름 "대구가톨릭대학교 과학관"으로 등록돼 있다(사용자가 확인).

## 이미지
- 사진은 긴 변 1200px 이하 JPG(품질 85 내외, 가능하면 300KB 이하)로 변환해 images/ 아래에 영문 소문자-하이픈 파일명으로 저장. 새 멤버 사진은 images/people/.
- "이 이미지로 바꿔줘"면 새 파일로 교체하고, 이전 파일은 다른 곳에서 참조하지 않는지 확인한 뒤 삭제한다. 그림 내용이 바뀌면 img의 alt 설명도 새 그림에 맞게 고친다.
- 연구실 사진 images/lab-{overview,microscopes,main-room,wet-bench,centrifuge}.jpg는 index.html의 Our Laboratory 구역(.lab-photos, 3칸 배치, 첫 사진은 두 칸)에 있다.
- 실제 마이크로니들 사진 images/microneedle-{array,fluorescence}.jpg는 research.html 02 Microneedles 큰 사진 아래(.research-photos)에 있다. 원본이 작아(array 243px, fluorescence 442px) 크게 쓰지 않는다. 고해상도 원본을 받으면 교체한다.
- 03 Nanoparticle에는 전자현미경 사진 images/particles-sem-{spherical,rough}.jpg, 04 Topical에는 STAR particles 사진 images/star-particles-{skin,formulation}.jpg가 있다(999×740).
- 모든 img에 alt를 단다.
- IMAGE_PROMPTS.md는 3D 일러스트용 프롬프트다(지금은 3D 그림을 쓰지 않는다). 사용자가 그림을 요청할 때만 참고한다.

## 연구 모식도·일러스트
- 사용자가 "AI스러운" 3D 일러스트를 줄이길 원해 02·03·04의 3D 그림은 실제 사진으로 바꿨다. 01 Oral과 05 AI도 사용자가 준 사진풍 그림으로 바꿔, 3D 그림은 이제 쓰지 않는다.
- 연구 모식도 images/research-framework.jpg (1902×759, 글자가 많아 1200px 규칙의 예외)는 사용자가 준 남색·청록 선 그림이다. index.html Research Areas와 research.html 소개글 아래의 <figure class="research-framework">. 흐름: Drug candidates → Formulation strategies → Research goals. 휴대폰(800px 이하)에서는 같은 그림의 세 칸을 위아래로 이어 붙인 images/research-framework-mobile.jpg가 나온다. 교체하면 이 파일도 새로 만들고,  두 파일의 ?v= 숫자와 alt도 바꾼다.
- 홈 상단 그림은 사용자가 준 마이크로니들 현미경 사진(원본 색, 검은 배경)이다. 배경을 밝게 바꾼 버전은 사용자가 택하지 않았다. 교체하면 index.html의 home-hero.jpg?v=날짜 숫자도 바꾼다.
- 홈 상단 그림 images/home-hero.jpg (1531×1505, 정사각형에 가까움 — 1200px 규칙의 예외). index.html의 .hero-wrap 안 <figure class="hero-image">. 데스크톱(1101px 이상)은 사진이 히어로 오른쪽 절반(왼쪽 48%부터)을 채우고 왼쪽 가장자리만 흰색으로 부드럽게 이어진다. 글은 왼쪽 절반에 있어 사진과 겹치지 않는다. 사진은 아래쪽 기준으로 잘린다. 1100px 이하는 사진이 글 위 띠로 올라간다.
- 홈 상단은 사진 3장이 6초마다 자동으로 바뀐다(첫 번째: images/home-hero-3.jpg, 형광 마이크로니들, 원본이 442×361로 작아 3배로 늘린 것이라 고해상도 원본을 받으면 교체. 두 번째: images/home-hero.jpg, 분홍. 세 번째: images/home-hero-2.jpg, 투명 마이크로니들, 원본의 1 mm 눈금자는 잘라냈다). .hero-image 안에 img를 추가하면 script.js가 점과 자동 넘김을 만든다. 첫 img에만 class="active". 점을 누르면 자동 넘김이 멈춘다. script.js를 수정하면 6개 HTML의 script.js?v=날짜 숫자도 바꾼다.
- research.html 분야별 사진(.research-item의 <figure class="research-image">): 01 Oral Bioavailability(research-oral.jpg, 사용자가 준 사진풍 그림), 02 Microneedles(research-microneedle.jpg + 작은 사진 2장), 03 Nanoparticle & Micelle Carriers와 04 Topical & Transdermal(.research-photos-pair, 세로 사진 2장), 05 AI-driven Formulation Design(research-ai.jpg, 사용자가 준 사진풍 그림. 화면 속 그래프는 예시이며 실제 결과가 아니다). 세로 목록이며 짝수 항목은 그림이 왼쪽.
- Formulation Platforms & Methods(research.html): 3열×2행. 1행 Platform(Solid Dispersion & Inclusion, Lipid-based Systems, Polymeric Carriers), 2행 Method(Particle Engineering, Characterization & PK, Machine Learning & QbD, 윗선 브론즈). 카드는 아이콘 + 구분 라벨 + 제목 + 설명 + 키워드 칩. 아이콘 images/approach-{sd,lipid,polymer,particle,charac,ml}.svg (64×64 색 채운 플랫 아이콘, 아래 색상만 사용).
- 색상: --main #174A45, --accent #B5844A, --gray #6F7774, --line #E3E7E5. 보조 틸 #2E6B64 #5E938B #A9C8C2 #DCEAE7 #F2F7F6, 보조 브론즈 #D9B98C #F3E7D6 #8C6334. 연구실 색을 바꾸고 싶다고 하면 style.css의 :root 변수와 SVG 아이콘 색을 함께 바꾸고, 그림 프롬프트의 색 지정도 바꿔 준다.

## News
- news.html. 논문 게재, 수상, 과제 선정, 멤버 합류 등은 요청 시 news.html의 news-list에 기존 형식으로 추가한다(최신이 위, 날짜는 "MAR 2027" 형식).
- index.html의 Latest News 블록에도 같은 항목이 복사되어 있으므로 함께 수정한다(최신 2~3개만 유지).
