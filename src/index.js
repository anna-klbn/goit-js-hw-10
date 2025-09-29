import { fetchBreeds, fetchCatByBreed } from './cat-api.js';
import './styles.css';

const breedSelect = document.querySelector('.breed-select');
const catInfo = document.querySelector('.cat-info');
const loader = document.querySelector('.loader');
const error = document.querySelector('.error');

// Показати завантажувач
function showLoader() {
  loader.classList.remove('hidden');
}

// Приховати завантажувач
function hideLoader() {
  loader.classList.add('hidden');
}

// Показати помилку
function showError() {
  error.classList.remove('hidden');
}

// Приховати помилку
function hideError() {
  error.classList.add('hidden');
}

// Завантаження списку порід
function loadBreeds() {
  showLoader();
  hideError();
  breedSelect.classList.add('hidden');

  fetchBreeds()
    .then(breeds => {
      breedSelect.innerHTML =
        '<option disabled selected>Choose a breed</option>' +
        breeds.map(({ id, name }) => `<option value="${id}">${name}</option>`).join('');
      breedSelect.classList.remove('hidden');
    })
    .catch(err => {
      showError();
    })
    .finally(() => {
      hideLoader();
    });
}

// Завантаження кота по породі
function loadCat(breedId) {
  showLoader();
  hideError();
  catInfo.classList.add('hidden');

  fetchCatByBreed(breedId)
    .then(data => {
      if (!data || !data.length || !data[0].breeds || !data[0].breeds.length) {
        return;
      }

      const { url, breeds } = data[0];
      const { name, description, temperament } = breeds[0];

      catInfo.innerHTML = `
        <img src="${url}" alt="${name}" width="400">
        <h2>${name}</h2>
        <p><strong>
Description:</strong> ${description}</p>
        <p><strong>Temperament:</strong> ${temperament}</p>
      `;
    })
    .catch(err => {
      showError();
      catInfo.innerHTML = '';
    })
    .finally(() => {
      catInfo.classList.remove('hidden');
      hideLoader();
    });
}

// Подія при виборі породи
breedSelect.addEventListener('change', e => {
  const breedId = e.target.value;
  loadCat(breedId);
});

// Старт
loadBreeds();
