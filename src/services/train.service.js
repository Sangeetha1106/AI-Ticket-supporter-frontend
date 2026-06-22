import api from './api';
export const searchTrains = (data) => api.get('/trains', { params: data });