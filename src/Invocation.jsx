const range = n=>Array.from({length:n},(_,i)=>i);

const skies = {
  liyue: ['#f8cf83','#de9860','#a66544',309,161],
  mondstadt: ['#d9efd9','#91cec7','#477f81',307,155],
  inazuma: ['#f4ccd5','#ce8fba','#865c8c',250,158],
  snezhnaya: ['#e9f6ff','#8fbae3','#3f5f93',300,150],
};

export function MoonScreen({ region, id }) {
  const [light,mid,deep,cx,cy]=skies[region], p=n=>`${id}-${n}`;
  return <g className="moon-screen">
    <defs>
      <radialGradient id={p('aureole')}><stop stopColor={mid} stopOpacity=".44"/><stop offset=".57" stopColor={deep} stopOpacity=".26"/><stop offset="1" stopColor={deep} stopOpacity="0"/></radialGradient>
      <linearGradient id={p('disc')} x1=".15" y1="0" x2=".85" y2="1"><stop stopColor={light} stopOpacity=".76"/><stop offset=".48" stopColor={mid} stopOpacity=".42"/><stop offset="1" stopColor={deep} stopOpacity=".09"/></linearGradient>
      <clipPath id={p('moon-clip')}><circle cx={cx} cy={cy} r="105"/></clipPath>
    </defs>
    <ellipse cx="280" cy="231" rx="233" ry="219" fill={`url(#${p('aureole')})`}/>
    <circle cx={cx} cy={cy} r="110" fill="none" stroke={light} opacity=".25" strokeWidth=".7" strokeDasharray="89 7 2 4"/>
    <circle cx={cx} cy={cy} r="105" fill={`url(#${p('disc')})`} stroke={light} strokeOpacity=".44" strokeWidth=".75"/>
    <g clipPath={`url(#${p('moon-clip')})`}>
      <g transform={`translate(${cx-105} ${cy-105})`} opacity=".53" fill={deep}>
        {region==='liyue' ? <><path d="m0 148 34-40 9 4 15-19 9-38 6-2 8 17 2 28 21 22 14-7 12 9 10-12 7-36 8 1 4 25 10 8 8 23 33-22v101H0Z"/><path d="m0 159 41-27 18 3 18-23 10-4 8 19 18 6 17 20 21-3 19-22 12 6 29-37v114H0Z" fill="#574f49"/></> :
          region==='mondstadt' ? <><path d="M-6 145q35-28 70-15 44 13 67-9 33-29 83-4v93H0Z"/><g transform="translate(147 120)" fill="#487875"><path d="m-8 5 4-29h6L7 5Z"/><path d="m-2-23-13-11 3-4 12 14 10-13 4 3-13 12 13 10-3 4-12-13-9 13-4-3Z"/></g></> :
          region==='snezhnaya' ? <><path d="M-4 150 30 96l16 18 26-52 22 40 16-14 32 48 30-30 36 40v37H-4Z"/><path d="M0 160 40 124l22 14 30-34 24 30 28-14 36 32 28-22 22 20v26H0Z" fill="#5b7ba8"/><g fill="#27395f"><path d="M92 130h26v-24l5-10 4 10v-6l5 8v22h20v-22l5-14 5 14v22h10v28H92Z"/><circle cx="123" cy="86" r="2.6"/><circle cx="150" cy="78" r="2.2"/></g></> :
          <><path d="M0 133q28-5 48-27 18-14 43-11 29 2 50 18 32 21 70-4v101H0Z"/><path d="M35 82q18 5 36-1l-1 4q-17 5-34 1Zm4 10h28v3H39Zm5-8h3l-1 25h-4Zm15 0h3l2 22h-4Z" fill="#654b69"/></>}
        <g fill="none" stroke={light} strokeWidth=".8"><path d="M-8 47h55q7 0 6-3 0-3-7-3H29q-9 0-7-3 0-3 9-3h37m69 28h50q5 0 5 2t-5 2h-12q-6 0-6 3 1 2 7 2h42M5 119h28m21-2h27m61-29h60"/></g>
      </g>
    </g>
  </g>;
}

function LanternArt({ id }) {
  return <g>
    <circle r="31" fill={`url(#${id}-lantern-glow)`}/>
    <path d="m-9-13 8-4 11 4 3 11-6 13-10 2-6-14Z" fill={`url(#${id}-lantern-paper)`} stroke="#ebba7c" strokeWidth="1"/>
    <path d="m-9-13 8 3 11-3m-11 3 2 20m3-22 1 21M-6 9l6 3 8-2" fill="none" stroke="#a97551" strokeWidth=".8"/>
    <path d="m-4 11 5 1 6-2-1 3-5 2-5-2Z" fill="#e9bd7b"/><path d="M1 14v5" stroke="#d2a36b" strokeWidth="1"/>
  </g>;
}
function Geo({ id }) {
  return <g>
    <defs>
      <linearGradient id={`${id}-lantern-paper`} x1="0" y1=".1" x2=".6" y2="1"><stop stopColor="#bc7860"/><stop offset=".45" stopColor="#f3bb77"/><stop offset=".83" stopColor="#fff0b1"/><stop offset="1" stopColor="#cc9657"/></linearGradient>
      <radialGradient id={`${id}-lantern-glow`}><stop stopColor="#ffcc70" stopOpacity=".6"/><stop offset="1" stopColor="#f2a454" stopOpacity="0"/></radialGradient>
    </defs>
    <g fill="none" stroke="#f7ce89" strokeWidth="1.7">
      <path className="spell-trace" pathLength="1" d="m279 18 191 194-71 74-14-14 57-60L279 47 115 213l58 57-14 15-72-73Z"/>
      <path className="spell-trace second-stroke" pathLength="1" d="m88 216 192 189 189-192m-71-42 40 42-41 41-14-14 26-27-23-24"/>
    </g>
  </g>;
}

function Seed() {
  return <g fill="none" stroke="#edfae1" strokeWidth="1.1" strokeLinecap="round">
    <path d="M0 0q1 9-6 16m6-16-7-1m7 1-7-4m7 4-4-7m4 7V-8m0 8 4-7M0 0l8-4m-8 4h8"/>
    <ellipse cx="-6.5" cy="16.5" rx="1.2" ry="2.2" transform="rotate(23 -6.5 16.5)" fill="#e0c88c" stroke="none"/>
  </g>;
}

function Snowflake() {
  const arm = <path d="M0 0V-11M0-4l-3-3M0-4l3-3M0-8l-2.6-2.6M0-8l2.6-2.6" />;
  return <g fill="none" stroke="#e9f6ff" strokeWidth="1.1" strokeLinecap="round">
    {range(6).map(i => <g key={i} transform={`rotate(${i * 60})`}>{arm}</g>)}
    <circle r="1.4" fill="#e9f6ff" stroke="none"/>
  </g>;
}

function Frost() {
  return <g>
    <g fill="none" stroke="#d6efff" strokeWidth="1.5" strokeLinejoin="round">
      <path className="spell-trace" pathLength="1" d="M280 34 449 132.5v197L280 428 111 329.5v-197Z"/>
      <path className="spell-trace second-stroke" pathLength="1" d="M280 34v394M111 132.5l338 197M449 132.5l-338 197"/>
      <path className="spell-trace second-stroke" pathLength="1" opacity=".55" d="M280 86 404 158v146L280 376 156 304V158Z"/>
    </g>
    <g fill="#e9f6ff">{[[280,34],[449,132.5],[449,329.5],[280,428],[111,329.5],[111,132.5]].map(([x,y],i)=><path key={i} d="m0-7 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" transform={`translate(${x} ${y})`}/>)}</g>
  </g>;
}

function Wind() {
  return <g>
    <g fill="none" strokeLinecap="round">
      <path className="spell-trace" pathLength="1" stroke="#c2f7e3" strokeWidth="2.5" d="M63 302c58 60 304 27 375-79 46-75-35-86-67-55-13 13 1 21 12 12"/>
      <path className="spell-trace second-stroke" pathLength="1" stroke="#98d5c7" strokeWidth="1.2" d="M69 313c105 38 310-33 375-128 43-72-3-123-63-106M78 250c-18-29 5-69 50-83"/>
      <path stroke="#a6daca" opacity=".4" strokeWidth=".9" d="M75 310c46 24 156 12 229-17m65-40c59-37 83-79 77-108m-17-35c-10-9-30-11-42-7"/>
    </g>
  </g>;
}

function Electro() {
  return <g>
    <g fill="none" strokeLinecap="round" strokeLinejoin="bevel">
      <path className="storm-stroke" pathLength="1" stroke="#a977ff" strokeWidth="9" opacity=".28" d="m419 34-36 46 9 2-38 39 10-25-11 3 23-29-9 3Z"/>
      <path className="storm-stroke" pathLength="1" stroke="#f0c9ff" strokeWidth="2.7" d="m419 34-36 46 9 2-38 39 10-25-11 3 23-29-9 3Z"/>
      <path className="storm-stroke fork" pathLength="1" stroke="#d2b5ff" strokeWidth="1.55" d="m382 79 33 5 11-13 22 5m-85 33-31 6-17 21M144 230l-43 42 16-4-28 38 42-41-10 2 23-37Z"/>
    </g>
  </g>;
}


const pct = (v, o, d) => `${((v - o) / d * 100).toFixed(3)}%`;
const FLOATERS = {
  liyue: { kind: 'lantern', half: 34, list: [[123,127,.95],[447,149,1.07],[397,66,.56],[105,274,.54],[454,290,.49]], lag: 145, phase: 1.9 },
  mondstadt: { kind: 'seed', half: 22, list: [[101,238,.78],[127,154,.85],[411,84,.85],[443,140,.67],[455,216,1.1],[381,327,.64]], lag: 110, phase: 1.4 },
  snezhnaya: { kind: 'snow', half: 14, list: [[115,110,.9],[236,38,.7],[352,52,.85],[430,96,.7],[470,190,.9],[86,200,.75],[100,320,.8],[390,380,.7],[60,140,.5],[480,250,.5]], lag: 80, phase: .8 },
  inazuma: { kind: 'petal', half: 15, list: [[119,136,.94],[156,88,.65],[102,222,.62],[143,300,.9],[395,108,.7],[444,187,.91],[427,271,.66],[358,341,.58]], lag: 90, phase: .95 },
};

export function Floaters({ region, id }) {
  const { kind, half, list, lag, phase } = FLOATERS[region];
  return <div className="floaters" aria-hidden="true">{list.map(([x, y, s], i) => {
    const h = half * s;
    return <svg key={i} className={`floater floater-${kind}`} viewBox={`${-half} ${-half} ${half * 2} ${half * 2}`} style={{ left: pct(x - h, 41, 478), top: pct(y - h, 7, 453), width: pct(h * 2 + 41, 41, 478), height: pct(h * 2 + 7, 7, 453), '--lag': `${i * lag}ms`, '--phase': `${-i * phase}s` }}>
      {kind === 'lantern' ? <LanternArt id={id}/> : <g transform={`rotate(${kind === 'seed' ? i * 28 - 32 : kind === 'snow' ? i * 17 : i * 59})`}>{kind === 'seed' ? <Seed/> : kind === 'snow' ? <Snowflake/> : <Sakura i={i}/>}</g>}
    </svg>;
  })}</div>;
}

function Sakura({ i }) {
  return <g>
    <path d="M-1 8q-8-4-7-11 0-5 4-9l2 3 4-4q7 6 5 12-1 5-8 9Z" fill={i%2 ? '#eac1d0' : '#db99b6'}/><path d="M-1 7q0-7 4-15" stroke="#b7799b" fill="none" strokeWidth=".8"/>
  </g>;
}
export function Invocation({ region,id }) {
  return region==='liyue' ? <Geo id={id}/> : region==='mondstadt' ? <Wind/> : region==='snezhnaya' ? <Frost/> : <Electro/>;
}

export function Flourish({ region }) {
  const hue = skies[region][0];
  const lines = {
    liyue:'M104 298l32-32 151 117 151-148 14 14',
    mondstadt:'M84 282c-37 67 190 91 305 8 94-68 84-135 41-118',
    snezhnaya:'M96 352q120-40 214-130 70-66 160-110-70 70-110 150-60 100-264 90',
    inazuma:'M100 348q114-18 255-187 42-48 103-82-64 49-91 93-116 134-225 168',
  };
  return <g pointerEvents="none">
    <path className="finish-stroke" d={lines[region]} fill="none" pathLength="1" stroke={hue} strokeWidth={region==='inazuma'?2.1:1.5}/>
    {range(11).map(i=>{
      const a=i*2.4, rx=60+i%4*26, ry=54+i%5*17;
      return <g key={i} transform={`translate(${280+Math.cos(a)*rx} ${212+Math.sin(a)*ry})`}>
        <g className="bloom-spark" style={{'--dx':`${Math.cos(a)*42}px`,'--dy':`${Math.sin(a)*26-17}px`,'--lag':`${800+i%6*80}ms`}}>
          <path d="m0-4 1.1 3L4 0 1 1 0 4-1 1-4 0l3-1Z" fill={hue}/>
        </g>
      </g>;
    })}
  </g>;
}
