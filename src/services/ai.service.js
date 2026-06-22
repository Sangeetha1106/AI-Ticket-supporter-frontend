import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const sendChatMessage = (message) => {
  return axios.post(`${API_URL}/ai/chat`, { message });
};