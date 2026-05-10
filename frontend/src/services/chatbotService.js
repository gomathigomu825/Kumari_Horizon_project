import axios from 'axios';

const API_URL = 'http://localhost:5000/api/chatbot';

export const sendMessage = async (messageData) => {
  try {
    const response = await axios.post(`${API_URL}/message`, messageData);
    return response.data;
  } catch (error) {
    console.error('Error in sendMessage:', error);
    throw error;
  }
};

export const getHistory = async (sessionId = 'default') => {
  try {
    const response = await axios.get(`${API_URL}/history`, {
      params: { sessionId }
    });
    return response.data;
  } catch (error) {
    console.error('Error in getHistory:', error);
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/health');
    return response.status === 200;
  } catch (error) {
    return false;
  }
};
