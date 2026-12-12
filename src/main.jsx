import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-700.css';
import { Crest, Icon, Landscape, Postage } from './Art';
import { SharedDefs, Specimen } from './Bouquet';
import Immersive, { HeroStage } from './Immersive';
import { readGift, regions } from './regions';
import './style.css';

const gift = readGift(window.location.search);

function SoundToggle() {
  const playing = useRef(null);
  const [on, setOn] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  function stop() {
    if (!playing.current) return;
    const { audio, timer } = playing.current;
    clearInterval(timer);
    playing.current = null;
    void audio.close().catch(() => {});
  }
  useEffect(() => stop, []);
  async function toggle() {
    if (playing.current) { stop(); setOn(false); return; }
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      const audio = new Audio();
      const session = { audio, timer: null };
      playing.current = session;
      await audio.resume();
      if (playing.current !== session) return;
      let phrase = 0;
      const chime = () => {
        const notes = [[62,69,74],[65,69,76],[60,67,72],[62,65,69]][phrase++ % 4];
        notes.forEach((note,i) => {
          const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime + .06 + i*.53;
          osc.frequency.value = 440 * 2 ** ((note-69)/12);
          gain.gain.setValueAtTime(.0001,t);
          gain.gain.exponentialRampToValueAtTime(.045,t+.045);
          gain.gain.exponentialRampToValueAtTime(.0001,t+2.8);
          osc.connect(gain).connect(audio.destination);
          osc.start(t); osc.stop(t+2.9);
          osc.onended = () => { osc.disconnect(); gain.disconnect(); };
        });
      };
      chime(); session.timer = setInterval(chime, 5200); setOn(true);
    } catch { stop(); setOn(false); setUnavailable(true); }
  }
  return <button className="sound-toggle" onClick={toggle} disabled={unavailable} aria-pressed={on} aria-label={unavailable ? 'Sound unavailable' : 'Ambient chimes'}>
    <Icon name={on ? 'sound' : 'mute'} size={16}/><span>Sound {unavailable ? 'unavailable' : on ? 'on' : 'off'}</span>
  </button>;
}

function GiftDialog({ kind, region, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const previous = document.activeElement;
    el.showModal();
    return () => { el.close(); previous?.focus({ preventScroll: true }); };
  }, []);
  const letter = kind === 'letter';
  return <dialog ref={ref} className={`gift-dialog ${letter ? 'letter' : 'journal'}`} aria-labelledby="dialog-title" onCancel={close} onClick={e=>{if(e.target === ref.current) close();}}>
    <div className="dialog-inner">
      <button autoFocus className="close-dialog" aria-label="Close" onClick={close}><Icon name="close" size={18}/></button>
      <div className="dialog-seal">{letter ? <Icon name="mail" size={23}/> : <Icon name="book" size={23}/>}</div>
      <p className="overline">{letter ? `Post from ${region.place}` : `Botanical field journal / ${region.number}`}</p>
      <h2 id="dialog-title">{letter ? `Dear ${gift.to},` : region.title}</h2>
      {letter ? <>
        <p className="letter-copy">{region.letter}</p>
        <p className="letter-copy">Until our next adventure, may every petal give you a little reason to smile.</p>
        <p className="signature">With love, <em>{gift.from}</em></p>
      </> : <>
        <p className="journal-place"><Icon name={region.element} size={15}/>{region.name} &middot; {region.place}</p>
        {region.flowers.map((name,i)=><article className="specimen" key={name}>
          <div className="specimen-drawing"><Specimen region={region} index={i}/></div>
          <div><p className="overline">Specimen 0{i+1}</p><h3>{name}</h3><p>{region.notes[i]}</p></div>
        </article>)}
      </>}
      <div className="dialog-end"><i/><Icon name="star" size={13}/><i/></div>
    </div>
  </dialog>;
}

function App() {
  const [region, setRegion] = useState(gift.initialRegion);
  const [modal, setModal] = useState(null);
  const [replay, setReplay] = useState(0);
  const [inside, setInside] = useState(null);
  useEffect(() => { document.title = `A bouquet for ${gift.to}, from ${gift.from} | Teyvat Florist`; }, []);
  function select(next) {
    if (next === region) return;
    setRegion(next); setReplay(0);
    const url = new URL(window.location.href);
    url.searchParams.set('region', next.id);
    window.history.replaceState(null,'',url);
  }
  const step = d => select(regions[(regions.indexOf(region) + d + regions.length) % regions.length]);
  return <div className={`app${inside ? ' is-inside' : ''}`} style={{'--sky':region.sky,'--mist':region.mist,'--tint':region.tint}}>
    <SharedDefs first={gift.initialRegion.id}/>
    <div className="night">
      <div className="firmament" aria-hidden="true">{Array.from({length:65},(_,i)=><i key={i} style={{'--n':i,left:`${(i*61.84+3)%100}%`,top:`${(i*i*7.5+i*11.8+4)%92}%`,opacity:.14+(i%5)*.09,width:i%9===0?3:1.5,height:i%9===0?3:1.5}}/>)}</div>
      <Landscape/>
      <header className="header">
        <div className="header-inner shell">
          <a href="#bouquet" className="brand" aria-label="Teyvat Florist, bouquet"><Crest/><span>Teyvat Florist<small>Botanical atelier</small></span></a>
          <nav aria-label="Main navigation">
            <a className="nav-current" href="#bouquet"><span className="nav-gem"/>Bouquet</a>
            <button className="journal-link" onClick={()=>setModal('journal')}><Icon name="book" size={16}/>Field journal</button>
            <SoundToggle/>
          </nav>
        </div>
      </header>
      <main id="bouquet" className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-rule"/><span>A traveler&rsquo;s gift</span></div>
          <h1>A bouquet<br/><em>for {gift.to}.</em></h1>
          <div className="location"><Icon name={region.element} size={18}/><strong>{region.name}</strong><span/>{region.place}</div>
          <p className="description">{region.text}</p>
          <div className="actions"><button className="letter-button" onClick={()=>setModal('letter')}><Icon name="mail" size={18}/>Open your letter</button>
            <button className="replay" onClick={()=>setReplay(n=>n+1)}><Icon name="repeat" size={16}/>Bloom again</button></div>
        </div>
        <figure className="hero-art">
          <HeroStage key={region.id} region={region} replay={replay} onOpen={setInside} onSwipe={step}/>
          <figcaption aria-live="polite"><span className="plate"><i/>Floral study &nbsp; / &nbsp; No. {region.number}<i/></span><span className="study-title">{region.title}</span></figcaption>
        </figure>
        <nav className="dock" aria-label="Choose a regional bouquet">{regions.map(r=><button key={r.id} className={r===region ? 'on' : ''} aria-pressed={r===region} onClick={()=>select(r)} style={{'--stamp':r.tint}}><Postage region={r}/><span>{r.name}</span></button>)}</nav>
      </main>
      <div className="horizon" aria-hidden="true"><b/></div>
    </div>
    <section className="collection shell" aria-labelledby="collection-title">
      <div className="collection-top"><div><p className="overline"><Icon name="star" size={12}/>The floral atlas</p><h2 id="collection-title">Regional collection</h2></div><span className="folio">Folios <b>01</b><i/>03</span></div>
      <div className="region-list" role="group" aria-label="Choose a regional bouquet">
        {regions.map(r=><button key={r.id} className={`region-card ${r===region ? 'selected' : ''}`} aria-pressed={r===region} onClick={()=>select(r)} style={{'--stamp':r.tint}}>
          <Postage region={r}/><span className="card-copy"><small>{r.element} <i/> {r.number}</small><strong>{r.name}</strong><span>{r.epithet}</span></span><span className="select-gem">{r===region && <Icon name="check" size={11}/>}</span>
        </button>)}
      </div>
    </section>
    <footer className="footer shell"><span><Icon name="star" size={13}/>Ad astra abyssosque.</span><small>A Genshin Impact fan creation</small></footer>
    {inside && <Immersive regions={regions} initial={region} select={select} gift={gift} origin={inside} close={()=>setInside(null)} openLetter={()=>setModal('letter')} extra={<SoundToggle/>}/>}
    {modal && <GiftDialog kind={modal} region={region} close={()=>setModal(null)}/>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
