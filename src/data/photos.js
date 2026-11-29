// Łapko-Foto — zdjęcia (mock): ilustracje Scene od psich kumpli z Psie Semes.
export const photos = [
  { id: 'f-selfie', tytul: 'Selfie z łapką w górze!', autor: 'Corali', look: 'corali', scena: 'dance', sky: '#ffd6e7', serca: 128, data: '2026-11-20' },
  { id: 'f-patyk', tytul: 'Mój największy patyk', autor: 'Spike', look: 'spike', scena: 'mine', sky: '#cdeec0', serca: 77, data: '2026-11-19' },
  { id: 'f-kosc', tytul: 'Kość, którą zakopałem w 2024', autor: 'Green', look: 'green', scena: 'bone', sky: '#ffe9c7', serca: 54, data: '2026-11-18' },
  { id: 'f-plaza', tytul: 'Zatoka Ogonków o zachodzie', autor: 'Muszeli', look: 'muszeli', scena: 'birds', sky: '#ffc4b8', ground: '#f6dca0', serca: 201, data: '2026-11-17' },
  { id: 'f-kwiaty', tytul: 'Wąchanie kwiatków', autor: 'Ellie', look: 'ellie', scena: 'garden', sky: '#e3f5d4', serca: 63, data: '2026-11-16' },
  { id: 'f-moda', tytul: 'Nowy sweterek, co myślicie?', autor: 'Roxi', look: 'roxi', scena: 'fashion', sky: '#e9d8ff', serca: 99, data: '2026-11-15' },
  { id: 'f-ksiazka', tytul: 'Czytam „Wielką Księgę Smaczków”', autor: 'Ari', look: 'ari', scena: 'book', sky: '#d6ecff', serca: 41, data: '2026-11-14' },
  { id: 'f-pilki', tytul: 'Żongluję! (prawie)', autor: 'Remsiusiek', look: 'remsiusiek', scena: 'tricks', sky: '#fff3b0', serca: 88, data: '2026-11-13' },
  { id: 'f-origami', tytul: 'Zrobiłam origami-kość', autor: 'Lilka', look: 'lilka', scena: 'origami', sky: '#ffe6f0', serca: 36, data: '2026-11-12' },
  { id: 'f-muzyka', tytul: 'Próba zespołu „Wyjce”', autor: 'K.K.', look: 'kk', scena: 'music', sky: '#c8f0e8', serca: 52, data: '2026-11-11' },
  { id: 'f-rysunek', tytul: 'Narysowałem kota. Uciekł.', autor: 'Luke', look: 'luke', scena: 'draw', sky: '#fff0cf', serca: 120, data: '2026-11-10' },
  { id: 'f-drzemka', tytul: 'Drzemka nr 14 (dzisiaj)', autor: 'Minka', look: 'minka', scena: 'bone', sky: '#d9d0ff', mood: 'sleepy', serca: 150, data: '2026-11-09' },
];

export const defaultPhotoComments = {
  'f-selfie': [{ autor: 'Roxi', tekst: 'Ale piękna kokardka! 🎀', data: '2026-11-20' }],
  'f-plaza': [{ autor: 'Spike', tekst: 'Czy te mewy oddały Ci piłkę?', data: '2026-11-17' }, { autor: 'Muszeli', tekst: 'Nie. Nigdy. 😤', data: '2026-11-17' }],
  'f-rysunek': [{ autor: 'Ari', tekst: 'Najlepszy rysunek kota, jakiego nie widziałem.', data: '2026-11-10' }],
};

// Filtry zdjęć — „Psie oczy” udaje, jak widzi pies (głównie niebieski i żółty).
export const filtry = [
  { id: 'brak', nazwa: 'Bez filtra', css: 'none' },
  { id: 'psie-oczy', nazwa: '👀 Psie oczy', css: 'saturate(.55) sepia(.35) hue-rotate(-12deg)' },
  { id: 'retro', nazwa: '📜 Babcia Burka', css: 'sepia(.85) contrast(1.05)' },
  { id: 'noc', nazwa: '🌙 Nocny spacer', css: 'brightness(.7) hue-rotate(190deg) saturate(1.3)' },
  { id: 'tecza', nazwa: '🌈 Tęcza', css: 'saturate(2.2) hue-rotate(25deg)' },
];

export const naklejki = ['', '🎀', '🦴', '👑', '🕶️', '⭐'];
