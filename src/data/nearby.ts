import { city } from './nearby-city';
import { coast } from './nearby-coast';
import { nature } from './nearby-nature';
import { south } from './nearby-south';
import type { NearbyPlace } from './nearby-types';

export const nearbyGroups = [
  { names: { en: 'City sights', fil: 'Mga pasyalan sa lungsod', zh: '市区景点' }, places: city },
  { names: { en: 'Honda Bay and the coast', fil: 'Honda Bay at baybayin', zh: '本田湾与海岸' }, places: coast },
  { names: { en: 'Iwahig and the southeast coast', fil: 'Iwahig at timog-silangang baybayin', zh: '伊瓦希格与东南海岸' }, places: south },
  { names: { en: 'Sabang and countryside', fil: 'Sabang at kanayunan', zh: '萨邦与郊野' }, places: nature },
];

export const nearbyPlaces = nearbyGroups.flatMap(({ places }) => places);
export const placeMap = (place: NearbyPlace) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;

export const nearbyTitle = {
  en: 'Places to visit near Puerto Princesa Baywalk',
  fil: 'Mga pasyalan malapit sa Baywalk ng Puerto Princesa',
  zh: '普林塞萨港海湾步道周边游览',
};
