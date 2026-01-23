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

  createCourse: async (courseData) => {
    const response = await axios.post(`${API_URL}/courses`, courseData);
    return response.data;
  },

  async getCourses() {
    const response = await axios.get(`${API_URL}/courses`);
    return response.data;
  },

  updateCourse: async (id, courseData) => {
    const response = await axios.put(`${API_URL}/courses/${id}`, courseData);
    return response.data;
  },

  getCourseById: async (id) => {
    const response = await axios.get(`${API_URL}/courses/${id}`);
    return response.data;
  },

  getLessonsByCourseId: async (courseId) => {
    const response = await axios.get(`${API_URL}/lessons?course_id=${courseId}`);
    return response.data;
  },

  getAllUsers: async () => {
    const response = await axios.get(`${API_URL}/users`);
    return response.data;
  },

};
