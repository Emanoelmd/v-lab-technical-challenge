import axios from 'axios'; // Ou fetch nativo

const API_URL = 'http://localhost:3000'; // Ajuste para a porta do seu JSON Server

export const authService = {
  async login(email, password) {
    const response = await axios.get(`${API_URL}/users`, {
      params: { email, password }
    });

    // Se retornar um array com items, o usuário existe
    if (response.data.length > 0) {
      return response.data[0];
    } else {
      throw new Error('Email ou senha inválidos');
    }
  }
};