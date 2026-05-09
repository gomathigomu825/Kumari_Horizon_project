import api from './api';

const cultureService = {
  // Get all culture events
  getEvents: async () => {
    const response = await api.get('/culture/events');
    return response.data;
  },

  // Get single event
  getEvent: async (id) => {
    const response = await api.get(`/culture/events/${id}`);
    return response.data;
  },

  // Admin routes
  createEvent: async (eventData) => {
    const response = await api.post('/culture/events', eventData);
    return response.data;
  },

  updateEvent: async (id, eventData) => {
    const response = await api.put(`/culture/events/${id}`, eventData);
    return response.data;
  },

  deleteEvent: async (id) => {
    const response = await api.delete(`/culture/events/${id}`);
    return response.data;
  }
};

export default cultureService;
