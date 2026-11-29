import { useState } from 'preact/hooks';
import { districts } from '../../data/places.js';
import { useStored } from '../../store.js';

const INK = '#2b1d14';
const s = { stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
const DNI = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
const BAZA = [1, 2, 6, 12, 17, 20, 22, 22, 17, 11, 6, 2]; // średnia temperatura w miesiącu
const STANY = {
  slonce: { nazwa: 'Słonecznie', rada: 'Idealna pogoda na spacer! Weź piłkę i dużo wody. 🎾', mokry: 0 },
  chmurka: { nazwa: 'Słońce i chmurki', rada: 'Dobry dzień na wąchanie wszystkich krzaków w okolicy. 🌳', mokry: 10 },
  pochmurno: { nazwa: 'Pochmurno', rada: 'Szaro, ale nos działa! Spacer obowiązkowy. 👃', mokry: 25 },
  deszcz: { nazwa: 'Deszcz', rada: 'Kalosze na wszystkie cztery łapy! Po spacerze — ręcznik. 🌂', mokry: 95 },
  burza: { nazwa: 'Burza', rada: 'Grzmi! Zostań w budzie pod kocykiem. Burza zaraz pójdzie spać. ⛈️', mokry: 100 },
  snieg: { nazwa: 'Śnieg', rada: 'Śnieg! Można w nim nurkować nosem. Uwaga na zimne łapki! ❄️', mokry: 70 },
};

/** Prosty, powtarzalny „losowacz” — ta sama pogoda dla tej samej godziny i dzielnicy. */
function rng(seed) {
  let x = 0;
  for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 2 ** 32; };
}
function weather(dz, date, hour) {
  const r = rng(`${dz}|${date.toDateString()}|${hour}`);
  const day = rng(`${dz}|${date.toDateString()}`)();
  const t = Math.round(BAZA[date.getMonth()] + (day - 0.5) * 8 + Math.sin(((hour - 8) / 24) * Math.PI * 2) * 4 + (r() - 0.5) * 2);
  const k = day + (r() - 0.5) * 0.3;
  let stan = k < 0.3 ? 'slonce' : k < 0.5 ? 'chmurka' : k < 0.7 ? 'pochmurno' : k < 0.92 ? 'deszcz' : 'burza';
  if (t <= 0 && (stan === 'deszcz' || stan === 'burza')) stan = 'snieg';
  return { t, stan };
}

export function WeatherIcon({ stan, size = 64, night = false }) {
  const sun = (cx, cy, r) => night ? (
    <path d={`M${cx + r * 0.3} ${cy - r} a${r} ${r} 0 1 0 ${r * 0.7} ${r * 1.6} a${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.7} ${-r * 1.6}z`} fill="#ffe9a8" {...s} />
  ) : (<g>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <path key={a} d={`M${cx} ${cy - r - 5} v-7`} {...s} transform={`rotate(${a} ${cx} ${cy})`} />
    ))}
    <circle cx={cx} cy={cy} r={r} fill="#ffd23f" {...s} />
  </g>);
  const cloud = (dx, dy, fill = '#fff') => <path d={`M${18 + dx} ${66 + dy} q-12 0 -12 -11 q0 -11 13 -11 q3 -14 17 -14 q13 0 17 12 q15 -2 16 12 q0 12 -12 12 z`} fill={fill} {...s} />;
  const drops = (fill) => <g>{[30, 44, 58].map((x, i) => <path key={x} d={`M${x} ${74 + (i % 2) * 6} q-4 7 0 9 q4 -2 0 -9z`} fill={fill} {...s} stroke-width="2" />)}</g>;
  const body = {
    slonce: sun(46, 46, 18),
    chmurka: <>{sun(56, 34, 14)}{cloud(0, 4)}</>,
    pochmurno: <>{cloud(10, -10, '#dfe6ee')}{cloud(0, 4)}</>,
    deszcz: <>{cloud(0, -6, '#cfd8e3')}{drops('#5ab4ea')}</>,
    burza: <>{cloud(0, -6, '#9aa5b4')}<path d="M44 66 l-8 14 h8 l-6 12 l16 -18 h-8 l6 -8z" fill="#ffd23f" {...s} stroke-width="2.5" /></>,
    snieg: <>{cloud(0, -6, '#eef3f8')}<g font-size="12" fill={INK}><text x="24" y="86">❄</text><text x="42" y="92">❄</text><text x="58" y="86">❄</text></g></>,
  }[stan];
  return <svg viewBox="0 0 92 96" width={size} height={size} role="img" aria-label={STANY[stan].nazwa}>{body}</svg>;
}

const isNight = (h) => h < 6 || h >= 20;
const hh = (h) => `${String(h % 24).padStart(2, '0')}:00`;
const dm = (d) => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.`;

export function Chmurka() {
  const [dz, setDz] = useStored('chmurka.miasto', 'noskogrand');
  const [human, setHuman] = useState(false);
  const now = new Date();
  const h = now.getHours();
  const cur = weather(dz, now, h);
  const st = STANY[cur.stan];
  const hours = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getTime() + i * 3600e3);
    return { h: d.getHours(), ...weather(dz, d, d.getHours()) };
  });
  const days = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(now); d.setDate(d.getDate() + i + 1);
    return { d, dzien: weather(dz, d, 13), noc: weather(dz, d, 3) };
  });
  const unit = human ? '°C' : '°P';

  return (
    <section class="chmurka">
      <div class="weather-card">
        <h2 class="sketch-title">Chmurka</h2>
        <label class="label" for="miasto">Dzielnica</label>
        <select id="miasto" class="input" value={dz} onChange={(e) => setDz(e.target.value)}>
          {districts.map((d) => <option key={d.id} value={d.id}>{d.nazwa}</option>)}
        </select>

        <div class="now">
          <div class="now-temp">{cur.t}<sup>{unit}</sup></div>
          <WeatherIcon stan={cur.stan} size={130} night={isNight(h)} />
        </div>
        <p class="now-desc"><strong>{st.nazwa}</strong></p>
        <p class="now-date">{DNI[now.getDay()]} {dm(now)}</p>

        <ul class="hours" aria-label="Pogoda na najbliższe godziny">
          {hours.map((x) => (
            <li key={x.h}><span class="hour">{hh(x.h)}</span><WeatherIcon stan={x.stan} size={52} night={isNight(x.h)} /><span class="ht">{x.t}°</span></li>
          ))}
        </ul>

        <div class="weather-advice">
          <p class="bubble">🐶 <strong>Psia rada:</strong> {st.rada}</p>
          <div class="meter" aria-label={`Ryzyko mokrego psa: ${st.mokry} procent`}>
            <span>Ryzyko mokrego psa</span>
            <span class="meter-bar"><span style={{ width: `${st.mokry}%` }} /></span>
            <strong>{st.mokry}%</strong>
          </div>
        </div>
      </div>

      <div class="panel week">
        <h3>Następne dni</h3>
        <ul class="days">
          {days.map(({ d, dzien, noc }) => (
            <li key={d.toDateString()}>
              <span class="day-name">{DNI[d.getDay()]}<small>{dm(d)}</small></span>
              <WeatherIcon stan={dzien.stan} size={44} />
              <span class="day-t"><strong>{dzien.t}°</strong> / {noc.t}°</span>
            </li>
          ))}
        </ul>
        <button class="btn small ghost" onClick={() => setHuman(!human)}>{human ? '🐾 Wróć do °P' : '🧑 Pokaż w ludzkich stopniach'}</button>
        {human
          ? <p class="hint">Niespodzianka: liczby są takie same! Psy po prostu mówią na to „stopnie Psielsjusza”. 🐶</p>
          : <p class="hint">°P to stopnie Psielsjusza — psia wersja stopni Celsjusza.</p>}
        <p class="hint">Prognoza jest na niby, dla wymyślonego psiego miasta z Mops Maps. Prawdziwą pogodę sprawdź z rodzicem. 🌦️</p>
      </div>
    </section>
  );
}
