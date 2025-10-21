import lenovoIcon from "../assets/images/lenovo.png";
import samsungIcon from "../assets/images/samsung.png";
import appleIcon from "../assets/images/apple.png";
import viewsonicIcon from "../assets/images/viewsonic.png";
import boschIcon from "../assets/images/bosch.png";
import acerIcon from "../assets/images/acer.png";
import sonyIcon from "../assets/images/sony.png";
import hpIcon from "../assets/images/hp.png";

import "../assets/scss/style.scss";
import { initSwiper } from "./swiper";

export function createPages() {
    const pages = document.createElement("div")
    pages.className = "pages"

    pages.innerHTML = `
    <header class="header">
        <button class="header__icon_burger"><img src="./assets/images/burger.svg" alt="Меню"></button>
        <img class="header__divider_left" src="./assets/images/divider.svg" alt="">
            <img class="header__logo" src="./assets/images/Group.svg" alt="Логотип">
                <nav class="header__actions">
                    <button class="header__icon"><img src="./assets/images/call.svg" alt="Позвонить"></button>
                    <button class="header__icon"><img src="./assets/images/chat.svg" alt="Чат"></button>
                    <button class="header__icon"><img src="./assets/images/profile.svg" alt="Профиль"></button>
                    <img class="header__divider_right" src="./assets/images/divider.svg" alt="">
                        <button class="header__main-actions"><span>Оставить заявку</span><img src="./assets/images/repair.svg" alt="Оставить заявку"></button>
                        <button class="header__main-actions"><span>Статус ремонта</span><img src="./assets/images/checkstatus.svg" alt="Статус ремонта"></button>
                </nav>
    </header>

    <nav class="sidebar">
        <div class="sidebar__top">
            <header class="sidebar__header">
                <div class="sidebar__top-container">
                    <button class="sidebar__top-icon close-icon"><img src="./assets/images/close.svg" alt="Закрыть меню"></button>
                    <img class="sidebar__top-icon" src="./assets/images/Group.svg" alt="Логотип">
                </div>
                <button class="sidebar__top-icon"><img src="./assets/images/search.svg" alt="Поиск"></button>
            </header>
            <div class="sidebar__content">
                <ul class="sidebar__menu">
                    <li class="sidebar__menu-item sidebar__main-button">
                        <button class="sidebar__menu-button sidebar__menu-button_active">Ремонт техники</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Услуги и сервисы</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Корпоративным клиентам</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Продавцам техники</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Партнерам</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Производителям</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Наши сервисные центры</button>
                    </li>
                    <li class="sidebar__menu-item">
                        <button class="sidebar__menu-button">Контакты</button>
                    </li>
                </ul>
                <div class="sidebar__highlight"></div>
            </div>
        </div>
        <footer class="sidebar__footer">
            <div class="sidebar__footer-icon">
                <button class="sidebar__low-icon"><img src="./assets/images/call.svg" alt="Позвонить"></button>
                <button class="sidebar__low-icon"><img src="./assets/images/chat.svg" alt="Чат"></button>
                <button class="sidebar__low-icon"><img src="./assets/images/profile.svg" alt="Профиль"></button>
            </div>
            <address class="sidebar__address">
                <a class="sidebar__address_email" href="mailto:mail@cps.com">mail@cps.com</a>
                <a class="sidebar__address_tel" href="tel:88008908900">8 800 890 8900</a>
            </address>
            <div class="sidebar__language">
                <button class="sidebar__language_ru">RU</button>
                <button class="sidebar__language_en">EN</button>
                <button class="sidebar__language_ch">CH</button>
            </div>
        </footer>
    </nav>
    <div class="overlay"></div>

    <main class="services">
        <div class="services__main-title">
            <div class="services__highlight"><img src="./assets/images/highlight.svg" alt=""></div>
            <h1 class="services__title">Услуги и сервисы</h1>
        </div>
        <div class="services__container">
            <section class="services__content">
                <nav class="services__menu" role="navigation">
                    <ul class="services__menu-list">
                        <li class="services__menu-item services__menu-item_active">
                            <button class="services__menu-btn">Ремонтируемые бренды</button>
                        </li>
                        <li class="services__menu-item">
                            <button class="services__menu-btn">Ремонтируемые устройства</button>
                        </li>
                        <li class="services__menu-item">
                            <button class="services__menu-btn">Цены на услуги</button>
                        </li>
                        <li class="services__menu-item">
                            <button class="services__menu-btn">Адреса сервисных центров</button>
                        </li>
                        <li class="services__menu-item">
                            <button class="services__menu-btn">Специальные цены</button>
                        </li>
                        <li class="services__menu-item">
                            <button class="services__menu-btn">Отзывы</button>
                        </li>
                    </ul>
                </nav>
                <div class="services__main">
                    <div class="services__desc">
                        <div class="services__text">
                            <p class="services__desc-text_first">
                                Мы являемся авторизованным сервисным центром по ремонту техники Dell. Только у нас вы можете отремонтировать свой ноутбук Dell с официальной гарантией производителя.
                            </p>
                            <p class="services__desc-text_second">
                                Мы успешно работаем с 1992 года и заслужили репутацию надёжного партнёра, что подтверждает большое количество постоянных клиентов. Мы гордимся тем, что к нам обращаются по рекомендациям и, в свою очередь, советуют нас родным и близким.
                            </p>
                        </div>
                        <a href="#!" class="services__readmore">
                            <img src="./assets/images/icon.svg" alt="" class="services__readmore-icon">
                                Читать далее
                        </a>
                    </div>
                    <div class="services__image">
                        <img src="./assets/images/cps.jpg" alt="CPS сервисный центр">
                    </div>
                </div>
            </section>

            <section class="services__content">
                <header class="services__header">
                    <h2 class="services__header-title">РЕМОНТ ТЕХНИКИ РАЗЛИЧНЫХ БРЕНДОВ</h2>
                </header>
                <div class="services__brand">
                    <div class="services__brand-swiper swiper">
                        <div class="services__brand-wrapper swiper-wrapper">
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${lenovoIcon}" alt="Логотип Lenovo"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${samsungIcon}" alt="Логотип Samsung"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${appleIcon}" alt="Логотип Apple"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${viewsonicIcon}" alt="Логотип ViewSonic"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${boschIcon}" alt="Логотип Bosch"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${hpIcon}" alt="Логотип HP"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${acerIcon}" alt="Логотип Acer"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${sonyIcon}" alt="Логотип Sony"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${lenovoIcon}" alt="Логотип Lenovo"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${samsungIcon}" alt="Логотип Samsung"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${appleIcon}" alt="Логотип Apple"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${viewsonicIcon}" alt="Логотип ViewSonic"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${boschIcon}" alt="Логотип Bosch"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${hpIcon}" alt="Логотип HP"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide">
                                <a href="#!"><img class="services__brand-image" src="${acerIcon}" alt="Логотип Acer"></a>
                            </div>
                            <div class="services__brand-slide swiper-slide ">
                                <a href="#!"><img class="services__brand-image" src="${appleIcon}" alt="Логотип Apple"></a>
                            </div>
                        </div>
                        <button class="services__brand-toggle">
                            <img src="./assets/images/icon.svg" alt="" class="services__brand-toggle-icon">
                                <span class="services__brand-toggle-text">Показать все</span>
                        </button>
                        <div class="services__brand-pagination swiper-pagination"></div>
                    </div>
                </div>
            </section>

            <section class="services__content">
                <header class="services__header">
                    <h2 class="services__header-title">РЕМОНТ РАЗЛИЧНЫХ ВИДОВ ТЕХНИКИ</h2>
                </header>
                <div class="services__technique">
                    <div class="services__technique-swiper swiper">
                        <div class="services__technique-wrapper swiper-wrapper">
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт ноутбуков</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт планшетов</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт ПК</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт мониторов</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт телефонов</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт аудиотехники</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт принтеров и МФУ</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                            <div class="services__technique-slide swiper-slide">
                                <a href="#!"><span>Ремонт микроволновых печей</span>
                                    <img class="services__technique-go" src="./assets/images/go.svg" alt="Перейти в раздел техники"></a>
                            </div>
                        </div>
                        <button class="services__technique-toggle">
                            <img src="./assets/images/icon.svg" alt="" class="services__technique-toggle-icon">
                                <span class="services__technique-toggle-text">Показать все</span>
                        </button>
                        <div class="services__technique-pagination swiper-pagination"></div>
                    </div>
                </div>
            </section>


            <section class="services__content">
                <header class="services__header">
                    <h2 class="services__header-title">ЦЕНЫ НА УСЛУГИ</h2>
                </header>
                <div class="services__price">
                    <div class="services__price-swiper swiper">
                        <div class="services__price-wrapper swiper-wrapper">
                            <div class="services__price-header-table">
                                <p>Ремонтные услуги</p>
                                <p>Цена</p>
                                <p>Срок</p>
                                <p></p> <!-- для выравнивания кнопки -->
                            </div>

                            <!-- 1 -->
                            <div class="services__price-slide swiper-slide">
                                <div class="services__price-info">
                                    <div class="services__price-item-1">
                                        <p class="services__price-header">Ремонтные услуги</p>
                                        <p class="services__price-value">Диагностика</p>
                                    </div>
                                    <div class="services__price-item-2">
                                        <p class="services__price-header">Цена</p>
                                        <p class="services__price-value">Бесплатно</p>
                                    </div>
                                    <div class="services__price-item-3">
                                        <p class="services__price-header">Срок</p>
                                        <p class="services__price-value">30 мин</p>
                                    </div>
                                    <button class="services__price-btn">
                                        <img src="./assets/images/order.png" alt="Заказать">
                                    </button>
                                </div>
                            </div>

                            <!-- 2 -->
                            <div class="services__price-slide swiper-slide">
                                <div class="services__price-info">
                                    <div class="services__price-item-1">
                                        <p class="services__price-header">Ремонтные услуги</p>
                                        <p class="services__price-value">Замена дисплея</p>
                                    </div>
                                    <div class="services__price-item-2">
                                        <p class="services__price-header">Цена</p>
                                        <p class="services__price-value">1 000 ₽</p>
                                    </div>
                                    <div class="services__price-item-3">
                                        <p class="services__price-header">Срок</p>
                                        <p class="services__price-value">30-120 мин</p>
                                    </div>
                                    <button class="services__price-btn">
                                        <img src="./assets/images/order.png" alt="Заказать">
                                    </button>
                                </div>
                            </div>

                            <!-- 3 -->
                            <div class="services__price-slide swiper-slide">
                                <div class="services__price-info">
                                    <div class="services__price-item-1">
                                        <p class="services__price-header">Ремонтные услуги</p>
                                        <p class="services__price-value">Замена полифонического динамика</p>
                                    </div>
                                    <div class="services__price-item-2">
                                        <p class="services__price-header">Цена</p>
                                        <p class="services__price-value">1 000 ₽</p>
                                    </div>
                                    <div class="services__price-item-3">
                                        <p class="services__price-header">Срок</p>
                                        <p class="services__price-value">30-120 мин</p>
                                    </div>
                                    <button class="services__price-btn">
                                        <img src="./assets/images/order.png" alt="Заказать">
                                    </button>
                                </div>
                            </div>

                            <!-- 4 -->
                            <div class="services__price-slide swiper-slide">
                                <div class="services__price-info">
                                    <div class="services__price-item-1">
                                        <p class="services__price-header">Ремонтные услуги</p>
                                        <p class="services__price-value">Тестирование с выдачей технического заключения</p>
                                    </div>
                                    <div class="services__price-item-2">
                                        <p class="services__price-header">Цена</p>
                                        <p class="services__price-value">1 000 ₽</p>
                                    </div>
                                    <div class="services__price-item-3">
                                        <p class="services__price-header">Срок</p>
                                        <p class="services__price-value">30-120 мин</p>
                                    </div>
                                    <button class="services__price-btn">
                                        <img src="./assets/images/order.png" alt="Заказать">
                                    </button>
                                </div>
                            </div>

                            <!-- 5 -->
                            <div class="services__price-slide swiper-slide">
                                <div class="services__price-info">
                                    <div class="services__price-item-1">
                                        <p class="services__price-header">Ремонтные услуги</p>
                                        <p class="services__price-value">Замена программного обеспечения</p>
                                    </div>
                                    <div class="services__price-item-2">
                                        <p class="services__price-header">Цена</p>
                                        <p class="services__price-value">1 000 ₽</p>
                                    </div>
                                    <div class="services__price-item-3">
                                        <p class="services__price-header">Срок</p>
                                        <p class="services__price-value">30-120 мин</p>
                                    </div>
                                    <button class="services__price-btn">
                                        <img src="./assets/images/order.png" alt="Заказать">
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="services__enter">.</div>
                        <div class="services__enter">.</div>
                        <div class="services__price-pagination swiper-pagination"></div>
                    </div>
                </div>
            </section>


            <section class="services__low">
                <div class="services__low-block">
                    <p class="services__low-block-title">
                        Все цены указаны с учетом НДС. Стоимость ремонта указана на единичную услугу.
                        Для получения коммерческого предложения на постоянное обслуживание, оставьте заявку.
                    </p>
                    <button class="services__suggestion-button">
                        <span class="services__suggestion-button-text">Получить коммерческое предложение</span>
                        <img src="./assets/images/Line.svg" alt="" class="services__suggestion-button-icon">
                    </button>
                </div>

                <footer class="footer">
                    <div class="footer__top">
                        <p>© 2019 CPS</p>
                        <p>Разработано командой Apesong</p>
                    </div>
                    <div class="footer__middle">
                        <p>Политика конфиденциальности</p>
                    </div>
                    <div class="footer__bottom">
                        <p>Информация, размещенная на данной странице, не является публичной офертой</p>
                    </div>
                </footer>

            </section>
        </div>
        <nav class="feedback">
            <div class="feedback__content">
                <div class="feedback__container">
                    <header class="feedback__header">
                        <div class="feedback--close-button">
                            <button class="feedback__top-icon"><img src="./assets/images/close.svg" alt="Закрыть меню"></button>
                        </div>
                        <h1 class="feedback__title">Обратная связь</h1>
                    </header>
                    <div class="feedback__forms">
                        <form class="feedback__contact-form" action="#" method="post">
                            <input type="text" id="name" name="name" placeholder="Имя" required>
                                <input type="tel" id="phone" name="phone" placeholder="Телефон" required>
                                    <input type="email" id="email" name="email" placeholder="Электронная почта" required>
                                        <textarea id="message" name="message" placeholder="Сообщение" rows="5" required></textarea>
                        </form>
                    </div>
                </div>
                <div class="feedback__footer">
                    <div class="feedback__warning">
                        <p>Нажимая “отправить”, вы даете согласие на <span>обработку персональных данных</span>
                            и соглашаетесь с нашей <span>политикой конфиденциальности</span></p>
                    </div>
                    <button class="feedback__bottom-icon"><img src="./assets/images/send.png" alt="Отправить"></button>
                </div>
            </div>
        </nav>

        <nav class="request-call">
            <div class="request-call__content">
                <div class="request-call__container">
                    <header class="request-call__header">
                        <div class="request-call--close-button">
                            <button class="request-call__top-icon"><img src="./assets/images/close.svg" alt="Закрыть меню"></button>
                        </div>
                        <h1 class="request-call__title">Заказать звонок</h1>
                    </header>
                    <div class="request-call__forms">
                        <form class="request-call__contact-form" action="#" method="post">
                            <input type="tel" id="user_phone" name="phone" placeholder="Телефон" required>
                        </form>
                    </div>
                </div>
                <div class="request-call__footer">
                    <div class="request-call__warning">
                        <p>Нажимая “отправить”, вы даете согласие на <span>обработку персональных данных</span>
                            и соглашаетесь с нашей <span>политикой конфиденциальности</span></p>
                    </div>
                    <button class="request-call__bottom-icon"><img src="./assets/images/send.png" alt="Отправить"></button>
                </div>
            </div>
        </nav>

    </main>
    
    
`;
  return pages;
}
