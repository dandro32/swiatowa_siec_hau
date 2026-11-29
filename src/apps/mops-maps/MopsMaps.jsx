import { useState } from 'preact/hooks';
import { districts, kategorie, places, czasDojscia } from '../../data/places.js';
import { toggleIn, useProfile, useStored } from '../../store.js';
import { norm } from '../../util.js';
import { Avatar } from '../../components/Avatar.jsx';
import { HeartButton } from '../../components/HeartButton.jsx';

const INK = '#2b1d14';
const s = { stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
const ME = { x: 150, y: 292 }; // „Jesteś tutaj” — skrzyżowanie głównych ulic
const ico = (kat) => kategorie.find((k) => k.id === kat)?.ikona || '🐾';

/** Hydrant w SVG (wnętrze <g>, środek w 0,0) — używany w pinezkach i jako ikona. */
const HydrantShape = () => (
  <g {...s} stroke-width="1.6">
    <path d="M-5 -3 a5 5 0 0 1 10 0z" fill="#e5484d" />
    <rect x="-6.5" y="-4" width="13" height="2.5" rx="1" fill="#c9302c" />
    <rect x="-4.5" y="-1.5" width="9" height="10" fill="#e5484d" />
    <rect x="-8" y="1" width="3.5" height="3.5" rx="1" fill="#c9302c" /><rect x="4.5" y="1" width="3.5" height="3.5" rx="1" fill="#c9302c" />
    <rect x="-6.5" y="8.5" width="13" height="2.5" rx="1" fill="#c9302c" />
  </g>
);
function Ico({ kat, size = 22 }) {
  if (kat !== 'hydrant') return <span aria-hidden="true">{ico(kat)}</span>;
  return <svg class="hydrant-ico" viewBox="-10 -10 20 22" width={size} height={size} aria-hidden="true"><HydrantShape /></svg>;
}

/** Trasa po ulicach: najpierw główną ulicą pionową, potem w bok do celu. */
function route(p) {
  const pts = [ME, { x: 150, y: p.y }, { x: p.x, y: p.y }];
  const dist = pts.slice(1).reduce((d, q, i) => d + Math.abs(q.x - pts[i].x) + Math.abs(q.y - pts[i].y), 0);
  return { d: 'M' + pts.map((q) => `${q.x} ${q.y}`).join(' L'), dist };
}

function Trees({ x, y, n = 3 }) {
  return <g>{Array.from({ length: n }, (_, i) => (
    <circle key={i} cx={x + (i % 3) * 14} cy={y + Math.floor(i / 3) * 13 + (i % 2) * 5} r="9" fill="#6bcb77" {...s} stroke-width="2" />
  ))}</g>;
}

function Houses({ x, y, n = 3, step = 22 }) {
  return <g>{Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x + i * step} y={y} width="15" height="13" rx="2" fill="#fff8e7" {...s} stroke-width="2" />
  ))}</g>;
}

function CityMap({ list, sel, onPick, path, profil }) {
  return (
    <svg viewBox="0 0 400 520" class="map-svg" role="img" aria-label="Mapa psiego miasta">
      {districts.map((d) => <rect key={d.id} x={d.x} y={d.y} width={d.w} height={d.h} fill={d.kolor} />)}
      {/* woda w Zatoce */}
      <path d="M0 420 q40 -20 80 0 t60 10 v90 h-140z" fill="#7cc8f2" {...s} stroke-width="2" />
      <path d="M14 470 q8 -6 16 0 M60 490 q8 -6 16 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
      {/* zieleń i domki (jak na szkicu) */}
      <Trees x={20} y={30} n={6} /><Trees x={155} y={20} n={3} /><Trees x={160} y={120} n={6} />
      <Trees x={165} y={330} n={6} /><Trees x={270} y={330} n={3} /><Trees x={240} y={420} n={4} />
      <Houses x={190} y={235} n={4} /><Houses x={290} y={130} n={3} /><Houses x={20} y={240} n={4} step={26} />
      <Houses x={20} y={330} n={3} step={30} /><Houses x={260} y={480} n={4} />
      {/* wieżowiec */}
      <rect x="330" y="160" width="40" height="56" fill="#fff" {...s} />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={338 + c * 14} y={168 + r * 15} width="9" height="9" fill="#9ad7ff" stroke={INK} stroke-width="1.5" />))}
      {/* ulice */}
      <g fill="none" stroke-linecap="round">
        {['M150 0 V520', 'M0 300 H400', 'M150 250 L400 80', 'M150 470 L400 300', 'M0 120 L140 40'].map((d) => (
          <g key={d}><path d={d} stroke={INK} stroke-width="16" /><path d={d} stroke="#f4efe4" stroke-width="10" /><path d={d} stroke="#c9bda4" stroke-width="1.5" stroke-dasharray="8 8" /></g>
        ))}
      </g>
      {/* granice dzielnic + nazwy */}
      {districts.map((d) => (
        <text key={d.id} x={d.x + 8} y={d.y + 18} class="map-label">{d.nazwa}</text>
      ))}
      {/* trasa */}
      {path && <path d={path} fill="none" stroke="#ff5d8f" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round" class="map-route" />}
      {/* pinezki */}
      {list.map((p) => (
        <g key={p.id} class={`pin ${sel === p.id ? 'on' : ''}`} transform={`translate(${p.x} ${p.y})`}
          role="button" tabIndex={0} aria-label={p.nazwa}
          onClick={() => onPick(p.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPick(p.id)}>
          <path d="M0 0 q-16 -20 -16 -30 a16 16 0 1 1 32 0 q0 10 -16 30z" fill={sel === p.id ? '#ffd23f' : '#fff'} {...s} />
          {p.kat === 'hydrant'
            ? <g transform="translate(0 -31)"><HydrantShape /></g>
            : <text y="-24" text-anchor="middle" font-size="16">{ico(p.kat)}</text>}
        </g>
      ))}
      {/* Jesteś tutaj */}
      <g transform={`translate(${ME.x} ${ME.y})`}>
        <circle r="14" fill="#5ab4ea" opacity=".35" class="me-pulse" />
        <circle r="8" fill="#5ab4ea" {...s} />
      </g>
      <foreignObject x={ME.x + 10} y={ME.y - 44} width="40" height="40" aria-hidden="true">
        <Avatar src={profil?.zdjecie} look="reksio" size={34} label="Ty" />
      </foreignObject>
    </svg>
  );
}

function Bones({ n }) {
  return <span class="bones" aria-label={`Ocena ${n} na 5 kości`}>{'🦴'.repeat(n)}<span class="bones-off">{'🦴'.repeat(5 - n)}</span></span>;
}

export function MopsMaps() {
  const [profil] = useProfile();
  const [q, setQ] = useState('');
  const [kat, setKat] = useState('wszystko');
  const [sel, setSel] = useState(null);
  const [nav, setNav] = useState(false);
  const [fav, setFav] = useStored('mopsmaps.ulubione', []);
  const [onlyFav, setOnlyFav] = useState(false);

  const nq = norm(q.trim());
  const list = places.filter((p) =>
    (kat === 'wszystko' || p.kat === kat) &&
    (!onlyFav || fav.includes(p.id)) &&
    (!nq || norm(p.nazwa + ' ' + p.opis).includes(nq) || norm(districts.find((d) => d.id === p.dz).nazwa).includes(nq)));
  const p = places.find((x) => x.id === sel);
  const r = p && route(p);
  const pick = (id) => { setSel(id); setNav(false); };

  return (
    <section class="mops">
      <div class="mops-top">
        <h2 class="sketch-title mops-logo"><span aria-hidden="true">📍</span> Mops Maps</h2>
        <form class="searchbar" onSubmit={(e) => { e.preventDefault(); if (list[0]) pick(list[0].id); }} role="search">
          <label class="sr" for="mq">Szukaj psich miejsc</label>
          <input id="mq" class="input" placeholder="Szukaj: park, kość, Noskogrand…" value={q} onInput={(e) => setQ(e.target.value)} />
          <button class="search-btn" aria-label="Szukaj">🔍</button>
        </form>
        <div class="tabs flat" role="tablist" aria-label="Kategorie">
          {kategorie.map((k) => (
            <button key={k.id} class={`tab ${kat === k.id ? 'on' : ''}`} role="tab" aria-selected={kat === k.id} onClick={() => setKat(k.id)}><Ico kat={k.id} size={20} /> {k.nazwa}</button>
          ))}
          <button class={`tab ${onlyFav ? 'on' : ''}`} aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}>❤️ Ulubione</button>
        </div>
      </div>

      <div class="mops-layout">
        <div class="map-box">
          <CityMap list={list} sel={sel} onPick={pick} path={nav && r ? r.d : null} profil={profil} />
          <span class="map-compass" aria-hidden="true">N<br />🧭</span>
        </div>

        <aside class="panel mops-side">
          {p ? (
            <div class="place">
              <div class="place-head"><span class="place-ico"><Ico kat={p.kat} size={40} /></span>
                <div><h3>{p.nazwa}</h3><small>{districts.find((d) => d.id === p.dz).nazwa} · {p.godz}</small></div>
              </div>
              <Bones n={p.kosci} />
              <p>{p.opis}</p>
              {nav && <p class="bubble route-info">🐾 Dojdziesz w {czasDojscia(r.dist)}!</p>}
              <div class="place-actions">
                <button class={`btn ${nav ? 'on' : 'alt'}`} onClick={() => setNav(!nav)}>{nav ? '🛑 Koniec trasy' : '🧭 Prowadź mnie'}</button>
                <HeartButton active={fav.includes(p.id)} onClick={() => setFav(toggleIn(fav, p.id))} label={`Ulubione: ${p.nazwa}`} />
                <button class="btn ghost small" onClick={() => pick(null)}>✕</button>
              </div>
            </div>
          ) : (
            <>
              <h3>Psie miejsca ({list.length})</h3>
              {!list.length && <p class="sniff">Węszę, węszę… nic tu nie pachnie. 🐽</p>}
              <ul class="place-list">
                {list.map((x) => (
                  <li key={x.id}><button class="breed-row" onClick={() => pick(x.id)}>
                    <Ico kat={x.kat} /><span>{x.nazwa}<small class="place-sub">{districts.find((d) => d.id === x.dz).nazwa}</small></span>
                  </button></li>
                ))}
              </ul>
            </>
          )}
          <p class="hint">Mapa jest na niby — to psie miasto wymyśliliśmy. Nie pokazujemy, gdzie naprawdę jesteś.</p>
        </aside>
      </div>
    </section>
  );
}
