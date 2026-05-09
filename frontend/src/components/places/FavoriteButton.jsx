import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../../context/FavoriteContext';

const FavoriteButton = ({ place, size = 20, className = "" }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(place.id);

  const handleClick = (e) => {
    e.stopPropagation();
    toggleFavorite(place);
  };

  return (
    <button
      onClick={handleClick}
      className={`p-3 rounded-2xl transition-all shadow-md active:scale-90 ${
        favorited 
          ? 'bg-red-500 text-white hover:bg-red-600' 
          : 'bg-white dark:bg-slate-800 text-slate-400 hover:text-red-500'
      } ${className}`}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart 
        size={size} 
        fill={favorited ? 'currentColor' : 'none'} 
        className={favorited ? 'animate-heart-pop' : ''} 
      />
    </button>
  );
};

export default FavoriteButton;
