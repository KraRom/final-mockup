import Swiper from "swiper";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

Swiper.use([Pagination]);

document.addEventListener("DOMContentLoaded", () => {
    // Хранилище всех слайдеров по их DOM-элементам
    const swipers = new Map();

    function initSwipers() {
        document.querySelectorAll(".swiper").forEach(swiperEl => {
            const isActive = swipers.has(swiperEl);

            // Мобильный режим
            if (window.innerWidth < 768 && !isActive) {
                const swiper = new Swiper(swiperEl, {
                    slidesPerView: "auto",
                    spaceBetween: 16,
                    pagination: {
                        el: swiperEl.querySelector(".swiper-pagination"),
                        clickable: true,
                    }
                });
                swipers.set(swiperEl, swiper);
                console.log("Инициализирован слайдер:", swiperEl);
            }

            // Десктопный режим
            if (window.innerWidth >= 768 && isActive) {
                swipers.get(swiperEl).destroy(true, true);
                swipers.delete(swiperEl);
                console.log("Слайдер уничтожен:", swiperEl);
            }
        });
    }

    initSwipers();
    window.addEventListener("resize", initSwipers);

    // --- Кнопки "Показать все" ---
    function setupToggle(wrapperSelector, toggleSelector, expandedClass) {
        const wrapper = document.querySelector(wrapperSelector);
        const toggleBtn = document.querySelector(toggleSelector);
        if (!wrapper || !toggleBtn) return;

        const textSpan = toggleBtn.querySelector("span");
        toggleBtn.addEventListener("click", () => {
            wrapper.classList.toggle(expandedClass);
            toggleBtn.classList.toggle(`${toggleSelector.replace('.', '')}--active`);
            textSpan.textContent = wrapper.classList.contains(expandedClass)
                ? "Скрыть"
                : "Показать все";
        });
    }

    setupToggle(
        ".services__brand-wrapper",
        ".services__brand-toggle",
        "services__brand-wrapper--expanded"
    );
    setupToggle(
        ".services__technique-wrapper",
        ".services__technique-toggle",
        "services__technique-wrapper--expanded"
    );

    // --- Подсветка в sidebar ---
    const menu = document.querySelector(".sidebar__menu");
    const menuItems = document.querySelectorAll(".sidebar__menu-button");
    const highlight = document.querySelector(".sidebar__highlight");

    let activeBtn = null;

    function moveHighlight(button) {
        if (!button || !highlight) return;
        highlight.style.top = button.offsetTop + "px";
        highlight.style.height = button.offsetHeight + "px";
    }

    if (menuItems.length && highlight) {
        activeBtn = menuItems[0];
        activeBtn.classList.add("sidebar__menu-button_active");
        moveHighlight(activeBtn);

        menuItems.forEach(btn => {
            btn.addEventListener("click", () => {
                menuItems.forEach(b => b.classList.remove("sidebar__menu-button_active"));
                btn.classList.add("sidebar__menu-button_active");
                activeBtn = btn;
                moveHighlight(activeBtn);
            });
        });

        menu.addEventListener("mousemove", (e) => {
            if (e.target.classList.contains("sidebar__menu-button")) {
                moveHighlight(e.target);
            }
        });

        menu.addEventListener("mouseleave", () => {
            if (activeBtn) moveHighlight(activeBtn);
        });
    }

    // --- Бургер-меню ---
    const burger = document.querySelector(".header__icon_burger") || document.querySelector(".header__burger");
    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) {
        console.warn("Sidebar not found in DOM — burger logic disabled.");
        return;
    }

    let overlay = document.querySelector('.overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }

    let closeBtn = null;
    const closeImg = document.querySelector('.sidebar__top .sidebar__top-icon img[alt="Закрыть меню"]');
    if (closeImg) {
        closeBtn = closeImg.closest('button');
    }
    if (!closeBtn) {
        const firstBtn = document.querySelector('.sidebar__top-container button');
        if (firstBtn) closeBtn = firstBtn;
    }

    function openSidebar() {
        sidebar.classList.add("sidebar_open");
        overlay.classList.add("overlay_active");
        document.body.classList.add("no-scroll");
        if (burger) burger.setAttribute('aria-expanded', 'true');
        sidebar.setAttribute('tabindex', '-1');
        setTimeout(() => sidebar.focus(), 50);
    }

    function closeSidebar() {
        sidebar.classList.remove("sidebar_open");
        overlay.classList.remove("overlay_active");
        document.body.classList.remove("no-scroll");
        if (burger) burger.setAttribute('aria-expanded', 'false');
        sidebar.removeAttribute('tabindex');
    }

    if (burger) {
        burger.addEventListener("click", (e) => {
            e.preventDefault();
            if (sidebar.classList.contains("sidebar_open")) closeSidebar();
            else openSidebar();
        });
    } else {
        console.warn("Burger button not found (selector .header__icon_burger).");
    }

    if (overlay) overlay.addEventListener("click", closeSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebar.classList.contains("sidebar_open")) {
            closeSidebar();
        }
    });
    // --- Модальное окно "Обратная связь" ---
    const feedback = document.querySelector('.feedback');
    const chatBtn = document.querySelector('.sidebar__low-icon img[alt="Чат"]');
    const feedbackClose = document.querySelector('.feedback__top-icon');

    function openFeedback() {
        if (!feedback) return;

        feedback.classList.add('feedback_open');
        overlay.classList.add('overlay_active');

        // Блокируем прокрутку
        document.body.classList.add('no-scroll');

        // Добавляем размытие sidebar
        if (sidebar) {
            sidebar.classList.add('sidebar_blurred');
        }
    }

    function closeFeedback() {
        if (!feedback) return;

        feedback.classList.remove('feedback_open');

        // Если sidebar не открыт — убираем overlay и размытие
        const sidebarStillOpen = sidebar && sidebar.classList.contains('sidebar_open');
        if (!sidebarStillOpen) {
            overlay.classList.remove('overlay_active');
            document.body.classList.remove('no-scroll');
        }

        // В любом случае — снимаем размытие с sidebar
        if (sidebar) {
            sidebar.classList.remove('sidebar_blurred');
        }
    }

    if (chatBtn) {
        chatBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openFeedback();
        });
    }

    if (feedbackClose) {
        feedbackClose.addEventListener('click', closeFeedback);
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            if (feedback.classList.contains('feedback_open')) {
                closeFeedback();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && feedback.classList.contains('feedback_open')) {
            closeFeedback();
        }
    });

    // --- Модальное окно "Заказать звонок" ---
    const requestCall = document.querySelector('.request-call');
    const callBtn = document.querySelector('.sidebar__low-icon img[alt="Позвонить"]');
    const requestCallClose = document.querySelector('.request-call__top-icon');

    function openRequestCall() {
        if (!requestCall) return;

        requestCall.classList.add('request-call_open');
        overlay.classList.add('overlay_active');

        // Блокируем прокрутку страницы
        document.body.classList.add('no-scroll');

        // Добавляем размытие sidebar
        if (sidebar) {
            sidebar.classList.add('sidebar_blurred');
        }
    }

    function closeRequestCall() {
        if (!requestCall) return;

        requestCall.classList.remove('request-call_open');

        // Проверяем, остался ли sidebar открыт
        const sidebarStillOpen = sidebar && sidebar.classList.contains('sidebar_open');
        if (!sidebarStillOpen) {
            overlay.classList.remove('overlay_active');
            document.body.classList.remove('no-scroll');
        }

        // Снимаем размытие с sidebar
        if (sidebar) {
            sidebar.classList.remove('sidebar_blurred');
        }
    }

// --- Обработчики событий ---
    if (callBtn) {
        callBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openRequestCall();
        });
    }

    if (requestCallClose) {
        requestCallClose.addEventListener('click', closeRequestCall);
    }

    if (overlay) {
        overlay.addEventListener('click', () => {
            if (requestCall.classList.contains('request-call_open')) {
                closeRequestCall();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && requestCall.classList.contains('request-call_open')) {
            closeRequestCall();
        }
    });

    const readMoreLink = document.querySelector(".services__readmore");
    const secondParagraph = document.querySelector(".services__desc-text_second");

    if (readMoreLink && secondParagraph) {
        readMoreLink.addEventListener("click", (e) => {
            e.preventDefault();

            // Тогглим видимость абзаца
            secondParagraph.classList.toggle("services__desc-text_second--visible");

            // Тогглим активный класс для вращения SVG
            readMoreLink.classList.toggle("services__readmore--active");

            // Меняем текст
            const text = secondParagraph.classList.contains("services__desc-text_second--visible")
                ? "Скрыть"
                : "Читать далее";

            readMoreLink.querySelector("span")
                ? (readMoreLink.querySelector("span").textContent = text)
                : (readMoreLink.innerHTML = `<img src="./assets/images/icon.svg" alt="" class="services__readmore-icon"><span>${text}</span>`);
        });
    }



});
