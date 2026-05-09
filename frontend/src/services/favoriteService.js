const FAVORITE_KEY = 'favoritePlaces';

const getFavorites = () => {
  const favorites = localStorage.getItem(FAVORITE_KEY);
  return favorites ? JSON.parse(favorites) : [];
};

const addToFavorites = (place) => {
  const favorites = getFavorites();
  if (!favorites.find(f => f.id === place.id)) {
    const updatedFavorites = [...favorites, place];
    localStorage.setItem(FAVORITE_KEY, JSON.stringify(updatedFavorites));
    return updatedFavorites;
  }
  return favorites;
};

const removeFromFavorites = (placeId) => {
  const favorites = getFavorites();
  const updatedFavorites = favorites.filter(f => f.id !== placeId);
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(updatedFavorites));
  return updatedFavorites;
};

const isFavorite = (placeId) => {
  const favorites = getFavorites();
  return favorites.some(f => f.id === placeId);
};

const favoriteService = {
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  isFavorite
};

export default favoriteService;
