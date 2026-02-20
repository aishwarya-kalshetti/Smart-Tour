import api from './api';
export const placesService = {
    getAll: (params) => api.get('/places', { params }),
    getById: (id) => api.get(`/places/${id}`),
    getNearby: (lat, lng, radius) => api.get('/places/nearby', { params: { lat, lng, radius } }),
    getTrending: () => api.get('/places', { params: { trending: true, limit: 10 } }),
    getPopular: () => api.get('/places', { params: { popular: true, limit: 10 } }),
    getFeatured: () => api.get('/places', { params: { featured: true, limit: 5 } }),
};
export const categoriesService = {
    getAll: () => api.get('/categories'),
};
export const searchService = {
    search: (params) => api.get('/search', { params }),
};
export const weatherService = {
    getWeather: (city) => api.get('/weather', { params: { city } }),
};
