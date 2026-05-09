import React, { createContext, useContext, useState, useEffect } from 'react';
import favoriteService from '../services/favoriteService';
import { toast } from 'react-hot-toast';

const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(favoriteService.getFavorites());
  }, []);

  const toggleFavorite = (place) => {
    const isFav = favorites.find(f => f.id === place.id);
    if (isFav) {
      const updated = favoriteService.removeFromFavorites(place.id);
      setFavorites(updated);
      toast.success('Removed from favorites');
    } else {
      const updated = favoriteService.addToFavorites(place);
      setFavorites(updated);
      toast.success('Added to favorites');
    }
  };

  const isFavorite = (placeId) => {
    return favorites.some(f => f.id === placeId);
  };

  return (
    <FavoriteContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoriteContext);
