import { useEffect, useRef, useState } from 'react';
import { BouquetArt, ScatterBurst } from './Bouquet';
import { Icon, Landscape } from './Art';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const stars = Array.from({ length: 70 }, (_, i) => ({ '--n': i, left: `${(i * 61.84 + 3) % 100}%`, top: `${(i * i * 7.5 + i * 11.8 + 4) % 92}%`, opacity: .16 + (i % 5) * .1, width: i % 9 === 0 ? 3 : 1.6, height: i % 9 === 0 ? 3 : 1.6 }));

export function HeroStage({ region, replay, onOpen, onSwipe }) {
  const start = useRef(null), swiped = useRef(false);
  function tilt(e) {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
    s.setProperty('--tilt-y', `${((e.clientX - box.left) / box.width - .5) * 9}deg`);
    s.setProperty('--tilt-x', `${-((e.clientY - box.top) / box.height - .5) * 7}deg`);
  }
  function level(e) { e.currentTarget.style.setProperty('--tilt-x', '0deg'); e.currentTarget.style.setProperty('--tilt-y', '0deg'); }
  function up(e) {
    const s = start.current; start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) { swiped.current = true; onSwipe(dx < 0 ? 1 : -1); }
  }
  function click(e) {
    if (swiped.current) { swiped.current = false; return; }
    const box = e.currentTarget.getBoundingClientRect();
    onOpen({ x: e.detail ? e.clientX : box.left + box.width / 2, y: e.detail ? e.clientY : box.top + box.height / 2 });
  }
  return <button type="button" className="art-button" aria-label={`Step inside ${region.title}, full screen`} onClick={click}
    onPointerDown={e => { start.current = { x: e.clientX, y: e.clientY }; }} onPointerUp={up} onPointerCancel={() => { start.current = null; }} onPointerMove={tilt} onPointerLeave={level}>
    <BouquetArt region={region} replay={replay}/>
    <span className="enter-hint"><Icon name="expand" size={14}/>Step inside</span>
  </button>;
}

export default function Immersive({ regions, initial, select, close, openLetter, origin, extra }) {
  const dialog = useRef(null), stage = useRef(null), pointers = useRef(new Map()), gesture = useRef(null), lastTap = useRef({ t: 0, x: 0, y: 0 });
  const [closing, setClosing] = useState(false), [ready, setReady] = useState(reduced()), [replay, setReplay] = useState(0), [burst, setBurst] = useState(null);
  const [view, setView] = useState({ k: 1, x: 0, y: 0 }), [dir, setDir] = useState(1), [region, setRegion] = useState(initial);
  const index = regions.indexOf(region);

  useEffect(() => {
    const el = dialog.current, previous = document.activeElement;
    el.showModal();
    const t = setTimeout(() => setReady(true), 800);
    return () => { clearTimeout(t); el.close(); previous?.focus?.({ preventScroll: true }); };
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  function finish() { select(region); close(); }
  function leave() { if (reduced()) finish(); else setClosing(true); }
  function go(delta) {
    setDir(delta); setView({ k: 1, x: 0, y: 0 });
    setRegion(regions[(index + delta + regions.length) % regions.length]);
  }
  function bounds(k) { const r = stage.current.getBoundingClientRect(); return { mx: (k - 1) * r.width / 2, my: (k - 1) * r.height / 2, r }; }
  function zoomAt(k2, px, py) {
    setView(v => {
      const k = clamp(k2, 1, 4.5), { mx, my, r } = bounds(k);
      if (k === 1) return { k: 1, x: 0, y: 0 };
      const cx = px - r.left - r.width / 2, cy = py - r.top - r.height / 2;
      return { k, x: clamp(cx - (cx - v.x) * k / v.k, -mx, mx), y: clamp(cy - (cy - v.y) * k / v.k, -my, my) };
    });
  }
  function scatter(x, y) {
    const r = stage.current.getBoundingClientRect();
    setBurst({ x: x - r.left, y: y - r.top, key: performance.now() });
  }
  const dist = () => { const [a, b] = [...pointers.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  function down(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.current.dataset.live = '1';
    gesture.current = pointers.current.size === 2
      ? { pinch: true, d0: dist(), k0: view.k, moved: true }
      : { x0: e.clientX, y0: e.clientY, t0: performance.now(), v0: view, moved: false, pinch: false };
  }
  function move(e) {
    const g = gesture.current;
    if (!g || !pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.pinch && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      zoomAt(g.k0 * dist() / g.d0, (a.x + b.x) / 2, (a.y + b.y) / 2);
      return;
    }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (Math.hypot(dx, dy) > 8) g.moved = true;
    if (view.k > 1 && !g.pinch) {
      const { mx, my } = bounds(view.k);
      setView({ k: view.k, x: clamp(g.v0.x + dx, -mx, mx), y: clamp(g.v0.y + dy, -my, my) });
    } else if (!g.pinch && Math.abs(dx) > Math.abs(dy)) stage.current.style.setProperty('--drag', `${dx * .6}px`);
  }
  function up(e) {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (!pointers.current.size) delete stage.current.dataset.live;
    stage.current.style.setProperty('--drag', '0px');
    if (!g) return;
    if (g.pinch) { if (!pointers.current.size) gesture.current = null; return; }
    gesture.current = null;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (view.k === 1 && Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.4) { go(dx < 0 ? 1 : -1); return; }
    if (g.moved) return;
    const now = performance.now(), lt = lastTap.current;
    if (now - lt.t < 320 && Math.hypot(e.clientX - lt.x, e.clientY - lt.y) < 30) { lastTap.current = { t: 0, x: 0, y: 0 }; zoomAt(view.k > 1 ? 1 : 2.6, e.clientX, e.clientY); }
    else { lastTap.current = { t: now, x: e.clientX, y: e.clientY }; scatter(e.clientX, e.clientY); }
  }

  return <dialog ref={dialog} className={`immersive${closing ? ' closing' : ''}`} aria-labelledby="im-title" data-region={region.id}
    style={{ '--ox': `${origin.x}px`, '--oy': `${origin.y}px`, '--sky': region.sky, '--mist': region.mist, '--tint': region.tint }}
    onCancel={e => { e.preventDefault(); leave(); }} onAnimationEnd={e => { if (e.target !== dialog.current) return; if (closing) finish(); else setReady(true); }}>
    <div className="im-sky" aria-hidden="true">
      <div className="firmament">{stars.map((s, i) => <i key={i} style={s}/>)}</div>
      <Landscape/>
      <div className="im-aura"/>
      <div className="im-petals">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--i': i, '--c': region.colors[i % 2][1] }}/>)}</div>
    </div>
    <header className="im-top">
      <button className="im-icon" onClick={leave} aria-label="Close full screen view"><Icon name="close" size={20}/></button>
      <p className="im-place"><Icon name={region.element} size={16}/><span>{region.name}</span><i/>{region.place}</p>
      <div className="im-extra">{extra}</div>
    </header>
    <div ref={stage} className="im-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onWheel={e => zoomAt(view.k * Math.exp(-e.deltaY * .002), e.clientX, e.clientY)}>
      <div className="im-zoom" style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.k})` }} data-zoomed={view.k > 1}>
        <div className="im-slide" key={region.id} data-dir={dir}>{ready && <BouquetArt region={region} replay={replay}/>}</div>
      </div>
      <ScatterBurst burst={burst} region={region}/>
      {view.k === 1 && <p className="im-hint" aria-hidden="true"><Icon name="pinch" size={14}/>Pinch or double-tap to inspect the petals</p>}
    </div>
    <footer className="im-bottom">
      <p className="plate"><i/>Floral study / No. {region.number}<i/></p>
      <h2 id="im-title">{region.title}</h2>
      <p className="im-text">{region.text}</p>
      <div className="im-travel">
        <button className="im-icon" onClick={() => go(-1)} aria-label="Previous region"><Icon name="left" size={18}/></button>
        <div className="im-dots" role="group" aria-label="Regions">{regions.map(r => <button key={r.id} className={r === region ? 'on' : ''} aria-label={`${r.name}${r === region ? ' (current)' : ''}`} aria-current={r === region} onClick={() => { setDir(regions.indexOf(r) > index ? 1 : -1); setView({ k: 1, x: 0, y: 0 }); setRegion(r); }}><i/></button>)}</div>
        <button className="im-icon" onClick={() => go(1)} aria-label="Next region"><Icon name="right" size={18}/></button>
      </div>
      <div className="im-actions">
        <button className="letter-button" onClick={openLetter}><Icon name="mail" size={18}/>Open your letter</button>
        <button className="replay" onClick={() => setReplay(n => n + 1)}><Icon name="repeat" size={16}/>Replay</button>
        {view.k > 1 && <button className="replay" onClick={() => setView({ k: 1, x: 0, y: 0 })}><Icon name="expand" size={16}/>Reset zoom</button>}
      </div>
    </footer>
  </dialog>;
}
