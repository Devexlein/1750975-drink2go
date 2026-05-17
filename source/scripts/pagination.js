const CARDS_PER_PAGE = 6;

/**
 * Инициализирует постраничную навигацию для каталога
 * - скрывает товары, не входящие в текущую страницу
 * - управляет состоянием кнопок навигации и ссылок на страницы
 * - обновляет атрибуты доступности (ARIA)
 * @returns {void}
 */
const initPagination = () => {
  const catalogList = document.querySelector('.catalog__list');
  const pagination = document.querySelector('.catalog__pagination');

  if (!catalogList || !pagination) {
    return;
  }

  const cards = Array.from(catalogList.querySelectorAll('.catalog__item.card'));
  const prevLink = pagination.querySelector('.pagination__btn--prev');
  const nextLink = pagination.querySelector('.pagination__btn--next');
  const prevItem = prevLink?.closest('.pagination__item');
  const nextItem = nextLink?.closest('.pagination__item');
  const pageLinks = Array.from(
    pagination.querySelectorAll('.pagination__link'),
  );

  if (!cards.length || !prevLink || !nextLink || !pageLinks.length) {
    return;
  }

  const totalPages = Math.max(1, Math.ceil(cards.length / CARDS_PER_PAGE));
  let currentPage = 1;

  // Инициализация ссылок на страницы
  pageLinks.forEach((link, index) => {
    const pageNumber = index + 1;

    // Скрывает ссылки, для которых нет товаров
    if (pageNumber > totalPages) {
      const item = link.closest('.pagination__item');
      if (item) {
        item.classList.add('pagination__item--hidden');
      }
      return;
    }

    link.textContent = String(pageNumber);
    link.setAttribute('aria-label', `Страница ${pageNumber}`);
    link.addEventListener('click', (evt) => {
      evt.preventDefault();
      setPage(pageNumber);
    });
  });

  prevLink.addEventListener('click', (evt) => {
    evt.preventDefault();
    if (currentPage > 1) {
      setPage(currentPage - 1);
    }
  });

  nextLink.addEventListener('click', (evt) => {
    evt.preventDefault();
    if (currentPage < totalPages) {
      setPage(currentPage + 1);
    }
  });

  /**
   * Устанавливает текущую страницу, обновляет видимость карточек
   * @param {number} page - номер целевой страницы
   * @returns {void}
   */
  function setPage(page) {
    currentPage = Math.max(1, Math.min(page, totalPages));
    const start = (currentPage - 1) * CARDS_PER_PAGE;
    const end = start + CARDS_PER_PAGE;

    cards.forEach((card, index) => {
      const isVisible = index >= start && index < end;
      card.classList.toggle('catalog__item--hidden', !isVisible);
    });

    // Обновление состояния ссылок
    pageLinks.forEach((link, index) => {
      const pageNumber = index + 1;
      if (pageNumber === currentPage) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    // Обновление кнопок навигации
    prevLink.disabled = currentPage === 1;
    nextLink.disabled = currentPage === totalPages;

    if (prevItem) {
      prevItem.classList.toggle('pagination__item--hidden', currentPage === 1);
    }
    if (nextItem) {
      nextItem.classList.toggle('pagination__item--hidden', currentPage === totalPages);
    }
  }

  setPage(2);
};

initPagination();
