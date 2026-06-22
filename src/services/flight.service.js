import api from './api';
export const searchFlights = (data) => api.get('/flights', { params: data });