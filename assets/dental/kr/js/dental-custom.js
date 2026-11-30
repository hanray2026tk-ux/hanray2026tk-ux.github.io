$(document).ready(function () {
  // PC 전체 메뉴 버튼
  $("#menu-item-22066").on("click", function () {
    $(".nav-menu-expand").toggleClass("active");
  });

  // 모바일 메뉴 토글
  $(".mobile-menu-button").on("click", function () {
    $(".menu-toggle-button").toggleClass("active");
    $(".dental-nav-section").toggleClass("active");
    $(".dental-header").toggleClass("active");
  });

  $(".dental-nav-section #dental-menu > li").click(function (event) {
    $(this).toggleClass("active");
    const $subMenu = $(this).children(".sub-menu");

    if ($subMenu.is(":visible")) {
      $subMenu.slideUp();
    } else {
      $subMenu.slideDown();
    }
  });

  function updateHref() {
    if ($(window).width() < 991) {
      $(".dental-nav-section #dental-menu > li.menu-item-has-children > a").attr("href", "#");
      // $(".dental-nav-section #dental-menu > li.menu-item-type-custom > a").attr("href", "#");
    } else {
      $(".dental-nav-section #dental-menu > li.menu-item-type-custom > a").each(function () {
        // 각 링크의 원래 href 값을 저장하거나, 필요시 복구
        var originalHref = $(this).data("original-href");
        if (originalHref) {
          $(this).attr("href", originalHref);
        }
      });
    }
  }

  // 초기 로드 시 각 링크의 원래 href 값을 data 속성에 저장
  $(".dental-nav-section #dental-menu > li.menu-item-type-custom > a").each(function () {
    if (!$(this).data("original-href")) {
      $(this).data("original-href", $(this).attr("href"));
    }
  });

  // 초기 로드 시 href 속성 업데이트
  updateHref();

  // 창 크기 조절 시 href 속성 업데이트
  $(window).resize(function () {
    updateHref();
  });

  // 퀵메뉴
  $(".dental-quick-menu-container .scroll-top-button").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
    return false; // 기본 동작 방지
  });

  //스와이퍼 초기화
  function MainBannerSwiper() {
    const swiper = new Swiper(".main-banner-wrap .swiper-container", {
      pagination: ".swiper-pagination-default",
      paginationClickable: true,
      nextButton: ".swiper-button-next-default",
      prevButton: ".swiper-button-prev-default",
      // autoplay: 10000,
      speed: 400,
      autoplayDisableOnInteraction: false,
      loop: true,
    });
  }
  MainBannerSwiper();

  function SignatureSwiper() {
    const swiper = new Swiper(".signature-swiper .swiper-container", {
      slidesPerView: 4,
      resistanceRatio: 0,
      spaceBetween: 16,
      speed: 1000,
      autoplay: 3000,
      breakpoints: {
        991: {
          slidesPerView: 1.4,
        },
        720: {
          slidesPerView: 1.2,
          centeredSlides: true,
        },
      },
    });

    function updatePaginationVisibility() {
      let swiperSlideVerView = swiper.params.slidesPerView;

      if (swiperSlideVerView === 3) {
        $(".signature-swiper .swiper-pagination-default").css(
          "display",
          "none"
        );
      } else {
        $(".signature-swiper .swiper-pagination-default").css(
          "display",
          "block"
        );
      }
    }

    updatePaginationVisibility();
    swiper.on("resize", updatePaginationVisibility);
  }

  SignatureSwiper();
});
