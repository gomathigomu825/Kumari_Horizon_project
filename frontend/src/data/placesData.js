import { religiousPlaces } from './placesReligious';
import { historicalPlaces } from './placesHistorical';
import { naturePlaces } from './placesNature';
import { excursionPlaces } from './placesExcursions';
import { culturePlaces } from './placesCulture';
import { tribalPlaces } from './tribalData';

export const placesData = [
  ...religiousPlaces,
  ...historicalPlaces,
  ...naturePlaces,
  ...excursionPlaces,
  ...culturePlaces,
  ...tribalPlaces
];