/**
 * Инициализирует слайдер с горизонтальным скроллом по `transform: translateX`
 * - слайды обёрнуты в `.slider__list` как `flex`‑контейнер
 * - каждый слайд — элемент с классом `.slider__item`
 * - навигация: кнопки `.slider__button--prev` / `.slider__button--next` и пагинация `.slider__pagination-btn`
 * @returns {void}
 */
const sliderSection = document.querySelector('.slider');

if (sliderSection) {
  const sliderList = sliderSection.querySelector('.slider__list');
  const sliderItems = Array.from(sliderSection.querySelectorAll('.slider__item'));
  const prevButton = sliderSection.querySelector('.slider__button--prev');
  const nextButton = sliderSection.querySelector('.slider__button--next');
  const paginationButtons = Array.from(sliderSection.querySelectorAll('.slider__pagination-btn'));
  const focusableSelector = 'a, button, input, select, textarea, [tabindex]';

  if (sliderList && sliderItems.length > 0) {
    let activeIndex = 0;
    const itemsCount = sliderItems.length;

    // Оптимизация анимации
    sliderList.style.willChange = 'transform';

    /**
     * Обновляет вид слайдера:
     * - позиционирует слайды через transform
     * - блокирует/разблокирует кнопки
     * - обновляет активный статус пагинации
     ** @returns {void}
     */
    const updateSlider = () => {
      sliderList.style.transform = `translateX(-${activeIndex * 100}%)`;

      if (prevButton) {
        prevButton.disabled = activeIndex === 0;
      }

      if (nextButton) {
        nextButton.disabled = activeIndex === itemsCount - 1;
      }

      paginationButtons.forEach((button, index) => {
        const isActive = index === activeIndex;
        button.classList.toggle('slider__pagination-btn--active', isActive);
        button.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      // Запрещает Tab-навигацию по скрытым слайдам
      sliderItems.forEach((item, index) => {
        const isActive = index === activeIndex;
        const focusableElement = Array.from(item.querySelectorAll(focusableSelector));

        item.setAttribute('aria-hidden', String(!isActive));

        focusableElement.forEach((element) => {
          if (isActive) {
            if (element.dataset.originalTabindex !== undefined) {
              element.setAttribute('tabindex', element.dataset.originalTabindex);
              delete element.dataset.originalTabindex;
            } else {
              element.removeAttribute('tabindex');
            }
            return;
          }

          if (element.dataset.originalTabindex === undefined) {
            const currentTabindex = element.getAttribute('tabindex');
            element.dataset.originalTabindex = currentTabindex ?? '';
          }

          element.setAttribute('tabindex', '-1');
        });
      });
    };

    /**
     * Переключает слайдер на слайд с заданным индексом
     * @param {number} index — индекс слайда (от 0 до `itemsCount - 1`)
     * @returns {void}
     */
    const goToSlide = (index) => {
      if (index < 0 || index > itemsCount - 1) {
        return;
      }

      activeIndex = index;
      updateSlider();
    };

    if (prevButton) {
      prevButton.addEventListener('click', () => {
        goToSlide(activeIndex - 1);
      });
    }

    if (nextButton) {
      nextButton.addEventListener('click', () => {
        goToSlide(activeIndex + 1);
      });
    }

    paginationButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        goToSlide(index);
      });
    });

    updateSlider();
  }
}
