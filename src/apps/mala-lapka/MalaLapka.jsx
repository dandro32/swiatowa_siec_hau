import { Fragment } from 'preact';
import { useState } from 'preact/hooks';
import { alfabet, pochwaly, pocieszenia, stopnie } from '../../data/school.js';
import { useProfile, useStored } from '../../store.js';
import { pick } from '../../util.js';
import { DogCharacter } from '../../components/art/DogCharacter.jsx';

const NAUCZYCIELKA = { fur: '#f4f0ea', ear: 'curly', hair: 'fringe', outfit: '#00b4a6', accessory: 'glasses' };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = (arr) => arr.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

function Word({ slowo, lit }) {
  const i = slowo.toUpperCase().indexOf(lit);
  return <span class="word">{slowo.slice(0, i)}<mark>{slowo.slice(i, i + 1)}</mark>{slowo.slice(i + 1)}</span>;
}

function Alfabet() {
  const [i, setI] = useState(0);
  const L = alfabet[i];
  return (
    <div class="lesson">
      <div class="abc-card">
        <div class="abc-letter" aria-hidden="true">{L.lit}<span>{L.lit.toLowerCase()}</span></div>
        <div class="abc-pic"><span class="abc-emoji" aria-hidden="true">{L.emoji}</span><Word slowo={L.slowo} lit={L.lit} /></div>
      </div>
      <p class="bubble abc-joke">{L.zart}</p>
      <div class="wizard-nav">
        <button class="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>← Poprzednia</button>
        <button class="btn" onClick={() => setI((i + 1) % alfabet.length)}>Następna →</button>
      </div>
      <div class="alphabet" role="list" aria-label="Wybierz literę">
        {alfabet.map((a, j) => <button key={a.lit} role="listitem" class={`letter ${j === i ? 'on' : ''}`} onClick={() => setI(j)}>{a.lit}</button>)}
      </div>
    </div>
  );
}

/** Wspólny silnik zadań: pytanie + przyciski z odpowiedziami. */
function Quiz({ make, render, onGood }) {
  const [task, setTask] = useState(make);
  const [msg, setMsg] = useState(null);
  const [tried, setTried] = useState([]);
  const answer = (n) => {
    if (n === task.ok) { setMsg({ ok: true, t: pick(pochwaly) }); if (!tried.length) onGood(); }
    else { setMsg({ ok: false, t: pick(pocieszenia) }); setTried([...tried, n]); }
  };
  const next = () => { setTask(make()); setMsg(null); setTried([]); };
  return (
    <div class="lesson">
      <div class="task">{render(task)}</div>
      <div class="answers">
        {task.opcje.map((n, i) => (<Fragment key={n}>
          {i > 0 && <span class="czy">czy</span>}
          <button class={`answer ${msg?.ok && n === task.ok ? 'good' : ''} ${tried.includes(n) ? 'bad' : ''}`} disabled={msg?.ok || tried.includes(n)} onClick={() => answer(n)}>{n}</button>
        </Fragment>))}
      </div>
      {msg && <p class={`bubble verdict ${msg.ok ? 'ok' : 'no'}`} role="status">{msg.t}</p>}
      {msg?.ok && <button class="btn big" onClick={next}>Kolejne zadanie →</button>}
    </div>
  );
}

const makeMath = () => {
  const a = rnd(1, 5), b = rnd(0, 5), ok = a + b;
  const wrong = ok + (Math.random() < 0.5 && ok > 1 ? -1 : 1);
  return { a, b, ok, opcje: shuffle([ok, wrong]) };
};
const makeCount = () => {
  const ok = rnd(3, 10);
  const opts = new Set([ok]);
  while (opts.size < 3) opts.add(Math.max(1, ok + rnd(-3, 3)));
  return { ok, opcje: [...opts].sort((x, y) => x - y) };
};

function Ball() {
  return (
    <svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="#d7f25a" stroke="#2b1d14" stroke-width="3" />
      <path d="M10 8 q10 12 0 24 M30 8 q-10 12 0 24" fill="none" stroke="#2b1d14" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  );
}

const LEKCJE = [
  { id: 'abc', nazwa: '🔤 Literki', opis: 'Od A jak Ananas do Z jak Zabawa' },
  { id: 'math', nazwa: '➕ Dodawanie', opis: 'Ile to jest? Wybierz dobrą odpowiedź' },
  { id: 'count', nazwa: '🎾 Liczenie', opis: 'Policz piłeczki, zanim ktoś je zabierze' },
];

export function MalaLapka() {
  const [profil] = useProfile();
  const [lekcja, setLekcja] = useState(null);
  const [smaczki, setSmaczki] = useStored('malalapka.smaczki', 0);
  const stopien = [...stopnie].reverse().find((s) => smaczki >= s.od);
  const good = () => setSmaczki((n) => (n || 0) + 1);
  const L = LEKCJE.find((l) => l.id === lekcja);

  return (
    <section class="school">
      <div class="school-head">
        <h2 class="sketch-title">Mała Łapka</h2>
        <div class="report-card" aria-label="Świadectwo">
          <span class="report-ico" aria-hidden="true">{stopien.ikona}</span>
          <div><small>Świadectwo: {profil?.imie || 'Uczeń'}</small><strong>{stopien.nazwa}</strong><small>🍪 Smaczki: {smaczki}</small></div>
        </div>
      </div>

      <div class="teacher">
        <DogCharacter {...NAUCZYCIELKA} size={90} title="Pani Pudlowa" />
        <p class="bubble">{L ? `Lekcja: ${L.nazwa.slice(L.nazwa.indexOf(' ') + 1)}. Uszy do góry, zaczynamy!` : `Dzień dobry, ${profil?.imie || 'piesku'}! Jestem Pani Pudlowa. Na co masz dziś ochotę?`}</p>
      </div>

      {!L ? (
        <div class="lesson-grid">
          {LEKCJE.map((l) => (
            <button key={l.id} class="card lesson-card" onClick={() => setLekcja(l.id)}>
              <strong>{l.nazwa}</strong><span>{l.opis}</span>
            </button>
          ))}
        </div>
      ) : (<>
        <button class="btn small ghost" onClick={() => setLekcja(null)}>← Wszystkie lekcje</button>
        <div class="card school-board">
          {lekcja === 'abc' && <Alfabet />}
          {lekcja === 'math' && <Quiz make={makeMath} onGood={good}
            render={(t) => <p class="eq">{t.a} + {t.b} = <span class="q">?</span></p>} />}
          {lekcja === 'count' && <Quiz make={makeCount} onGood={good}
            render={(t) => (<><p class="task-q">Ile jest piłeczek?</p>
              <div class="balls" role="img" aria-label="Piłeczki do policzenia">{Array.from({ length: t.ok }, (_, i) => <Ball key={i} />)}</div></>)} />}
        </div>
      </>)}
      <p class="hint">Smaczek dostajesz za dobrą odpowiedź za pierwszym razem. Smaczki są wirtualne — nie da się ich zjeść (sprawdziliśmy).</p>
    </section>
  );
}
