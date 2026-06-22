import api from './api';
export const searchBuses = (data) => api.get('/buses', { params: data });