import { useState, useRef, useEffect } from 'react';

// Coordenadas de referencia, no límites de concesiones.
const puntos = {
  "TMT (Toro-Malambo-Tambo)": {lat:-29.19493,lon:-69.68928,fuente:"https://energyia.ar/energydata/proyectos/toro-malambo-tambo-san-juan-cobre"},
  "Amarillo II, Los Despoblados y Zaat": {lat:-29.2853949561,lon:-69.9853501587,fuente:"https://web.sanjuan.gob.ar/ipeem/wp-content/uploads/sites/13/2021/10/Presentacion-IPEEM-Tierra-Minera-Septiembre-2021-v2.pdf#page=8"},
  "Los Despoblados y Zaat": {lat:-29.4225306298,lon:-69.8568156123,fuente:"https://web.sanjuan.gob.ar/ipeem/wp-content/uploads/sites/13/2021/10/Presentacion-IPEEM-Tierra-Minera-Septiembre-2021-v2.pdf#page=8"},
  "Luna Huasi": {"lat":-28.41944,"lon":-69.62305,"fuente":"https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp25907.html"},
  "Chita": {"lat":-30.548957,"lon":-69.52001,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4555/Actualizaci%C3%B3n%20geol%C3%B3gica%20y%20econ%C3%B3mica%20de%20recursos%20minerales%20de%20Argentina.%20ORO.pdf?isAllowed=y&sequence=1#page=19"},
  "Sayanca": {"lat":-30.1575016,"lon":-69.7244835,"fuente":"https://web.sanjuan.gob.ar/ipeem/?page_id=502"},
  "San Francisco": {"lat":-30.83333,"lon":-69.59444,"fuente":"https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp3193.html"},
  "Casposo": {"lat":-31.20805,"lon":-69.635,"fuente":"https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp11336.html"},
  "Pachón": {"lat":-31.755,"lon":-70.43,"fuente":"https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp3206.html"},
  "Del Carmen": {"lat":-30.009444444444444,"lon":-69.915,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4556/Base%20de%20datos%20de%20yacimientos%20de%20la%20Rep%C3%BAblica%20Argentina.%20Informe%20anual%202024.pdf?isAllowed=y&sequence=1#page=15"},
  "Jagüelito": {"lat":-29.7625,"lon":-69.60027777777778,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4556/Base%20de%20datos%20de%20yacimientos%20de%20la%20Rep%C3%BAblica%20Argentina.%20Informe%20anual%202024.pdf?isAllowed=y&sequence=1#page=15"},
  "La Ortiga": {"lat":-29.25111111111111,"lon":-69.85749999999999,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4556/Base%20de%20datos%20de%20yacimientos%20de%20la%20Rep%C3%BAblica%20Argentina.%20Informe%20anual%202024.pdf?isAllowed=y&sequence=1#page=15"},
  "Hualilán": {"lat":-30.736092,"lon":-68.953924,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4555/Actualizaci%C3%B3n%20geol%C3%B3gica%20y%20econ%C3%B3mica%20de%20recursos%20minerales%20de%20Argentina.%20ORO.pdf?isAllowed=y&sequence=1#page=19"},
  "Gualcamayo": {"lat":-29.718161,"lon":-68.637023,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4555/Actualizaci%C3%B3n%20geol%C3%B3gica%20y%20econ%C3%B3mica%20de%20recursos%20minerales%20de%20Argentina.%20ORO.pdf?isAllowed=y&sequence=1#page=19"},
  "Vicuña (Josemaría + Filo del Sol)": {"lat":-28.434585,"lon":-69.55194,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4555/Actualizaci%C3%B3n%20geol%C3%B3gica%20y%20econ%C3%B3mica%20de%20recursos%20minerales%20de%20Argentina.%20ORO.pdf?isAllowed=y&sequence=1#page=19"},
  "Pascua-Lama": {"lat":-29.325,"lon":-70.00278,"fuente":"https://repositorio.segemar.gov.ar/bitstream/handle/308849217/4555/Actualizaci%C3%B3n%20geol%C3%B3gica%20y%20econ%C3%B3mica%20de%20recursos%20minerales%20de%20Argentina.%20ORO.pdf?isAllowed=y&sequence=1#page=19"},
  "Altar": {"lat":-31.47333,"lon":-70.5175,"fuente":"https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp24533.html"},
  Veladero: {lat:-29.36833, lon:-69.95222, fuente:'https://sigam.segemar.gov.ar/segedoc/res/img/sigam_yacimientos/dp339.html'},
  'Los Azules': {lat:-(31+6/60+25/3600), lon:-(70+13/60+25/3600), fuente:'https://s21.q4cdn.com/390685383/files/technical_reports/los_azules/McEwen_NI43-101_TR_Los_Azules_Nov_2025.pdf#page=54'}
};
const colores = {'Operación':'#15803d','Suspendido':'#b91c1c','Construcción / preparación':'#1d4ed8','Exploración':'#a16207','Concesión':'#7e22ce','Estudios / evaluación':'#475569'};
const merc = lat => Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));
const tile = (lat,lon,z) => [(lon+180)/360*2**z,(1-merc(lat)/Math.PI)/2*2**z];
export default function AtlasMapa({proyectos, etapaDe}) {
  const [zoom,setZoom]=useState(6);
  const mapRef=useRef(null);
  useEffect(()=>{
    const el=mapRef.current;
    if(!el)return;
    let baseline=0;
    const distance=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    const start=e=>{if(e.touches.length===2){baseline=distance(e);if(e.cancelable)e.preventDefault();}};
    const move=e=>{if(e.touches.length!==2)return;if(e.cancelable)e.preventDefault();const d=distance(e);if(!baseline){baseline=d;return;}if(d>baseline*1.35){setZoom(z=>Math.min(13,z+1));baseline=d;}else if(d<baseline/1.35){setZoom(z=>Math.max(5,z-1));baseline=d;}};
    const end=()=>{baseline=0;};
    el.addEventListener('touchstart',start,{passive:false});
    el.addEventListener('touchmove',move,{passive:false});
    el.addEventListener('touchend',end);
    el.addEventListener('touchcancel',end);
    return ()=>{el.removeEventListener('touchstart',start);el.removeEventListener('touchmove',move);el.removeEventListener('touchend',end);el.removeEventListener('touchcancel',end);};
  },[]);
  const [centro,setCentro]=useState([-30.2,-69.0]);
  const [seleccion,setSeleccion]=useState('');
  const [cx,cy]=tile(centro[0],centro[1],zoom);
  const x0=Math.floor(cx)-2,y0=Math.floor(cy)-2;
  const tiles=Array.from({length:25},(_,i)=>[x0+i%5,y0+Math.floor(i/5)]);
  const ubicados=proyectos.filter(p=>puntos[p.nombre]);
  const activo=ubicados.find(p=>p.nombre===seleccion);
  const elegir=(nombre)=>{setSeleccion(nombre);setCentro([puntos[nombre].lat,puntos[nombre].lon]);setZoom(10);};
  const todos=()=>{setSeleccion('');setZoom(6);setCentro([-30.2,-69.0]);};
  const mover=(dy,dx)=>setCentro(([lat,lon])=>[Math.max(-60,Math.min(0,lat+dy*2**(6-zoom))),Math.max(-100,Math.min(-40,lon+dx*2**(6-zoom)))]);
  return <section aria-label="Mapa geográfico de proyectos" className="mb-6 rounded-2xl border border-blue-100 dark:border-blue-900 bg-white dark:bg-gray-800 p-4">
    <h2 className="text-xl font-bold mb-2">Mapa de proyectos</h2>
    <p className="text-sm mb-3">{ubicados.length} de {proyectos.length} registros visibles con ubicaciones de referencia. Cobertura parcial; coordenadas históricas en revisión. Los demás registros se describen debajo del mapa.</p>
    <div className="flex flex-wrap gap-2 mb-3">
      {[['Norte',()=>mover(1,0)],['Sur',()=>mover(-1,0)],['Oeste',()=>mover(0,-1)],['Este',()=>mover(0,1)],['Ver todos los proyectos',todos]].map(([label,fn])=><button key={label} type="button" onClick={fn} className="border rounded px-3 py-2 text-sm">{label}</button>)}
    </div>
    <div ref={mapRef} className="relative overflow-hidden rounded-xl bg-slate-200" style={{height:420,touchAction:"pan-y"}}>
      <div className="absolute" style={{left:'50%',top:'50%',width:0,height:0}}>
        {tiles.filter(([x,y])=>x>=0&&y>=0&&x<2**zoom&&y<2**zoom).map(([x,y])=><img key={zoom+'/'+x+'/'+y} alt="" draggable={false} src={'https://tile.openstreetmap.org/'+zoom+'/'+x+'/'+y+'.png'} style={{position:'absolute',left:(x-cx)*256,top:(y-cy)*256,width:256,height:256,maxWidth:'none'}} />)}
        {(activo?[activo]:ubicados).map(p=>{const q=puntos[p.nombre];const [x,y]=tile(q.lat,q.lon,zoom);return <button key={p.nombre} type="button" title={p.nombre} aria-label={p.nombre} onClick={()=>elegir(p.nombre)} style={{position:'absolute',left:(x-cx)*256,top:(y-cy)*256,transform:'translate(-50%,-50%)',background:colores[etapaDe(p)]||'#475569',width:activo?24:12,height:activo?24:12,border:activo?'3px solid white':'2px solid white',borderRadius:'50%',boxShadow:'0 1px 5px #333',zIndex:2}}>{activo&&<span style={{position:'absolute',left:'50%',transform:'translateX(-50%)',bottom:28,maxWidth:220,textAlign:'center',background:'white',color:'#172554',fontSize:11,padding:'2px 4px',borderRadius:4,whiteSpace:'normal',width:'max-content'}}>{p.nombre.startsWith('Vicuña')?'Josemaría':p.nombre}</span>}</button>;})}
      </div>
      <div className="absolute bottom-8 right-2 z-10 flex flex-col rounded-md shadow-md overflow-hidden border border-gray-300 bg-white text-gray-900">
        <button type="button" aria-label="Acercar mapa" disabled={zoom>=13} onClick={()=>setZoom(z=>Math.min(13,z+1))} className="w-9 h-9 text-xl font-bold border-b border-gray-300 disabled:opacity-40">+</button>
        <button type="button" aria-label="Alejar mapa" disabled={zoom<=5} onClick={()=>setZoom(z=>Math.max(5,z-1))} className="w-9 h-9 text-xl font-bold disabled:opacity-40">−</button>
      </div>
      <a className="absolute bottom-0 right-0 bg-white text-xs text-blue-900 px-2 py-1" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
    </div>
    <div className="flex flex-wrap gap-3 mt-3 text-xs">{Object.entries(colores).map(([label,color])=><span key={label}><span style={{background:color,display:'inline-block',width:10,height:10,borderRadius:'50%',marginRight:4}}/>{label}</span>)}</div>
    <div className="flex flex-wrap gap-2 mt-3">{ubicados.map(p=><button key={p.nombre} type="button" aria-pressed={seleccion===p.nombre} className={seleccion===p.nombre?"border rounded px-3 py-2 bg-blue-700 text-white":"border rounded px-3 py-2"} onClick={()=>seleccion===p.nombre?todos():elegir(p.nombre)}>{p.nombre}</button>)}</div>
    {activo&&<article className="mt-4 border rounded-xl p-4"><h3 className="font-bold">{activo.nombre}</h3><p>{activo.mineral} · {activo.estado}</p><p>{activo.empresa}</p><p className="text-sm mt-2">{activo.descripcion}</p><a className="underline text-sm" href={puntos[activo.nombre].fuente} target="_blank" rel="noreferrer">Fuente de coordenadas</a></article>}
    <p className="text-xs mt-3">Vicuña se representa por el depósito Josemaría; Altar por Quebrada de la Mina. La ficha agrupada de Amarillo II, Los Despoblados y Zaat se representa por el centro de Amarillos II. Ubicaciones de referencia. Las etapas provienen de la base heredada, pendiente de actualización.</p>
  </section>;
}
