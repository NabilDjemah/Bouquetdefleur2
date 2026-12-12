import { memo, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { regions } from './regions';
import { Backing, Finish } from './FloralCraft';
import { MoonScreen, Invocation, Flourish, Floaters } from './Invocation';
import { Bloom, FloralDefs } from './flora';

const seq = n => Array.from({ length: n }, (_, i) => i);
const sparkle = 'M0-7Q.9-.9 6 0 .9 1 0 7-.8 1-6 0-.8-.9 0-7Z';
const SIZE = { lily: 1, trumpet: 1.28, silk: 1.2, aster: 1.16, sakura: 1.62, orchid: 1.14 };

const arrangements = {
  liyue: [[222,143,.99,-23,'profile'],[340,144,.69,22,1],[161,205,.68,-29,1],[300,190,1.07,19,0],[226,213,.91,-25,1],[371,216,.78,16,1],[191,260,.69,-27,'profile'],[302,261,.89,12,0],[254,265,.54,-8,1]],
  mondstadt: [[323,124,.78,18,1],[230,142,.65,-21,0],[366,177,.69,15,0],[272,192,1.05,14,0],[163,202,.76,-29,1],[207,224,.77,-45,0],[330,225,.85,22,1],[370,255,.53,14,0],[254,266,.82,-22,1]],
  snezhnaya: [[256,194,1.06,6,0],[338,136,.74,20,1],[212,150,.72,-22,1],[376,192,.68,16,0],[166,208,.74,-26,0],[316,226,.82,18,1],[216,250,.8,-20,1],[366,258,.54,18,0],[274,270,.66,-6,0]],
  inazuma: [[336,104,.52,-13,0],[288,141,.72,32,1],[211,170,.65,-23,0],[363,161,.65,23,0],[166,211,.74,-27,1],[255,209,1.02,5,0],[319,214,.84,19,1],[384,214,.43,24,0],[204,265,.66,-15,0],[274,269,.81,8,1],[328,256,.61,21,0]],
};
const buds = [[177,146,-36,.85,0],[280,107,12,.83,0],[372,154,30,.69,1],[140,198,-51,.63,1],[403,199,38,.82,0],[341,109,20,.6,1],[208,97,-18,.55,0]];
const blades = [[222,196,-48,.87],[245,163,-43,1.12],[275,154,-8,1.04],[303,167,25,1.05],[337,185,51,1.05],[365,212,56,.91],[359,238,80,1.04],[347,260,95,.85],[208,255,-69,1.17],[197,222,-70,.87],[243,270,-79,1.04],[342,202,24,.76],[268,260,-22,1.18],[300,272,39,.94],[219,186,-24,.8]];

const foliage = {
  liyue: {
    blades, buds,
    sprigs:[[229,226,-42,.96],[225,206,-20,1.19],[282,181,4,1.07],[320,219,28,1.22],[350,242,46,1.06],[181,241,-63,.76],[351,263,66,.87]],
    lace:[[193,202,-37,.9],[323,167,17,.92],[373,210,44,.78],[170,243,-62,.74]],
  },
  mondstadt: {
    blades:[[204,226,-65,1.11],[247,194,-34,.89],[296,174,22,1.14],[331,193,51,1.12],[353,239,77,.98],[220,258,-74,1.07],[367,265,96,.77],[272,257,-34,.97]],
    buds:[[207,167,-36,.68,1],[286,112,17,.76,1],[356,143,37,.55,0],[145,221,-57,.7,1]],
    sprigs:[[212,221,-51,1.02],[262,196,-24,.92],[304,195,30,.86],[340,238,49,1.18],[218,262,-72,.84]],
    lace:[[268,163,-13,.81],[345,186,28,.77],[190,225,-49,.72]],
  },
  snezhnaya: {
    blades:[], firs:[[226,214,-58,.7],[330,186,32,.78],[352,226,64,.72],[208,262,-80,.62]],
    buds:[[188,176,-34,.7,1],[286,118,10,.72,1],[360,152,32,.6,1],[142,226,-56,.62,0]],
    sprigs:[[218,230,-48,.9],[312,200,28,.9],[346,244,52,.98]],
    lace:[[300,150,8,.7],[190,196,-38,.68]],
  },
  inazuma: {
    blades:[[194,235,-66,.78],[232,199,-38,.71],[263,175,-28,.63],[314,201,35,.88],[340,247,69,.86],[239,265,-75,.67]],
    buds:[[186,178,-38,.7,1],[268,125,-8,.63,1],[366,194,38,.6,1]],
    sprigs:[[208,251,-60,.78],[270,201,-29,.78],[332,232,61,.79]],
    lace:[[300,140,8,.7],[190,190,-40,.66]],
  },
};

function Astrolabe() {
  return <g fill="none" stroke="#d5bd80">
    <circle cx="280" cy="231" r="199" opacity=".23" strokeWidth=".8"/><circle cx="280" cy="231" r="191" opacity=".15" strokeWidth=".7"/>
    <path d="M100 147a199 199 0 0 1 95-96m177 4a199 199 0 0 1 86 87M92 297a199 199 0 0 0 62 88m294-44a199 199 0 0 1-66 60" opacity=".58" strokeWidth="1.4"/>
    {seq(72).map(i=><path key={i} d={`M280 32v${i%6===0 ? 6 : 2.4}`} transform={`rotate(${i*5} 280 231)`} strokeWidth=".8" opacity={i%6===0 ? '.66' : '.3'}/>)}
    {[0,57,95,145,205,257,308].map((a,i)=><g key={a} transform={`rotate(${a} 280 231) translate(280 32)`}><path d="m0-5 3 5-3 5-3-5Z" strokeWidth=".9" fill={i%2 ? '#ae986c' : '#193136'}/></g>)}
    <g opacity=".47" strokeWidth=".7"><path d="m389 72 28 10 15-21 29 9m-348 88-22-15-26 20 7 21"/>{[[389,72],[417,82],[432,61],[461,70],[113,158],[91,143],[65,163],[72,184]].map(([x,y])=><circle key={x} cx={x} cy={y} r="1.9" fill="#e5d0a0"/>)}</g>
    {[[97,217,1],[136,92,.72],[391,49,.6],[456,159,.8],[443,295,.72],[140,320,.55],[184,365,.48],[417,355,.42],[248,49,.42],[75,268,.46]].map(([x,y,s])=><path key={x} d={sparkle} transform={`translate(${x} ${y}) scale(${s})`} fill="#edd7aa" stroke="none"/>)}
  </g>;
}

function JadeWrap({ id }) {
  const url = n => `url(#${id}-${n})`;
  const left = 'M141 226Q182 262 240 285L312 365 284 398Q205 349 141 226Z';
  const right = 'M414 221Q401 300 289 394l-28-14-11-68q91-30 164-91Z';
  const front = 'M414 221q-49 57-151 96l-9 30q111-51 160-126Z';
  const skin = d => <><path d={d} fill={url('grain')} opacity=".9"/><path d={d} fill={url('sheen')} opacity=".55"/></>;
  return <g strokeLinejoin="round">
    <path d="M265 367q-3 42-24 79 25-9 36 4l11-61 6 65q12-13 37-11-23-35-34-72Z" fill={url('tissue')} stroke="#bbae86"/>
    <path d="M270 369q-2 37-22 70 19-6 29 4l11-64 10 68q10-13 27-10-22-31-31-69Z" fill={url('wrap')}/>
    <path d={left} fill={url('wrap')} stroke="#ad9f75" strokeWidth="1.4"/><path d={left} fill={url('print')}/><path d={left} fill={url('dim')} opacity=".7"/>{skin(left)}
    <path d="M141 226q42 37 101 58l22 32q-89-46-123-90Z" fill={url('fold')} stroke="#b7a679" strokeWidth="1"/>{skin('M141 226q42 37 101 58l22 32q-89-46-123-90Z')}
    <path d="M150 237q43 41 99 64m-65-17 77 84" fill="none" stroke="#ddc592" strokeWidth=".9" opacity=".7"/>
    <path d={right} fill={url('fold')} stroke="#bba978" strokeWidth="1.3"/><path d={right} fill={url('print')}/>{skin(right)}
    <path d={front} fill={url('wrap')} stroke="#cfbd8d"/><path d={front} fill={url('print')}/><path d={front} fill={url('dim')} opacity=".4"/>{skin(front)}
    <path d="M403 238q-49 60-145 101m137-88q-33 37-69 57m34-5-71 78" fill="none" stroke="#dac18c" strokeWidth=".85" opacity=".8"/>
    <path d="M262 312q16-4 44-20" fill="none" stroke="#fff4cf" strokeWidth="1.2" opacity=".25"/>
    <g fill={url('gold')} stroke="#ab854c" strokeWidth="1">
      <path d="M283 375c-17-14-43-30-55-23-17 15 19 45 52 27-26 9-45-11-43-17 4-6 28 4 46 16Zm5 0c14-16 36-35 51-30 16 7-2 40-46 36 31-4 43-25 39-27-7-5-30 12-44 24Z"/>
      <path d="M281 377c-16 6-26 16-40 18-18 3-36-1-48 12l12-2 1 8c14-15 31-7 47-15 15-7 23-16 34-17Z"/>
      <path d="M289 379c19 2 30 17 48 15 22-3 28-10 47-9l-10 7 6 4c-18-4-25 9-46 6-22-2-33-16-47-19Z"/>
      <path d="m273 366 26 3-2 13-24-3Z"/><path d="m275 370 23 3m-24 2 23 2" fill="none" stroke="#f4dfad"/>
    </g>
    <g fill="none" stroke="#fff7d8" strokeWidth="1.1" opacity=".55" strokeLinecap="round"><path d="M233 358c10 8 27 14 42 14M296 370c18-6 29-15 40-26M244 400c13-8 26-11 40-9M337 395c16-1 31-5 41-9"/></g>
    <g fill="none" stroke="#c8b783" strokeWidth=".95"><path d="m326 312 16-11 2-8 13-10 1-4-19 13-2 8-14 10m-115-13 14 10 2 8 14 10"/><path d="m310 329 6-12 7-5-4 10Z"/></g>
    <g className="jade-tassel"><path d="M286 379q11 16 6 28m-3-27q14 17 8 28" fill="none" stroke="#d7b979" strokeWidth="1.5"/>
      <g transform="translate(294 416) rotate(-8)">
        <path d="m0-16 12 14-12 15-12-15Z" fill={url('gold')}/><path d="m0-11 8 9-8 10-8-10Z" fill="#4b988b" stroke="#2a655f"/>
        <path d="m0-7 4 5-4 5-4-5Z" fill="#a8d6b4"/><path d="M-3-9 0-3-3 2" fill="none" stroke="#e6fff0" strokeWidth=".8" opacity=".7"/><path d="M0 12v4m0 0-4 15M0 16l-1 17m1-17 2 15m-1-15 4 13" stroke="#deb779" strokeWidth="1.3"/>
      </g>
    </g>
  </g>;
}

export function Specimen({ region, index }) {
  const id = useId();
  return <svg viewBox="-64 -60 128 120" aria-hidden="true"><FloralDefs region={region} id={id}/><use href={`#${id}-flower${index}`}/></svg>;
}

export function ScatterBurst({ burst, region }) {
  return burst ? <span key={burst.key} className="scatter" aria-hidden="true" style={{left:burst.x,top:burst.y}}>{seq(18).map(i=><i key={i} style={{'--dx':`${Math.cos(i*2.4)*(40+i*5)}px`,'--dy':`${Math.sin(i*2.4)*64-30}px`,'--angle':`${i*49}deg`,background:region.colors[i%2][1]}}/>)}</span> : null;
}

const VB = '41 7 478 453';
const loaded = new Set();

export function SharedDefs({ first }) {
  loaded.add(first);
  const [ids, setIds] = useState([first]);
  useLayoutEffect(() => { ids.forEach(i => loaded.add(i)); }, [ids]);
  useEffect(() => {
    const rest = regions.map(r => r.id).filter(i => i !== first), idle = window.requestIdleCallback || (fn => setTimeout(fn, 400));
    let n = 0, h;
    const step = () => { setIds(v => [...v, rest[n++]]); if (n < rest.length) h = idle(step); };
    h = idle(step);
    return () => { (window.cancelIdleCallback || clearTimeout)(h); };
  }, [first]);
  return <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">{regions.filter(r => ids.includes(r.id)).map(r => <FloralDefs key={r.id} region={r} id={`fl-${r.id}`}/>)}</svg>;
}
const pct = (v, o, d) => `${((v - o) / d * 100).toFixed(3)}%`;

export const BouquetArt = memo(function BouquetArt({ region, replay = 0 }) {
  const id = `fl-${region.id}`, own = !loaded.has(region.id), blooms = arrangements[region.id], greens = foliage[region.id];
  const use = (name, x, y, angle, scale, i) => <use key={i} href={`#${id}-${name}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}/>;
  const stage = useRef(null), [st, setSt] = useState({ r: replay, s: 0 }), step = st.r === replay ? st.s : 0;
  useEffect(() => {
    let s = 0, raf;
    const tick = () => { setSt({ r: replay, s: ++s }); if (s < 3) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [replay]);
  useEffect(() => {
    const el = stage.current; el.removeAttribute('data-settled');
    const t = setTimeout(() => el.setAttribute('data-settled', ''), 4400);
    return () => clearTimeout(t);
  }, [replay]);
  return <div ref={stage} className={`art-stage art-${region.id}`} role="img" aria-label={`${region.flowers.join(' and ')}. ${region.craft}`}>
    <svg key={`moon-${replay}`} className="layer layer-moon" viewBox={VB} aria-hidden="true"><MoonScreen region={region.id} id={id}/></svg>
    <svg className="layer layer-back" viewBox={VB} aria-hidden="true"><g key={replay}><Invocation region={region.id} id={id}/></g></svg>
    <Floaters key={`fl-${replay}`} region={region.id} id={id}/>
    <svg key={`ring-${replay}`} className="layer layer-ring" viewBox={VB} aria-hidden="true"><Astrolabe/></svg>
    {own && <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><FloralDefs region={region} id={id}/></svg>}
    <div className="ritual" key={replay} aria-hidden="true">
      {step >= 1 && <svg className="layer layer-a" viewBox={VB}>
        <g className="backing"><Backing region={region.id} id={id}/></g>
        <g>{blooms.map(([x,y],i)=><g key={i} fill="none"><path d={`M${286+i%4} 383 Q${x+12} ${y+62} ${x} ${y}`} stroke="#1e3a2e" strokeWidth="4.1"/><path d={`M${285+i%4} 383 Q${x+11} ${y+62} ${x-.8} ${y}`} stroke={i%2 ? '#8fae84' : '#6f9370'} strokeWidth="1.5" opacity=".85"/></g>)}</g>
        <g>
          {greens.firs?.map(([x,y,a,s],i)=>use('fir',x,y,a,s,i))}
          {greens.sprigs.map(([x,y,a,s],i)=>use('sprig',x,y,a,s,i))}
          {greens.blades.map(([x,y,a,s],i)=>use(`blade${i%3}`,x,y,a,s,i))}
          {greens.lace.map(([x,y,a,s],i)=>use('lace',x,y,a,s,i))}
          {greens.buds.map(([x,y,a,s,k],i)=><g key={i}><path d={`M283 369Q${x+12} ${y+72} ${x} ${y}`} fill="none" stroke="#6f8e6c" strokeWidth="2"/>{use(`bud${k}`,x,y,a,s,i)}</g>)}
        </g>
      </svg>}
      {step >= 2 && blooms.map(([x,y,s,a,k],i)=>{
        const num = typeof k === 'number', type = region.types[num ? k : 0], sz = s * SIZE[type], sq = i % 4 === 2 ? .8 : 1, half = 58 * sz, g = `${id}-${num ? k : 0}`, big = s >= 1 && num;
        return <svg key={i} className="bloom-layer" viewBox="-58 -58 116 116" style={{ left: pct(x - half, 41, 478), top: pct(y - half, 7, 453), width: pct(half * 2 + 41, 41, 478), height: pct(half * 2 + 7, 7, 453), transform: `rotate(${a}deg) scale(1 ${sq})`, '--delay': `${410 + i * 64}ms` }}>
          <g transform={`rotate(${-a}) translate(6 9)`}><ellipse rx="49" ry="45" fill={`url(#${id}-shadow)`}/></g>
          {big ? <Bloom type={type} g={g} c={region.colors[k]} heart={region.hearts[k]} seed={k === 0 ? 11 : 60} anim/> : <use href={`#${id}-${num ? `flower${k}${i % 2 ? 'b' : ''}` : 'profile'}`}/>}
          <g transform={`rotate(${-a})`}><ellipse cx="-12" cy="-14" rx="30" ry="24" fill={`url(#${id}-lit)`}/></g>
        </svg>;
      })}
      {step >= 3 && <><svg className="layer layer-c" viewBox={VB}>{region.id==='liyue' ? <JadeWrap id={id}/> : <Finish region={region.id} id={id}/>}</svg>
      <svg className="layer layer-fx" viewBox={VB}><Flourish region={region.id}/></svg></>}
    </div>
  </div>;
});
