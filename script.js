/* =========================================================
   OLD SINGLE-PAGE ADDRESS REDIRECT

   - index.html#research 등 예전 주소를 해당 페이지로 이동
========================================================= */

(function () {

  const page =
    window.location.pathname.split("/").pop();

  const hash =
    window.location.hash.replace("#", "");

  const pages =
    ["research", "people", "publications", "news", "contact"];


  if ((page === "" || page === "index.html") &&
      pages.indexOf(hash) !== -1) {

    window.location.replace(hash + ".html");

  }

})();




/* =========================================================
   PUBLICATION

   - Publication 번호 자동 생성
   - 연도별 publication 개수 자동 계산
========================================================= */


document.addEventListener(
  "DOMContentLoaded",
  function () {


    /* =====================================================
       PUBLICATION NUMBER
    ===================================================== */

    const publications =
      document.querySelectorAll(".publication");


    publications.forEach(
      function (publication, index) {


        const number =
          publication.querySelector(".pub-number");


        if (number) {

          number.textContent =
            index + 1;

        }


      }
    );




    /* =====================================================
       PUBLICATION COUNT BY YEAR
    ===================================================== */

    const publicationYears =
      document.querySelectorAll(".publication-year");


    publicationYears.forEach(
      function (year) {


        const count =
          year.querySelectorAll(".publication").length;


        const countElement =
          year.querySelector(".publication-count");


        if (countElement) {


          countElement.textContent =
            count === 1
            ? "1 publication"
            : count + " publications";


        }


      }
    );


  }
);




/* =========================================================
   HOME HERO SLIDESHOW

   - 홈 상단 사진을 6초마다 자동으로 넘김
   - 점을 누르면 그 사진으로 바뀌고 자동 넘김이 멈춤
   - 사진 추가: index.html의 .hero-image 안에 img를 더 넣으면 됨
========================================================= */


document.addEventListener(
  "DOMContentLoaded",
  function () {


    const interval = 6000;

    const hero =
      document.querySelector(".hero-image");

    const slides =
      hero ? hero.querySelectorAll("img") : [];


    if (slides.length < 2) {

      return;

    }


    let current = 0;

    const dots =
      document.createElement("div");

    dots.className = "hero-dots";


    function show(index) {

      slides[current].classList.remove("active");
      dots.children[current].classList.remove("active");
      dots.children[current].removeAttribute("aria-current");

      current = index;

      slides[current].classList.add("active");
      dots.children[current].classList.add("active");
      dots.children[current].setAttribute("aria-current", "true");

    }


    let timer = null;


    slides.forEach(
      function (slide, index) {

        const dot =
          document.createElement("button");

        dot.type = "button";

        dot.setAttribute("aria-label", "Show photo " + (index + 1));

        dot.addEventListener(
          "click",
          function () {

            clearInterval(timer);

            show(index);

          }
        );

        dots.appendChild(dot);

      }
    );


    hero.appendChild(dots);

    show(0);


    /* 움직임 줄이기를 설정한 방문자에게는 자동으로 넘기지 않음 */

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

      timer =
        setInterval(
          function () {

            show((current + 1) % slides.length);

          },
          interval
        );

    }


  }
);
