var controller = new ScrollMagic.Controller();
var swiperBnaScreen = new Swiper(".swiper-container-bna-screen");
var swiperBottom;

(function ($) {
  function initFade() {
    $(".z-fadeIn, .z-fadeUp, .z-fadeDown, .z-fadeLeft, .z-fadeRight").each(
      function (index, elem) {
        var $this = $(this);
        var zDuration = 0.8;
        var zEase = "Power4.easeInOut";
        var yValue = 0,
          xValue = 0;

        if ($this.hasClass("z-fadeIn")) {
          yValue = xValue = 0;
        } else if ($this.hasClass("z-fadeUp")) {
          yValue = 20;
        } else if ($this.hasClass("z-fadeDown")) {
          yValue = -20;
        } else if ($this.hasClass("z-fadeLeft")) {
          xValue = 20;
        } else if ($this.hasClass("z-fadeRight")) {
          xValue = -20;
        }

        if ($this.hasClass("slow")) {
          zDuration = 1.5;
          zEase = "Power4.easeOut";
        }

        var tween = new TweenMax.fromTo(
          elem,
          zDuration,
          { css: { autoAlpha: 0, y: yValue, x: xValue } },
          { css: { autoAlpha: 1, y: 0, x: 0 }, ease: zEase }
        );
        var scene = new ScrollMagic.Scene({
          triggerElement: this,
          triggerHook: "onEnter",
          offset: 100,
        })
          .setTween(tween)
          // .addIndicators()
          .addTo(controller);
      }
    );

    $(".z-stagger").each(function (index, elem) {
      var $this = $(this);

      var tweenStagger = new TweenMax.staggerFromTo(
        $this.find(".z-stagger-obj"),
        0.6,
        { css: { opacity: 0 }, ease: Power3.easeInOut },
        { opacity: 1 },
        0.35
      );

      var scene = new ScrollMagic.Scene({
        triggerElement: this,
        triggerHook: "onEnter",
        offset: 100,
      })
        .setTween(tweenStagger)
        // .addIndicators({name: "stagger"})
        .addTo(controller);
    });
  }

  function initSwiper() {
    var checkIndexFlagNew = $("body").find(".swiper-wrap-index");
    if (checkIndexFlagNew.length > 0) {
      $(
        ".swiper-wrap-index .swiper-container-index .swiper-slide"
      ).imagesLoaded({ background: true }, function () {
        var tl = new TimelineMax();
        tl.to(".swiper-wrap-index .swiper-loading", 0.5, {
          autoAlpha: 0,
          delay: 0.2,
        }).to(".swiper-wrap-index .swiper-loading", 0.1, {
          css: { display: "none", zIndex: 90 },
        });
      });

      var swiper = new Swiper(".swiper-container-index", {
        pagination: ".swiper-pagination-default",
        paginationClickable: true,
        nextButton: ".swiper-button-next-default",
        prevButton: ".swiper-button-prev-default",
        autoplay: 11000,
        speed: 400,
        autoplayDisableOnInteraction: false,
        loop: true,
      });

      /* 2022-10-20 weballin 추가 */
      swiper.on("transitionStart", function () {
        var youtubes = document.querySelectorAll(".wb-youtube-slide");
        youtubes.forEach((item) => {
          item.contentWindow.postMessage(
            '{"event":"command","func":"' + "stopVideo" + '","args":""}',
            "*"
          );
        });
      });

      swiper.on("transitionEnd", function () {
        var slideHeight = document.querySelector(
          ".swiper-container-index"
        ).offsetHeight;
        var isYoutube = document.querySelector(".swiper-slide-active iframe");

        if (isYoutube) {
          isYoutube.setAttribute("height", slideHeight);

          isYoutube.contentWindow.postMessage(
            '{"event":"command","func":"' + "mute" + '","args":""}',
            "*"
          );

          isYoutube.contentWindow.postMessage(
            '{"event":"command","func":"' + "playVideo" + '","args":""}',
            "*"
          );
        }
      });
    }

    var checkPopupFlag = $("body").find(".swiper-container-popup");
    if (checkPopupFlag.length > 0) {
      console.log("length");
      $(".swiper-container-popup .swiper-slide").imagesLoaded(
        { background: true },
        function () {
          console.log("popup");
          // var tl = new TimelineMax();
          // tl.to('.swiper-container-popup .swiper-loading', 0.5, {autoAlpha: 0, delay: 0.2})
          //   .to('.swiper-container-popup .swiper-loading', 0.1, { css:{display: 'none', zIndex: 90}});
          var swiperPopup = new Swiper(".swiper-container-popup", {
            nextButton: ".swiper-button-next-popup",
            prevButton: ".swiper-button-prev-popup",
            autoplay: 6000,
            speed: 500,
            autoplayDisableOnInteraction: false,
            loop: true,
          });
        }
      );
    }

    var checkDefaultFlag = $("body").find(".modal-body-wrap .swiper-container");
    if (checkDefaultFlag.length > 0) {
      // console.log('checkDefaultFlag');
      $(".modal-body-wrap .swiper-container .swiper-slide").imagesLoaded(
        { background: true },
        function () {
          var tl = new TimelineMax();
          tl.to(".swiper-loading", 0.5, { autoAlpha: 0, delay: 0.2 }).to(
            ".swiper-loading",
            0.1,
            { css: { display: "none", zIndex: 90 } }
          );
          var swiper = new Swiper(".swiper-container", {
            pagination: ".swiper-pagination-default",
            paginationClickable: true,
            nextButton: ".swiper-button-next-default",
            prevButton: ".swiper-button-prev-default",
            autoplay: 5000,
            speed: 500,
            autoplayDisableOnInteraction: false,
            loop: true,
            paginationType: "custom",
            paginationCustomRender: function (swiper, current, total) {
              var names = [];
              $(".swiper-container .swiper-slide").each(function () {
                names.push($(this).data("name"));
              });
              var text =
                "<span style='background-color:#223179;padding:0.8rem;'>";
              for (var i = 1; i <= total; i++) {
                if (current == i) {
                  text +=
                    "<span class='main_slider_label active_label' style='border-top:1px solid #EE72AA;margin-right:4px;color:#EE72AA;padding:0.4rem;' data-index='" +
                    i +
                    "'>" +
                    names[i] +
                    "</span>";
                } else {
                  text +=
                    "<span class='main_slider_label' style='border-top:1px solid white;margin-right:4px;color:white;padding:0.4rem;' data-index='" +
                    i +
                    "'>" +
                    names[i] +
                    "</span>";
                }
              }
              text += "</span>";
              return text;
            },
          });

          // function clickableLabelsFn(){
          $(".swiper-container").on(
            "click",
            ".main_slider_label",
            function (e) {
              var clicked = $(this);
              var mytarget = $(clicked).data("index");

              if (!$(clicked).hasClass("active_label")) {
                swiper.slideTo(mytarget);
              }
            }
          );
          // }

          //navigation
          // $('.swiper-pagination-switch').click(function(){
          //     console.log('click');
          //     swiper.swipeTo($(this).index());
          //     $('.swiper-pagination-switch').removeClass('active');
          //     $(this).addClass('active');
          // });
        }
      );
    }

    var checkDefaultBnaFlag = $("body").find(".swiper-container-bna");
    if (checkDefaultBnaFlag.length > 0) {
      var firstSlide = $(".swiper-container-bna .swiper-slide:nth-child(1)");
      var firstID = firstSlide.data("id");
      firstSlide.addClass("thumb-active");
      initBnaScreen(firstID);
      $(".swiper-container-bna .swiper-slide").imagesLoaded(
        { background: true },
        function () {
          var swiper = new Swiper(".swiper-container-bna", {
            paginationClickable: true,
            nextButton: ".swiper-button-next-thumb",
            prevButton: ".swiper-button-prev-thumb",
            slidesPerView: 3,
            spaceBetween: 30,
            breakpoints: {
              1200: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              576: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
            },
          });
        }
      );
      $(".swiper-container-bna .swiper-slide").on("click", function () {
        var $this = $(this);
        var targetID = $this.data("id");
        if ($this.hasClass("thumb-active")) {
          return false;
        }
        $(".swiper-container-bna .swiper-slide").each(function () {
          $(this).removeClass("thumb-active");
        });
        $this.addClass("thumb-active");
        initBnaScreen(targetID);
      });
    }

    // var checkDefaultBnaScreenFlag = $('body').find('.swiper-container-bna-screen');
    // if (checkDefaultBnaScreenFlag.length > 0) {
    //     $('.swiper-container-bna-screen .swiper-slide').imagesLoaded( { background: true }, function() {
    //         var tl = new TimelineMax();
    //         tl.to('.swiper-loading', 0.5, {autoAlpha: 0, delay: 0.2})
    //           .to('.swiper-loading', 0.1, { css:{display: 'none', zIndex: 90}});
    //         var swiper = new Swiper('.swiper-container-bna-screen', {
    //             pagination: '.swiper-pagination-default',
    //             paginationClickable: true,
    //             nextButton: '.swiper-button-next-screen',
    //             prevButton: '.swiper-button-prev-screen',
    //             autoplay: 6000,
    //             speed: 500,
    //             autoplayDisableOnInteraction: false,
    //             loop: true,
    //             paginationType: "custom",
    //             paginationCustomRender: function(swiper, current, total) {
    //                 var names = [];
    //                 $(".swiper-container-bna-screen .swiper-slide").each(function() {
    //                     names.push($(this).data("name"));
    //                 });
    //                 var text = "<span style='background-color:#223179;padding:0.8rem;'>";
    //                 for (var i = 1; i <= total; i++) {
    //                   if (current == i) {
    //                     text += "<span class='main_slider_label active_label' style='border-top:1px solid #EE72AA;margin-right:4px;color:#EE72AA;padding:0.4rem;' data-index='"+i+"'>" + names[i] + "</span>";
    //                   } else {
    //                     text += "<span class='main_slider_label' style='border-top:1px solid white;margin-right:4px;color:white;padding:0.4rem;' data-index='"+i+"'>" + names[i] + "</span>";
    //                   }
    //
    //                 }
    //                 text += "</span>";
    //                 return text;
    //               }
    //         });
    //
    //         $('.swiper-container-bna-screen').on('click','.main_slider_label', function(e){
    //             var clicked = $(this);
    //             var mytarget = $(clicked).data('index');
    //
    //             if(!$(clicked).hasClass('active_label'))
    //             {
    //                 swiper.slideTo(mytarget);
    //             }
    //         });
    //     });
    // }

    var checkLetMeinFlag = $("body").find(".swiper-container-letmein");
    if (checkLetMeinFlag.length > 0) {
      $(".swiper-container .swiper-container-letmein").imagesLoaded(
        { background: true },
        function () {
          var tl = new TimelineMax();
          tl.to(".swiper-loading", 0.5, { autoAlpha: 0, delay: 0.2 }).to(
            ".swiper-loading",
            0.1,
            { css: { display: "none", zIndex: 90 } }
          );
          var swiper = new Swiper(".swiper-container-letmein", {
            pagination: ".swiper-pagination-default",
            paginationClickable: true,
            nextButton: ".swiper-button-next-default",
            prevButton: ".swiper-button-prev-default",
            autoplay: 6000,
            speed: 500,
            autoplayDisableOnInteraction: false,
            loop: true,
          });
        }
      );
    }
    var checkMainGoFlag = $("body").find(".swiper-container-main-go");
    if (checkMainGoFlag.length > 0) {
      $(".swiper-container .swiper-container-main-go").imagesLoaded(
        { background: true },
        function () {
          var tl = new TimelineMax();
          tl.to(".swiper-container-main-go .swiper-loading", 0.5, {
            autoAlpha: 0,
            delay: 0.2,
          }).to(".swiper-container-main-go .swiper-loading", 0.1, {
            css: { display: "none", zIndex: 90 },
          });
          var swiper = new Swiper(".swiper-container-main-go", {
            pagination: ".swiper-pagination-default",
            paginationClickable: true,
            nextButton: ".swiper-button-next-default",
            prevButton: ".swiper-button-prev-default",
            autoplay: 6000,
            speed: 500,
            autoplayDisableOnInteraction: false,
            loop: true,
          });
        }
      );
    }

    var checkMainSelfFlag = $("body").find(".swiper-container-main-self");
    if (checkMainSelfFlag.length > 0) {
      $(".swiper-container .swiper-container-main-self").imagesLoaded(
        { background: true },
        function () {
          var tl = new TimelineMax();
          tl.to(".swiper-container-main-self .swiper-loading", 0.5, {
            autoAlpha: 0,
            delay: 0.2,
          }).to(".swiper-container-main-self .swiper-loading", 0.1, {
            css: { display: "none", zIndex: 90 },
          });
          var swiper = new Swiper(".swiper-container-main-self", {
            pagination: ".swiper-pagination-default",
            paginationClickable: true,
            nextButton: ".swiper-button-next-default",
            prevButton: ".swiper-button-prev-default",
            autoplay: 6000,
            speed: 500,
            autoplayDisableOnInteraction: false,
            loop: true,
          });
        }
      );
    }
  }

  function initBnaScreen(t) {
    var targetWrapper = $(".swiper-container-bna-screen .swiper-wrapper");
    var targetPages = $(".swiper-container-pages .div-pages");
    var targetDesc = $(".swiper-container-desc .div-desc");

    targetPages.empty();
    targetDesc.empty();

    jQuery
      .ajax({
        url: ajaxurl,
        type: "post",
        dataType: "json",
        data: { action: "view_bna", targetId: t },
      })
      .done(function (msg) {
        // console.log(msg);
        targetPages.empty();
        targetDesc.empty();
        $(".div-surgery-month").remove();

        // 이미지
        if (msg[0].length) {
          targetWrapper.empty();
          targetWrapper.css("transform", "translate3d(0px, 0px, 0px)");

          if (msg[3].length) {
            $(".swiper-container-bna-screen").prepend(
              '<div class="div-surgery-month">' + msg[3] + "</div>"
            );
          } else {
            $(".swiper-container-bna-screen").prepend(
              '<div class="div-surgery-month">' + msg[4].sub_month + "</div>"
            );
          }

          $.each(msg[0], function (key, value) {
            // targetWrapper.append('<div class="swiper-slide" data-name="'+value.caption+'"><figure><img src="'+value.url+'" /></figure></div>');
            //swiperBnaScreen.appendSlide('<div class="swiper-slide" data-name="'+value.caption+'"><figure><img src="'+value.url+'" /></figure></div>');
            swiperBnaScreen.appendSlide(
              '<div class="swiper-slide" data-name="' +
                value.caption +
                '"><figure><img src="' +
                value.url +
                '" alt="' +
                value.alt +
                '"/></figure></div>'
            );
          });
        }

        // 관련 수술
        $(".swiper-container-pages").hide();
        if (msg[1].length) {
          $(".swiper-container-pages").show();
          targetPages.append(
            '<h6 class="color-blue">' +
              msg[4].sub_list_of_surgical_procedures +
              "</h6>"
          );
          $.each(msg[1], function (key, value) {
            targetPages.append(
              '<span><a href="' +
                value.guid +
                '">' +
                value.post_title +
                "</a></span>"
            );
          });
        }

        // 관련 정보
        $(".swiper-container-desc").hide();
        if (msg[2].length) {
          $(".swiper-container-desc").show();
          targetDesc.append("<hr />");
          targetDesc.append(
            '<h6 class="color-blue">' +
              msg[4].sub_detailed_description +
              "</h6>"
          );
          targetDesc.append(msg[2]);
        }
        initBnaSwiper();
      })
      .fail(function (jqXHR, textStatus) {
        console.log(textStatus);
      });
  }

  function initBnaSwiper() {
    $(".swiper-container-bna-screen .swiper-slide").imagesLoaded(
      { background: true },
      function () {
        swiperBnaScreen.destroy();
        swiperBnaScreen = new Swiper(".swiper-container-bna-screen", {
          // var swiperScreen = new Swiper('.swiper-container-bna-screen', {
          pagination: ".swiper-pagination-screen",
          paginationClickable: true,
          nextButton: ".swiper-button-next-screen",
          prevButton: ".swiper-button-prev-screen",
          // autoplay: 5000,
          // speed: 500,
          // autoplayDisableOnInteraction: false,
          loop: true,
          paginationType: "custom",
          paginationCustomRender: function (swiperBnaScreen, current, total) {
            // console.log(current);
            var names = [];
            $(".swiper-container-bna-screen .swiper-slide").each(function () {
              names.push($(this).data("name"));
            });
            var text =
              "<span style='background-color:#223179;padding:0.8rem;'>";
            for (var i = 1; i <= total; i++) {
              if (current == i) {
                text +=
                  "<span class='main_slider_label active_label' style='border-top:1px solid #EE72AA;margin-right:4px;color:#EE72AA;padding:0.4rem;' data-index='" +
                  i +
                  "'>" +
                  names[i] +
                  "</span>";
              } else {
                text +=
                  "<span class='main_slider_label' style='border-top:1px solid white;margin-right:4px;color:white;padding:0.4rem;' data-index='" +
                  i +
                  "'>" +
                  names[i] +
                  "</span>";
              }
            }
            text += "</span>";
            return text;
          },
        });

        $(".swiper-container-bna-screen").on(
          "click",
          ".main_slider_label",
          function (e) {
            var clicked = $(this);
            var mytarget = $(clicked).data("index");

            if (!$(clicked).hasClass("active_label")) {
              swiperBnaScreen.slideTo(mytarget);
            }
          }
        );
      }
    );
  }

  function initMobileNav() {
    var $menuTopCountryClone = $("#country-menu-pc")
        .parent()
        .contents()
        .clone(),
      $menuTopClone = $("#top-menu-pc-detail").parent().contents().clone(),
      $menuMobile = $("#primary-menu-mobile");
    $("#primary-menu-mobile").before($menuTopCountryClone);
    $("#primary-menu-mobile").after($menuTopClone);
    $("#primary-menu-mobile .menu-item-object-custom > a").attr("href", "#");

    $(".menu-toggle-zeein").on("click", function (e) {
      var $home = $("home"),
        $body = $("body"),
        $this = $(this);
      $this.toggleClass("active");
      $body.toggleClass("m-active");
      $(".main-navigation-zeein-mobile").toggleClass("active");
    });
    $(
      "#primary-menu-mobile .menu-item-has-children > a, #top-menu-pc-detail .menu-item-has-children > a"
    ).on("click", function (e) {
      var $thisSubUl = $(this).parent().find("ul.sub-menu");
      $this = $(this);
      // $thisSubUl.toggleClass('active');
      $thisSubUl.slideToggle();
      $this.toggleClass("minus");
    });

    // $menuMobile.append($('#top-menu-pc-detail').contents());
    // $('#quick-bottom-wrap .div-container-content').append($menuMobile);
    // $('#quick-bottom-wrap .div-container-content .menu-item-7').remove();
    // $('#quick-bottom-wrap .div-container-content').append($('#primary-menu-mobile'));
    // $('#quick-bottom-wrap .div-container-content').append($('#top-menu-pc-detail'));
    // $('#quick-bottom-wrap .div-container-content .menu-item-7').remove();
  }

  function changeOrientation() {
    console.log("change");
    swiperBottom.update();
  }

  function initBottomQuick() {
    swiperBottom = new Swiper(".swiper-container-bottom-quick", {
      slidesPerView: 4,
      spaceBetween: 0,
      nextButton: ".swiper-button-next-bottom",
      prevButton: ".swiper-button-prev-bottom",
    });
    window.addEventListener("orientationchange", function () {
      setTimeout(changeOrientation, 500);
    });
  }

  function initViewDoctor() {
    $(".div-doctor-box-wrap").on("click", function () {
      var $targetId = $(this).attr("data-id"),
        $targetDoctorName = $(this).find(".doctor-name").html(),
        $targetPhoto = $(this).find("img").attr("src");
      $targetSpecialist = $(this).find(".doctor-specilist").html();
      // console.log($targetId, $targetDoctorName, $targetPhoto, $targetSpecialist);
      jQuery
        .ajax({
          url: ajaxurl,
          type: "post",
          dataType: "json",
          data: { action: "view_doctor", targetId: $targetId },
          success: function (response) {
            var meta = (function () {
              var obj = {};
              $.each(response, function (i, node) {
                obj[node.meta_key] = node;
                //obj[ node.meta_key ] = node.meta_value;
              });
              return obj;
            })();

            $doctorRank = meta["doctor_rank"].meta_value;
            $doctorEng = meta["doctor_name_eng"].meta_value;
            $doctorProfile = meta["doctor_profile"].meta_value;

            // console.log( meta['doctor_rank'].meta_value );
            // console.log( meta['doctor_name_eng'].meta_value );

            // json = $.parseJSON(response);
            // console.log(json);

            // array = JSON.parse(response);
            // console.log(response);
            // console.log(array);
            // console.log(response[3].meta_value);
            // [3] : doctpr_rank
            // [5] : doctor_name_eng
            // [7] : doctor_photo
            // [9] : doctor_profile
            // for (var key in response) {
            //     console.log(key, response[key]);
            //
            // }
            //  response[0] :
            //console.log(response);

            /*
                    var meta = (function(){
                        var obj = {};
                        $.each( response, function(i, node){
                            obj[ node.meta_key ] = node;
                            //obj[ node.meta_key ] = node.meta_value;
                        } );
                        return obj;
                    })();


                    console.log( meta['doctor_rank'].meta_value );
                    */
            //
            // var obj = {
            //     meta_name : $targetDoctorName,
            //     meta_list : $targetSpecialist
            // }

            $("#doctorModalLabel").html($targetDoctorName);
            $("#doctorSpecialist").html($targetSpecialist);
            $("#doctorModalRank").html($doctorRank);
            $("#doctorModalName").html($doctorEng);
            // $('#doctorModalDesc').html(response[9].meta_value);
            $("#doctorModalDesc").html($doctorProfile);
            $("#doctorPhoto").attr("src", $targetPhoto);

            // var source   = $("#modalSimulate").html();
            // var template = Handlebars.compile(source);
            //
            // $("body").append( template(obj) );
            // $('.div-breadcrumb-wrap').addClass('open-modal');

            $("#doctorModal").modal("show");

            return false;
          },
        })
        .fail(function (jqXHR, textStatus) {
          alert("관리자에게 문의하세요.");
        });
    });
  }

  function initSticky() {
    // console.log('stick');
    // $('.div-width-100').theiaStickySidebar({
    //     additionalMarginTop: 30
    // });
    // $(".div-width-100").stick_in_parent();
    $("#secondary").width($(".div-width-fixed").width());
    $(window).resize(function () {
      $("#secondary").width($(".div-width-fixed").width());
    });
  }

  function initModal() {
    var modalWrap = $(".popup-modal-wrap"),
      modalContent = $(".popup-modal-wrap .popup-modal");
    $(".openModal").on("click", function () {
      // console.log('click');
      modalContent.empty();
      var tl = new TimelineMax(),
        post_url = $(this).attr("href"),
        post_id = $(this).attr("rel");
      // $('body').addClass('bodyFreeze');
      tl.to(
        modalWrap,
        0.7,
        { css: { top: 0 }, ease: Power2.easeOut },
        "moveUp"
      );

      // modalContent.bind("ajaxSend", function() {
      //     console.log('ajaxSend');
      // }).bind("ajaxComplete", function() {
      //     console.log('ajaxComplete');
      //     // initSwiper();
      // });

      modalContent.load(post_url, function (responseTxt, statusTxt, xhr) {
        if (statusTxt == "success") {
          console.log("success");
          initSwiper();
        } else if (statusTxt == "error") {
          console.log("Error: " + xhr.status + ": " + xhr.statusText);
        }
      });

      return false;
    });

    modalWrap.on("click", ".close", function () {
      var tl = new TimelineMax();
      tl.to(modalWrap, 0.7, { css: { top: "100%" }, ease: Power4.easeIn });
      // $('body').removeClass('bodyFreeze');
      return false;
    });
  }

  function initPopup() {
    $(".div-popup-wrap").on("click", function () {
      var modalWrap = $(".popup-modal-wrap-default"),
        modalContent = $(".popup-modal-wrap-default .modal-content-default"),
        modalText = $(this).attr("data-info"),
        modalChangeSize = $(".popup-modal-wrap-default .modal-dialog");
      modalChangeSize.removeClass("modal-lg").addClass("modal-md");
      modalContent.html(
        '<div class="popup-point-dexc text-xs-center">' + modalText + "</div>"
      );
      modalWrap.modal("show");
      return false;
    });

    $(".div-popup-wrap-href").on("click", function () {
      var modalWrap = $(".popup-modal-wrap-default"),
        modalContent = $(".popup-modal-wrap-default .modal-content-default"),
        modalUrl = $(this).attr("href"),
        modalChangeSize = $(".popup-modal-wrap-default .modal-dialog");
      modalChangeSize.removeClass("modal-lg").addClass("modal-md");
      modalContent.load(modalUrl, function (responseTxt, statusTxt, xhr) {
        if (statusTxt == "success") {
          modalWrap.modal("show");
        } else if (statusTxt == "error") {
          console.log("Error: " + xhr.status + ": " + xhr.statusText);
        }
      });
      return false;
      // modalContent.html('<div class="popup-point-dexc text-xs-center">'+modalText+'</div>');
      // modalWrap.modal('show');
      // return false;
    });
  }

  function initSafetyPoint() {
    $(".div-safe-point-wrap").on("click", function () {
      var modalWrap = $(".popup-modal-wrap-default"),
        modalContent = $(".popup-modal-wrap-default .modal-content-default"),
        modalText = $(this).attr("data-info"),
        modalImg = $(this).find("img").attr("src"),
        modalChangeSize = $(".popup-modal-wrap-default .modal-dialog");
      modalChangeSize.removeClass("modal-lg").addClass("modal-md");
      modalContent.html(
        '<div class="popup-point-img text-xs-center"><figure><img src="' +
          modalImg +
          '" alt="img"></figure></div>'
      );
      modalContent.append(
        '<div class="popup-point-dexc text-xs-center mt-3 mb-3">' +
          modalText +
          "</div>"
      );
      modalWrap.modal("show");

      return false;
    });
  }

  function initQuickMenu() {
    $("#menu-item-7").on("click", function () {
      $("#quick-btn-menu-checkbox").click();
      $(this).toggleClass("addHover");
    });
    $(".quick-menu-close-wrap").on("click", function () {
      $("#quick-btn-menu-checkbox").prop("checked", false);
      $("#menu-item-7").removeClass("addHover");
    });
    $(".click-prevent").click(function (event) {
      event.preventDefault();
    });
  }

  function initWechat() {
    $(".icon-qr-skype").hover(
      function () {
        $(".div-skype-qr-wrap").show();
      },
      function () {
        $(".div-skype-qr-wrap").hide();
      }
    );
    $(".icon-qr-kakao").hover(
      function () {
        $(".div-kakao-qr-wrap").show();
      },
      function () {
        $(".div-kakao-qr-wrap").hide();
      }
    );
    $(".icon-qr-whatsapp").hover(
      function () {
        $(".div-whatsapp-qr-wrap").show();
      },
      function () {
        $(".div-whatsapp-qr-wrap").hide();
      }
    );
    $(".icon-qr-line").hover(
      function () {
        $(".div-line-qr-wrap").show();
      },
      function () {
        $(".div-line-qr-wrap").hide();
      }
    );
  }

  function initWinScroll() {
    var $window = $(window),
      quickThresholdOffset = 470;
    if ($("body").hasClass("home")) {
      $window.on(
        "scroll",
        $.throttle(1000 / 15, function () {
          if ($window.scrollTop() > quickThresholdOffset) {
            $(".div-scroll-warp").addClass("position-fixed");
          } else {
            $(".div-scroll-warp").removeClass("position-fixed");
          }
        })
      );
    }
    // $window.on('scroll', $.throttle(1000 / 15, function() {
    //     if ($window.scrollTop() > quickThresholdOffset) {
    //         $('.div-scroll-top').addClass('is-active');
    //     } else {
    //         $('.div-scroll-top').removeClass('is-active');
    //     }
    // }));
    $window.trigger("scroll");
  }

  jQuery(document).ready(function ($) {
    initFade();
    initBottomQuick();
    initSwiper();
    initMobileNav();

    initViewDoctor();
    initPopup();
    // initSticky();
    initModal();
    initSafetyPoint();
    initQuickMenu();
    initWechat();

    initWinScroll();
  });
})(jQuery);

// date selectbox
(function ($) {
  $.fn.addOption = function () {
    var j = function (a, v, t, b, c) {
      var d = document.createElement("option");
      (d.value = v), (d.text = t);
      var o = a.options;
      var e = o.length;
      if (!a.cache) {
        a.cache = {};
        for (var i = 0; i < e; i++) {
          a.cache[o[i].value] = i;
        }
      }
      if (c || c == 0) {
        var f = d;
        for (var g = c; g <= e; g++) {
          var h = a.options[g];
          a.options[g] = f;
          o[g] = f;
          a.cache[o[g].value] = g;
          f = h;
        }
      }
      if (typeof a.cache[v] == "undefined") a.cache[v] = e;
      a.options[a.cache[v]] = d;
      if (b) {
        d.selected = true;
      }
    };
    var a = arguments;
    if (a.length == 0) return this;
    var k = true;
    var m = false;
    var l, v, t;
    if (typeof a[0] == "object") {
      m = true;
      l = a[0];
    }
    if (a.length >= 2) {
      if (typeof a[1] == "boolean") {
        k = a[1];
        startindex = a[2];
      } else if (typeof a[2] == "boolean") {
        k = a[2];
        startindex = a[1];
      } else {
        startindex = a[1];
      }
      if (!m) {
        v = a[0];
        t = a[1];
      }
    }
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return;
      if (m) {
        for (var a in l) {
          _tmp = a;
          if (l[0] == "Year") {
            _tmp = l[a];
          }
          if (a == 0 && (l[a] == "Year" || l[a] == "Month" || l[a] == "Day"))
            _tmp = "";
          j(this, _tmp, l[a], k, startindex);
          startindex += 1;
        }
      } else {
        j(this, v, t, k, startindex);
      }
    });
    return this;
  };
  $.fn.ajaxAddOption = function (b, c, d, e, f) {
    if (typeof b != "string") return this;
    if (typeof c != "object") c = {};
    if (typeof d != "boolean") d = true;
    this.each(function () {
      var a = this;
      $.getJSON(b, c, function (r) {
        $(a).addOption(r, d);
        if (typeof e == "function") {
          if (typeof f == "object") {
            e.apply(a, f);
          } else {
            e.call(a);
          }
        }
      });
    });
    return this;
  };
  $.fn.removeOption = function () {
    var a = arguments;
    if (a.length == 0) return this;
    var d = typeof a[0];
    var v, index;
    if (d == "string" || d == "object" || d == "function") {
      v = a[0];
      if (v.constructor == Array) {
        var l = v.length;
        for (var i = 0; i < l; i++) {
          this.removeOption(v[i], a[1]);
        }
        return this;
      }
    } else if (d == "number") index = a[0];
    else return this;
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return;
      if (this.cache) this.cache = null;
      var b = false;
      var o = this.options;
      if (!!v) {
        var c = o.length;
        for (var i = c - 1; i >= 0; i--) {
          if (v.constructor == RegExp) {
            if (o[i].value.match(v)) {
              b = true;
            }
          } else if (o[i].value == v) {
            b = true;
          }
          if (b && a[1] === true) b = o[i].selected;
          if (b) {
            o[i] = null;
          }
          b = false;
        }
      } else {
        if (a[1] === true) {
          b = o[index].selected;
        } else {
          b = true;
        }
        if (b) {
          this.remove(index);
        }
      }
    });
    return this;
  };
  $.fn.sortOptions = function (f) {
    var g = $(this).selectedValues();
    var a = typeof f == "undefined" ? true : !!f;
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return;
      var o = this.options;
      var d = o.length;
      var e = [];
      for (var i = 0; i < d; i++) {
        e[i] = {
          v: o[i].value,
          t: o[i].text,
        };
      }
      e.sort(function (b, c) {
        (o1t = b.t.toLowerCase()), (o2t = c.t.toLowerCase());
        if (o1t == o2t) return 0;
        if (a) {
          return o1t < o2t ? -1 : 1;
        } else {
          return o1t > o2t ? -1 : 1;
        }
      });
      for (var i = 0; i < d; i++) {
        o[i].text = e[i].t;
        o[i].value = e[i].v;
      }
    }).selectOptions(g, true);
    return this;
  };
  $.fn.selectOptions = function (b, d) {
    var v = b;
    var e = typeof b;
    if (e == "object" && v.constructor == Array) {
      var f = this;
      $.each(v, function () {
        f.selectOptions(this, d);
      });
    }
    var c = d || false;
    if (e != "string" && e != "function" && e != "object") return this;
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return this;
      var o = this.options;
      var a = o.length;
      for (var i = 0; i < a; i++) {
        if (v.constructor == RegExp) {
          if (o[i].value.match(v)) {
            o[i].selected = true;
          } else if (c) {
            o[i].selected = false;
          }
        } else {
          if (o[i].value == v) {
            o[i].selected = true;
          } else if (c) {
            o[i].selected = false;
          }
        }
      }
    });
    return this;
  };
  $.fn.copyOptions = function (b, c) {
    var w = c || "selected";
    if ($(b).size() == 0) return this;
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return this;
      var o = this.options;
      var a = o.length;
      for (var i = 0; i < a; i++) {
        if (w == "all" || (w == "selected" && o[i].selected)) {
          $(b).addOption(o[i].value, o[i].text);
        }
      }
    });
    return this;
  };
  $.fn.containsOption = function (b, c) {
    var d = false;
    var v = b;
    var e = typeof v;
    var f = typeof c;
    if (e != "string" && e != "function" && e != "object")
      return f == "function" ? this : d;
    this.each(function () {
      if (this.nodeName.toLowerCase() != "select") return this;
      if (d && f != "function") return false;
      var o = this.options;
      var a = o.length;
      for (var i = 0; i < a; i++) {
        if (v.constructor == RegExp) {
          if (o[i].value.match(v)) {
            d = true;
            if (f == "function") c.call(o[i], i);
          }
        } else {
          if (o[i].value == v) {
            d = true;
            if (f == "function") c.call(o[i], i);
          }
        }
      }
    });
    return f == "function" ? this : d;
  };
  $.fn.selectedValues = function () {
    var v = [];
    this.selectedOptions().each(function () {
      v[v.length] = this.value;
    });
    return v;
  };
  $.fn.selectedTexts = function () {
    var t = [];
    this.selectedOptions().each(function () {
      t[t.length] = this.text;
    });
    return t;
  };
  $.fn.selectedOptions = function () {
    return this.find("option:selected");
  };
  $.fn.dateSelectBoxes = function (options) {
    var defaults = {
      keepLabels: false,
      yearMax: new Date().getFullYear(),
      yearMin: 1900,
      generateOptions: false,
      yearLabel: "Year",
      monthLabel: "Month",
      dayLabel: "Day",
    };
    var settings = $.extend({}, defaults, options);
    if (settings.keepLabels) {
      var dayLabel = settings.dayElement.val();
    }
    var allDays = {};
    for (var ii = 1; ii <= 31; ii++) {
      allDays[ii] = ii;
    }

    if (settings.generateOptions) {
      var years = [];
      if (settings.yearLabel && settings.keepLabels) {
        years.push(settings.yearLabel);
      }
      for (var ii = settings.yearMax; ii >= settings.yearMin; ii--) {
        years.push(ii);
      }
      settings.yearElement.addOption(years, false);

      var months = {
        1: "1",
        2: "2",
        3: "3",
        4: "4",
        5: "5",
        6: "6",
        7: "7",
        8: "8",
        9: "9",
        10: "10",
        11: "11",
        12: "12",
      };
      if (settings.monthLabel && settings.keepLabels) {
        jQuery.extend(months, { 0: settings.monthLabel });
      }
      settings.monthElement.addOption(months, false);
      if (settings.dayLabel && settings.keepLabels) {
        settings.dayElement.addOption({ 0: settings.dayLabel }, false);
      }
      settings.dayElement.addOption(allDays, false);
    }

    function isLeapYear() {
      var selected = settings.yearElement.selectedValues();
      return (
        selected === "" ||
        (selected % 4 === 0 && selected % 100 !== 0) ||
        selected % 400 === 0
      );
    }
    function updateDays() {
      var selected = settings.dayElement.selectedValues(),
        days = [],
        i;

      settings.dayElement.removeOption(/./);
      var month = parseInt(settings.monthElement.val(), 10);
      if (!month) {
        //Default to 31 days if no month selected.
        month = 1;
      }
      switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
          for (ii = 1; ii <= 31; ii++) {
            days[ii] = allDays[ii];
          }
          break;
        case 2:
          var febDays = 0;
          if (isLeapYear()) {
            febDays = 29;
          } else {
            febDays = 28;
          }
          for (ii = 1; ii <= febDays; ii++) {
            days[ii] = allDays[ii];
          }
          break;
        case 4:
        case 6:
        case 9:
        case 11:
          for (ii = 1; ii <= 30; ii++) {
            days[ii] = allDays[ii];
          }
          break;
      }
      if (settings.dayLabel && settings.keepLabels) {
        days[0] = settings.dayLabel;
      }
      settings.dayElement.addOption(days, false);
      settings.dayElement.selectOptions(selected);
      settings.dayElement.val(selected);
    }
    settings.yearElement.change(function () {
      updateDays();
    });
    settings.monthElement.change(function () {
      updateDays();
    });
  };
})(jQuery);
function toSNS(sns, strTitle, strURL) {
  var snsArray = new Array();
  var strMsg = strTitle + " " + strURL;
  var image = "";
  snsArray["twitter"] =
    "http://twitter.com/home?status=" +
    encodeURIComponent(strTitle) +
    " " +
    encodeURIComponent(strURL);
  snsArray["facebook"] =
    "https://www.facebook.com/sharer/sharer.php?u=" +
    encodeURIComponent(strURL);
  snsArray["pinterest"] =
    "http://www.pinterest.com/pin/create/button/?url=" +
    encodeURIComponent(strURL) +
    "&media=" +
    image +
    "&description=" +
    encodeURIComponent(strTitle);
  snsArray["band"] =
    "http://band.us/plugin/share?body=" +
    encodeURIComponent(strTitle) +
    "  " +
    encodeURIComponent(strURL) +
    "&route=" +
    encodeURIComponent(strURL);
  snsArray["blog"] =
    "http://blog.naver.com/openapi/share?url=" +
    encodeURIComponent(strURL) +
    "&title=" +
    encodeURIComponent(strTitle);
  snsArray["line"] =
    "http://line.me/R/msg/text/?" +
    encodeURIComponent(strTitle) +
    " " +
    encodeURIComponent(strURL);
  snsArray["pholar"] =
    "http://www.pholar.co/spi/rephol?url=" +
    encodeURIComponent(strURL) +
    "&title=" +
    encodeURIComponent(strTitle);
  snsArray["google"] =
    "https://plus.google.com/share?url=" +
    encodeURIComponent(strURL) +
    "&t=" +
    encodeURIComponent(strTitle);
  snsArray["linkedin"] =
    "https://www.linkedin.com/shareArticle?mini=true&url=" +
    encodeURIComponent(strURL) +
    "&title=" +
    encodeURIComponent(strTitle);
  snsArray["reddit"] =
    "http://www.reddit.com/submit?url=" +
    encodeURIComponent(strURL) +
    "&title=" +
    encodeURIComponent(strTitle);
  window.open(snsArray[sns]);
}
(function (f) {
  //f('#sns li:not(:first)').hide();
  f("#snsBtn").on("click", function () {
    f("#sns li:not(:first)").toggle(500);
  });
  f("#sns_sp_Btn").on("click", function () {
    f("#sns li").filter(":eq(5),:eq(6),:eq(7)").hide(500);
    f("#sns li").filter(":eq(4)").show(500);
  });
  f("#sns_plus_Btn").on("click", function () {
    f("#sns li:not(:eq(0),:eq(1),:eq(2),:eq(3))").toggle(500);
  });
})(jQuery);

function ImagetoPrint(source) {
  return (
    "<html><head><style>img{width:100%;}@media print{.loadText{display:none;visibility:hidden}}</style><script>function step1(){\n" +
    "setTimeout('step2()', 10);}\n" +
    "function step2(){window.print();window.close()}\n" +
    "</scri" +
    "pt></head><body onload='step1()'>\n" +
    "<span class='loadText'>Loading....</span>\n" +
    "<img src='" +
    source +
    "' /></body></html>"
  );
}
function PrintImage(source) {
  Pagelink = "about:blank";
  var pwa = window.open(Pagelink, "_new");
  pwa.document.open();
  pwa.document.write(ImagetoPrint(source));
  pwa.document.close();
}
