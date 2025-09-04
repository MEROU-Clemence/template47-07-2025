$(document).ready(function () {
    // ****** Variables globales pour les sélecteurs
    const $navbarToggler = $('.navbar-toggler');
    const $closeMenuBtn = $('.btn-close-contain');
    const $subMenus = $('.clic-sub-menu');

    // ****** Menu actif/inactif
    function initMenu() {
        $navbarToggler.on('click', function () {
            $('.mobile-nav-contain').toggleClass('mobile-nav-contain-active');
        });
    }
    function closeMenu() {
        $closeMenuBtn.on('click', function () {
            $('.mobile-nav-contain').toggleClass('mobile-nav-contain-active');
        });
    }

    // ****** Sous-menu
    function initSubMenu() {
        $subMenus.on('click', function () {
            let $this = $(this);
            let $subMenu = $this.children('.sub-menu');
            let $link = $this.children('a');

            if ($subMenu.hasClass('sub-menu-active')) {
                $('.clic-sub-menu .sub-menu').removeClass('sub-menu-active');
                $('.clic-sub-menu a').removeClass('a-active');
            } else {
                $('.clic-sub-menu .sub-menu').removeClass('sub-menu-active');
                $('.clic-sub-menu a').removeClass('a-active');

                $subMenu.addClass('sub-menu-active');
                $link.addClass('a-active');
            }
        });
    }

    // ****** Fonction pour la gestion de la grosseur du titre en home page
    function resizePrincipalTitleHome() {
        function resizeTitleToFitTwoLines(selector, maxFontSize = 85, minFontSize = 32) {
            const $el = $(selector);
            if (!$el.length) return;

            const $container = $el.parent();
            const containerWidth = $container.width();
            const maxHeight = parseFloat($el.css('lineHeight')) * 2; // Limite à 2 lignes
            let fontSize = maxFontSize;

            $el.css({
                whiteSpace: 'normal',
                lineHeight: '1.2',
                overflow: 'hidden',
                display: '-webkit-box',
                '-webkit-box-orient': 'vertical',
                '-webkit-line-clamp': 2,
                fontSize: fontSize + 'px',
            });

            while (($el[0].scrollWidth > containerWidth || $el[0].scrollHeight > maxHeight) && fontSize > minFontSize) {
                fontSize -= 1;
                $el.css('fontSize', fontSize + 'px');
            }
        }

        resizeTitleToFitTwoLines('.principal-title h1', 85, 32);

        $(window).on('load resize', () => {
            resizeTitleToFitTwoLines('.principal-title h1', 85, 32);
        });
    }

    // ****** Fonction pour ajuster la hauteur du menu mobile en fonction de .first-nav
    function adjustHeightMenuMobile() {
        // Sélectionner l'élément .first-nav
        const firstNav = document.querySelector('.first-nav');
        // Sélectionner les éléments du menu
        const menuHeightDuplicate = document.querySelectorAll('.title-and-widget-resa');

        if (firstNav) {
            // Calculer la hauteur de l'élément
            const firstNavHeight = firstNav.offsetHeight;

            // Appliquer la hauteur calculée
            menuHeightDuplicate.forEach(heightDuplicate => {
                heightDuplicate.style.top = `${firstNavHeight}px`;
                heightDuplicate.style.height = `calc(100vh - 120px - ${firstNavHeight}px)`;
            });

        } else {
            console.log('Élément .first-nav non trouvé.');
        }

        // Appeler la fonction au chargement de la page
        window.addEventListener('load', adjustHeightMenuMobile);

        // Appeler la fonction au redimensionnement de la fenêtre
        window.addEventListener('resize', adjustHeightMenuMobile);
    }

    // ****** SCEA
    function initSceaToggle() {
        // Cacher tous les éléments par défaut sauf les 7 premiers
        $(".scea-line-libelle").hide();
        $(".scea-line-libelle").slice(0, 9).show();

        // Vérifie le nombre total d'éléments et ajuste la visibilité des boutons
        function updateButtonVisibility() {
            const totalItems = $(".scea-line-libelle").length;
            const hiddenItems = $(".scea-line-libelle:hidden").length;

            if (totalItems <= 9 || hiddenItems === 0) {
                $("#seeMore1").hide();
                $("#seeLess1").hide();
            } else {
                $("#seeMore1").show();
                $("#seeLess1").hide();
            }
        }

        // Initialisation de la visibilité des boutons
        updateButtonVisibility();

        // Voir plus SCEA
        $("#seeMore1").on('click', function (e) {
            e.preventDefault();

            $(".scea-line-libelle:hidden").slideDown();
            $("#seeMore1").hide();
            $("#seeLess1").show();
        });

        // Voir moins SCEA
        $("#seeLess1").on('click', function (e) {
            e.preventDefault();

            $(".scea-line-libelle").not(":lt(9)").slideUp(function () {
                updateButtonVisibility();
            });

            $("#seeMore1").show();
            $("#seeLess1").hide();
        });
    }

    // ****** News click change
    function newsClickChange() {
        const numbers = document.querySelectorAll('.count-contain .number');
        const newsItems = document.querySelectorAll('.news-big-contain .infos-news');

        numbers.forEach((number) => {
            number.addEventListener('click', () => {
                // Récupérer l'ID cible depuis l'attribut `data-target`
                const targetId = number.getAttribute('data-target');

                // Supprimer la classe active des autres chiffres
                numbers.forEach((num) => num.classList.remove('active'));

                // Ajouter la classe active au chiffre cliqué
                number.classList.add('active');

                // Supprimer la classe active des autres news
                newsItems.forEach((item) => item.classList.remove('active'));

                // Ajouter la classe active à la news correspondante
                const targetNews = document.getElementById(targetId);
                if (targetNews) {
                    targetNews.classList.add('active');
                }
            });
        });
    }

    // ****** Calcul de la hauteur de first-nav
    function countFirstNavHeight() {
        function adjustBannerMargin() {
            const navHeight = $('.first-nav').outerHeight();
            $('.section-banner-contain').css('padding-top', navHeight + 'px');
            $('.big-picture').css('padding-top', navHeight + 'px');
        }

        $(document).ready(adjustBannerMargin);

        $(window).resize(adjustBannerMargin);
    }

    // ****** Cacher ou non les boutons avant après en fonction des disabled des flèches
    function btnSlidersHideOrNot() {
        function toggleSliderArrowsVisibility(sliderSelector, targetSelector) {
            const $nav = $(`${sliderSelector} .owl-nav`);
            const $target = $(targetSelector);

            if ($nav.hasClass('disabled')) {
                $target.addClass('d-none');
            } else {
                $target.removeClass('d-none');
            }
        }

        // Appelle la fonction pour chaque slider
        function updateAllSliderArrowVisibilities() {
            toggleSliderArrowsVisibility('.slider-vouchers.owl-carousel', '.section-giftcards.section-vouchers .before-after');
            toggleSliderArrowsVisibility('.slider-other-prestas.owl-carousel', '.section-prestas.section-other-prestas .before-after');
            toggleSliderArrowsVisibility('.slider-giftcards.owl-carousel', '.section-giftcards .before-after');
            toggleSliderArrowsVisibility('.slider-special-offers.owl-carousel', '.section-special-offers .before-after');
            toggleSliderArrowsVisibility('.slider-prestas.owl-carousel', '.section-prestas.section-prestas-home .before-after');
        }

        $(window).on('load resize', function () {
            updateAllSliderArrowVisibilities();
        });

        $('.owl-carousel').on('initialized.owl.carousel resized.owl.carousel', function () {
            updateAllSliderArrowVisibilities();
        });
    }

    // ****** Apparition d'une class quand on arrive sur la section
    function appearNewClass() {
        const widgetImg = document.querySelector('.widget-be-img');
        const principalTitle = document.querySelector('.principal-title');
        const blockCards = document.querySelectorAll('.card-evolving');

        const observeOnce = (target, className) => {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(className);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(target);
        };

        // Observer pour les éléments uniques
        if (widgetImg) observeOnce(widgetImg, 'widget-img-moov');
        if (principalTitle) observeOnce(principalTitle, 'principal-title-moov');

        // Observer pour toutes les cartes
        blockCards.forEach(card => {
            observeOnce(card, 'card-moov');
        });
    }

    // ****** Prix cheques cadeaux
    function allPriceVouchersAndSlider() {
        // Clics sur les liens des prix chèques cadeaux
        $('.all-prices-vouchers a').on('click', function (event) {
            event.preventDefault();

            var targetId = $(this).attr('id');

            // Trouver l'élément correspondant dans le slider
            var targetElement = $(targetId);
            if (targetElement.length) {
                var index = $('.slider-vouchers').find('.owl-item').filter(function () {
                    return $(this).find(targetId).length > 0;
                }).index();

                // Si un index valide est trouvé, déplacer le slider
                if (index !== -1) {
                    $('.slider-vouchers').trigger('to.owl.carousel', [index, 600]);
                } else {
                    console.error("Impossible de trouver l'index dans Owl Carousel pour :", targetId);
                }
            } else {
                console.error("Cible non trouvée pour :", targetId);
            }
        });

        // ****** Slider vouchers
        $('.slider-vouchers').owlCarousel({
            loop: false,
            rewind: true,
            autoplay: false,
            navText: ["<i class='las la-arrow-left'></i>", "<i class='las la-arrow-right'></i>"],
            autoHeight: true,
            responsiveClass: true,
            dots: false,
            nav: true,
            items: 1,
            responsive: {
                0: {
                    touchDrag: true,
                    mouseDrag: true,
                },
                1220: {
                    touchDrag: false,
                    mouseDrag: true,
                },
            }
        });
    }

    // ****** Initialisation des modules
    resizePrincipalTitleHome();
    initMenu();
    closeMenu();
    initSubMenu();
    adjustHeightMenuMobile()
    initSceaToggle();
    newsClickChange();
    countFirstNavHeight();
    btnSlidersHideOrNot();
    appearNewClass();
    allPriceVouchersAndSlider();
});

$(document).ready(function () {
    $('.slider-prestas').owlCarousel({
        loop: false,
        rewind: true,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        margin: 30,
        responsive: {
            0: {
                items: 1,
                touchDrag: true,
                mouseDrag: true,
            },
            768: {
                items: 2,
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                items: 3,
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-gallery').owlCarousel({
        loop: true,
        rewind: false,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        items: 1,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        },
    });
    $('.slider-special-offers').owlCarousel({
        loop: false,
        rewind: true,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        margin: 40,
        responsive: {
            0: {
                items: 1,
                touchDrag: true,
                mouseDrag: true,
            },
            1024: {
                items: 2,
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                items: 2,
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.avis-slider').owlCarousel({
        loop: false,
        rewind: true,
        autoplay: false,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        items: 1,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-other-pages').owlCarousel({
        loop: false,
        rewind: true,
        autoWidth: true,
        responsiveClass: true,
        dots: false,
        nav: false,
        margin: 20,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-page-page').owlCarousel({
        loop: false,
        rewind: true,
        autoplay: false,
        items: 1,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-page-news').owlCarousel({
        loop: false,
        rewind: true,
        autoplay: false,
        items: 1,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='var(--color-text-white)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-giftcards').owlCarousel({
        loop: false,
        rewind: true,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        responsive: {
            0: {
                items: 1,
                margin: 0,
                touchDrag: true,
                mouseDrag: true,
            },
            1024: {
                items: 2,
                margin: 30,
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                items: 3,
                margin: 30,
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-other-prestas').owlCarousel({
        loop: false,
        rewind: true,
        navText: [
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M16 7.5L1 7.5M1 7.5L6.625 1.5M1 7.5L6.625 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > ",
            "<svg xmlns='http://www.w3.org/2000/svg' width='17' height='15' viewBox='0 0 17 15' fill='none'><path d='M1 7.5L16 7.5M16 7.5L10.375 1.5M16 7.5L10.375 13.5' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' /></svg > "
        ],
        responsiveClass: true,
        dots: false,
        nav: true,
        margin: 30,
        responsive: {
            0: {
                items: 1,
                touchDrag: true,
                mouseDrag: true,
            },
            768: {
                items: 2,
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                items: 3,
                touchDrag: false,
                mouseDrag: true,
            },
        }
    });
    $('.slider-gallery-detail').owlCarousel({
        loop: false,
        rewind: true,
        autoplay: true,
        responsiveClass: true,
        dots: false,
        nav: false,
        items: 1,
        responsive: {
            0: {
                touchDrag: true,
                mouseDrag: true,
            },
            1220: {
                touchDrag: false,
                mouseDrag: true,
            },
        },
    });
});