// Rejestr aplikacji — dodanie nowej to jeden wpis.
export const apps = [
  { id: 'psie-semes', nazwa: 'Psie Semes', kolor: '#ffb3d1', trasa: '/app/psie-semes', opis: 'Czaty i rozmowy z psimi kumplami', gotowa: true },
  { id: 'poogle', nazwa: 'Poogle', kolor: '#b8e4ff', trasa: '/app/poogle', opis: 'Wyszukiwarka ras psów', gotowa: true },
  { id: 'piestajm', nazwa: 'PiesTajm', kolor: '#d9c2ff', trasa: '/app/piestajm', opis: 'Gry dla psich graczy', gotowa: true },
  { id: 'mitch-halcz', nazwa: 'Mitch Hałcz', kolor: '#ffc4b8', trasa: '/app/mitch-halcz', opis: 'Psie filmiki', gotowa: true },
  { id: 'ear-in-the-dog', nazwa: 'Ear in the Dog', kolor: '#a8ece4', trasa: '/app/ear-in-the-dog', opis: 'Psia muzyka i radia', gotowa: true },
  { id: 'mops-maps', nazwa: 'Mops Maps', kolor: '#ffe08a', trasa: '/app/mops-maps', opis: 'Mapa fajnych psich miejsc', gotowa: true },
  { id: 'lapko-foto', nazwa: 'Łapko-Foto', kolor: '#ffd0a8', trasa: '/app/lapko-foto', opis: 'Galeria psich zdjęć', gotowa: true },
  { id: 'mala-lapka', nazwa: 'Mała Łapka', kolor: '#c7efa8', trasa: '/app/mala-lapka', opis: 'Szkoła dla piesków', gotowa: true },
  { id: 'chmurka', nazwa: 'Chmurka', kolor: '#d4f1ff', trasa: '/app/chmurka', opis: 'Psia pogoda', gotowa: true },
  ...['Miska Pay', 'Budka Home', 'Łapa Sport', 'Hau Radar']
    .map((nazwa, i) => ({ id: `wkrotce-${i}`, nazwa, kolor: '#ece6d8', trasa: '/', opis: 'Wkrótce', gotowa: false })),
];
