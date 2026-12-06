const places = [
  { name: "Garissa", lat: -0.453, lng: 39.646 },
  { name: "Kisumu", lat: -0.091, lng: 34.768 },
  { name: "Masaka", lat: -0.312, lng: 31.734 },
];
export class GeocodeService {
  find(query: string) { return places.filter((place) => place.name.toLowerCase().includes(query.toLowerCase())); }
}
