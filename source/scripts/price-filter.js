const STEP = 10;
const RANGE = { min: 0, max: 900 };

/**
 * Округляет значение согласно шагу фильтра и ограничивает диапазоном
 * @param {number} value - исходное значение
 * @returns {number} - округленное и ограниченное значение
 */
const clampStep = (value) => {
  const v = Number.isFinite(value) ? value : RANGE.min;
  const stepped = Math.round(v / STEP) * STEP;
  return Math.min(RANGE.max, Math.max(RANGE.min, stepped));
};

/**
 * Инициализирует визуальную связь слайдера и инпутов,
 * настраивает слайдер noUiSlider и обработчики событий для формы
 * @returns {void}
 */
const initPriceSlider = () => {
  const form = document.querySelector('.catalog__filter');
  const sliderElement = document.getElementById('catalog-price-slider');
  const minInput = form?.querySelector('.price-filter__range-input--from');
  const maxInput = form?.querySelector('.price-filter__range-input--to');

  const noUiSlider = globalThis.noUiSlider;

  if (!form || !sliderElement || !minInput || !maxInput || !noUiSlider) {
    return;
  }

  /**
   * Синхронизирует значения слайдера с полями ввода
   * @param {string[]|number[]} values - текущие значения слайдера
   * @returns {void}
   */
  const syncInputs = (values) => {
    const [from, to] = values.map((v) => String(Math.round(Number(v))));
    minInput.value = from;
    maxInput.value = to;
  };

  const startLow = clampStep(Number(minInput.value || minInput.placeholder || RANGE.min));
  const startHigh = clampStep(Number(maxInput.value || maxInput.placeholder || RANGE.max));

  const slider = noUiSlider.create(sliderElement, {
    start: [Math.min(startLow, startHigh), Math.max(startLow, startHigh)],
    connect: true,
    range: RANGE,
    step: STEP,
    behaviour: 'tap-drag',
  });

  // Обновляет инпуты при движении слайдера
  slider.on('update', (values) => {
    syncInputs(values);
  });

  /**
   * Обработчик ручного изменения значений в инпутах
   * @returns {void}
   */
  const onRangeInputChange = () => {
    const lo = clampStep(Number(minInput.value) || RANGE.min);
    const hi = clampStep(Number(maxInput.value) || RANGE.max);
    const from = Math.min(lo, hi);
    const to = Math.max(lo, hi);
    slider.set([from, to]);
  };

  minInput.addEventListener('change', onRangeInputChange);
  maxInput.addEventListener('change', onRangeInputChange);

  // Сброс формы
  form.addEventListener('reset', () => {
    window.requestAnimationFrame(() => {
      const fallbackMin = clampStep(Number(minInput.placeholder) || RANGE.min);
      let fallbackMax = clampStep(
        Number(maxInput.getAttribute('value')) || Number(maxInput.placeholder) || RANGE.max,
      );
      fallbackMax = Math.max(fallbackMin, fallbackMax);

      slider.set([fallbackMin, fallbackMax]);
      minInput.value = String(fallbackMin);
      maxInput.value = String(fallbackMax);
    });
  });
};

initPriceSlider();
