import axios from 'axios';

axios.defaults.headers.common['x-api-key'] = 'live_2cieKr7SeoNr3GFk2VuEggiR0EpScjQoueCG9lA29mwjYWxdWoLjOuCIpoS9RD8C';

export function fetchBreeds() {
  return axios
    .get('https://api.thecatapi.com/v1/breeds')
    .then(response => response.data);
}

export function fetchCatByBreed(breedId) {
  return axios
    .get(`https://api.thecatapi.com/v1/images/search?breed_ids=${breedId}`)
    .then(response => response.data);
}
