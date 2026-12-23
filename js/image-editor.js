const preview = document.querySelector('.img-upload__preview img');
const scaleValue = document.querySelector('.scale__control--value');
const smaller = document.querySelector('.scale__control--smaller');
const bigger = document.querySelector('.scale__control--bigger');
const effects = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const slider = document.querySelector('.effect-level__slider');
const effectValue = document.querySelector('.effect-level__value');

const effectSettings = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

let currentEffect = 'none';
let scale = 100;

const setScale = (value) => {
  scale = Math.min(100, Math.max(25, value));
  scaleValue.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

smaller.addEventListener('click', () => setScale(scale - 25));
bigger.addEventListener('click', () => setScale(scale + 25));

window.noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

slider.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return;
  }
  const value = Number(slider.noUiSlider.get());
  const { filter, unit } = effectSettings[currentEffect];
  effectValue.value = value;
  preview.style.filter = `${filter}(${value}${unit})`;
});

effects.addEventListener('change', (evt) => {
  currentEffect = evt.target.value;
  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    preview.style.filter = '';
    effectValue.value = '';
    return;
  }
  effectLevel.classList.remove('hidden');
  const { min, max, step } = effectSettings[currentEffect];
  slider.noUiSlider.updateOptions({ range: { min, max }, start: max, step });
});

const resetImageEditor = () => {
  setScale(100);
  currentEffect = 'none';
  preview.style.filter = '';
  effectLevel.classList.add('hidden');
  effectValue.value = '';
};
document.querySelector('.img-upload__form').addEventListener('reset', resetImageEditor);
resetImageEditor();
