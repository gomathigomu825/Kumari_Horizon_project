import axios from 'axios';

const API_URL = '/api/reviews';

const getReviews = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

const addReview = async (reviewData) => {
  const response = await axios.post(API_URL, reviewData);
  return response.data;
};

const deleteReview = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

const markHelpful = async (id) => {
  const response = await axios.put(`${API_URL}/${id}/helpful`);
  return response.data;
};

const getAverageRating = async (id) => {
  const response = await axios.get(`${API_URL}/${id}/average`);
  return response.data;
};

const reviewService = {
  getReviews,
  addReview,
  deleteReview,
  markHelpful,
  getAverageRating
};

export default reviewService;
