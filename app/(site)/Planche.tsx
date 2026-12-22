/** Planches décoratives du site. Aucun chiffre, aucune mesure simulée. */
type Sujet = 'diagnostic'|'metier'|'livre'|'calcul'|'contact'|'dossier'|'prive'|'edition'|'attestation'|'reseau'|'outils';
const blue = '#2450d6';
const purple = '#633cdf';
function Point({x,y,delay=0}:{x:number;y:number;delay?:number}){
  return <g transform={`translate(${x} ${y})`}>
    <circle className="pl-echo" style={{animationDelay:-delay+'s'}} r="20" fill="#648fff" fillOpacity=".2"/>
    <circle r="11" fill="white" stroke={blue} strokeWidth="1.5"/>
    <circle r="5.5" fill="url(#pl-accent)"/>
  </g>;
}
function Objet({sujet}:{sujet:Sujet}){
  const line='url(#pl-accent)', glass='url(#pl-glass)';
  switch(sujet){
    case 'diagnostic':return <>
      {Array.from({length:6},(_,i)=><g key={i} transform={`translate(64 ${55+i*40})`}>
        <rect width="255" height="27" rx="8" fill={glass} stroke="#9cb1e9"/>
        <circle cx="16" cy="13.5" r="4" fill={i===2?purple:'#7996ee'}/>
        <path d="M32 13H118M191 13H232" stroke="#9db3f3" strokeWidth="4"/>
      </g>)}
      <g className="pl-drift">
        <path d="M273 196l76 73" stroke={line} strokeWidth="22"/><path d="M275 193l72 70" stroke="#b3d5ff" strokeWidth="4"/>
        <circle cx="215" cy="137" r="88" fill={line}/><circle cx="215" cy="137" r="79" fill={glass} stroke="white" strokeWidth="3"/>
        <circle cx="215" cy="137" r="64" stroke="#7ea2ed" strokeDasharray="1 6" strokeWidth="5"/>
        <path d="M178 140l25 23 48-52" stroke={line} strokeWidth="10"/>
      </g>
    </>;
    case 'metier':case 'reseau':return <>
      {Array.from({length:5},(_,i)=><path key={i} d={`M34 ${139+6*i}H120C197 ${139+6*i} 184 ${41+6*i} 260 ${41+6*i}H352M120 ${139+6*i}C197 ${139+6*i} 184 ${237+6*i} 260 ${237+6*i}H352`} stroke={line} strokeOpacity={i===2?1:.32} strokeWidth={i===2?3:1}/>)}
      <path d="M38 151H355" stroke={line} strokeWidth="2" strokeDasharray="3 7"/>
      <Point x={68} y={151}/><Point x={151} y={151} delay={1}/>
      {[53,151,249].map((y,i)=><g key={y} transform={`translate(${i===1?334:298} ${y})`}>
        <rect x="-32" y="-32" width="64" height="64" rx="18" stroke={line} fill={glass} strokeWidth="1.5"/>
        {sujet==='metier'?<path d={['M-13 12L12 -13H-8M12 -13V7','M-15 0H15M3 -12L15 0 3 12','M-12 -12L12 12M-8 12H12V-8'][i]} stroke={line} strokeWidth="3.5"/>:<><circle cy="-7" r="7" stroke={blue} strokeWidth="2"/><path d="M-14 14Q0 -7 14 14" stroke={blue} strokeWidth="2"/></>}
      </g>)}
    </>;
    case 'livre':return <>
      <path d="M45 87L209 139 375 87V228L209 279 45 228Z" fill={line}/>
      {[18,11,4,0].map((shift,i)=><g key={shift} transform={`translate(0 ${shift})`} stroke={blue} strokeWidth="1.35" fill={glass}>
        <path d="M210 114Q151 54 57 53V203Q145 197 210 252Z"/>
        <path d="M210 114Q269 54 363 53V203Q275 197 210 252Z"/>
      </g>)}
      <path d="M210 250Q263 179 325 157V19Q255 45 210 114Z" fill={glass} stroke={blue} strokeWidth="1.5"/>
      {[0,1,2,3].map(n=><path key={n} d={`M85 ${92+n*20}q48 3 92 32`} stroke="#7e9eed" strokeWidth="4"/>)}
      <path d="M241 155L260 132 282 134 306 88" stroke={line} strokeWidth="3"/>
      <Point x={306} y={88}/><path d="M114 203V255L129 244 145 265V211Z" fill={line}/>
    </>;
    case 'calcul':case 'outils':return <>
      <g transform="translate(48 46) skewY(-6)">
        <rect x="6" y="12" width="319" height="222" rx="26" fill={line}/>
        <rect width="319" height="222" rx="26" fill={glass} stroke={blue} strokeWidth="1.6"/>
        {[0,1,2,3].map(n=><g key={n} transform={`translate(0 ${44+45*n})`}>
          <path d="M28 0H289" stroke="#9db8ec" strokeWidth="3"/>
          {Array.from({length:9},(_,j)=><path key={j} d={`M${30+j*32} -13v4`} stroke="#9db8ec"/>)}
          <g className="pl-slide" style={{animationDelay:-n*1.6+'s'}}>
            {sujet==='calcul'?Array.from({length:[3,5,2,4][n]},(_,j)=><rect key={j} x={[58,135,182,89][n]+j*22} y="-16" width="18" height="32" rx="8" fill={n%2?purple:blue} stroke="white"/>):<Point x={[56,178,99,214][n]} y={0}/>}
          </g>
        </g>)}
      </g>
    </>;
    case 'contact':return <>
      <path d="M26 256C170 296 202 174 106 192S119 308 237 190" stroke={blue} strokeWidth="2" strokeDasharray="3 7"/>
      <g className="pl-drift" stroke={blue} strokeWidth="1.6">
        <path d="M34 132L377 38 173 258 152 174Z" fill={line}/>
        <path d="M34 132L377 38 152 174Z" fill={glass}/>
        <path d="M173 258L202 193 377 38Z" fill="#2440b3"/>
        <path d="M176 177L377 38 297 241Z" fill={glass}/>
      </g>
    </>;
    case 'attestation':return <>
      <path d="M148 180L90 279 142 267 162 297 210 203 255 297 276 267 329 279 270 172" fill={line}/>
      {Array.from({length:18},(_,i)=><ellipse key={i} cx="210" cy="130" rx="109" ry="78" transform={`rotate(${i*10} 210 130)`} stroke={line} strokeOpacity=".65"/>)}
      <circle cx="210" cy="130" r="78" fill={glass} stroke={blue}/><path d="M171 134L201 161 250 102" stroke={line} strokeWidth="11"/>
    </>;
    case 'prive':return <>
      <path d="M144 151V98C144 10 276 10 276 98V151" stroke={line} strokeWidth="21"/>
      <rect x="97" y="118" width="226" height="148" rx="29" fill={line}/>
      <rect x="97" y="108" width="226" height="148" rx="29" fill={glass} stroke={blue} strokeWidth="1.5"/>
      <circle cx="210" cy="177" r="43" stroke={blue} strokeDasharray="1 6" strokeWidth="3"/>
      <path d="M201 180A16 16 0 1 1 219 180L223 202H197Z" fill={line}/>
    </>;
    default:return <>
      {[2,1,0].map(n=><g key={n} transform={`translate(${-n*21} ${n*16}) rotate(-8 210 150)`}>
        <rect x="108" y="34" width="246" height="204" rx="16" fill={n===2?line:glass} stroke={blue} strokeWidth="1.5"/>
        <path d="M137 67H321M137 82H241" stroke={line} strokeWidth="6"/>
        <rect x="137" y="108" width="85" height="94" rx="5" fill={line}/>
        <path d="M150 177L170 154 182 164 203 134" stroke="white" strokeWidth="3"/>
        {[0,1,2,3,4,5].map(i=><path key={i} d={`M241 ${111+i*17}h${i===5?46:79}`} stroke="#7998df" strokeWidth="4"/>)}
      </g>)}
      {sujet==='dossier'&&<path d="M268 19V106L284 91 302 106V19Z" fill={line}/>}
    </>;
  }
}

export function Planche({sujet}:{sujet:Sujet}){
  return <svg className="pl-figure" data-sujet={sujet} viewBox="0 0 420 310" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="pl-accent" x2="1" y2=".5"><stop stopColor="#0d83d8"/><stop offset=".54" stopColor={blue}/><stop offset="1" stopColor={purple}/></linearGradient>
      <linearGradient id="pl-glass" x2=".95" y2=".6"><stop stopColor="#fff"/><stop offset=".59" stopColor="#eef6ff"/><stop offset="1" stopColor="#c9d6ff"/></linearGradient>
      <pattern id="pl-paper" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.1" fill="#5478ca" opacity=".36"/></pattern>
    </defs>
    <rect x="10" y="10" width="399" height="289" fill="url(#pl-paper)"/>
    <path d="M22 39V20H41M379 20H398V39M22 271V290H41M379 290H398V271" stroke="#6684ce" opacity=".7"/>
    <Objet sujet={sujet}/>
  </svg>;
}
