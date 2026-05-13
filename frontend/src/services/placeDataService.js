import { placesData } from '../data/placesData';

export const getPlaceById = (id) => {
  return placesData.find((place) => place.id === parseInt(id) || place.id === id);
};

export const getPlaceByName = (name) => {
  if (!name) return null;
  return placesData.find(
    (place) => place.name.toLowerCase() === name.toLowerCase()
  );
};
