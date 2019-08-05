// ==== DEBUG ====
getNavegador = function(){
   alert (window.navigator.userAgent);
};

getResolucao = function() {
    alert(screen.width + " x " + screen.height);
};

getDimensoes = function() {
    alert(window.innerWidth + " x " + window.innerHeight);
};
// ==== /DEBUG ====

$(function() { //Inicializando JQuery

    $("#topo_menu2").click(function(){
        if ($("#menu_mobile").is(':visible')) {
            $("#fake_topo").css("height", "");
            $("#menu_mobile").hide();
        } else {
            $("#fake_topo").css("height", "123px");
            $("#menu_mobile").show();
        }
    });
    
});
