// ==== DEBUG ====
getNavegador = function() { alert(window.navigator.userAgent); };
getResolucao = function() { alert(screen.width + " x " + screen.height); };
getDimensoes = function() { alert(window.innerWidth + " x " + window.innerHeight); };
// ==== /DEBUG ====

$(function() { //Inicializando JQuery

    //Exibe/oculta o menu principal (superior), para resoluções pequenas
    $("#topo_menu2").click(function(){
        if ($("#menu_mobile").is(':visible')) {
            $("#fake_topo").css("height", "");
            $("#menu_mobile").hide();
        } else {
            $("#fake_topo").css("height", "123px");
            $("#menu_mobile").show();
        }
    });

    //Configura o número de slides (por rolagem) do Portfólio, baseado na resolução
    var swiperSlides = 3;
    if ($(document).width() < 768) {
        swiperSlides = 1;
    } else if ($(document).width() < 1024) {
        swiperSlides = 2;
    }

    //Plugin para exibição de slides (Portfólio)
    var swiper = new Swiper('.swiper-container', {
      slidesPerView: swiperSlides, //baseado na resolução da tela
      spaceBetween: 26,
      pagination: {
        el: '.swiper-pagination',
        type: 'fraction',
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
    
    //Ajusta a exibição dos slides (Portfólio) quando a resolução é alterada
    ajusteResolucao = function(){
      if ($(document).width() < 768) {
          swiper.params.slidesPerView = 1;
      } else if ($(document).width() < 1024) {
          swiper.params.slidesPerView = 2;
      } else {
          swiper.params.slidesPerView = 3;
      }
    };
    
    $("#topo_menu a").click(function(event) { clickMenu(event); });
    $("#menu_mobile a").click(function(event) { clickMenu(event); });
    
    clickMenu = function(event) {
        $("#fake_global").show();
        $("body").css('overflow','hidden')
        alert($(event.target).attr('ref'));
    }

});