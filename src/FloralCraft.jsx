const range = n => Array.from({ length:n }, (_,i)=>i);

function Dandelion({ x,y,r }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M0 0Q${-r} 64 28 133`} fill="none" stroke="#7a9f80" strokeWidth="1.6"/>
    <g className="seed-head">{range(25).map(i=>{
      const a=i*2.4, l=r*(.5+(i%5)*.12), dx=Math.cos(a)*l, dy=Math.sin(a)*l*.91;
      return <g key={i} transform={`rotate(${Math.atan2(dy,dx)*180/Math.PI})`} fill="none" stroke="#ecf4df" strokeWidth=".72">
        <path d={`M0 0Q${l*.65} 1.8 ${l} 0m-2 0 6-3m-6 3 7-.8m-7 1 6 2.8`} opacity={.5+(i%4)*.12}/>
      </g>;
    })}<circle r="2.4" fill="#b9ba84"/></g>
  </g>;
}

export function Backing({ region, id }) {
  const url = key=>`url(#${id}-${key})`;
  if (region === 'mondstadt') return <g>
    <g fill="none" strokeLinecap="round">{range(10).map(i=><path key={i} d={`M${250+i*6} ${437+(i%4)*4}Q${283-i*2} 365 ${203+i*13} ${215+i%3*15}`} stroke={i%2 ? '#739879' : '#4e7564'} strokeWidth={2.1+i%3}/>)}</g>
    <path d="M267 374Q204 326 161 243l52 24-14-55 78 51 73-63-15 60 50-28q-45 96-96 145Z" fill="#9fba9c" stroke="#dad7a9"/>
    <path d="M268 370q-50-65-75-126 48 30 82 65l54-68q-22 88-44 132Z" fill="#688c79"/>
    <Dandelion x={187} y={120} r={18}/><Dandelion x={355} y={102} r={22}/><Dandelion x={391} y={140} r={12}/>
    <g fill="none" stroke="#a0baa0" strokeWidth="1.4"><path d="M276 337q-82-163-142-174 26-2 45 15m101 150q15-168 101-209-37 29-54 65M285 312q76-125 130-126-33 12-64 44"/></g>
  </g>;
  if (region === 'inazuma') return <g>
    <defs>
      <g id={`${id}-mini`}>{range(5).map(i=><ellipse key={i} cy="-14" rx="11" ry="15" transform={`rotate(${i*72})`} fill="#f4cbdc" stroke="#d98fb0" strokeWidth="1.2"/>)}<circle r="5" fill="#cf6f96"/></g>
      <linearGradient id={`${id}-fan`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#544763"/><stop offset=".55" stopColor="#ac89a0"/><stop offset="1" stopColor="#edc8bd"/></linearGradient>
    </defs>
    <g strokeLinejoin="round"><path d="m280 368-121-123 7-29 20-2 6-23 25 1 10-23 25 5 17-24 22 10 17-18 23 14 20-10 21 19 17-2 21 25-1 27Z" fill={url('fan')} stroke="#e2c5b0"/>
      {[[166,216],[192,191],[227,169],[269,150],[308,142],[351,146],[389,163]].map(([x,y],i)=><g key={x}><path d={`M280 368 ${x} ${y}l${i<3 ? 17:16} 4Z`} fill="#483951" opacity=".31"/><path d={`M280 368 ${x} ${y}`} stroke="#f4d5bb" strokeWidth="1" opacity=".71"/></g>)}
    </g>
    <g strokeLinecap="round">
      <path d="M286 371q-15-69 16-139 12-30 11-55 0-42 15-60 26-37 73-55l27-25-16 29q-46 21-65 48-22 29-19 59 3 32-12 69-26 65-14 126Z" fill="#684d60"/>
      <path d="M312 213q18-42 42-58 35-16 50-19l23-20-13 24q-74 17-102 73ZM327 130l5-37-10-31 3 30-6 42Z" fill="#806477"/>
      <path d="M320 174q0-48 28-75t61-35m-59 93 46-30" fill="none" stroke="#b29595" strokeWidth="1.2"/>
    </g>
    {[[425,47,.18,12],[400,67,.33,18],[378,81,.23,-10],[356,101,.3,0],[332,95,.21,24],[322,68,.23,-20],[429,117,.23,-23],[405,137,.29,21],[374,145,.24,11]].map(([x,y,s,a])=><use key={x} href={`#${id}-mini`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}/>)}
  </g>;
  if (region === 'snezhnaya') return <g>
    <defs><linearGradient id={`${id}-ice`} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#7fb2e3" stopOpacity=".18"/><stop offset=".6" stopColor="#d9efff" stopOpacity=".72"/><stop offset="1" stopColor="#fff" stopOpacity=".95"/></linearGradient></defs>
    {[[-62,1.1],[-32,1.5],[0,1.62],[30,1.5],[60,1.1]].map(([a,s],i)=><use key={i} href={`#${id}-fir`} transform={`translate(283 380) rotate(${a}) scale(${s})`}/>)}
    {[[285,170,0,1],[205,185,-18,.88],[365,178,17,.94],[150,240,-36,.66],[420,236,34,.68]].map(([x,y,a,s],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="m0 0-10-28L0-112l10 84Z" fill={url('ice')} stroke="#fff" strokeOpacity=".65" strokeWidth=".9"/>
      <path d="M0 0v-104m-10 76L0-70m10 42L0-62" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth=".8"/>
      <path d="m-10-28 10 4v-84Z" fill="#fff" opacity=".22"/>
    </g>)}
  </g>;
  return <g>
    <path d="M281 388Q194 320 133 212l44 16 5-59 49 26 30-57 49 51 48-31 15 53 50-8q-24 97-133 189Z" fill={url('tissue')} stroke="#d4bd93"/>
    <path d="m137 217 70 45-22-87 73 70 3-99 44 89 51-71-11 94 71-47-123 176Z" fill={url('fold')} stroke="#b2a583"/>
  </g>;
}

function WindTie({ id }) {
  const skin = d => <><path d={d} fill={`url(#${id}-grain)`} opacity=".5"/><path d={d} fill={`url(#${id}-sheen)`} opacity=".8"/></>;
  const silk = `url(#${id}-silk)`;
  return <g strokeLinejoin="round">
    <defs><linearGradient id={`${id}-silk`} x2=".6" y2="1"><stop stopColor="#eceed3"/><stop offset=".27" stopColor="#c3e1c6"/><stop offset=".55" stopColor="#80b7a8"/><stop offset=".76" stopColor="#517e79"/><stop offset="1" stopColor="#b3cfc2"/></linearGradient></defs>
    <path d="M166 253q49 44 109 64 70-37 109-87-15 78-93 145l-21 5q-71-53-104-127Z" fill={silk} stroke="#d4ddba"/>
    <path d="M166 253q49 44 109 64l-9 37q-62-44-100-101Z" fill="#94b9a0"/>{skin("M166 253q49 44 109 64 70-37 109-87-15 78-93 145l-21 5q-71-53-104-127Z")}
    <path d="M384 230q-40 60-121 97l3 28q91-53 118-125Z" fill={silk} stroke="#e1e5c7"/>
    <g fill="none" stroke="#f6e9be" opacity=".85"><path d="M376 244q-42 58-111 89m104-85q-28 43-85 75m-112-60q36 51 85 78"/><path d="M270 348q55-43 80-79" strokeDasharray="2 4"/></g>
    <g className="silk-streamers" fill={silk} stroke="#d6dfbc" strokeWidth=".9">
      <path d="M277 361c-26 1-49 29-89 19-22-6-45-19-65-7 21-1 31 20 55 25 51 13 74-25 103-27Z"/>
      <path d="M286 363c36 7 40 43 71 46 28 4 55-16 80-6-21-19-49-5-75-12-28-8-46-41-76-34Z"/>
      <path d="M285 364q-19 29-8 75l-11-8-9 6q1-62 20-74Z"/>
    </g>
    <path d="m267 356 28-6 3 16-25 9Z" fill="#4e8277" stroke="#d3d8a8"/>
    <g transform="translate(283 364) rotate(-12)" stroke={`url(#${id}-gold)`} fill="none">
      <path d="M-8-13q4 4 4 9t-4 9q1 5 8 8 8-3 9-9-8-11-2-17-5 2-6 0t-2-6q-3 5-7 6Z" fill="#42675f" strokeWidth="2.2"/><path d="M-5-6Q0-3 6-7M-3-5l1 12m3-12 1 12m2-13v11"/>
    </g>
  </g>;
}

function SakuraTie({ id }) {
  const skin = d => <><path d={d} fill={`url(#${id}-grain)`}/><path d={d} fill={`url(#${id}-sheen)`} opacity=".6"/><path d={d} fill={`url(#${id}-dim)`} opacity=".3"/></>;
  return <g strokeLinejoin="round">
    <defs><pattern id={`${id}-waves`} width="20" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)"><g fill="none" stroke="#ddafb8" opacity=".62" strokeWidth=".75"><path d="M0 10a10 10 0 0 1 20 0M3 10a7 7 0 0 1 14 0M6 10a4 4 0 0 1 8 0"/></g></pattern></defs>
    <path d="m270 361-26 78 26-8 11 14 10-65 8 67 19-12 21 2-39-78Z" fill={`url(#${id}-fold)`} stroke="#c7989f"/>
    <path d="m150 237 75 24 53 41 124-79-30 86-75 66-24 8-59-42Z" fill={`url(#${id}-wrap)`} stroke="#ddbaa7" strokeWidth="1.4"/>{skin("m150 237 75 24 53 41 124-79-30 86-75 66-24 8-59-42Z")}
    <path d="m150 237 75 24 51 61-29-9Z" fill="#caa9ab"/>{skin("m150 237 75 24 51 61-29-9Z")}<path d="m162 246 61 21 31 36Z" fill="#e2c4bd"/>
    <path d="m402 223-42 62-95 68-16-41Z" fill="#c9a8b3" stroke="#e5c1b0"/>{skin("m402 223-42 62-95 68-16-41Z")}<path d="m390 237-36 49-88 62-9-29Z" fill={`url(#${id}-waves)`}/>
    <path d="m162 253 93 74 16 42-53-37Z" fill={`url(#${id}-waves)`}/>
    <path d="m264 352 35-10 10 19-38 14Z" fill="#a66276" stroke="#e7b5a3"/>
    <path d="m268 358 33-11m-31 17 35-13m-33 18 34-13" stroke="#e2ac93" strokeWidth="2.3" strokeDasharray="3 1.7"/>
    <g className="prayer-charm">
      <path d="M286 358q20 9 28 32m-26-32q15 4 24 25" fill="none" stroke="#e4b593" strokeWidth="2.3"/>
      <g transform="translate(314 390) rotate(-16)"><path d="m-10-8 5-6H5l5 6v34l-5-2-5 5-5-5-5 2Z" fill="#f2d8bb" stroke="#c39786"/><path d="M0-11v3M-6-3H6M-6 16H6" stroke="#aa6277"/><path d="m0 0 4 6-4 6-4-6Z" fill="none" stroke="#934c69"/><circle cy="6" r="1.5" fill="#ac7480"/></g>
    </g>
    <g transform="translate(285 359)" fill="#b67288" stroke="#eed0a6">{range(5).map(i=><ellipse key={i} cy="-4.2" rx="3.2" ry="5" transform={`rotate(${i*72})`}/>)}<circle r="2.6" fill="#f4d59e"/></g>
  </g>;
}

function FrostTie({ id }) {
  const skin = d => <><path d={d} fill={`url(#${id}-grain)`}/><path d={d} fill={`url(#${id}-sheen)`} opacity=".7"/><path d={d} fill={`url(#${id}-dim)`} opacity=".25"/></>;
  const silver = `url(#${id}-silver)`;
  return <g strokeLinejoin="round">
    <defs>
      <pattern id={`${id}-flakes`} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><g fill="none" stroke="#eaf6ff" opacity=".75" strokeWidth=".7" strokeLinecap="round">{range(3).map(i=><path key={i} d="M13 5v16M10.5 7.5 13 9.5l2.5-2M10.5 18.5 13 16.5l2.5 2" transform={`rotate(${i*60} 13 13)`}/>)}</g><circle cx="3" cy="3" r=".8" fill="#eaf6ff" opacity=".6"/></pattern>
      <linearGradient id={`${id}-silver`} x2="1" y2="1"><stop stopColor="#8196b3"/><stop offset=".35" stopColor="#f6f9fd"/><stop offset=".7" stopColor="#a5b8d1"/><stop offset="1" stopColor="#e4edf8"/></linearGradient>
    </defs>
    <path d="m270 361-26 78 26-8 11 14 10-65 8 67 19-12 21 2-39-78Z" fill={silver} stroke="#c9d9ea"/>
    <path d="m150 237 75 24 53 41 124-79-30 86-75 66-24 8-59-42Z" fill={`url(#${id}-wrap)`} stroke="#d3e6f6" strokeWidth="1.4"/>{skin("m150 237 75 24 53 41 124-79-30 86-75 66-24 8-59-42Z")}
    <path d="m150 237 75 24 51 61-29-9Z" fill="#a9c6e3"/>{skin("m150 237 75 24 51 61-29-9Z")}<path d="m162 246 61 21 31 36Z" fill="#cfe4f7"/>
    <path d="m402 223-42 62-95 68-16-41Z" fill="#b9d2ec" stroke="#e1f0fc"/>{skin("m402 223-42 62-95 68-16-41Z")}<path d="m390 237-36 49-88 62-9-29Z" fill={`url(#${id}-flakes)`}/>
    <path d="m162 253 93 74 16 42-53-37Z" fill={`url(#${id}-flakes)`}/>
    <path d="m264 352 35-10 10 19-38 14Z" fill={silver} stroke="#e8f3fc"/>
    <path d="m268 358 33-11m-31 17 35-13m-33 18 34-13" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeDasharray="3 1.7"/>
    <g className="prayer-charm">
      <path d="M286 358q20 9 28 32m-26-32q15 4 24 25" fill="none" stroke={silver} strokeWidth="2.3"/>
      <g transform="translate(314 392) rotate(-14)"><path d="M0-19 15-10v20L0 19-15 10v-20Z" fill={silver} stroke="#dfeaf6" strokeWidth="1.2"/><path d="M0-12 9-7v14L0 12-9 7v-14Z" fill="#8fb9e0" opacity=".85"/><g fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round">{range(3).map(i=><path key={i} d="M0-8V8" transform={`rotate(${i*60})`}/>)}</g></g>
    </g>
    <g transform="translate(285 359)" fill="#dfeaf6" stroke="#8fa6c4" strokeWidth=".8">{range(6).map(i=><path key={i} d="M0 0l-2.6-8h5.2Z" transform={`rotate(${i*60})`}/>)}<circle r="2.6" fill="#8fb9e0" stroke="#fff"/></g>
  </g>;
}

export function Finish({ region, id }) {
  return region==='mondstadt' ? <WindTie id={id}/> : region==='snezhnaya' ? <FrostTie id={id}/> : <SakuraTie id={id}/>;
}
