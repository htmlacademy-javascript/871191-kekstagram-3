import { renderPictures } from './pictures.js';

const FILTER_DELAY = 500;
const RANDOM_COUNT = 10;
const filters = document.querySelector('.img-filters');
const picturesContainer = document.querySelector('.pictures');

const debounce = (callback, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, RANDOM_COUNT);
};

const getFilteredPhotos = (photos, filterId) => {
  if (filterId === 'filter-random') {
    return getRandomPhotos(photos);
  }
  if (filterId === 'filter-discussed') {
    return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
  }
  return photos;
};

let allPhotos = [];
const initFilters = (loadedPhotos) => {
  allPhotos = loadedPhotos;
  filters.classList.remove('img-filters--inactive');
};

const updatePictures = debounce((filterId) => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  renderPictures(getFilteredPhotos(allPhotos, filterId));
}, FILTER_DELAY);
filters.addEventListener('click', (evt) => {
  const button = evt.target.closest('.img-filters__button');
  if (!button || button.classList.contains('img-filters__button--active')) {
    return;
  }
  filters.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
  button.classList.add('img-filters__button--active');
  updatePictures(button.id);
});


export { initFilters };
