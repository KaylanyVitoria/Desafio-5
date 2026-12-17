$(document).ready(function () {
    const $carrossel = $(".inicio__carrossel");
    const $carrosselDourados = $(".dourados__carrossel");
    const $carrosselCasas = $(".casas__carrossel");
    const $botaoMenu = $(".cabecalho__menu-toggle");
    const $menu = $(".cabecalho_nav");

    function posicionarIndicadores() {
        const $indicadores = $carrossel.find(".owl-dots");
        const $conteudoAtivo = $carrossel.find(".owl-item.active .inicio__conteudo");

        if ($indicadores.length && $conteudoAtivo.length) {
            $conteudoAtivo.prepend($indicadores);
        }
    }

    $carrossel.on("initialized.owl.carousel translated.owl.carousel", posicionarIndicadores);

    $carrossel.owlCarousel({
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        smartSpeed: 500,
        dots: true,
        dotsData: true,
        nav: false
    });

    posicionarIndicadores();

    // Navega diretamente para o slide correspondente ao indicador clicado.
    $carrossel.on("click", ".owl-dot", function () {
        const indice = $(this).index();
        $carrossel.trigger("to.owl.carousel", [indice, 500, true]);
    });

    $carrosselDourados.owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        navText: [
            '<img src="assets/img/seta%20acordeon%20e%20fancybox.svg" alt="">',
            '<img src="assets/img/seta%20acordeon%20e%20fancybox.svg" alt="">'
        ],
        dots: false,
        smartSpeed: 500,
        responsive: {
            0: { items: 1.7 },
            480: { items: 2 },
            700: { items: 3 },
            900: { items: 4 },
            1200: { items: 6 }
        }
    });

    $carrosselCasas.owlCarousel({
        items: 1,
        loop: true,
        nav: true,
        navText: ["‹", "›"],
        dots: true,
        smartSpeed: 400
    });

    $botaoMenu.on("click", function () {
        const aberto = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!aberto));
        $(this).attr("aria-label", aberto ? "Abrir menu" : "Fechar menu");
        $menu.toggleClass("is-open", !aberto);
    });

    $menu.on("click", "a", function () {
        $menu.removeClass("is-open");
        $botaoMenu.attr("aria-expanded", "false");
        $botaoMenu.attr("aria-label", "Abrir menu");
    });

    $(window).on("resize", function () {
        if (window.innerWidth > 900) {
            $menu.removeClass("is-open");
            $botaoMenu.attr("aria-expanded", "false");
            $botaoMenu.attr("aria-label", "Abrir menu");
        }
    });
});
