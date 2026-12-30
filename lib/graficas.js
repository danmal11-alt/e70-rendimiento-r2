(() => {
const T=window.T||((s,...a)=>s.replace(/\{(\d)\}/g,(_,i)=>a[i]));
const P=['R2.1','R2.2','R2.3'], COL={'R2.1':'var(--p1)','R2.2':'var(--p2)','R2.3':'var(--p3)'};
dash.calc('resumen',{inputs:['datos'],title:'Resumen por periodo',description:'Totales y promedios de la alianza en cada periodo.',fn:(datos)=>['R2.1','R2.2','R2.3'].map(periodo=>{
  const f=datos.filter(r=>r.periodo===periodo),s=(a,k)=>a.reduce((t,r)=>t+(r[k]||0),0),v=f.filter(r=>r.poder_fin!=null),q=f.filter(r=>r.participacion!=null),r1=x=>Math.round(x*10)/10;
  const m=f.map(r=>r.merito_gan).sort((a,b)=>b-a),t=s(f,'merito_gan');
  return {periodo,jugadores:f.length,merito:t,merito_m:Math.round(t/1e6),poder:s(f,'poder_gan'),part:r1(s(f,'participacion')/f.length),part_hoja:r1(s(q,'participacion')/q.length),sin_part:f.length-q.length,rating:r1(s(v,'rating')/v.length),rating_hoja:r1(s(f,'rating')/f.length),sin_final:f.length-v.length,top5:Math.round(m.slice(0,5).reduce((a,b)=>a+b,0)/t*100)};
})});
const reparto=(id,title,desc,fn)=>dash.calc(id,{inputs:['datos'],title,description:desc,fn});
reparto('tiers','Jugadores por tier','Conteo y porcentaje de jugadores por tier y periodo.',(datos)=>['S o más','A','B','C','D'].flatMap(cat=>['R2.1','R2.2','R2.3'].map(periodo=>{const f=datos.filter(r=>r.periodo===periodo),n=f.filter(r=>(['Legend','S+','S'].includes(r.tier)?'S o más':r.tier)===cat).length;return {cat,periodo,n,pct:n/f.length*100}})));
reparto('niveles','Jugadores por participación','Conteo y porcentaje de jugadores por nivel de participación.',(datos)=>{const niv=v=>v==null?'Vacío':v===0?'Ninguno':v===100?'Todos':v<50?'Menos de la mitad':'Mitad o más';return ['Vacío','Ninguno','Menos de la mitad','Mitad o más','Todos'].flatMap(cat=>['R2.1','R2.2','R2.3'].map(periodo=>{const f=datos.filter(r=>r.periodo===periodo),n=f.filter(r=>niv(r.participacion)===cat).length;return {cat,periodo,n,pct:n/f.length*100}}))});
reparto('concentracion','Concentración del mérito','Porcentaje del mérito ganado por los primeros 5, 10 y 20 jugadores.',(datos)=>[5,10,20].flatMap(k=>['R2.1','R2.2','R2.3'].map(periodo=>{const m=datos.filter(r=>r.periodo===periodo).map(r=>r.merito_gan).sort((a,b)=>b-a),s=a=>a.reduce((x,y)=>x+y,0);return {cat:'Primeros '+k,periodo,n:k,pct:s(m.slice(0,k))/s(m)*100}})));
dash.calc('puntos',{inputs:['datos'],title:'Puntos del rating',description:'Desglose del rating de los diez primeros de cada periodo con los pesos de la hoja y los máximos de R2.1.',fn:(datos)=>{const b=datos.filter(r=>r.periodo==='R2.1'),mc=Math.max(...b.map(r=>r.ci)),mg=Math.max(...b.map(r=>r.gi));return ['R2.1','R2.2','R2.3'].flatMap(p=>datos.filter(r=>r.periodo===p).sort((x,y)=>y.rating-x.rating).slice(0,10).map(r=>({fila:r.fila,periodo:p,jugador:r.jugador,rating:r.rating,contribucion:r.ci/mc*65,participacion:(r.participacion||0)/100*20,crecimiento:r.gi/mg*15})))}});
dash.calc('cambios',{inputs:['datos'],title:'Cambios de rating R2.2 a R2.3',description:'Diferencia de rating por jugador entre R2.2 y R2.3.',fn:(datos)=>{const a=new Map(datos.filter(r=>r.periodo==='R2.2'&&r.poder_fin!=null).map(r=>[r.id,r]));return datos.filter(r=>r.periodo==='R2.3'&&r.poder_fin!=null&&a.has(r.id)).map(r=>({fila:r.fila,jugador:r.jugador,antes:a.get(r.id).rating,ahora:r.rating,cambio:Math.round((r.rating-a.get(r.id).rating)*10)/10})).sort((x,y)=>y.cambio-x.cambio)}});

reparto('aporte','Puntos promedio por componente','Puntos promedio de cada componente entre jugadores con poder final, con los máximos de R2.1.',(datos)=>{const b=datos.filter(r=>r.periodo==='R2.1'),mc=Math.max(...b.map(r=>r.ci)),mg=Math.max(...b.map(r=>r.gi)),K={'Contribución':r=>r.ci/mc*65,'Participación':r=>(r.participacion||0)/100*20,'Crecimiento':r=>r.gi/mg*15};return Object.keys(K).flatMap(cat=>['R2.1','R2.2','R2.3'].map(periodo=>{const f=datos.filter(r=>r.periodo===periodo&&r.poder_fin!=null);return {cat,periodo,n:f.length,pct:f.reduce((t,r)=>t+K[cat](r),0)/f.length}}))});
reparto('dist','Medianas por variable','Mediana, mínimo y máximo de cada variable por periodo, sin contar vacíos.',(datos)=>['poder_ini','poder_fin','poder_gan','gi','merito_ini','merito_fin','merito_gan','ci','participacion','rating','pm'].flatMap(variable=>['R2.1','R2.2','R2.3'].map(periodo=>{const v=datos.filter(r=>r.periodo===periodo&&(variable!=='rating'||r.poder_fin!=null)).map(r=>variable==='pm'?r.merito_ini/r.poder_ini:r[variable]).filter(x=>x!=null).sort((a,b)=>a-b),m=v.length/2;return {variable,periodo,n:v.length,mediana:v.length%2?v[Math.floor(m)]:(v[m-1]+v[m])/2,minimo:v[0],maximo:v[v.length-1]}})));
reparto('auditoria','Revisión de calidad','Conteos de casos vacíos, atípicos o inconsistentes en cada variable.',(datos)=>{const p=k=>datos.filter(r=>r.periodo==='R2.'+k),o=[],a=(clave,valor)=>o.push({clave,valor}),n=(k,f)=>p(k).filter(f).length;
  const par=(x,y)=>{const m=new Map(p(y).map(r=>[r.id,r]));return p(x).filter(r=>m.has(r.id)).map(r=>[r,m.get(r.id)])},A=par(1,2),B=par(2,3);
  a('entran_2',p(2).length-A.length);a('salen_2',p(1).length-A.length);a('salen_3',p(2).length-B.length);
  a('sinfin_2',n(2,r=>r.poder_fin==null));a('sinfin_3',n(3,r=>r.poder_fin==null));a('redondo',n(1,r=>r.poder_fin%1e6===0));
  a('millon_2',n(2,r=>r.merito_ini===1e6));a('millon_3',n(3,r=>r.merito_ini===1e6));
  a('siguen_12',A.length);a('difiere_12',A.filter(([x,y])=>x.merito_fin!==y.merito_ini).length);a('baja_12',A.filter(([x,y])=>y.merito_ini<x.merito_fin).length);a('difiere_23',B.filter(([x,y])=>x.merito_fin!==y.merito_ini).length);
  [1,2,3].forEach(k=>{a('cero_'+k,n(k,r=>r.merito_gan===0));a('ci0_'+k,n(k,r=>r.ci===0&&r.merito_gan>0))});
  a('negativo',n(3,r=>r.merito_gan<0));a('vacio_3',n(3,r=>r.participacion==null));a('base5',n(2,r=>String(r.eventos).endsWith('/5')));return o});

const per={top:'R2.3',disp:'R2.3'};let quien=null;
const f1=d3.format('.1f'),f0=d3.format('.0f');
const mm=v=>v==null?T('s/d'):Math.abs(v)>=1e8?d3.format(',.0f')(v/1e6)+' M':Math.abs(v)>=1e6?f1(v/1e6)+' M':d3.format(',')(v);
const sg=v=>(v>0?'+':v<0?'−':'')+f1(Math.abs(v));
const corto=(s,n)=>{const a=[...s];return a.length>n?a.slice(0,n-1).join('')+'…':s};
function rows(id,el){const g=dash.data(id);if(g.status==='ok')return g.data;el.replaceChildren();if(g.status==='error')el.textContent=T('No se pudieron cargar los datos.');return null}
function lienzo(el,h,label){el.replaceChildren();const w=Math.max(120,el.clientWidth);const s=d3.select(el).append('svg').attr('width',w).attr('height',h).attr('viewBox',`0 0 ${w} ${h}`).attr('role','img').attr('aria-label',label);
  const t=d3.select(el).append('div').attr('class','tip').attr('hidden',true);
  const show=(ev,a,b)=>{t.attr('hidden',null).text('');t.append('b').text(a);(Array.isArray(b)?b:[b]).forEach(x=>t.append('div').text(x));const [x,y]=d3.pointer(ev,el),n=t.node();t.style('left',Math.max(0,Math.min(w-n.offsetWidth,x+12))+'px').style('top',Math.max(0,y-n.offsetHeight-10)+'px')};
  const hide=()=>t.attr('hidden',true);el.onpointerleave=hide;return {s,w,show,hide}}
function mini(el,vals,fmt,label){const h=92,{s,w,show}=lienzo(el,h,label+': '+vals.map(d=>d.p+' '+fmt(d.v)).join(', '));
  const x=d3.scaleBand(P,[0,w]).paddingInner(.12),y=d3.scaleLinear([0,Math.max(1e-9,d3.max(vals,d=>d.v??0))],[h-20,20]);
  const g=s.selectAll('g').data(vals).join('g').attr('transform',d=>`translate(${x(d.p)},0)`).on('pointermove',(e,d)=>show(e,d.p,fmt(d.v)));
  g.append('rect').attr('width',x.bandwidth()).attr('height',h).attr('fill','transparent');
  g.append('rect').attr('width',x.bandwidth()).attr('y',d=>y(Math.max(0,d.v??0))).attr('height',d=>h-20-y(Math.max(0,d.v??0))).style('fill',d=>COL[d.p]);
  g.append('text').attr('class','v').attr('y',d=>y(Math.max(0,d.v??0))-5).text(d=>fmt(d.v));
  g.append('text').attr('y',h-5).text(d=>d.p);
  s.append('line').attr('class','ax').attr('x2',w).attr('y1',h-20).attr('y2',h-20)}
const KP={merito:[mm,'Mérito ganado'],poder:[mm,'Poder ganado'],part:[v=>f1(v)+'%','Participación promedio'],rating:[f1,'Rating promedio']};
const de=(p,k)=>{const g=dash.data('resumen');return g.status==='ok'?g.data.find(r=>r.periodo===p)?.[k]:null};
for(const [k,[f,l]] of Object.entries(KP)){
  dash.draw('k-'+k,el=>{const v=de('R2.3',k);el.textContent=v==null?'—':f(v)});
  dash.draw('m-'+k,el=>{const r=rows('resumen',el);if(r)mini(el,r.map(d=>({p:d.periodo,v:d[k]})),f,T(l))});
}
for(const [n,p,k] of [['v-merito_m','R2.3','merito_m'],['v-top5','R2.3','top5'],['n-part_hoja','R2.3','part_hoja'],['n-sin_part','R2.3','sin_part'],['n2-sin_final','R2.2','sin_final'],['n-sin_final','R2.3','sin_final']])
  dash.draw(n,el=>{const v=de(p,k);el.textContent=v==null?'—':String(v)});
dash.draw('cambio',el=>{const a=de('R2.2','merito'),b=de('R2.3','merito');el.textContent=a==null?'—':T(b<a?'{0}% menos':'{0}% más',Math.abs(Math.round((b/a-1)*100)))});

function grupos(el,id){const pts=id==='aporte';const r=rows(id,el);if(!r)return;const cats=[...new Set(r.map(d=>d.cat))],h=250;
  const {s,w,show}=lienzo(el,h,r.map(d=>`${T(d.cat)} ${d.periodo}: ${f1(d.pct)}${pts?'':'%'}`).join(', '));
  const x=d3.scaleBand(cats,[0,w]).paddingInner(.16),z=d3.scaleBand(P,[0,x.bandwidth()]).paddingInner(.06),y=d3.scaleLinear([0,d3.max(r,d=>d.pct)],[h-38,20]);
  const g=s.selectAll('g').data(r).join('g').attr('transform',d=>`translate(${x(d.cat)+z(d.periodo)},0)`).on('pointermove',(e,d)=>show(e,T(d.cat)+', '+d.periodo,pts?T('{0} puntos en promedio',f1(d.pct)):id==='concentracion'?T('{0}% del mérito',f1(d.pct)):T('{0} jugadores ({1}%)',d.n,f1(d.pct))));
  g.append('rect').attr('width',z.bandwidth()).attr('height',h-38).attr('fill','transparent');
  g.append('rect').attr('width',z.bandwidth()).attr('y',d=>y(d.pct)).attr('height',d=>h-38-y(d.pct)).style('fill',d=>COL[d.periodo]);
  g.append('text').attr('class','v').attr('x',z.bandwidth()/2).attr('text-anchor','middle').attr('y',d=>y(d.pct)-5).text(d=>pts?f1(d.pct):f0(d.pct)+(z.bandwidth()>30?'%':''));
  s.append('line').attr('class','ax').attr('x2',w).attr('y1',h-38).attr('y2',h-38);
  cats.forEach(c=>{const t=s.append('text').attr('text-anchor','middle').attr('y',h-22);const cx=x(c)+x.bandwidth()/2;let line=[],n=0,sp=t.append('tspan').attr('x',cx);
    T(c).split(' ').forEach(wd=>{line.push(wd);sp.text(line.join(' '));if(line.length>1&&sp.node().getComputedTextLength()>x.bandwidth()+4){line.pop();sp.text(line.join(' '));line=[wd];sp=t.append('tspan').attr('x',cx).attr('dy',14).text(wd);n++}})})}
dash.draw('tiers',el=>grupos(el,'tiers'));dash.draw('niveles',el=>grupos(el,'niveles'));dash.draw('conc',el=>grupos(el,'concentracion'));dash.draw('aporte',el=>grupos(el,'aporte'));

dash.draw('top',el=>{let r=rows('puntos',el);if(!r)return;const max=d3.max(r,d=>d.rating);r=r.filter(d=>d.periodo===per.top);const rh=42,h=rh*r.length;
  const {s,w,show}=lienzo(el,h,'Top 10, '+per.top+': '+r.map(d=>d.jugador+' '+f1(d.rating)).join(', '));
  const x=d3.scaleLinear([0,max],[0,w-44]),K=[['contribucion',T('Contribución'),'var(--k1)'],['participacion',T('Participación'),'var(--k2)'],['crecimiento',T('Crecimiento'),'var(--k3)']];
  const g=s.selectAll('g').data(r).join('g').attr('transform',(d,i)=>`translate(0,${i*rh})`).on('pointermove',(e,d)=>show(e,d.jugador,[...K.map(k=>k[1]+': '+f1(d[k[0]])),T('Rating')+': '+f1(d.rating)]));
  g.append('rect').attr('width',w).attr('height',rh).attr('fill','transparent');
  g.append('text').attr('y',14).style('fill','var(--color-fg)').text((d,i)=>(i+1)+'. '+corto(d.jugador,26));
  g.each(function(d){let a=0;const q=d3.select(this);K.forEach(k=>{const b=x(Math.max(0,d[k[0]]));if(b>0)q.append('rect').attr('x',a).attr('y',19).attr('height',14).attr('width',Math.max(0,b-2)).style('fill',k[2]);a+=b});q.append('text').attr('class','v').attr('x',a+4).attr('y',31).text(f1(d.rating))})});

dash.draw('mov',el=>{let r=rows('cambios',el);if(!r)return;r=[...r.slice(0,8),...r.slice(-8)];const rh=30,h=rh*16+16;
  const {s,w,show}=lienzo(el,h,T('Mayores cambios de rating')+': '+r.map(d=>d.jugador+' '+sg(d.cambio)).join(', '));
  const m=d3.max(r,d=>Math.abs(d.cambio)),c=w/2,x=d3.scaleLinear([0,m],[0,c-46]);
  const g=s.selectAll('g').data(r).join('g').attr('transform',(d,i)=>`translate(0,${i*rh+(i>7?16:0)})`).on('pointermove',(e,d)=>show(e,d.jugador,T('{0} en R2.2, {1} en R2.3',f1(d.antes),f1(d.ahora))));
  g.append('rect').attr('width',w).attr('height',rh).attr('fill','transparent');
  g.append('rect').attr('x',d=>d.cambio<0?c-x(-d.cambio):c).attr('y',6).attr('height',16).attr('width',d=>x(Math.abs(d.cambio))).style('fill',d=>d.cambio<0?'var(--k3)':'var(--k1)');
  g.append('text').attr('class','v').attr('y',18).attr('x',d=>d.cambio<0?c-x(-d.cambio)-5:c+x(d.cambio)+5).attr('text-anchor',d=>d.cambio<0?'end':'start').text(d=>sg(d.cambio));
  g.append('text').attr('y',18).attr('x',d=>d.cambio<0?c+8:c-8).attr('text-anchor',d=>d.cambio<0?'start':'end').text(d=>corto(d.jugador,Math.floor((c-10)/8.5)));
  s.append('line').attr('class','ax').attr('x1',c).attr('x2',c).attr('y2',h)});

const elegido=()=>{const g=dash.data('datos');if(g.status!=='ok')return null;if(!quien)quien=(g.data.find(r=>r.jugador.startsWith(window.JUGADOR_INICIAL||'DanMal'))||g.data[0])?.id;return quien};
dash.draw('sel',el=>{const g=dash.data('datos');if(g.status!=='ok'){el.replaceChildren();return}const m=new Map();g.data.forEach(r=>m.set(r.id,r.jugador));
  const orden=new Intl.Collator('es');if(el.options.length!==m.size)el.replaceChildren(...[...m].sort((a,b)=>orden.compare(a[1],b[1])).map(([i,n])=>new Option(n,i)));el.value=elegido()??'';
  el.onchange=()=>{quien=el.value;['lugares','disp',...J.map(j=>'j-'+j[0])].forEach(n=>dash.draw(n))}});
const J=[['rating',v=>v==null?T('s/d'):f1(v),'Rating'],['ci',v=>v==null?T('s/d'):f0(v),'Contribución'],['gi',v=>v==null?T('s/d'):f0(v),'Crecimiento'],['participacion',v=>v==null?T('s/d'):f0(v),'Participación'],['poder_fin',mm,'Poder final']];
for(const [k,f,l] of J)dash.draw('j-'+k,el=>{const r=rows('datos',el);if(!r)return;const q=elegido();mini(el,P.map(p=>({p,v:r.find(d=>d.id===q&&d.periodo===p)?.[k]??null})),f,T(l))});
dash.draw('lugares',el=>{const g=dash.data('datos');if(g.status!=='ok'){el.textContent='—';return}const q=elegido();el.textContent=P.map(p=>{const f=g.data.filter(r=>r.periodo===p),d=f.find(r=>r.id===q);return p+': '+(d?T('{0} de {1}',d.lugar,f.length):T('no aparece'))}).join(' · ')});

dash.draw('disp',el=>{const all=rows('datos',el);if(!all)return;const r=all.filter(d=>d.periodo===per.disp&&d.merito_gan>=0),h=380,ml=52,mb=40,q=elegido();
  const {s,w,show,hide}=lienzo(el,h,T('Poder inicial contra mérito ganado')+', '+per.disp);
  const x=d3.scaleLinear([8e7,d3.max(all,d=>d.poder_ini)],[ml,w-12]).nice(),y=d3.scaleSqrt([0,d3.max(all,d=>d.merito_gan)],[h-mb,16]);
  const yt=[0,5e6,2e7,5e7,1e8,1.5e8];
  s.selectAll('.yy').data(yt).join('g').each(function(v){const g=d3.select(this);g.append('line').attr('class','gr').attr('x1',ml).attr('x2',w).attr('y1',y(v)).attr('y2',y(v));g.append('text').attr('x',ml-8).attr('y',y(v)+4).attr('text-anchor','end').text(v/1e6+' M')});
  x.ticks(w<500?4:8).forEach(v=>s.append('text').attr('x',x(v)).attr('y',h-mb+18).attr('text-anchor','middle').text(v/1e6+' M'));
  s.append('text').attr('x',w).attr('y',h-4).attr('text-anchor','end').text(T('Poder inicial'));s.append('text').attr('x',0).attr('y',8).text(T('Mérito ganado'));
  const o=[...r].sort((a,b)=>(a.id===q)-(b.id===q));
  const c=s.selectAll('circle').data(o).join('circle').attr('cx',d=>x(d.poder_ini)).attr('cy',d=>y(d.merito_gan)).attr('r',d=>d.id===q?9:4.5).style('fill',d=>d.id===q?'var(--k1)':'var(--k2)').style('fill-opacity',d=>d.id===q?1:.5).style('stroke','var(--color-bg)').style('stroke-width',1);
  const top=[...r].sort((a,b)=>b.merito_gan-a.merito_gan).slice(0,3),yo=r.find(d=>d.id===q);
  const lab=new Set(yo?[...top,yo]:top);const puestos=[];
  [...lab].forEach(d=>{const right=x(d.poder_ini)>w*.55,X=x(d.poder_ini)+(right?-12:12);let Y=y(d.merito_gan)+(d===yo?-12:4);while(puestos.some(p=>Math.abs(p-Y)<15&&d!==yo))Y+=15;puestos.push(Y);s.append('text').attr('class','v').attr('x',X).attr('y',Y).attr('text-anchor',right?'end':'start').style('paint-order','stroke').style('stroke','var(--color-bg)').style('stroke-width','3px').text(corto(d.jugador,18))});
  s.on('pointermove',e=>{const [a,b]=d3.pointer(e,s.node());let n=null,m=900;for(const d of r){const k=(x(d.poder_ini)-a)**2+(y(d.merito_gan)-b)**2;if(k<m){m=k;n=d}}if(n)show(e,n.jugador,[T('Poder inicial')+': '+mm(n.poder_ini),T('Mérito ganado')+': '+mm(n.merito_gan),T('Rating: {0} (lugar {1})',f1(n.rating),n.lugar)]);else hide()})});

dash.draw('h',el=>{const g=dash.data('auditoria'),v=g.status==='ok'?g.data.find(r=>r.clave===el.dataset.k):null;el.textContent=v?String(v.valor):'—'});
// Junta las rayas que caen en el mismo punto: un trazo por nivel de intensidad en vez de uno por jugador.
const rayas=v=>{const c=new Map(),o=new Map();v.forEach(q=>{const k=Math.round(q);c.set(k,(c.get(k)||0)+1)});c.forEach((n,k)=>{const m=Math.min(n,6);o.has(m)?o.get(m).push(k):o.set(m,[k])});return [...o].map(([n,xs])=>({n,xs}))};
dash.draw('var',el=>{const all=rows('datos',el),ds=rows('dist',el);if(!all||!ds)return;const k=el.dataset.v,val=r=>k==='pm'?r.merito_ini/r.poder_ini:r[k],r=all.filter(d=>val(d)!=null&&(k!=='rating'||d.poder_fin!=null)),md=ds.filter(d=>d.variable===k);
  const F=/poder|merito/.test(k)?mm:k==='pm'?d3.format('.2f'):f1,h=118,rh=32,ml=36,mr=62;
  const {s,w,show,hide}=lienzo(el,h,k+', mediana: '+md.map(d=>d.periodo+' '+F(d.mediana)).join(', '));
  const e=d3.extent(r,val),lo=e[0]<0?e[0]:/poder_(ini|fin)/.test(k)?e[0]:0,x=(/poder_(ini|fin)/.test(k)?d3.scaleLog():/merito|poder_gan|^ci|pm/.test(k)?d3.scalePow().exponent(.4):d3.scaleLinear()).domain([lo,e[1]]).range([ml,w-mr]);
  P.forEach((p,i)=>{const y=i*rh+4,m=md[i].mediana;s.append('text').attr('y',y+16).text(p);
    s.append('g').selectAll('path').data(rayas(r.filter(d=>d.periodo===p).map(d=>x(val(d))))).join('path').attr('d',d=>d.xs.map(v=>`M${v},${y+2}v20`).join('')).style('stroke','var(--k2)').style('stroke-opacity',d=>1-.65**d.n).style('stroke-width',1.5);
    s.append('circle').attr('cx',x(m)).attr('cy',y+12).attr('r',5.5).style('fill','var(--k1)').style('stroke','var(--color-bg)').style('stroke-width',2);
    s.append('text').attr('class','v').attr('x',w).attr('text-anchor','end').attr('y',y+16).text(F(m))});
  s.append('text').attr('x',ml).attr('y',h-4).text(T('mín. {0}',F(e[0])));s.append('text').attr('x',w-mr).attr('y',h-4).attr('text-anchor','end').text(T('máx. {0}',F(e[1])));
  s.append('rect').attr('width',w).attr('height',rh*3).attr('fill','transparent').on('pointermove',ev=>{const [a,b]=d3.pointer(ev),p=P[Math.max(0,Math.min(2,Math.floor(b/rh)))];const n=d3.least(r.filter(d=>d.periodo===p),d=>Math.abs(x(val(d))-a));if(n&&Math.abs(x(val(n))-a)<14)show(ev,n.jugador,p+': '+F(val(n)));else hide()})});

document.querySelectorAll('.er .sg').forEach(g=>{const n=g.closest('section')?.id==='top10'?'top':'disp',bs=g.querySelectorAll('button');bs.forEach(b=>b.addEventListener('click',()=>{per[n]=b.dataset.per;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));dash.draw(n)}))});
})();
