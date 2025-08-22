import axios from 'axios';

const API_KEY = '51867053-bfaf2cb4d76f71bd93d38cf99';
const BASE_URL = 'https://pixabay.com/api/';
const PER_PAGE = 15;

const DEFAULT_PARAMS = {
  key: API_KEY,
  image_type: 'photo',
  orientation: 'horizontal',
  safesearch: true,
  per_page: PER_PAGE,
};

export async function getImagesByQuery(query, page = 1) {
  const q = String(query || '').trim();
  const params = { ...DEFAULT_PARAMS };
  params.q = q;
  params.page = page;
  const { data } = await axios.get(BASE_URL, { params });
  return data;
}