import api from './api';

const authService = {
  login: (credentials) => {
    return api.post('/auth/signin', credentials);
  },

  register: (userData) => {
    return api.post('/auth/signup', userData);
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user'));
  },

  getToken: () => {
    return localStorage.getItem('token');
  }
};

export default authService;
