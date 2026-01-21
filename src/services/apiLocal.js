import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const authService = {
  async login(email, password) {
    const response = await axios.get(`${API_URL}/users`, {
      params: { email, password }
    });
    if (response.data.length > 0) return response.data[0];
    throw new Error('Usuário não encontrado');
  },

  async getCourses() {
    const response = await axios.get(`${API_URL}/courses`);
    return response.data;
  }
};