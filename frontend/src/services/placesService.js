import { placesData } from '../data/placesData';
import { accommodationsData } from '../data/accommodationsData';

/**
 * Service to handle data retrieval for places and accommodations.
 * Initially uses static data, but designed to be replaced with API calls.
 */
export const placesService = {
  getPlaces: async (filters = {}) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = [...placesData];
    
    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description?.toLowerCase().includes(query)
      );
    }
    
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }
    
    return filtered;
  },

  getPlaceById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return placesData.find(p => p.id === parseInt(id));
  },

  getAccommodations: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filtered = [...accommodationsData];
    
    if (filters.search) {
      const query = filters.search.toLowerCase();
      filtered = filtered.filter(a => 
        a.name.toLowerCase().includes(query) || 
        a.location?.address?.toLowerCase().includes(query)
      );
    }
    
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(a => a.type === filters.type);
    }
    
    if (filters.priceMax) {
      filtered = filtered.filter(a => a.pricePerNight <= filters.priceMax);
    }
    
    if (filters.tribalOnly) {
      filtered = filtered.filter(a => a.isTribalOwned);
    }
    
    return filtered;
  },

  getAccommodationById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return accommodationsData.find(a => a.id === parseInt(id));
  }
};
