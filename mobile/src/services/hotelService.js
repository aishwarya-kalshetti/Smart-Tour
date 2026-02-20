import api from './api';
export const hotelService = {
    getAll: (params) => api.get('/hotels', { params }),
    getById: (id) => api.get(`/hotels/${id}`),
};
export const bookingService = {
    create: (data) => api.post('/bookings', data),
    getMyBookings: () => api.get('/bookings/my'),
    getById: (id) => api.get(`/bookings/${id}`),
    cancel: (id) => api.put(`/bookings/${id}/cancel`),
};
export const restaurantService = {
    getAll: (params) => api.get('/restaurants', { params }),
    getById: (id) => api.get(`/restaurants/${id}`),
};
export const transportService = {
    getAll: (params) => api.get('/transport', { params }),
    estimate: (data) => api.post('/transport/estimate', data),
};
