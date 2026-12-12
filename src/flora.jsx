import { memo } from 'react';

const TAU = Math.PI * 2;
const range = n => Array.from({ length: n }, (_, i) => i);
const f = n => Math.round(n * 100) / 100;
export const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

let grainUrl = '';
function grain() {
  if (grainUrl || typeof document === 'undefined') return grainUrl;
  const c = document.createElement('canvas'), S = 192;
  c.width = c.height = S;
  const x = c.getContext('2d'), R = rng(9), img = x.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = R(), white = R() > .48;
    img.data.set([white ? 255 : 18, white ? 252 : 14, white ? 240 : 10, Math.pow(v, 2.2) * 62], i * 4);
  }
  x.putImageData(img, 0, 0);
  x.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const px = R() * S, py = R() * S, a = R() * TAU, l = 5 + R() * 15;
    x.strokeStyle = R() > .5 ? 'rgba(255,248,230,.14)' : 'rgba(20,14,8,.1)';
    x.lineWidth = .5 + R() * .6;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
  }
  return grainUrl = c.toDataURL();
}

export function smooth(pts, closed = true) {
  const n = pts.length, get = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = get(i - 1), b = get(i), c = get(i + 1), e = get(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
}

function geom({ len, wid, a = 1.25, p = .62, ruffle = 0, bend = 0, seed = 1, notch = false, cusp = false, n = 10 }) {
  const R = rng(seed), left = [], right = [], axis = [], top = notch ? .88 : 1;
  for (let i = 0; i <= n; i++) {
    const t = i / n * top, y = -len * t, sh = bend * len * t * t;
    const w = wid * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, a))), p);
    const e = Math.sin(Math.PI * Math.min(1, t)) * ruffle * wid * .9;
    left.push([sh - w - e * (R() - .4), y]); right.push([sh + w + e * (R() - .4), y]); axis.push([sh, y]);
  }
  let pts;
  if (notch) {
    const sh = bend * len * top * top, [lx] = left[n], [rx] = right[n];
    pts = [...left, [lx * .82 + sh * .18, -len * .985], [sh, -len * .91], [rx * .82 + sh * .18, -len * .985], ...right.slice(1, n).reverse()];
  } else pts = [...left.slice(0, n), left[n], ...(cusp ? [left[n]] : []), ...right.slice(1, n).reverse()];
  return { pts, half: [...left, ...axis.slice(1, n).reverse()], axis, left, right, top };
}

const lagger = anim => { let k = 0; return () => anim ? k++ * 36 : 0; };

function Petal({ g, c, seed, len, wid, tr, a, p, ruffle, bend, cusp, notch, veins = 5, flip, fill, shade = .1, groove = .2, shine = .3, rim = .5, anim, lag = 0, children }) {
  const G = geom({ len, wid, a, p, ruffle, bend, seed, notch, cusp }), [high, , , dark] = c;
  const d = smooth(G.pts), top = G.top, sh = t => (bend || 0) * len * t * t;
  const vein = range(veins).map(i => {
    const k = (i + 1) / (veins + 1) * 2 - 1, t = notch ? .78 : .86;
    return `M${f(sh(.04))} ${f(-len * .04)}Q${f(sh(.5) + k * wid * .85)} ${f(-len * .45)} ${f(sh(t) + k * wid * (notch ? .72 : .38))} ${f(-len * t)}`;
  }).join('');
  const tone = ((seed * 9301 + 49297) % 233280) / 233280 - .5;
  return <g transform={tr}>
    <g className={anim ? 'petal-fold' : undefined} style={anim ? { '--petal-lag': `${lag}ms` } : undefined}>
      <path d={d} fill={fill || `url(#${g}-pet)`}/>
      {!fill && <path d={d} fill={tone > 0 ? '#fff' : '#000'} opacity={f(Math.abs(tone) * .24)}/>}
      <path d={smooth(G.half)} fill={flip ? '#fff' : '#12060a'} opacity={flip ? shade * .9 : shade * 1.5}/>
      <path d={vein} fill="none" stroke={dark} strokeWidth=".42" opacity=".32"/>
      <path d={smooth(G.axis.slice(0, notch ? 9 : 10), false)} fill="none" stroke={dark} strokeWidth={f(wid * .24)} strokeLinecap="round" opacity={groove}/>
      <ellipse cx={f(sh(.55) - wid * .32)} cy={f(-len * .52)} rx={f(wid * .2)} ry={f(len * .27)} fill={`url(#${g}-shine)`} opacity={shine} transform={`rotate(${f((bend || 0) * 22)} ${f(sh(.55))} ${f(-len * .52)})`}/>
      <path d={d} fill="none" stroke={high} strokeOpacity={rim} strokeWidth=".65"/>
      {children}
    </g>
  </g>;
}

function Stamens({ n, len, seed, anther, col = '#f0dca8', up = 0, thick = .75 }) {
  const R = rng(seed);
  return <g>{range(n).map(i => {
    const ang = i / n * TAU + (R() - .5) * .5, l = len * (.72 + R() * .4);
    const ex = Math.cos(ang) * l, ey = Math.sin(ang) * l * .92 - up;
    const cx = ex * .45 - Math.sin(ang) * l * .2, cy = ey * .45 + Math.cos(ang) * l * .2;
    const rot = Math.atan2(ey - cy, ex - cx) * 180 / Math.PI;
    return <g key={i}>
      <path d={`M0 0Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`} fill="none" stroke={col} strokeWidth={thick} strokeLinecap="round"/>
      <ellipse cx={f(ex)} cy={f(ey)} rx={f(len * .09)} ry={f(len * .045)} transform={`rotate(${f(rot)} ${f(ex)} ${f(ey)})`} fill={anther}/>
      <circle cx={f(ex + R() * 1.6 - .8)} cy={f(ey + R() * 1.6 - .8)} r=".55" fill="#ffe9a0" opacity=".9"/>
    </g>;
  })}</g>;
}

function Tepals({ g, c, heart, seed, anim, S }) {
  const R = rng(seed), off = R() * 60, L = lagger(anim);
  const dots = (len, wid) => S.speckle && range(9).map(i => <circle key={i} cx={f((R() - .5) * wid * 1.1)} cy={f(-len * (.1 + R() * .42))} r={f(.45 + R() * .55)} fill={c[3]} opacity=".5"/>);
  const outer = [0, 120, 240].map((a, i) => {
    const len = S.len * (.96 + R() * .08);
    return <Petal key={'o' + i} g={g} c={c} seed={seed + i} len={len} wid={S.wid} a={1.15} p={.9} cusp ruffle={S.ruffle * .5} bend={(i % 2 ? -1 : 1) * S.bend} veins={7} groove={.3} tr={`rotate(${f(a + off + R() * 8 - 4)})`} anim={anim} lag={L()}/>;
  });
  const inner = [60, 180, 300].map((a, i) => {
    const len = S.len * .95, wid = S.wid * 1.25;
    return <Petal key={'i' + i} g={g} c={c} seed={seed + 9 + i} len={len} wid={wid} a={1.15} p={.85} cusp ruffle={S.ruffle} bend={(i % 2 ? 1 : -1) * S.bend} veins={7} groove={.34} flip shine={.38} tr={`rotate(${f(a + off + R() * 8 - 4)})`} anim={anim} lag={L()}>{dots(len, wid)}</Petal>;
  });
  return <g>
    {outer}{inner}
    <circle r={S.len * .27} fill={`url(#${g}-throat)`}/>
    <Stamens n={6} len={S.stam} seed={seed + 3} anther={S.anther} col={S.fil} up={2}/>
    <path d={`M0 0Q${S.stam * .2} ${-S.stam * .2} ${S.stam * .55} ${-S.stam * .1}`} fill="none" stroke="#dbe9a8" strokeWidth="1.1" strokeLinecap="round"/>
    <circle cx={S.stam * .56} cy={-S.stam * .1} r="1.5" fill="#cfe58b"/>
  </g>;
}

const Lily = props => <Tepals {...props} S={{ len: 50, wid: 8.4, bend: .13, ruffle: .55, stam: 27, anther: '#8d4a22', fil: '#efe2b8', speckle: true }}/>;
const Trumpet = props => <Tepals {...props} S={{ len: 37, wid: 7.4, bend: .08, ruffle: .3, stam: 15, anther: '#e7c04c', fil: '#f3ebc6', speckle: false }}/>;

function Silk({ g, c, seed, anim }) {
  const rings = [[9, 40, 0, .6], [8, 34, 18, .58], [7, 28, 6, .6], [6, 22, 28, .62], [5, 16, 10, .64], [4, 10, 0, .7]], R = rng(seed), L = lagger(anim);
  return <g>
    {rings.map(([n, len, off, wr], ri) => <g key={ri}>
      {ri > 0 && <circle r={f(len * 1.15)} fill={`url(#${g}-occl)`}/>}
      {range(n).map(i => <Petal key={i} g={g} c={c} seed={seed * 13 + ri * 31 + i} len={f(len * (.92 + R() * .16))} wid={f(len * wr * (.9 + R() * .2))} a={1} p={.5} ruffle={.34} bend={(R() - .5) * .3} veins={5} groove={.1} shine={.42} shade={.07} flip={i % 2 === 0} tr={`rotate(${f(off + i * 360 / n + R() * 12 - 6)})`} anim={anim} lag={L()}/>)}
    </g>)}
    <circle r="3.6" fill={`url(#${g}-core)`}/>
  </g>;
}

function Aster({ g, c, heart, seed, anim }) {
  const R = rng(seed), L = lagger(anim);
  const rays = [[20, 42, 0], [16, 35, 9], [12, 27, 4]];
  return <g>
    {rays.map(([n, len, off], ri) => range(n).map(i => <Petal key={ri + '-' + i} g={g} c={c} seed={seed + ri * 40 + i} len={f(len * (.93 + R() * .12))} wid={f(3.5 + (2 - ri) * .35)} a={1} p={.6} bend={(R() - .5) * .32} ruffle={.12} veins={3} groove={.28} shine={.35} flip={i % 2 === 0} tr={`rotate(${f(off + i * 360 / n + R() * 6 - 3)})`} anim={anim} lag={L()}/>))}
    <circle r="12" fill="#000" opacity=".28"/>
    <circle r="10.8" fill={`url(#${g}-disk)`}/>
    {range(54).map(i => { const r = 9.6 * Math.sqrt((i + .5) / 54), a = i * 2.39996; return <circle key={i} cx={f(Math.cos(a) * r)} cy={f(Math.sin(a) * r)} r={f(.55 + r * .05)} fill={i % 3 ? heart : '#fff0b4'} opacity=".95"/>; })}
    <ellipse cx="-3" cy="-4" rx="5" ry="3.2" fill="#fff" opacity=".24"/>
  </g>;
}

function Sakura({ g, c, heart, seed, anim }) {
  const R = rng(seed), off = R() * 72, L = lagger(anim);
  return <g>
    {range(5).map(i => <Petal key={i} g={g} c={c} seed={seed + i} len={f(30 + R() * 3)} wid={f(15 + R() * 1.5)} a={1.5} p={.5} notch ruffle={.14} bend={(R() - .5) * .16} veins={9} groove={.1} shine={.3} flip={i % 2 === 0} rim={.8} tr={`rotate(${f(off + i * 72 + R() * 8 - 4)})`} anim={anim} lag={L()}/>)}
    <circle r="8.5" fill={`url(#${g}-throat)`}/>
    <Stamens n={26} len={13} seed={seed + 7} anther={heart} col="#f4b9c9" thick={.55}/>
    <circle r="1.8" fill="#d9e8a0"/>
  </g>;
}

function Orchid({ g, c, heart, seed, anim }) {
  const R = rng(seed), off = R() * 60, L = lagger(anim);
  return <g>
    {range(6).map(i => <Petal key={i} g={g} c={c} seed={seed + i} len={f(40 + R() * 5)} wid={f(3.7 + R() * .8)} a={1} p={.8} cusp bend={(i % 2 ? -1 : 1) * (.26 + R() * .14)} ruffle={.95} veins={3} groove={.3} shine={.34} flip={i % 2 === 0} tr={`rotate(${f(off + i * 60 + R() * 10 - 5)})`} anim={anim} lag={L()}/>)}
    <circle r="5" fill={`url(#${g}-throat)`}/>
    <Stamens n={7} len={33} seed={seed + 5} anther={c[3]} col={c[2]} up={4} thick={.9}/>
  </g>;
}

function Bud({ g, c, id, seed }) {
  return <g>
    <Petal g={g} c={c} seed={seed} len={36} wid={7.5} a={1.1} p={.8} cusp bend={.1} tr="rotate(-9)" veins={4}/>
    <Petal g={g} c={c} seed={seed + 1} len={37} wid={7.2} a={1.1} p={.8} cusp bend={-.1} tr="rotate(9)" veins={4} flip/>
    <Petal g={g} c={c} seed={seed + 2} len={40} wid={6.4} a={1.1} p={.85} cusp bend={.04} tr="rotate(0)" veins={5} shine={.5}/>
    {[-34, -12, 12, 34].map((a, i) => <Petal key={i} g={g} c={c} fill={`url(#${id}-leaf)`} seed={seed + 5 + i} len={14 - Math.abs(a) * .06} wid={3.3} a={1.1} p={.8} cusp bend={a > 0 ? .12 : -.12} tr={`rotate(${a})`} veins={0} groove={.3} shade={.2}/>)}
  </g>;
}

const BUILD = { lily: Lily, trumpet: Trumpet, silk: Silk, aster: Aster, sakura: Sakura, orchid: Orchid };
export function Bloom({ type, g, c, heart, seed, anim = false }) {
  const Kind = BUILD[type];
  return <Kind g={g} c={c} heart={heart} seed={seed} anim={anim}/>;
}

function Leaf({ id, len, wid, seed, bend = .1, round = false }) {
  const G = geom({ len, wid, a: round ? 1 : 1.12, p: round ? .52 : .72, ruffle: round ? 0 : .12, bend, seed, cusp: !round, n: 12 });
  const d = smooth(G.pts), w = t => wid * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, round ? 1 : 1.12))), round ? .52 : .72);
  const veins = round ? '' : range(9).map(i => { const t = (i + 1) / 10, y = -len * t, sh = bend * len * t * t, t2 = Math.min(.95, t + .13), sh2 = bend * len * t2 * t2;
    return `M${f(sh)} ${f(y)}Q${f(sh - w(t) * .5)} ${f(y - len * .03)} ${f(sh2 - w(t2) * .86)} ${f(-len * t2)}M${f(sh)} ${f(y)}Q${f(sh + w(t) * .5)} ${f(y - len * .03)} ${f(sh2 + w(t2) * .86)} ${f(-len * t2)}`; }).join('');
  return <g>
    <path d={d} fill={`url(#${id}-${round ? 'euc' : 'leaf'})`}/>
    <path d={smooth(G.half)} fill="#082019" opacity={round ? .14 : .3}/>
    {veins && <path d={veins} fill="none" stroke="#e2ebb4" strokeWidth=".45" opacity=".34"/>}
    <path d={smooth(G.axis, false)} fill="none" stroke={round ? '#e8efe6' : '#e6edb8'} strokeWidth={round ? .5 : 1} opacity=".55" strokeLinecap="round"/>
    <path d={d} fill="none" stroke={round ? '#f0f5ee' : '#d1dea6'} strokeWidth=".5" opacity=".4"/>
  </g>;
}

function Sprig({ id }) {
  return <g>
    <path d="M0 0Q-9 -60 0 -125" fill="none" stroke="#7f8e70" strokeWidth="1.5"/>
    {range(13).map(i => { const t = (i + 1) / 14, [x, y] = [-18 * t * (1 - t), -120 * t * (1 - t) - 125 * t * t], s = .95 - t * .5;
      return <use key={i} href={`#${id}-euc`} transform={`translate(${f(x)} ${f(y)}) rotate(${i % 2 ? 58 + i * 3 : -58 - i * 3}) scale(${f(s)})`}/>; })}
    <use href={`#${id}-euc`} transform="translate(0 -125) scale(.5)"/>
  </g>;
}

function Gypsophila({ id }) {
  const R = rng(77);
  return <g>
    <path d="M0 0Q-8 -50 -2 -105" fill="none" stroke="#b6a77a" strokeWidth="1"/>
    {range(8).map(i => { const t = .18 + i * .1, x = -16 * t * (1 - t) - 2 * t * t, y = -100 * t * (1 - t) - 105 * t * t, s = i % 2 ? 1 : -1, ex = x + s * (13 + R() * 7), ey = y - 12 - R() * 8;
      return <g key={i}><path d={`M${f(x)} ${f(y)}Q${f(x + s * 6)} ${f(y - 8)} ${f(ex)} ${f(ey)}`} fill="none" stroke="#b6a77a" strokeWidth=".6"/>
        {[[0, 0, 1], [-s * 5, 4, .8], [s * 4, 5, .72], [-s * 2, -5, .66]].map(([dx, dy, k], j) => <use key={j} href={`#${id}-gyp`} transform={`translate(${f(ex + dx)} ${f(ey + dy)}) rotate(${f(R() * 70)}) scale(${k})`}/>)}</g>; })}
  </g>;
}

function Fir() {
  return <g>
    <path d="M0 0Q-3 -50 0 -100" stroke="#33493f" strokeWidth="1.8" fill="none"/>
    {range(12).map(i => {
      const t = (i + 1) / 13, y = -100 * t + 2, len = 27 * (1 - t * .6), s = i % 2 ? 1 : -1;
      return <g key={i}>
        <path d={`M0 ${f(y)}Q${f(s * len * .5)} ${f(y - len * .42)} ${f(s * len)} ${f(y - len * .2)}Q${f(s * len * .5)} ${f(y - len * .02)} 0 ${f(y)}Z`} fill={i % 3 ? '#2b5650' : '#356a60'} stroke="#1d3b38" strokeWidth=".4"/>
        <ellipse cx={f(s * len * .52)} cy={f(y - len * .3)} rx={f(len * .36)} ry={f(len * .1)} fill="#f4fbff" opacity=".92" transform={`rotate(${f(s * -14)} ${f(s * len * .52)} ${f(y - len * .3)})`}/>
      </g>;
    })}
    <ellipse cy="-103" rx="3.4" ry="5" fill="#f4fbff" opacity=".9"/>
  </g>;
}

export const FloralDefs = memo(function FloralDefs({ region, id }) {
  const p = s => `${id}-${s}`;
  return <defs>
    <pattern id={p('grain')} width="96" height="96" patternUnits="userSpaceOnUse"><image href={grain()} width="96" height="96"/></pattern>
    <radialGradient id={p('shadow')}><stop stopColor="#020a0c" stopOpacity=".62"/><stop offset=".55" stopColor="#020a0c" stopOpacity=".3"/><stop offset="1" stopColor="#020a0c" stopOpacity="0"/></radialGradient>
    <radialGradient id={p('lit')} cx=".32" cy=".3"><stop stopColor="#fffbea" stopOpacity=".34"/><stop offset=".6" stopColor="#fffbea" stopOpacity=".08"/><stop offset="1" stopColor="#fffbea" stopOpacity="0"/></radialGradient>
    <linearGradient id={p('leaf')} x1="0" y1="1" x2=".75" y2="0"><stop stopColor="#1c3d3a"/><stop offset=".43" stopColor="#4d7a63"/><stop offset=".74" stopColor="#74a07f"/><stop offset="1" stopColor="#b2bf8f"/></linearGradient>
    <linearGradient id={p('euc')} x1=".1" y1="1" x2=".9" y2="0"><stop stopColor="#5f8782"/><stop offset=".55" stopColor="#9bbdb0"/><stop offset="1" stopColor="#d3e1d1"/></linearGradient>
    <linearGradient id={p('gold')} x2=".86" y2=".66"><stop stopColor="#946436"/><stop offset=".24" stopColor="#eac88b"/><stop offset=".44" stopColor="#f6e2b0"/><stop offset=".7" stopColor="#b38249"/><stop offset="1" stopColor="#e2b579"/></linearGradient>
    <linearGradient id={p('wrap')} x1="0" y1=".8" x2="1" y2=".3">{region.wrap.map((c, i) => <stop key={c} offset={i / 2} stopColor={c}/>)}</linearGradient>
    <linearGradient id={p('fold')} x1=".9" y1=".2" x2=".15" y2=".9">{region.wrap.map((c, i) => <stop key={c} offset={i / 2} stopColor={c}/>)}</linearGradient>
    <linearGradient id={p('tissue')} x2=".9" y2=".7"><stop stopColor="#dcc99c"/><stop offset=".4" stopColor="#a99777"/><stop offset="1" stopColor="#626a62"/></linearGradient>
    <linearGradient id={p('dim')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".42"/></linearGradient>
    <linearGradient id={p('sheen')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".34"/><stop offset=".5" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#fff" stopOpacity=".12"/></linearGradient>
    <pattern id={p('print')} width="24" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="m10 9 1 3 2 1-2 1-1 3-1-3-2-1 2-1Z" fill="#d8bd77" opacity=".43"/><circle cx="22" cy="26" r=".7" fill="#dfc988"/></pattern>
    {region.colors.map((c, i) => {
      const g = p(i), heart = region.hearts[i];
      return <g key={i}>
        <radialGradient id={`${g}-pet`} cx=".5" cy="1" r="1.04" fx=".5" fy="1.02"><stop stopColor={c[3]}/><stop offset=".26" stopColor={c[2]}/><stop offset=".66" stopColor={c[1]}/><stop offset="1" stopColor={c[0]}/></radialGradient>
        <linearGradient id={`${g}-shine`}><stop stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".7"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <radialGradient id={`${g}-throat`}><stop stopColor={heart}/><stop offset=".55" stopColor={heart} stopOpacity=".72"/><stop offset="1" stopColor={heart} stopOpacity="0"/></radialGradient>
        <radialGradient id={`${g}-occl`}><stop stopColor={c[3]} stopOpacity="0"/><stop offset=".78" stopColor={c[3]} stopOpacity="0"/><stop offset=".93" stopColor={c[3]} stopOpacity=".5"/><stop offset="1" stopColor={c[3]} stopOpacity="0"/></radialGradient>
        <radialGradient id={`${g}-core`}><stop stopColor={c[3]}/><stop offset="1" stopColor={c[2]}/></radialGradient>
        <radialGradient id={`${g}-disk`}><stop stopColor="#f7c75a"/><stop offset=".7" stopColor={heart}/><stop offset="1" stopColor="#5a3412"/></radialGradient>
        <g id={p(`flower${i}`)}><Bloom type={region.types[i]} g={g} c={c} heart={heart} seed={11 + i * 7}/></g>
        <g id={p(`flower${i}b`)}><Bloom type={region.types[i]} g={g} c={c} heart={heart} seed={53 + i * 5}/></g>
        <g id={p(`bud${i}`)}><Bud g={g} c={c} id={id} seed={31 + i * 3}/></g>
      </g>;
    })}
    <g id={p('profile')}><use href={`#${p('flower0b')}`} transform="scale(1 .56)"/></g>
    <g id={p('blade0')}><Leaf id={id} len={90} wid={16} seed={4} bend={.12}/></g>
    <g id={p('blade1')}><Leaf id={id} len={84} wid={13} seed={12} bend={-.1}/></g>
    <g id={p('blade2')}><Leaf id={id} len={96} wid={11} seed={21} bend={.18}/></g>
    <g id={p('euc')}><Leaf id={id} len={22} wid={10.5} seed={5} round bend={.04}/></g>
    <g id={p('sprig')}><Sprig id={id}/></g>
    <g id={p('fir')}><Fir/></g>
    <g id={p('gyp')}>{range(5).map(i => <ellipse key={i} cy="-2.1" rx="1.65" ry="2.3" transform={`rotate(${i * 72})`} fill="#fff7e8" stroke="#dccaa2" strokeWidth=".22"/>)}<circle r=".95" fill="#d7b866"/></g>
    <g id={p('lace')}><Gypsophila id={id}/></g>
  </defs>;
});
