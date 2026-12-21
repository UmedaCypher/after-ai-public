'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Illustration vivante de l'Observatoire : un baromètre sectoriel qui se recalcule. Valeurs d'exemple, pas des mesures. */
const sets = [
  { title: 'Exposition des tâches à l’IA', unit: 'par famille de métiers', rows: [['Administratif', 0.82], ['Finance et gestion', 0.71], ['Relation client', 0.64], ['Commerce', 0.46], ['Santé et soin', 0.22], ['Bâtiment', 0.12]] },
  { title: 'Adoption de l’IA dans les PME', unit: 'par secteur', rows: [['Services aux entreprises', 0.68], ['Commerce', 0.49], ['Industrie', 0.41], ['Bâtiment', 0.24], ['Hôtellerie', 0.21], ['Transport', 0.18]] },
  { title: 'Compétences en hausse', unit: 'dans les offres d’emploi', rows: [['Usage des outils IA', 0.88], ['Analyse de données', 0.66], ['Relation et conseil', 0.58], ['Gestion de projet', 0.47], ['Rédaction', 0.31], ['Saisie', 0.14]] },
] as const;

const pins = [[105,104],[320,43],[530,151]];
export function Atlas({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [index, select] = useState(0);
  const [open, show] = useState(false);
  const [auto, play] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, hold] = useState(false);

  useEffect(() => {
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion=()=>play(!mq.matches);
    motion();
    mq.addEventListener('change',motion);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.15});
    observer.observe(root.current!);
    return ()=>{observer.disconnect();mq.removeEventListener('change',motion)};
  },[]);
  useEffect(()=>{
    if(!auto || !visible || hover) return;
    const timer=window.setTimeout(()=>{
      if(open) select(i=>(i+1)%sets.length);
      show(!open);
    },open?5400:1450);
    return ()=>window.clearTimeout(timer);
  },[auto,visible,hover,open,index]);

  function close(){
    show(false);hold(false);play(false);
    root.current?.querySelectorAll<HTMLButtonElement>('.obs-pin')[index]?.focus({preventScroll:true});
  }
  return <div className="obs-atlas" ref={root} onKeyDown={e=>{if(e.key==='Escape' && open) close()}}>
    <div className="obs-map">
      {children}
      {pins.map(([x,y],i)=><button type="button" className="obs-pin" key={i}
        style={{left:x/640*100+'%',top:y/490*100+'%'}}
        aria-label={sets[i].title} aria-expanded={open && index===i}
        data-current={i===index && (auto || open)}
        onClick={()=>{
          if(open && i===index && !auto) {close();return}
          play(false);select(i);show(true);hold(false);
        }} />)}
      <button type="button" className="obs-control" aria-label={auto?'Mettre en pause':'Lecture automatique'}
        onClick={()=>{hold(false);play(!auto)}}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          <path d={auto?'M3 2h3v12H3zM10 2h3v12h-3z':'M4 2L14 8 4 14Z'}/>
        </svg>
      </button>
    </div>
    {sets.map((s,i)=><div className="obs-pop" key={s.title} data-panel={i}
      aria-hidden={!open || index!==i} onPointerMove={e=>{if(e.pointerType==='mouse') hold(true)}} onMouseLeave={()=>hold(false)}>
      <div className="obs-cap">Baromètre <span>exemple</span>
        <button type="button" aria-label="Fermer le baromètre" tabIndex={open && index===i?0:-1}
          onFocus={()=>play(false)} onClick={close}>
          <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 2L12 12M2 12L12 2"/></svg>
        </button>
      </div>
      <p className="obs-subject">{s.title}</p>
      <p>{s.unit}</p>
      <ul>{s.rows.map(([label,value],n)=><li key={label}>
        <span>{label}</span><b><i style={{width:value*100+'%',transitionDelay:open && index===i?n*55+'ms':'0ms'}}/></b>
      </li>)}</ul>
      <div className="obs-source">{sets.map((_,j)=><i key={j} data-lit={j===i}/>)}<span>Données illustratives</span></div>
    </div>)}
  </div>
}
