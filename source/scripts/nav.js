/**
 * Открытие и закрытие мобильного меню навигации,
 * переключает классы:
 * - у списка меню добавляет/удаляет `site-list--closed`
 * - у кнопки бургера добавляет/удаляет `main-nav__toggle--closed`
 *
 * @param {Event} [event] — событие клика (не используется напрямую)
 * @returns {void}
 */
const navMain = document.querySelector('.site-list');
const navToggle = document.querySelector('.main-nav__toggle');

const onMenuOpenClick = () => {
  navMain.classList.toggle('site-list--closed');
  navToggle.classList.toggle('main-nav__toggle--closed');
};

navToggle.addEventListener('click', onMenuOpenClick);
