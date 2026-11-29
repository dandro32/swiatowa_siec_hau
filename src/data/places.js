// Mops Maps — wymyślone psie miasto (dzielnice ze szkicu córki).
// Współrzędne w układzie mapy SVG 400 × 520.
export const districts = [
  { id: 'zujchewo', nazwa: 'Gmina Zujchewo', x: 0, y: 0, w: 140, h: 300, kolor: '#cdeec0' },
  { id: 'noskogrand', nazwa: 'Noskogrand', x: 140, y: 0, w: 260, h: 300, kolor: '#ffe9c7' },
  { id: 'zatoka', nazwa: 'Zatoka Ogonków', x: 0, y: 300, w: 140, h: 220, kolor: '#bfe6ff' },
  { id: 'psikarit', nazwa: 'Psikarit', x: 140, y: 300, w: 260, h: 220, kolor: '#e3f5d4' },
];

export const kategorie = [
  { id: 'wszystko', nazwa: 'Wszystko', ikona: '🐾' },
  { id: 'park', nazwa: 'Parki', ikona: '🌳' },
  { id: 'sklep', nazwa: 'Sprzedaż', ikona: '🛍️' },
  { id: 'wet', nazwa: 'Weterynarz', ikona: '🩺' },
  { id: 'fryzjer', nazwa: 'Fryzjer', ikona: '✂️' },
  { id: 'jedzenie', nazwa: 'Jedzenie', ikona: '🍖' },
  { id: 'plaza', nazwa: 'Plaże', ikona: '🏖️' },
  { id: 'hydrant', nazwa: 'Hydranty', ikona: null }, // ikona SVG — nie ma emoji hydrantu
];

export const places = [
  { id: 'las-patykow', nazwa: 'Las Tysiąca Patyków', kat: 'park', dz: 'zujchewo', x: 60, y: 95, kosci: 5, godz: 'zawsze otwarte', opis: 'Patyki we wszystkich rozmiarach. Uwaga: wiewiórki są bardzo bezczelne.' },
  { id: 'polana-zujchewo', nazwa: 'Polana Merdania', kat: 'park', dz: 'zujchewo', x: 70, y: 200, kosci: 4, godz: '6:00–22:00', opis: 'Dużo trawy do tarzania się. Zakaz kopania dołków większych niż Ty.' },
  { id: 'budki-zujchewo', nazwa: 'Osiedle Psie Budki', kat: 'jedzenie', dz: 'zujchewo', x: 40, y: 270, kosci: 3, godz: '8:00–20:00', opis: 'Bar „Pod Miską”. Danie dnia: chrupki z chrupkami.' },
  { id: 'aport-market', nazwa: 'Aport Market', kat: 'sklep', dz: 'noskogrand', x: 250, y: 110, kosci: 5, godz: '9:00–21:00', opis: 'Piłki, piszczałki i 47 rodzajów kości. Sprzedaż hurtowa smaczków.' },
  { id: 'wet-lapka', nazwa: 'Weterynarz Dr Łapka', kat: 'wet', dz: 'noskogrand', x: 205, y: 170, kosci: 5, godz: '8:00–18:00', opis: 'Szczepienia bez płaczu. Po wizycie każdy dostaje naklejkę „Dzielny Pies”.' },
  { id: 'fryzjer-kudel', nazwa: 'Salon „Kudłaty Szyk”', kat: 'fryzjer', dz: 'noskogrand', x: 350, y: 60, kosci: 4, godz: '10:00–19:00', opis: 'Strzyżenie na pudla, na lwa i na „właśnie wstałem”.' },
  { id: 'wiezowiec', nazwa: 'Wieżowiec Szczekacz', kat: 'sklep', dz: 'noskogrand', x: 345, y: 220, kosci: 3, godz: '9:00–17:00', opis: 'Galeria handlowa. Na 10. piętrze sklep z obrożami ze świecidełkami.' },
  { id: 'park-noskogrand', nazwa: 'Park Mokrego Nosa', kat: 'park', dz: 'noskogrand', x: 225, y: 70, kosci: 4, godz: 'zawsze otwarte', opis: 'Fontanna, z której wolno pić. Ludzie patrzą dziwnie, ale wolno.' },
  { id: 'plaza-ogonkow', nazwa: 'Plaża Ogonków', kat: 'plaza', dz: 'zatoka', x: 70, y: 450, kosci: 5, godz: 'od wschodu do zachodu', opis: 'Piasek do kopania, fale do szczekania. Mewy nie oddają piłek.' },
  { id: 'lody-zatoka', nazwa: 'Lodziarnia „Zimny Nos”', kat: 'jedzenie', dz: 'zatoka', x: 110, y: 400, kosci: 5, godz: '11:00–20:00', opis: 'Lody o smaku kurczaka. Najlepsze w całej Zatoce!' },
  { id: 'psikarit-park', nazwa: 'Ogród Tarzania', kat: 'park', dz: 'psikarit', x: 215, y: 400, kosci: 4, godz: '7:00–21:00', opis: 'Krzaki do chowania się i ławki do pilnowania kanapek.' },
  { id: 'psikarit-staw', nazwa: 'Staw Kaczki Ucieczki', kat: 'plaza', dz: 'psikarit', x: 320, y: 450, kosci: 3, godz: 'zawsze otwarte', opis: 'Kaczki są szybsze, niż myślisz. Sprawdzone.' },
  { id: 'psikarit-wet', nazwa: 'Przychodnia „Zdrowy Ogon”', kat: 'wet', dz: 'psikarit', x: 360, y: 340, kosci: 4, godz: '9:00–16:00', opis: 'Leczymy katar, kichanie i nadmierne merdanie.' },
  { id: 'hydrant-noskogrand', nazwa: 'Hydrant Wielki Czerwony', kat: 'hydrant', dz: 'noskogrand', x: 300, y: 270, kosci: 5, godz: 'zawsze otwarte', opis: 'Najsłynniejszy hydrant w mieście. Każdy pies zostawia tu swój podpis (zapachowy).' },
  { id: 'hydrant-zujchewo', nazwa: 'Hydrant Plotkarz', kat: 'hydrant', dz: 'zujchewo', x: 105, y: 150, kosci: 4, godz: 'zawsze otwarte', opis: 'Tu się sprawdza, kto przechodził rano. Lepsze niż gazeta!' },
  { id: 'hydrant-psikarit', nazwa: 'Hydrant Pod Lipą', kat: 'hydrant', dz: 'psikarit', x: 270, y: 380, kosci: 3, godz: 'zawsze otwarte', opis: 'Mały, ale zadbany. Strażacy prosili: nie obgryzać.' },
  { id: 'hydrant-zatoka', nazwa: 'Hydrant Morska Bryza', kat: 'hydrant', dz: 'zatoka', x: 30, y: 395, kosci: 4, godz: 'zawsze otwarte', opis: 'Pachnie solą i przygodą. Ulubiony hydrant Muszeliego.' },
];

// Zabawne jednostki czasu dojścia
export const czasDojscia = (dist) => `${Math.max(1, Math.round(dist / 18))} merdnięć ogonem`;
