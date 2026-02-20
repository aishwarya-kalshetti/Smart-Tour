import api from './api';
export const tripService = {
    generate: (data) => api.post('/trips/generate', data),
    getMyTrips: () => api.get('/trips/my'),
    getById: (id) => api.get(`/trips/${id}`),
    delete: (id) => api.delete(`/trips/${id}`),
};
export const chatService = {
    sendMessage: (message, history) => api.post('/ai-chat', { message, history }),
};
export const userService = {
    getProfile: () => api.get('/users/profile'),
    updateProfile: (data) => api.put('/users/profile', data),
    toggleFavourite: (placeId) => api.post(`/users/favourites/${placeId}`),
    getFavourites: () => api.get('/users/favourites'),
};
export const reviewService = {
    getReviews: (params) => api.get('/reviews', { params }),
    addReview: (data) => api.post('/reviews', data),
};
export const emergencyService = {
    getAll: (params) => api.get('/emergency', { params }),
};
