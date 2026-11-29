import { useEffect, useRef, useState } from 'preact/hooks';
import { photos, defaultPhotoComments, filtry, naklejki } from '../../data/photos.js';
import { contacts } from '../../data/contacts.js';
import { hasBadWords, toggleIn, useProfile, useStored } from '../../store.js';
import { resizeToSquare, today } from '../../util.js';
import { Avatar } from '../../components/Avatar.jsx';
import { HeartButton } from '../../components/HeartButton.jsx';
import { Modal } from '../../components/Modal.jsx';
import { Scene } from '../../components/art/Scene.jsx';

const MAX_MINE = 12; // localStorage ma mało miejsca — trzymamy najwyżej tyle własnych zdjęć

function Pic({ ph, filter = 'none', sticker }) {
  return (
    <div class="pic" style={{ filter }}>
      {ph.src ? <img src={ph.src} alt={ph.tytul} /> : <Scene kind={ph.scena} look={ph.look} sky={ph.sky} ground={ph.ground} mood={ph.mood} />}
      {sticker && <span class="pic-sticker" aria-hidden="true">{sticker}</span>}
    </div>
  );
}

function AddPhoto({ onClose, onAdd }) {
  const input = useRef();
  const [src, setSrc] = useState(null);
  const [tytul, setTytul] = useState('');
  const [filtr, setFiltr] = useState('brak');
  const [naklejka, setNaklejka] = useState('');
  const [err, setErr] = useState('');
  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try { setErr(''); setSrc(await resizeToSquare(f, 360)); } catch { setErr('Hau! Nie udało się wczytać zdjęcia.'); }
  };
  const save = (e) => {
    e.preventDefault();
    if (!src) { setErr('Najpierw wybierz zdjęcie 📷'); return; }
    if (hasBadWords(tytul)) { setErr('Hau! Piszmy miło.'); return; }
    onAdd({ src, tytul: tytul.trim() || 'Moje psie zdjęcie', filtr, naklejka });
  };
  return (
    <Modal title="📷 Dodaj zdjęcie" onClose={onClose}>
      <form onSubmit={save}>
        <input ref={input} type="file" accept="image/*" capture="environment" hidden onChange={onFile} />
        <button type="button" class="btn" onClick={() => input.current.click()}>{src ? '🔄 Zmień zdjęcie' : '📷 Wybierz lub zrób zdjęcie'}</button>
        {src && <div class="add-preview"><Pic ph={{ src, tytul }} filter={filtry.find((f) => f.id === filtr).css} sticker={naklejka} /></div>}
        <label class="label" for="pt">Podpis</label>
        <input id="pt" class="input" maxLength={60} value={tytul} onInput={(e) => setTytul(e.target.value)} placeholder="Np. Ja i mój patyk" />
        <span class="label">Filtr</span>
        <div class="stickers">{filtry.map((f) => <button type="button" key={f.id} class={`chip ${filtr === f.id ? 'on' : ''}`} aria-pressed={filtr === f.id} onClick={() => setFiltr(f.id)}>{f.nazwa}</button>)}</div>
        <span class="label">Naklejka</span>
        <div class="stickers">{naklejki.map((n) => <button type="button" key={n || 'none'} class={`chip ${naklejka === n ? 'on' : ''}`} aria-pressed={naklejka === n} onClick={() => setNaklejka(n)}>{n || 'Brak'}</button>)}</div>
        <p class="hint">Zdjęcie zostaje tylko na tym urządzeniu — nikomu go naprawdę nie wysyłamy.</p>
        {err && <p class="error" role="alert">{err}</p>}
        <button class="btn big">Wrzuć do galerii 🐾</button>
      </form>
    </Modal>
  );
}

function Share({ ph, onClose }) {
  const [sent, setSent] = useState(null);
  return (
    <Modal title="📤 Wyślij kumplowi" onClose={onClose}>
      {sent ? (
        <div class="center"><Avatar look={sent.look} size={90} label={sent.imie} /><p class="bubble">Wysłane do {sent.imie}! {sent.odp[0]}</p>
          <button class="btn" onClick={onClose}>Super!</button></div>
      ) : (<>
        <p>Komu pokazać „{ph.tytul}”?</p>
        <ul class="contacts">{contacts.map((c) => (
          <li key={c.id}><button class="contact" onClick={() => setSent(c)}><Avatar look={c.look} size={44} label={c.imie} />{c.imie}</button></li>
        ))}</ul>
        <p class="hint">Na niby: zdjęcie nie wychodzi z Twojego urządzenia.</p>
      </>)}
    </Modal>
  );
}

export function LapkoFoto() {
  const [profil] = useProfile();
  const [mine, setMine] = useStored('lapkofoto.moje', []);
  const [hearts, setHearts] = useStored('serduszka.zdjecia', []);
  const [coms, setComs] = useStored('komentarze', {});
  const [tab, setTab] = useState('wszystkie');
  const [curId, setCurId] = useState(photos[0].id);
  const [show, setShow] = useState(false);
  const [modal, setModal] = useState(null); // 'add' | 'share'
  const [panel, setPanel] = useState(false);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');

  const minePh = (mine || []).map((m) => ({ ...m, autor: profil?.imie || 'Ja', mine: true, serca: 0 }));
  const all = [...minePh, ...photos];
  const list = tab === 'moje' ? minePh : tab === 'ulubione' ? all.filter((p) => hearts.includes(p.id)) : all;
  const cur = all.find((p) => p.id === curId) || all[0];
  const curIdx = list.findIndex((p) => p.id === cur.id);
  const comments = [...(defaultPhotoComments[cur.id] || []), ...((coms || {})[cur.id] || [])];

  useEffect(() => {
    if (!show || list.length < 2) return;
    const t = setInterval(() => setCurId((id) => {
      const i = list.findIndex((p) => p.id === id);
      return list[(i + 1) % list.length].id;
    }), 2500);
    return () => clearInterval(t);
  }, [show, tab, list.length]);

  const add = (ph) => {
    const id = 'moje-' + Date.now();
    setMine([{ id, data: today(), ...ph }, ...(mine || [])].slice(0, MAX_MINE));
    setCurId(id); setTab('moje'); setModal(null);
  };
  const remove = (id) => { setMine((mine || []).filter((m) => m.id !== id)); setCurId(photos[0].id); };
  const comment = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    if (t.length > 140) { setErr('Najwyżej 140 znaków.'); return; }
    if (hasBadWords(t)) { setErr('Hau! Piszmy miło — tego słowa nie wyślemy.'); return; }
    setComs({ ...(coms || {}), [cur.id]: [...((coms || {})[cur.id] || []), { autor: profil?.imie || 'Gość', zdjecie: profil?.zdjecie, tekst: t, data: today() }] });
    setText(''); setErr('');
  };
  const liked = hearts.includes(cur.id);

  return (
    <section class="lapko">
      <div class="lapko-main">
        <h2 class="sketch-title">Łapko-Foto</h2>
        <figure class="hero-photo">
          <Pic ph={cur} filter={filtry.find((f) => f.id === cur.filtr)?.css} sticker={cur.naklejka} />
          <figcaption><Avatar look={cur.look} src={cur.mine ? profil?.zdjecie : null} size={36} label={cur.autor} />
            <span><strong>{cur.tytul}</strong><small>{cur.autor} · {cur.data}</small></span></figcaption>
        </figure>
        <div class="round-actions">
          <button class={`round ${show ? 'on' : ''}`} onClick={() => setShow(!show)} aria-pressed={show} aria-label={show ? 'Zatrzymaj pokaz' : 'Pokaz slajdów'}>{show ? '⏸' : '▶'}<small>Pokaz</small></button>
          <button class={`round ${liked ? 'on' : ''}`} onClick={() => setHearts(toggleIn(hearts, cur.id))} aria-pressed={liked} aria-label="Serduszko">{liked ? '❤️' : '🤍'}<small>{(cur.serca || 0) + (liked ? 1 : 0)}</small></button>
          <button class={`round ${panel ? 'on' : ''}`} onClick={() => setPanel(!panel)} aria-pressed={panel} aria-label="Komentarze">💬<small>{comments.length}</small></button>
          <button class="round" onClick={() => setModal('share')} aria-label="Wyślij kumplowi">📤<small>Wyślij</small></button>
          <button class="round" onClick={() => setModal('add')} aria-label="Dodaj zdjęcie">📷<small>Dodaj</small></button>
        </div>
        {cur.mine && <button class="btn small ghost" onClick={() => remove(cur.id)}>🗑️ Usuń moje zdjęcie</button>}
        {panel && (
          <div class="panel photo-comments">
            <ul class="comments">{comments.map((c, i) => (
              <li key={i}><Avatar src={c.zdjecie} look="reksio" size={36} label={c.autor} /><div><strong>{c.autor}</strong> <small class="muted">{c.data}</small><p>{c.tekst}</p></div></li>
            ))}{!comments.length && <li>Jeszcze nikt nie zaszczekał. Bądź pierwszy!</li>}</ul>
            <form class="chat-form" onSubmit={comment}>
              <label class="sr" for="pc">Komentarz</label>
              <input id="pc" class="input" maxLength={140} placeholder="Napisz coś miłego…" value={text} onInput={(e) => setText(e.target.value)} />
              <button class="btn">Hau!</button>
            </form>
            {err && <p class="error" role="alert">{err}</p>}
          </div>
        )}
      </div>

      <div class="lapko-grid-wrap">
        <div class="tabs flat" role="tablist">
          {[['wszystkie', '🖼️ Wszystkie'], ['moje', '🐶 Moje'], ['ulubione', '❤️ Ulubione']].map(([id, n]) => (
            <button key={id} class={`tab ${tab === id ? 'on' : ''}`} role="tab" aria-selected={tab === id} onClick={() => { setTab(id); setShow(false); }}>{n}</button>
          ))}
        </div>
        {!list.length && <p class="sniff">{tab === 'moje' ? 'Pusto jak w misce po obiedzie. Dodaj zdjęcie 📷' : 'Daj serduszko jakiemuś zdjęciu!'}</p>}
        <ul class="photo-grid">
          {list.map((p, i) => (
            <li key={p.id}><button class={`photo-tile ${i === curIdx ? 'on' : ''}`} onClick={() => { setCurId(p.id); setShow(false); }} aria-label={p.tytul}>
              <Pic ph={p} filter={filtry.find((f) => f.id === p.filtr)?.css} sticker={p.naklejka} />
            </button></li>
          ))}
        </ul>
      </div>

      {modal === 'add' && <AddPhoto onClose={() => setModal(null)} onAdd={add} />}
      {modal === 'share' && <Share ph={cur} onClose={() => setModal(null)} />}
    </section>
  );
}
