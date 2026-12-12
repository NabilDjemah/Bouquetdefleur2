import { useId } from 'react';

export function Icon({ name, size = 20, ...props }) {
  const paths = {
    star: <><path d="m12 1 2.7 8.3L23 12l-8.3 2.7L12 23l-2.7-8.3L1 12l8.3-2.7Z" /><path d="m12 6 1.5 4.5L18 12l-4.5 1.5L12 18l-1.5-4.5L6 12l4.5-1.5Z" fill="currentColor" stroke="none" /></>,
    mail: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="m3.4 6.2 8.6 7 8.6-7M3.5 18l5.8-5.3M20.5 18l-5.8-5.3" /></>,
    repeat: <><path d="M3 5v6h6M3.4 10.2A8.4 8.4 0 1 1 5 18" /></>,
    sound: <><path d="m3 9 4 0 5-4v14l-5-4H3Z" /><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></>,
    mute: <><path d="m3 9 4 0 5-4v14l-5-4H3Z" /><path d="m17 9 5 6m0-6-5 6" /></>,
    book: <><path d="M12 6C9 3 6 3 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 2Zm0 0v14" /></>,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
    left: <path d="m15 5-7 7 7 7" />,
    right: <path d="m9 5 7 7-7 7" />,
    pinch: <><circle cx="10" cy="10" r="6" /><path d="m14.5 14.5 6 6M10 7.5v5M7.5 10h5" /></>,
    check: <path d="m5 12 5 5 9-10" />,
    Geo: <><path d="m12 1 10 10-10 12L2 13Zm0 5-6 7 6 6 6-8-5-5-5 7 4 3 3-4-2-2-2 3" /></>,
    Anemo: <><path d="M3 3c0 6 2 10 8 13C6 16 3 14 2 11c0 6 4 9 9 9m10-17c0 6-2 10-8 13 5 0 8-2 9-5 0 6-4 9-9 9M12 12l2 6-2 5-2-5Z" /></>,
    Cryo: <path d="M12 2v20M4 7l16 10M4 17 20 7M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2M3.2 10.8l3.3-.4-.8-3.2M20.8 13.2l-3.3.4.8 3.2M3.2 13.2l3.3.4-.8 3.2M20.8 10.8l-3.3-.4.8-3.2" />,
    Electro: <><circle cx="12" cy="12" r="9.5" /><path d="M12 2.5c-6 3-6 8-2 9 2 .5 4-2 2-4m8 10c0-7-4-9-7-6-1.5 1.5-.5 4.5 2 4.5M4 18c6 3 10 1 9-3-.4-2.4-3-3.4-5-1" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export function Crest() {
  return <svg viewBox="0 0 46 48" width="39" height="42" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.2"><path d="m23 2 7 13 12 8-12 9-7 14-7-14-12-9 12-8Z"/><path d="m23 8 3.5 12L36 23l-9.5 4L23 39l-3.5-12-9.5-4 9.5-3Z"/><path d="m4 13 3 1M39 14l3-1M4 34l3-2m32 0 3 2"/></g>
    <path d="m23 14 2.1 7L31 23l-5.9 2.5L23 33l-2.1-7.5L15 23l5.9-2Z" fill="currentColor"/>
  </svg>;
}

const tower = 'M-10 0h20v-9H7v-7l5 1-10-7v-5l-2-4-2 4v5l-10 7 5-1v7h-3Z';
const pine = 'M0 -52l-8 19 5-2-10 15 7-2-12 17 15-4v10h5v-10l15 4-12-17 7 2-10-15 5 2Z';

export function Landscape() {
  return <svg className="landscape" viewBox="0 0 1600 570" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="mountain-haze" x2="0" y2="1"><stop stopColor="var(--mist)"/><stop offset="1" stopColor="#11292e"/></linearGradient>
      <linearGradient id="near-ridge" x2=".2" y2="1"><stop stopColor="#193a3d"/><stop offset="1" stopColor="#0a1e25"/></linearGradient>
    </defs>
    <g fill="none" stroke="#bbc0a2" strokeWidth="1" opacity=".13">
      <path d="M-20 324h98q14 0 15-7 0-7-11-7H51q-14 0-13-6 2-6 13-6h87m998 3h93q12 0 13-5 0-5-11-5h-24q-8 0-8-5 0-4 12-4h72m182-155h83q16 0 16-6t-13-6h-21q-14 0-13-5t15-5h96"/>
    </g>
    <path fill="url(#mountain-haze)" opacity=".52" d="m0 367 46-28 31-2 26-36 33-10 17-53 17-9 7 10 4 32 18 13 5 31 22 5 10 18 44 10 15-15 22 5 39-40 14-6 34-43 24-7 11-19 13-5 13 21 4 36 26 16 29 37 26 7 42 33 46-16 42 7 43-29 30-4 27-28 17 2 37-49 23-12 17-30 17 8 9 38 21 6 19 28 43 19 21-8 33-45 23-9 19-33 19 8 7 33 33 31 38 15 24-19 26-4 24-31 17-3 11-48 22-10 15 21 9 43 19 5 27 41 26 10 22-13 25-4 17-32 27-11 19-60 12-3 17 24 8 38 23 19 22 3 22-17 15-5 13-36 30-11 8-34 29-9 5 20 28 21V570H0Z"/>
    <path fill="var(--mist)" opacity=".3" d="M0 364 52 325l28 1 14-16 25-58 18-9 9-25 15-6-1 39 12 12-8 43 17 36 42 13 27 42 75 19 71-10 54 13 34-12 82 23 83-16 79-3 84-28 39 6 52-21 36 12 64-48 27 1 25-40 23-4 20-36 11-1 8 32 12 4 8 38 22 12 21 28 46 12 30-29 17 4 31-38 14 4 38-43 27-12 11-50 27-23 11 8 2 33 17 23 8 35 21 12 26-17 23-37 28-10 30-43 23-2 27-34 47-16v400H0Z"/>
    <g fill="#244349" opacity=".85"><use href="#watchtower" x="162" y="217"/><path id="watchtower" d={tower}/></g>
    <path fill="url(#near-ridge)" d="M0 389q41-32 77-22l31 27 49 11 33 27q57 3 85 30l84 13q70 1 142 27 89 25 153 18l105 24 204 5 174-45 59-23 65-1 70-39 61-9 54-42 49-10 39-30 58-8 40-27 71-4v259H0Z"/>
    <g fill="#122d32"><path id="pine-tree" d={pine}/>{[[12,382,1.6],[42,373,.9],[68,370,.58],[78,375,.8],[130,405,.8],[151,411,.64],[212,448,.46],[1430,394,.75],[1451,382,1.2],[1471,380,.84],[1526,346,1.45],[1562,332,1.08],[1589,322,1.5]].map(([x,y,s])=><use key={x} href="#pine-tree" transform={`translate(${x} ${y}) scale(${s})`}/>)}</g>
  </svg>;
}

export function Postage({ region }) {
  const id = useId();
  const colors = { liyue: ['#edc47e','#ae874b','#6c633d','#374e46'], mondstadt: ['#c3d8b9','#7ca697','#4f8076','#355e59'], inazuma: ['#e3bcd0','#ac8eaf','#786989','#4c4965'], snezhnaya: ['#d3e9f9','#8fb4da','#5b7db0','#2e4574'] }[region.id];
  return <svg className="postage" viewBox="0 0 68 68" aria-hidden="true">
    <defs><clipPath id={id}><circle cx="34" cy="34" r="29"/></clipPath></defs>
    <circle cx="34" cy="34" r="32" fill="none" stroke={colors[0]} opacity=".55" strokeWidth=".8"/>
    <g clipPath={`url(#${id})`}>
      <path fill={colors[0]} d="M0 0h68v68H0z"/><circle cx="45" cy="20" r="9" fill="#fff0bd" opacity=".84"/>
      <path fill={colors[1]} d="m0 37 13-11 9 5 8-12 10 16 12-9 16 10v32H0Z"/>
      <path fill={colors[2]} d="m0 41 11-11 7 8 7-4 9 9 13-3 14-11 8 12v27H0Z"/>
      <path fill={colors[3]} d="m0 50 13-7 13 1 11-5 8 3 8-8 16-2v36H0Z"/>
      {region.id === 'liyue' ? <g fill={colors[3]}><path d={tower} transform="translate(44 42) scale(.86)"/><path d={pine} transform="translate(15 47) scale(.45)"/></g> :
        region.id === 'mondstadt' ? <g fill={colors[3]}><path d="m27 46 3-21 6 1 3 19Z"/><path d="m32 25-10-7 3-4 8 10 7-10 4 3-10 9 10 7-3 3-8-9-7 10-4-3Z"/></g> :
        region.id === 'inazuma' ? <g fill={colors[3]}><path d="M20 20q13 5 31-1l-1 4q-14 5-30 1Zm3 9h26v3H23Zm4-6h4l-1 22h-4Zm15 0h3l2 20h-4Z"/></g> :
        <g fill={colors[3]}><path d="M16 50V36h4l2-6 2 6h4V26l3-8 3 8v10h3v-8l2-4 2 4v8h4l2-5 2 5h5v14Z"/><circle cx="33" cy="15" r="1.6"/><path d="m11 52 6-9 5 9ZM47 52l5-8 6 8Z"/></g>}
      <g stroke={colors[0]} opacity=".6" strokeWidth=".7"><path d="m9 51 17 1m10-5 14-1M19 56l22-2m-9 6 13-2M6 22h12m25 7h13"/></g>
    </g>
  </svg>;
}
