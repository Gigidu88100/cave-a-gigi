const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const T=new Date(),Y=T.getFullYear();
const iso=d=>d.toISOString().slice(0,10);
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
const TL={rouge:'Rouge',blanc:'Blanc',rose:'Rosé',bulles:'Bulles'};
const TC={rouge:'#8B1E3F',blanc:'#FAC775',rose:'#ED93B1',bulles:'#5DCAA5'};
const TT={rouge:'#fff',blanc:'#412402',rose:'#4B1528',bulles:'#04342C'};
const ST={attendre:['À attendre','accent'],ouvrir:['À boire','success'],apogee:['Apogée','success'],vite:['À boire vite','warning'],passe:['Passé','danger']};
const PRI={passe:0,vite:1,apogee:2,ouvrir:3,attendre:4};
const DL={'viande rouge':'Viande rouge',volaille:'Volaille','fruits de mer':'Fruits de mer',poisson:'Poisson',gibier:'Gibier',pates:'Pâtes / pizza',epice:'Épicé / asiatique',fromage:'Fromage',dessert:'Dessert',apero:'Apéritif',vegetarien:'Végétarien'};
const IM={'viande rouge':3,gibier:3,epice:2,fromage:2,volaille:2,pates:2,dessert:2,poisson:1,'fruits de mer':1,apero:1,vegetarien:1};
const DISH=Object.keys(DL);
const KW={boeuf:'viande rouge',steak:'viande rouge',entrecote:'viande rouge',cote:'viande rouge',agneau:'viande rouge',gigot:'viande rouge',porc:'volaille',veau:'volaille',canard:'viande rouge',magret:'viande rouge',poulet:'volaille',dinde:'volaille',pintade:'volaille',saumon:'poisson',sole:'poisson',bar:'poisson',cabillaud:'poisson',thon:'poisson',sushi:'poisson',huitre:'fruits de mer',homard:'fruits de mer',crevette:'fruits de mer',langoustine:'fruits de mer',coquille:'fruits de mer',lapin:'gibier',cerf:'gibier',sanglier:'gibier',faisan:'gibier',chevreuil:'gibier',pates:'pates',lasagne:'pates',pizza:'pates',risotto:'pates',tomate:'pates',curry:'epice',tajine:'epice',thai:'epice',epice:'epice',piment:'epice',fromage:'fromage',chevre:'fromage',comte:'fromage',roquefort:'fromage',raclette:'fromage',fondue:'fromage',tarte:'dessert',chocolat:'dessert',gateau:'dessert',dessert:'dessert',buche:'dessert','foie gras':'dessert',apero:'apero',charcuterie:'apero',tapas:'apero',legume:'vegetarien',champignon:'vegetarien',truffe:'vegetarien',quiche:'vegetarien',salade:'vegetarien',veggie:'vegetarien'};
const VR='viande rouge',GI='gibier',FR='fromage',VO='volaille',PA='pates',EP='epice',PO='poisson',FM='fruits de mer',AP='apero',DE='dessert',VE='vegetarien';
const KB={};
[
['pauillac','Pauillac','Bordeaux','rouge','Cabernet-sauvignon, merlot','16–18 °C',8,25,[VR,GI,FR],60,'Puissant et structuré : cassis, cèdre.'],
['margaux','Margaux','Bordeaux','rouge','Cabernet-sauvignon, merlot','16–18 °C',8,25,[VR,VO,FR],60,'Élégant, floral, tannins soyeux.'],
['medoc','Haut-Médoc','Bordeaux','rouge','Cabernet-sauvignon, merlot','16–17 °C',5,15,[VR,FR,VO],45,'Classique, fruits noirs et cèdre.'],
['stemilion','Saint-Émilion','Bordeaux','rouge','Merlot, cabernet franc','16–17 °C',6,20,[VR,VO,FR],30,'Rond et fruité, prune et truffe.'],
['pomerol','Pomerol','Bordeaux','rouge','Merlot','16–17 °C',8,25,[VR,GI,VE],30,'Merlot velouté, truffe, fruits noirs.'],
['pessac','Pessac-Léognan rouge','Bordeaux','rouge','Cabernet-sauvignon, merlot','16–18 °C',6,20,[VR,GI,FR],45,'Fumé, graphite, fruits mûrs.'],
['gevrey','Gevrey-Chambertin','Bourgogne','rouge','Pinot noir','15–16 °C',6,18,[GI,VO,VR],20,'Puissant pour un pinot : cerise noire, sous-bois.'],
['nuits','Nuits-Saint-Georges','Bourgogne','rouge','Pinot noir','15–16 °C',6,18,[GI,VR,FR],20,'Charpenté, fruits noirs, épices.'],
['pommard','Pommard','Bourgogne','rouge','Pinot noir','15–16 °C',6,18,[VR,GI,VO],30,'Ample et ferme, cerise et cuir.'],
['volnay','Volnay','Bourgogne','rouge','Pinot noir','15–16 °C',5,15,[VO,VR,VE],0,'Soyeux, fruits rouges, finesse.'],
['beaujolais','Beaujolais cru','Beaujolais','rouge','Gamay','13–15 °C',1,8,[AP,VO,PA],0,'Gourmand, fruits rouges, se sert frais.'],
['cdr','Côtes du Rhône','Rhône','rouge','Grenache, syrah','15–16 °C',1,5,[PA,VR,EP],15,'Fruité et généreux, épices douces.'],
['gigondas','Gigondas','Rhône','rouge','Grenache, syrah','16–17 °C',5,15,[VR,GI,FR],30,'Puissant, garrigue et fruits noirs.'],
['chdp','Châteauneuf-du-Pape','Rhône','rouge','Grenache, syrah, mourvèdre','16–17 °C',6,20,[VR,GI,FR],60,'Chaleureux, garrigue et fruits confits.'],
['crozes','Crozes-Hermitage','Rhône','rouge','Syrah','15–17 °C',3,10,[VR,PA,EP],20,'Poivré, olive noire, fruité.'],
['cotrotie','Côte-Rôtie','Rhône','rouge','Syrah','16–17 °C',6,20,[VR,GI,FR],30,'Floral, lardé, tannins fins.'],
['chinon','Chinon','Loire','rouge','Cabernet franc','14–16 °C',2,8,[VO,PA,FR],0,'Frais, framboise et poivron doux.'],
['cahors','Cahors','Sud-Ouest','rouge','Malbec','16–18 °C',5,15,[VR,FR,GI],45,'Noir et tannique, prune, violette.'],
['madiran','Madiran','Sud-Ouest','rouge','Tannat','16–18 °C',6,20,[VR,GI,FR],60,'Très tannique, cassis, épices.'],
['bandol','Bandol rouge','Provence','rouge','Mourvèdre','16–18 °C',5,18,[VR,GI,EP],45,'Dense, garrigue, cuir.'],
['languedoc','Languedoc rouge','Languedoc','rouge','Grenache, syrah, carignan','15–17 °C',2,8,[PA,VR,EP],15,'Solaire et épicé.'],
['barolo','Barolo','Piémont (IT)','rouge','Nebbiolo','16–18 °C',8,25,[GI,VR,VE],120,'Rose séchée, goudron, tannins fermes.'],
['barbaresco','Barbaresco','Piémont (IT)','rouge','Nebbiolo','16–18 °C',6,20,[VR,GI,VE],90,'Plus souple que le Barolo, fruits rouges.'],
['brunello','Brunello di Montalcino','Toscane (IT)','rouge','Sangiovese','16–18 °C',8,25,[VR,GI,FR],90,'Cerise noire, cuir, longue garde.'],
['chianti','Chianti Classico','Toscane (IT)','rouge','Sangiovese','16 °C',3,10,[PA,VR,FR],30,'Cerise acidulée, tomate séchée.'],
['amarone','Amarone','Vénétie (IT)','rouge','Corvina','16–18 °C',8,25,[GI,FR,VR],120,'Concentré, fruits secs, chocolat.'],
['rioja','Rioja Reserva','Rioja (ES)','rouge','Tempranillo','16–18 °C',5,15,[VR,GI,FR],45,'Boisé et soyeux : vanille, cuir.'],
['chablis','Chablis 1er cru','Bourgogne','blanc','Chardonnay','10–12 °C',3,10,[FM,PO,AP],0,'Tendu et minéral : agrumes, craie.'],
['meursault','Meursault','Bourgogne','blanc','Chardonnay','11–13 °C',4,12,[PO,VO,FR],20,'Ample et beurré : noisette, miel.'],
['puligny','Puligny-Montrachet','Bourgogne','blanc','Chardonnay','11–13 °C',4,15,[PO,VO,FM],20,'Précis et tendu, noisette fraîche.'],
['pouillyfuisse','Pouilly-Fuissé','Bourgogne','blanc','Chardonnay','10–12 °C',2,8,[VO,PO,FR],0,'Rond et frais, fruits blancs.'],
['sancerre','Sancerre','Loire','blanc','Sauvignon blanc','9–11 °C',1,4,[FR,FM,AP],0,'Vif : pamplemousse, buis.'],
['pouillyfume','Pouilly-Fumé','Loire','blanc','Sauvignon blanc','9–11 °C',1,5,[FR,PO,FM],0,'Fumé, citron vert, minéral.'],
['vouvray','Vouvray sec','Loire','blanc','Chenin','9–11 °C',2,20,[EP,PO,VO],0,'Chenin tendu : coing, miel.'],
['muscadet','Muscadet sur lie','Loire','blanc','Melon de Bourgogne','8–10 °C',1,4,[FM,PO,AP],0,'Iodé et vif, idéal avec les huîtres.'],
['condrieu','Condrieu','Rhône','blanc','Viognier','10–12 °C',2,6,[VO,PO,EP],0,'Abricot, fleurs blanches.'],
['riesling','Riesling Grand Cru','Alsace','blanc','Riesling','9–11 °C',3,15,[EP,PO,FM],0,'Sec et précis : citron, pétrole avec l\'âge.'],
['gewurz','Gewurztraminer','Alsace','blanc','Gewurztraminer','9–11 °C',2,10,[EP,FR,DE],0,'Litchi, rose, épices.'],
['pinotgris','Pinot gris','Alsace','blanc','Pinot gris','10–12 °C',2,8,[VO,PO,EP],0,'Rond, fumé, fruits jaunes.'],
['sauternes','Sauternes','Bordeaux','blanc','Sémillon, sauvignon','8–10 °C',8,30,[DE,FR,AP],0,'Liquoreux : abricot, miel, safran.'],
['champagne','Champagne millésimé','Champagne','bulles','Chardonnay, pinot noir','7–9 °C',3,15,[AP,FM,PO],0,'Fin et complexe : brioche, agrumes confits.'],
['champnv','Champagne brut','Champagne','bulles','Chardonnay, pinot noir, meunier','6–8 °C',0,4,[AP,FM,PO],0,'Frais et vif, à boire jeune.'],
['champrose','Champagne rosé','Champagne','bulles','Pinot noir, chardonnay','7–9 °C',1,6,[AP,DE,VO],0,'Fruits rouges, gourmand.'],
['cremant','Crémant','Loire / Alsace','bulles','Chenin, chardonnay','6–8 °C',0,3,[AP,DE,FM],0,'Frais et fruité, à ouvrir sans attendre.'],
['prosecco','Prosecco','Vénétie (IT)','bulles','Glera','5–7 °C',0,2,[AP,PA,FM],0,'Léger, poire et fleurs blanches.'],
['cava','Cava','Catalogne (ES)','bulles','Macabeu, xarel·lo','6–8 °C',0,3,[AP,FM,VE],0,'Sec et net, pomme verte.'],
['rose','Rosé de Provence','Provence','rose','Grenache, cinsault','8–10 °C',0,2,[AP,EP,VE],0,'Sec et frais : pêche blanche, agrumes.'],
['tavel','Tavel','Rhône','rose','Grenache, cinsault','9–11 °C',1,4,[AP,EP,VO],0,'Rosé de repas, structuré et épicé.']
].forEach(x=>KB[x[0]]={n:x[1],r:x[2],t:x[3],c:x[4],tp:x[5],g:[x[6],x[7]],a:x[8],ca:x[9],d:x[10]});
const GEN={rouge:{n:'Autre',r:'Autre',c:'',tp:'16 °C',g:[3,10],a:[VR,FR],d:'',ca:0,t:'rouge'},blanc:{n:'Autre',r:'Autre',c:'',tp:'10 °C',g:[1,5],a:[PO,AP],d:'',ca:0,t:'blanc'},rose:{n:'Autre',r:'Autre',c:'',tp:'9 °C',g:[0,2],a:[AP,VE],d:'',ca:0,t:'rose'},bulles:{n:'Autre',r:'Autre',c:'',tp:'7 °C',g:[0,5],a:[AP,FM],d:'',ca:0,t:'bulles'}};
const kb=b=>KB[b.app]||GEN[b.type];
const wbody=k=>k.t==='rouge'?(k.g[1]>=15?3:2):(k.t==='blanc'&&k.g[1]>=12?2:1);
const mkRack=(nom,counts)=>({nom:nom,cells:counts.flatMap((n,r)=>Array.from({length:n},(_,c)=>r+','+c))});
const freshS=()=>({v:4,racks:[],bottles:[],hist:[],wish:[],id:1,onb:false,lastExp:null});
const migR=()=>S.racks.forEach(rk=>{if(!rk.cells){rk.cells=[];for(let r=0;r<(rk.rows||0);r++)for(let c=0;c<(rk.cols||0);c++)rk.cells.push(r+','+c);delete rk.rows;delete rk.cols}});
const ncells=()=>S.racks.reduce((a,r)=>a+r.cells.length,0);
let S=freshS(),PH={};
let U={tab:'cave',view:'plan',sort:'urgence',filter:'all',q:'',sel:null,moving:null,tasting:null,editId:null,edit:false,nr:{nom:'',n:4,counts:[6,6,6,6]},hl:[],tags:[],txt:'',n:4,occ:'jour',slot:null,err:{},io:'',csv:'',undo:null};
const blank=()=>({nom:'',dom:'',app:'',type:'rouge',mill:'',cepage:'',prix:'',g0:'',g1:'',qty:1,entree:iso(T)});
let F=blank();
let _t;const flush=()=>{clearTimeout(_t);try{localStorage.setItem('cave_v4',JSON.stringify(S))}catch(e){toast('Stockage plein : exportez vos données')}};
const save=()=>{clearTimeout(_t);_t=setTimeout(flush,250)};
const savePH=()=>{try{localStorage.setItem('cave_ph',JSON.stringify(PH))}catch(e){toast('Photo trop lourde pour le stockage')}};
window.addEventListener('pagehide',flush);
function load(){try{const x=localStorage.getItem('cave_v4')||localStorage.getItem('cave_v3')||localStorage.getItem('cave_v2')||localStorage.getItem('cave_v1');if(x){const o=JSON.parse(x);o.racks=o.racks||[];o.wish=o.wish||[];o.v=4;o.onb=true;o.hist=o.hist||[];S=o;migR();return true}}catch(e){}return false}
try{PH=JSON.parse(localStorage.getItem('cave_ph')||'{}')}catch(e){PH={}}
function snapDaily(){try{const a=JSON.parse(localStorage.getItem('cave_snaps')||'[]');if(S.bottles.length&&(!a.length||a[a.length-1].d!==iso(T))){a.push({d:iso(T),n:S.bottles.length,j:JSON.stringify(S)});while(a.length>3)a.shift();localStorage.setItem('cave_snaps',JSON.stringify(a))}}catch(e){}}
function toast(t,undo){const m=$('#msg');m.innerHTML=esc(t)+(undo?' <button data-a="undo" style="font-size:12px;height:auto;padding:2px 8px">Annuler</button>':'');clearTimeout(toast.t);toast.t=setTimeout(()=>{m.textContent=''},undo?7000:2800)}
const snapU=()=>{U.undo=JSON.stringify(S)};
const win=b=>[b.mill+b.g0,b.mill+b.g1];
function st(b){const[a,z]=win(b);if(Y<a)return'attendre';if(Y>z)return'passe';if(Y>=z-1)return'vite';const t=(z-a)/3;return(Y>=a+t&&Y<=z-t)?'apogee':'ouvrir'}
const badge=(r,l)=>`<span class="badge" style="background:var(--bg-${r});color:var(--text-${r})">${l}</span>`;
const bbadge=l=>`<span class="badge" style="background:var(--bd-bg);color:var(--bd-tx)">${l}</span>`;
const stb=b=>{const s=ST[st(b)];return badge(s[1],s[0])};
const due=b=>{if(b.snooze)return new Date(b.snooze+'T12:00:00');const d=new Date(b.entree+'T12:00:00');d.setFullYear(d.getFullYear()+1);return d};
const dto=d=>Math.round((d-T)/864e5);
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const rname=i=>S.racks[i]?S.racks[i].nom.split(' · ')[0]:'?';
const pk=b=>b.nom+'|'+b.mill;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function free(type){const o=new Set(S.bottles.map(b=>b.s.join('-'))),out=[];S.racks.forEach((rk,i)=>{rk.cells.map(x=>x.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(([r,c])=>{if(!o.has([i,r,c].join('-')))out.push([i,r,c])})});out.sort((a,b)=>type==='rouge'?a[0]-b[0]:b[0]-a[0]);return out}
function addB(d,qty,pref){
 const o=new Set(S.bottles.map(b=>b.s.join('-')));let slots=[];
 if(pref&&S.racks[pref[0]]&&S.racks[pref[0]].cells.includes(pref[1]+','+pref[2])&&!o.has(pref.join('-')))slots.push(pref);
 free(d.type).forEach(s=>{if(slots.length<qty&&!slots.some(x=>x.join()===s.join()))slots.push(s)});
 if(slots.length<qty)return null;
 return slots.slice(0,qty).map(s=>{const b=Object.assign({},d,{id:S.id++,s:s,rappelFait:false,note:d.note||''});S.bottles.push(b);return b});
}
function seed(){
 S=freshS();S.racks=[mkRack('Casier A · rouges',[6,6,6,5,4]),mkRack('Casier B · blancs et bulles',[6,6,3])];S.onb=true;
 const L=[['Château Batailley','Borie-Manoux','pauillac',2016,48,1,400],['Clos Fourtet','','stemilion',2018,55,2,340],['Vieilles Vignes','Domaine Rossignol','gevrey',2019,52,1,200],['Vieux Télégraphe','Domaine du Télégraphe','chdp',2017,45,2,368],['Les Cranilles','Cave coopérative','cdr',2022,12,3,100],['Chinon Les Picasses','Domaine Olga Raffault','chinon',2020,16,1,150],['Barolo Classico','Produttori','barolo',2016,49,1,420],['Chianti Classico','Castello di Ama','chianti',2020,22,2,90],['Reserva','Marqués de Murrieta','rioja',2018,19,1,60],['Montmains','Domaine Billaud-Simon','chablis',2021,24,2,380],['Meursault Narvaux','Domaine Roulot','meursault',2020,58,1,30],['Sancerre Les Monts','Domaine Vacheron','sancerre',2023,21,2,12],['Brand','Zind-Humbrecht','riesling',2019,38,1,250],['Brut Millésimé','Maison Pol','champagne',2012,65,1,300],['Crémant de Loire','Domaine Langlois','cremant',2022,14,2,45],['Cuvée Rosé','Château Léoube','rose',2025,13,2,20],['Château Suduiraut','','sauternes',2015,42,1,500]];
 L.forEach(x=>{const k=KB[x[2]];addB({nom:x[0],dom:x[1],app:x[2],type:k.t,mill:x[3],cepage:k.c,prix:x[4],g0:k.g[0],g1:k.g[1],entree:iso(addD(T,-x[6]))},x[5])});
 S.hist.push({nom:'Crozes-Hermitage',dom:'Domaine Graillot',app:'crozes',type:'rouge',mill:2020,prix:18,cepage:'Syrah',g0:3,g1:10,entree:iso(addD(T,-500)),bu:iso(addD(T,-20)),note:4,com:'Poivré, très gourmand sur une côte de bœuf.',s:[0,0,0]});
 S.hist.push({nom:'Muscadet',dom:'Domaine de la Pépière',app:'muscadet',type:'blanc',mill:2022,prix:11,cepage:'Melon',g0:1,g1:4,entree:iso(addD(T,-300)),bu:iso(addD(T,-75)),note:5,com:'Parfait avec les huîtres.',s:[1,0,0]});
 S.hist.push({nom:'Gigondas',dom:'',app:'gigondas',type:'rouge',mill:2018,prix:21,cepage:'Grenache',g0:5,g1:15,entree:iso(addD(T,-420)),bu:iso(addD(T,-130)),note:3,com:'',s:[0,0,1]});
}
function nav(){
 const nd=S.bottles.filter(b=>!b.rappelFait&&dto(due(b))<=0).length;
 const t=[['cave','ti-grid-dots','Cave'],['plats','ti-tools-kitchen-2','Plats'],['rappels','ti-bell','Rappels'],['suivi','ti-chart-bar','Suivi'],['plus','ti-dots','Plus']];
 $('#nav').innerHTML=t.map(x=>`<button data-a="tab" data-t="${x[0]}" class="${U.tab===x[0]||(x[0]==='cave'&&U.tab==='add')?'on':''}" aria-pressed="${U.tab===x[0]}"><i class="ti ${x[1]}" aria-hidden="true"></i>${x[2]}${x[0]==='rappels'&&nd?`<span class="dot">${nd}</span>`:''}</button>`).join('');
}
function match(b){
 const f=U.filter;let ok=f==='all'?true:f==='boire'?['ouvrir','apogee','vite','passe'].includes(st(b)):b.type===f;
 if(ok&&U.q){const k=kb(b);ok=norm(b.nom+' '+b.dom+' '+k.n+' '+k.r+' '+b.mill).includes(norm(U.q))}
 return ok;
}
function rack(ri,P){
 const rk=S.racks[ri],cs=54,ed=U.edit,cells=rk.cells.map(x=>x.split(',').map(Number)),has=new Set(rk.cells);
 const rMax={},rMin={},cMax={};let mr=0,mc=0;
 cells.forEach(([r,c])=>{rMax[r]=Math.max(rMax[r]===undefined?-1:rMax[r],c);rMin[r]=Math.min(rMin[r]===undefined?99:rMin[r],c);cMax[c]=Math.max(cMax[c]===undefined?-1:cMax[c],r);mr=Math.max(mr,r);mc=Math.max(mc,c)});
 const W=(mc+1+(ed?1:0))*cs+16,H=(mr+1+(ed?1:0))*cs+16,X=c=>8+c*cs,Yy=r=>8+r*cs;
 let g='',used=0;
 Object.keys(rMax).forEach(r=>{g+=`<rect x="${X(rMin[r])}" y="${Yy(+r)+cs-5}" width="${(rMax[r]-rMin[r]+1)*cs}" height="3" rx="1.5" fill="var(--bd)" opacity=".5"/>`});
 cells.forEach(([r,c])=>{
  const cx=X(c)+cs/2,cy=Yy(r)+cs/2-3,b=P.get(ri+'-'+r+'-'+c);
  g+=`<rect x="${X(c)+2}" y="${Yy(r)+2}" width="${cs-4}" height="${cs-8}" rx="8" fill="var(--bg-neutral)"/>`;
  if(!b){
   if(ed)g+=`<g data-a="cdel" data-k="${ri}" data-r="${r}" data-c="${c}" role="button" tabindex="0" aria-label="Supprimer l'emplacement vide, ligne ${r+1}, colonne ${c+1}" style="cursor:pointer"><rect x="${X(c)}" y="${Yy(r)}" width="${cs}" height="${cs}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="var(--border-strong)" stroke-dasharray="3 3"/><text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="14" fill="var(--text-secondary)">×</text></g>`;
   else g+=`<g data-a="slot" data-r="${ri}" data-w="${r}" data-c="${c}" role="button" tabindex="0" aria-label="Emplacement libre, ${esc(rk.nom)}, étagère ${r+1}, place ${c+1}" style="cursor:pointer"><rect x="${X(c)}" y="${Yy(r)}" width="${cs}" height="${cs}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="var(--border-strong)" stroke-dasharray="3 3"/></g>`;
   return}
  used++;
  const dim=!match(b)||(U.hl.length&&!U.hl.includes(b.id)),s=ST[st(b)][1];
  g+=`<g data-a="bot" data-i="${b.id}" role="button" tabindex="0" aria-label="${esc(b.nom)} ${b.mill}, ${ST[st(b)][0]}" style="cursor:pointer;opacity:${dim?.22:1}"><rect x="${X(c)}" y="${Yy(r)}" width="${cs}" height="${cs}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="18" fill="${TC[b.type]}" style="stroke:var(--fill-${s});stroke-width:3"/><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="500" fill="${TT[b.type]}" style="font-family:'DM Sans',var(--font-sans)">${String(b.mill).slice(2)}</text>${U.sel===b.id?`<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="var(--text-primary)" stroke-width="1.5"/>`:''}${U.hl.includes(b.id)?`<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="var(--bd)" stroke-width="2.5"/>`:''}</g>`;
 });
 if(ed){
  const hs=new Map();
  if(!cells.length)hs.set('0,0',[0,0]);
  Object.keys(rMax).forEach(r=>{const k=r+','+(rMax[r]+1);if(rMax[r]+1<=15&&!has.has(k))hs.set(k,[+r,rMax[r]+1])});
  Object.keys(cMax).forEach(c=>{const k=(cMax[c]+1)+','+c;if(cMax[c]+1<=15&&!has.has(k))hs.set(k,[cMax[c]+1,+c])});
  hs.forEach(([r,c])=>{const cx=X(c)+cs/2,cy=Yy(r)+cs/2-3;g+=`<g data-a="cadd" data-k="${ri}" data-r="${r}" data-c="${c}" role="button" tabindex="0" aria-label="Ajouter un emplacement, étagère ${r+1}, place ${c+1}" style="cursor:pointer"><rect x="${X(c)}" y="${Yy(r)}" width="${cs}" height="${cs}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="15" fill="var(--bd-bg)" stroke="var(--bd)" stroke-width="1.2"/><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="20" fill="var(--bd)">+</text></g>`});
 }
 const head=ed?`<div class="card" style="margin:8px 0 4px;padding:8px 10px"><label class="sr-only" for="rn${ri}">Nom du casier</label><input id="rn${ri}" data-ch="rkn" data-k="${ri}" value="${esc(rk.nom)}" style="width:100%"/><div class="btns" style="margin-top:8px"><button data-a="shadd" data-k="${ri}">+ Étagère</button><button data-a="rkdel" data-k="${ri}" style="color:var(--text-danger)">Supprimer le casier</button></div></div>`:`<div class="row muted" style="margin:8px 0 4px"><span>${esc(rk.nom)}</span><span>${used}/${rk.cells.length}</span></div>`;
 return head+`<svg viewBox="0 0 ${W} ${H}" width="100%" role="group" aria-label="${esc(rk.nom)}" style="display:block">${g}</svg>`;
}
function tasting(b){
 const t=U.tasting;
 return `<div style="border-top:.5px solid var(--border);margin-top:10px;padding-top:8px"><div class="muted">Votre note</div><div role="group" aria-label="Note sur 5">${[1,2,3,4,5].map(n=>`<button class="star ${t.n>=n?'on':''}" data-a="star" data-n="${n}" aria-label="${n} sur 5" aria-pressed="${t.n===n}">★</button>`).join('')}</div>
 <label class="lbl" for="tcom">Notes de dégustation</label><textarea id="tcom" data-in="tcom">${esc(t.c)}</textarea>
 <div class="btns"><button class="pri" data-a="tok" data-i="${b.id}">Confirmer et retirer du stock</button><button data-a="tno">Annuler</button></div></div>`;
}
function detail(b){
 const k=kb(b),[a,z]=win(b),p=b.s,img=PH[pk(b)];
 return `<div class="card" id="det" style="margin-top:8px;border-color:var(--bd)">
 <div class="row" style="align-items:flex-start"><div><div style="font-weight:500;font-size:15px">${esc(b.nom)} ${b.mill}</div><div class="muted">${esc(b.dom||'—')} · ${esc(k.n)}, ${esc(k.r)}</div></div><button data-a="bot" data-i="${b.id}" aria-label="Fermer" style="padding:4px 8px;height:auto;min-height:34px"><i class="ti ti-x" aria-hidden="true"></i></button></div>
 ${img?`<img class="ph" src="${img}" alt="Étiquette de ${esc(b.nom)}"/>`:''}
 <div style="margin:8px 0">${badge('neutral',TL[b.type])} ${stb(b)}</div>
 <table style="width:100%"><tr><td>Fenêtre</td><td>${a} → ${z}</td></tr><tr><td>Cépages</td><td>${esc(b.cepage||k.c||'—')}</td></tr><tr><td>Service</td><td>${k.tp}${k.ca?' · carafer '+k.ca+' min':''}</td></tr><tr><td>Accords</td><td>${k.a.map(t=>DL[t]).join(', ')}</td></tr><tr><td>Prix</td><td>${b.prix?esc(b.prix)+' €':'—'}</td></tr><tr><td>Entrée</td><td>${fmt(b.entree)}</td></tr><tr><td>Place</td><td>${esc(rname(p[0]))} · étagère ${p[1]+1} · place ${p[2]+1}</td></tr></table>
 ${k.d?`<p class="muted" style="margin:8px 0 0">${esc(k.d)}</p>`:''}
 <label class="lbl" for="bn">Mes notes</label><textarea id="bn" data-in="bn" data-i="${b.id}" style="min-height:48px">${esc(b.note||'')}</textarea>
 ${U.tasting&&U.tasting.id===b.id?tasting(b):`<div class="btns"><button class="pri" data-a="open" data-i="${b.id}"><i class="ti ti-glass" aria-hidden="true"></i> Ouvrir</button><button data-a="mv" data-i="${b.id}"><i class="ti ti-arrows-move" aria-hidden="true"></i> Déplacer</button><button data-a="edit" data-i="${b.id}"><i class="ti ti-edit" aria-hidden="true"></i> Modifier</button><button data-a="dup" data-i="${b.id}">+1 identique</button><button data-a="phbtn"><i class="ti ti-camera" aria-hidden="true"></i> Photo</button><button data-a="del" data-i="${b.id}" aria-label="Supprimer" style="color:var(--text-danger)"><i class="ti ti-trash" aria-hidden="true"></i></button></div><input type="file" id="ph" accept="image/*" data-ch="photo" data-i="${b.id}" style="display:none" aria-label="Photo de l'étiquette"/>`}</div>`;
}
function sorter(){
 const f={urgence:(a,b)=>PRI[st(a)]-PRI[st(b)]||win(a)[1]-win(b)[1],mill:(a,b)=>a.mill-b.mill,prix:(a,b)=>(+b.prix||0)-(+a.prix||0),nom:(a,b)=>a.nom.localeCompare(b.nom,'fr')};
 return f[U.sort];
}
function wizCounts(){return U.nr.counts.map((n,i)=>`<div class="row" style="margin:4px 0"><label for="nc${i}" class="muted">Étagère ${i+1} : bouteilles</label><input id="nc${i}" type="number" min="1" max="16" data-in="nrc" data-i="${i}" value="${n}" style="width:84px"/></div>`).join('')}
function wizard(){
 return`<div class="card" style="margin-top:10px"><h3>Construire un casier</h3><p class="muted" style="margin:0 0 4px">Indiquez le nombre d'étagères, puis le nombre de bouteilles de chacune. Elles peuvent être différentes.</p>
 <label class="lbl" for="nrnom">Nom du casier</label><input id="nrnom" data-in="nrnom" value="${esc(U.nr.nom)}" placeholder="Casier C · garde" style="width:100%"/>
 <label class="lbl" for="nrn">Nombre d'étagères</label><input id="nrn" type="number" min="1" max="12" data-in="nrn" value="${U.nr.n}" style="width:100%"/>
 <div id="nrc" style="margin-top:6px">${wizCounts()}</div><div class="err" id="e_nr" aria-live="polite"></div>
 <div class="btns"><button class="pri" data-a="nrmk">Créer le casier</button></div></div>`;
}
function bodyHtml(){
 const sb=S.bottles.find(x=>x.id===U.sel);
 if(U.view==='liste'&&!U.edit){
  const L=S.bottles.filter(match).sort(sorter());
  if(!L.length)return'<p class="muted">Aucune bouteille ne correspond.</p>';
  return L.map(b=>`<div class="li" data-a="bot" data-i="${b.id}" role="button" tabindex="0" style="${U.sel===b.id?'background:var(--bg-neutral)':''}"><span class="dotc" style="background:${TC[b.type]}"></span><div style="flex:1;min-width:0"><div style="font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(b.nom)} ${b.mill}</div><div class="muted">${esc(kb(b).n)} · ${esc(rname(b.s[0]))} · étagère ${b.s[1]+1}</div></div>${stb(b)}</div>${sb&&sb.id===b.id?detail(b):''}`).join('');
 }
 const P=new Map(S.bottles.map(b=>[b.s.join('-'),b]));let h='';
 S.racks.forEach((r,i)=>{h+=rack(i,P);if(sb&&sb.s[0]===i&&!U.edit)h+=detail(sb)});
 return h;
}
function soon(){
 const seen=new Set(),out=[];
 S.bottles.filter(b=>['passe','vite','apogee'].includes(st(b))).sort((a,b)=>PRI[st(a)]-PRI[st(b)]||win(a)[1]-win(b)[1]).forEach(b=>{if(out.length<3&&!seen.has(pk(b))){seen.add(pk(b));out.push(b)}});
 return out;
}
function welcome(){
 return`<div class="card"><h3>Bienvenue à la cave</h3><p class="muted" style="margin:0 0 8px">Bâtissez votre cave étagère par étagère, ou explorez d'abord. Vos données restent sur cet appareil.</p>
 <div class="btns" style="margin-top:0;flex-direction:column"><button class="pri" data-a="wbuild">Construire ma cave</button><button data-a="wdemo">Explorer une cave de démonstration</button><button data-a="wcsv">Importer un fichier CSV</button></div></div>`;
}
function cave(){
 if(!S.bottles.length&&!S.onb&&!S.hist.length&&!S.racks.length)return welcome();
 if(!S.racks.length)U.edit=true;
 const n=S.bottles.length,tot=ncells(),nb=S.bottles.filter(b=>['ouvrir','apogee','vite','passe'].includes(st(b))).length;
 const nd=S.bottles.filter(b=>!b.rappelFait&&dto(due(b))<=0).length;
 const F2=[['all','Tout'],['rouge','Rouge'],['blanc','Blanc'],['rose','Rosé'],['bulles','Bulles'],['boire','À boire']];
 let h=`<div class="row" style="margin-bottom:8px"><span class="muted">${n} bouteilles · ${tot-n} places libres · ${nb} prêtes</span><div style="display:flex;gap:6px"><button data-a="editmode" style="font-size:13px;height:auto;padding:5px 10px;min-height:34px">${U.edit?'Terminer':'<i class="ti ti-ruler-2" aria-hidden="true"></i> Plan'}</button>${U.edit?'':'<button class="pri" data-a="addtab" style="font-size:13px;height:auto;padding:5px 12px;min-height:34px"><i class="ti ti-plus" aria-hidden="true"></i> Ajouter</button>'}</div></div>`;
 if(U.edit){
  h+=`<div class="card" style="background:var(--bd-bg);border-color:var(--bd)"><span style="font-size:13px;color:var(--bd-tx)">Mode plan : touchez + pour agrandir une étagère vers la droite ou une colonne vers le bas, × pour retirer un emplacement vide. Chaque étagère peut avoir un nombre différent de places.</span></div><div id="racks">${bodyHtml()}</div>${wizard()}`;
  return h;
 }
 if(S.bottles.length>10&&(!S.lastExp||dto(new Date(S.lastExp+'T12:00:00'))<-30))h+=`<div class="card row" style="border-color:var(--border-warning);background:var(--bg-warning)"><span style="font-size:13px;color:var(--text-warning)">Pensez à exporter une sauvegarde</span><button data-a="tab" data-t="plus" style="font-size:12px;height:auto;padding:4px 10px">Ouvrir</button></div>`;
 if(nd)h+=`<div class="card row" style="border-color:var(--bd)"><span style="font-size:13px">${nd} rappel(s) à traiter</span><button data-a="tab" data-t="rappels" style="font-size:12px;height:auto;padding:4px 10px">Voir</button></div>`;
 if(U.filter==='all'&&!U.q){const s=soon();if(s.length)h+=`<div class="card"><div class="muted" style="margin-bottom:4px">À ouvrir en priorité</div>${s.map(b=>`<div class="row" style="padding:4px 0"><span style="font-size:13px">${esc(b.nom)} ${b.mill}</span>${stb(b)}</div>`).join('')}</div>`}
 h+=`<label class="sr-only" for="q">Rechercher</label><input id="q" data-in="q" placeholder="Rechercher un nom, domaine, région, millésime" value="${esc(U.q)}" style="width:100%;margin-bottom:8px"/>
 <div class="chips" role="group" aria-label="Filtre">${F2.map(f=>`<button class="chip ${U.filter===f[0]?'on':''}" data-a="filt" data-f="${f[0]}" aria-pressed="${U.filter===f[0]}">${f[1]}</button>`).join('')}</div>
 <div class="row" style="margin-bottom:8px"><div class="chips" style="margin:0" role="group" aria-label="Affichage"><button class="chip ${U.view==='plan'?'on':''}" data-a="view" data-v="plan" aria-pressed="${U.view==='plan'}">Plan</button><button class="chip ${U.view==='liste'?'on':''}" data-a="view" data-v="liste" aria-pressed="${U.view==='liste'}">Liste</button></div>${U.view==='liste'?`<label class="sr-only" for="srt">Tri</label><select id="srt" data-ch="sort" style="width:auto"><option value="urgence" ${U.sort==='urgence'?'selected':''}>Tri : urgence</option><option value="mill" ${U.sort==='mill'?'selected':''}>Tri : millésime</option><option value="prix" ${U.sort==='prix'?'selected':''}>Tri : prix</option><option value="nom" ${U.sort==='nom'?'selected':''}>Tri : nom</option></select>`:''}</div>`;
 if(U.hl.length)h+=`<div class="card row" style="border-color:var(--bd)"><span class="muted">${U.hl.length} bouteille(s) surlignée(s)</span><button data-a="clh" style="font-size:12px;height:auto;padding:4px 10px">Effacer</button></div>`;
 if(U.moving){const b=S.bottles.find(x=>x.id===U.moving);h+=`<div class="card row" style="border-color:var(--bd);background:var(--bd-bg)"><span style="font-size:13px;color:var(--bd-tx)">Touchez un emplacement libre (vue Plan) pour déplacer « ${esc(b.nom)} »</span><button data-a="mvx" style="font-size:12px;height:auto;padding:4px 10px">Annuler</button></div>`}
 h+=`<div id="racks">${bodyHtml()}</div><div class="muted" style="margin-top:10px;line-height:1.8">Anneau : <span style="color:var(--text-accent)">à attendre</span> · <span style="color:var(--text-success)">à boire</span> · <span style="color:var(--text-warning)">boire vite</span> · <span style="color:var(--text-danger)">passé</span>.</div>`;
 return h;
}
const tagsOf=()=>{const x=norm(U.txt),t=new Set(U.tags);Object.keys(KW).forEach(k=>{if(x.includes(k))t.add(KW[k])});return[...t]};
function pairRes(){
 const tags=tagsOf();if(!tags.length)return`<p class="muted">Choisissez un type de plat ou décrivez-le ci-dessus.</p>`;
 const need=Math.max(1,Math.ceil((+U.n||1)/3)),db=Math.max(...tags.map(t=>IM[t]||2)),grp={};
 S.bottles.forEach(b=>{const k=kb(b);let s=0,why=[];tags.forEach(t=>{const i=k.a.indexOf(t);if(i>=0){s+=40-i*8;why.push(DL[t])}});if(!why.length)return;
  const sx=st(b);s+={apogee:30,ouvrir:20,vite:28,attendre:-50,passe:-10}[sx];
  const dif=Math.abs(db-wbody(k));s-=dif*12;
  const px=+b.prix||0;if(U.occ==='jour'){if(px>30)s-=Math.min(30,px-30)}else s+=Math.min(15,px/5);
  const key=pk(b);if(!grp[key])grp[key]={b:b,s:s,why:why,dif:dif,ids:[]};grp[key].ids.push(b.id)});
 const L=Object.values(grp).sort((a,b)=>b.s-a.s).slice(0,3);
 if(!L.length)return`<div class="card"><p style="margin:0">Aucune bouteille en cave ne s'accorde à ce plat.</p><p class="muted" style="margin:6px 0 0">Piste : un blanc sec ou des bulles passent sur la plupart des plats. Ajoutez-en à votre liste d'achat.</p></div>`;
 return`<p class="muted" style="margin:0 0 8px">Pour ${+U.n||1} convive(s) : prévoir ${need} bouteille(s) d'un même vin.</p>`+L.map((x,i)=>{const k=kb(x.b),m=x.ids.length;return`<div class="card" style="${i===0?'border:2px solid var(--bd)':''}">${i===0?`<div style="margin-bottom:6px">${bbadge('Choix optimal')}</div>`:''}
 <div class="row" style="align-items:flex-start"><div><div style="font-weight:500">${esc(x.b.nom)} ${x.b.mill}</div><div class="muted">${esc(k.n)} · ${m} en cave${x.b.prix?' · '+esc(x.b.prix)+' €':''}</div></div>${stb(x.b)}</div>
 <p class="muted" style="margin:8px 0 0">Accord : ${x.why.join(', ')} · ${x.dif===0?'puissance adaptée':x.dif===1?'puissance proche':'puissance différente'}<br>Service ${k.tp}${k.ca?' · carafer '+k.ca+' min (à sortir à l\'avance)':' · pas de carafage'}<br>Fenêtre ${win(x.b).join('–')}</p>
 ${m<need?`<div style="margin-top:6px">${badge('warning','Stock court : '+m+'/'+need)}</div>`:''}
 <div class="btns"><button data-a="see" data-i="${x.ids.join(',')}"><i class="ti ti-map-pin" aria-hidden="true"></i> Voir en cave</button></div></div>`}).join('');
}
function plats(){
 return`<p class="muted" style="margin:0 0 8px">L'accord tient compte du plat, de la puissance, de l'occasion, puis de la maturité de chaque bouteille.</p>
 <div class="chips">${DISH.map(d=>`<button class="chip ${U.tags.includes(d)?'on':''}" data-a="dish" data-d="${d}" aria-pressed="${U.tags.includes(d)}">${DL[d]}</button>`).join('')}</div>
 <div class="chips" role="group" aria-label="Occasion"><button class="chip ${U.occ==='jour'?'on':''}" data-a="occ" data-o="jour" aria-pressed="${U.occ==='jour'}">Tous les jours</button><button class="chip ${U.occ==='occ'?'on':''}" data-a="occ" data-o="occ" aria-pressed="${U.occ==='occ'}">Occasion</button></div>
 <div class="g2"><div><label class="lbl" for="txt">Décrire le plat</label><input id="txt" data-in="txt" value="${esc(U.txt)}" placeholder="magret, risotto…" style="width:100%"/></div><div><label class="lbl" for="nb">Convives</label><input id="nb" type="number" min="1" max="30" data-in="n" value="${esc(U.n)}" style="width:100%"/></div></div>
 <div id="res" aria-live="polite" style="margin-top:12px">${pairRes()}</div>`;
}
function ics(list){
 const p=n=>String(n).padStart(2,'0'),c2=s=>String(s).replace(/[\\;,\n]/g,' ');
 const ev=list.map(b=>{const d=due(b);return['BEGIN:VEVENT','UID:cave-'+b.id+'@lacaveagigi','DTSTAMP:'+iso(T).replace(/-/g,'')+'T080000Z','DTSTART;VALUE=DATE:'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate()),'SUMMARY:La cave a gigi - point : '+c2(b.nom)+' '+b.mill,'DESCRIPTION:Entree en cave le '+b.entree+'. Garder ou boire ?','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Rappel cave','TRIGGER:PT9H','END:VALARM','END:VEVENT'].join('\r\n')});
 return'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//La cave a gigi//FR\r\n'+ev.join('\r\n')+'\r\nEND:VCALENDAR';
}
function dlf(name,txt,mime){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime}));a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Fichier prêt')}catch(e){toast('Téléchargement indisponible ici')}}
function rappels(){
 const P=S.bottles.filter(b=>!b.rappelFait).sort((a,b)=>due(a)-due(b));
 const now=P.filter(b=>dto(due(b))<=0),next=P.filter(b=>dto(due(b))>0).slice(0,6);
 const att=S.bottles.filter(b=>['vite','passe'].includes(st(b)));
 const item=b=>{const d=dto(due(b));return`<div class="card"><div class="row" style="align-items:flex-start"><div><div style="font-weight:500">${esc(b.nom)} ${b.mill}</div><div class="muted">Entrée le ${fmt(b.entree)}</div></div>${d<=0?badge('danger','Il y a '+(-d)+' j'):badge('neutral','Dans '+d+' j')}</div>
 <p class="muted" style="margin:6px 0 0">Point : garder, ou boire ? Statut ${stb(b)}</p>
 <div class="btns"><button class="pri" data-a="rok" data-i="${b.id}"><i class="ti ti-check" aria-hidden="true"></i> Fait</button><button data-a="snz" data-i="${b.id}">Reporter 3 mois</button><button data-a="ics" data-i="${b.id}"><i class="ti ti-calendar-plus" aria-hidden="true"></i> .ics</button><button data-a="see" data-i="${b.id}">Voir</button></div></div>`};
 return`<div class="row" style="margin-bottom:8px"><h3 style="margin:0">À traiter (${now.length})</h3><button data-a="icsall" style="font-size:12px;height:auto;padding:4px 10px"><i class="ti ti-calendar-plus" aria-hidden="true"></i> Tout exporter</button></div>
 ${now.length?now.map(item).join(''):'<p class="muted">Rien à traiter pour le moment.</p>'}
 ${att.length?`<h3 style="margin-top:14px">À boire en priorité (${att.length})</h3><div class="card">${att.map(b=>`<div class="row" style="padding:4px 0"><span>${esc(b.nom)} ${b.mill}</span>${stb(b)}</div>`).join('')}</div>`:''}
 <h3 style="margin-top:14px">À venir</h3>${next.length?next.map(item).join(''):'<p class="muted">Aucun rappel planifié.</p>'}
 <p class="muted">Alertes iPhone : exportez le .ics et ouvrez-le pour l'ajouter au calendrier avec une alarme à 9 h.</p>`;
}
function bar(l,n,m,c){return`<div style="margin:7px 0"><div class="row" style="font-size:13px"><span>${l}</span><span class="muted">${n}</span></div><div class="bar"><i style="width:${m?Math.round(n/m*100):0}%;background:${c}"></i></div></div>`}
function cols(arr,lab){const m=Math.max(1,...arr);return`<div class="cols" role="img" aria-label="${esc(lab)}">${arr.map(v=>`<div><i style="height:${Math.round(v/m*100)}%;min-height:${v?3:0}px"></i><span>${v}</span></div>`).join('')}</div>`}
function suivi(){
 const B=S.bottles,n=B.length,tot=ncells();
 const val=B.reduce((a,b)=>a+(+b.prix||0),0);
 const by=f=>{const o={};B.forEach(b=>{const k=f(b);o[k]=(o[k]||0)+1});return o};
 const ty=by(b=>b.type),ss=by(b=>st(b)),rg=by(b=>kb(b).r);
 const mx=o=>Math.max(1,...Object.values(o));
 const rated=S.hist.filter(h=>h.note),avg=rated.length?(rated.reduce((a,h)=>a+h.note,0)/rated.length).toFixed(1).replace('.',','):'—';
 const last12=S.hist.filter(h=>dto(new Date(h.bu+'T12:00:00'))>-365).length;
 const auto=last12>=3&&n?Math.round(n/(last12/12)):null;
 const waves=[];for(let y=Y;y<Y+10;y++)waves.push(B.filter(b=>{const w=win(b);return w[0]<=y&&y<=w[1]}).length);
 const mo=[];for(let i=11;i>=0;i--){const d=new Date(T.getFullYear(),T.getMonth()-i,1);mo.push(S.hist.filter(h=>{const x=new Date(h.bu+'T12:00:00');return x.getFullYear()===d.getFullYear()&&x.getMonth()===d.getMonth()}).length)}
 const SC={accent:'var(--fill-accent)',success:'var(--fill-success)',warning:'var(--fill-warning)',danger:'var(--fill-danger)'};
 const hcost=S.hist.reduce((a,h)=>a+(+h.prix||0),0);
 return`<div class="g2" style="margin-bottom:10px"><div class="met"><span class="muted">En cave</span><b>${n}</b></div><div class="met"><span class="muted">Valeur d'achat</span><b>${Math.round(val).toLocaleString('fr-FR')} €</b></div><div class="met"><span class="muted">Remplissage</span><b>${tot?Math.round(n/tot*100):0} %</b></div><div class="met"><span class="muted">Autonomie</span><b>${auto===null?'—':auto+' mois'}</b></div><div class="met"><span class="muted">Bues · note moy.</span><b>${S.hist.length} · ${avg}</b></div><div class="met"><span class="muted">Prix moyen</span><b>${n?Math.round(val/n):0} €</b></div></div>
 <div class="card"><h3>Vagues de maturité</h3><div class="muted">Bouteilles dans leur fenêtre, ${Y} à ${Y+9}</div>${cols(waves,'Bouteilles en fenêtre de dégustation par année')}<div class="row muted" style="margin-top:2px"><span>${Y}</span><span>${Y+9}</span></div></div>
 <div class="card"><h3>Consommation, 12 derniers mois</h3>${cols(mo,'Bouteilles bues par mois')}<div class="muted" style="margin-top:2px">Dépense des bouteilles bues : ${Math.round(hcost)} €</div></div>
 <div class="card"><h3>Par couleur</h3>${Object.keys(ty).map(k=>bar(TL[k],ty[k],mx(ty),TC[k])).join('')||'<p class="muted">Cave vide.</p>'}</div>
 <div class="card"><h3>Par maturité</h3>${Object.keys(ST).filter(k=>ss[k]).map(k=>bar(ST[k][0],ss[k],mx(ss),SC[ST[k][1]])).join('')||'<p class="muted">—</p>'}</div>
 <div class="card"><h3>Par région</h3>${Object.keys(rg).sort((a,b)=>rg[b]-rg[a]).map(k=>bar(esc(k),rg[k],mx(rg),'var(--bd)')).join('')||'<p class="muted">—</p>'}</div>
 <div class="card"><h3>Dégustations</h3>${S.hist.length?S.hist.slice().reverse().slice(0,8).map((h,i)=>{const ix=S.hist.length-1-i;return`<div style="padding:6px 0;border-top:${i?'.5px solid var(--border)':'none'}"><div class="row"><span style="font-size:13px">${esc(h.nom)} ${h.mill}</span><span class="muted">${fmt(h.bu)}</span></div><div class="row"><span style="color:var(--text-warning);font-size:13px">${h.note?stars(h.note):'<span class="muted">Sans note</span>'}</span><button data-a="rebuy" data-i="${ix}" style="font-size:12px;height:auto;padding:3px 10px">Racheter</button></div>${h.com?`<div class="muted">${esc(h.com)}</div>`:''}</div>`}).join(''):'<p class="muted">Aucune pour l\'instant : « Ouvrir » sur une fiche alimente l\'historique.</p>'}</div>`;
}
function csvOut(){
 const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 return'\uFEFF'+['nom','domaine','appellation','couleur','millesime','prix','garde_de','garde_a','entree','casier','etagere','place'].join(';')+'\n'+S.bottles.map(b=>[b.nom,b.dom,kb(b).n,TL[b.type],b.mill,b.prix,b.g0,b.g1,b.entree,rname(b.s[0]),b.s[1]+1,b.s[2]+1].map(q).join(';')).join('\n');
}
function parseCSV(t){
 const L=t.replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim());if(L.length<2)return null;
 const sep=(L[0].match(/;/g)||[]).length>=(L[0].match(/,/g)||[]).length?';':',';
 const sp=l=>{const o=[];let c='',q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===sep&&!q){o.push(c);c=''}else c+=ch}o.push(c);return o.map(s=>s.trim())};
 const H=sp(L[0]).map(norm);
 return L.slice(1).map(l=>{const v=sp(l),o={};H.forEach((h,i)=>o[h]=v[i]);return o});
}
const tmap=s=>{s=norm(s);return/roug|red/.test(s)?'rouge':/blanc|white/.test(s)?'blanc':/ros/.test(s)?'rose':/bull|champ|effer|spark|cremant/.test(s)?'bulles':''};
function importRows(rows){
 let ok=0,skip=0,full=0;
 rows.forEach(o=>{
  const nom=o.nom||o.cuvee||o.wine||o.name,mill=parseInt(o.millesime||o.vintage||o.annee||o.year,10),qty=Math.min(12,parseInt(o.qte||o.quantite||o.quantity,10)||1);
  if(!nom||!(mill>=1950&&mill<=Y)){skip++;return}
  const ap=norm(o.appellation||o.region||'');let app='';
  Object.keys(KB).forEach(k=>{if(!app&&ap&&(norm(KB[k].n).includes(ap)||ap.includes(norm(KB[k].n))))app=k});
  const type=tmap(o.couleur||o.type||o.color)||(app?KB[app].t:'rouge'),k=KB[app]||GEN[type];
  const r=addB({nom:nom,dom:o.domaine||o.producteur||o.producer||'',app:app,type:type,mill:mill,cepage:o.cepages||o.cepage||k.c,prix:parseFloat(String(o.prix||o.price||'').replace(',','.'))||'',g0:k.g[0],g1:k.g[1],entree:o.entree&&/^\d{4}-\d{2}-\d{2}$/.test(o.entree)?o.entree:iso(T)},qty);
  if(r)ok++;else full++;
 });
 return{ok:ok,skip:skip,full:full};
}
function plus(){
 let snaps=[];try{snaps=JSON.parse(localStorage.getItem('cave_snaps')||'[]')}catch(e){}
 return`<h3>Liste d'achat</h3>
 <div class="card">${S.wish.length?S.wish.map(w=>`<div class="row" style="padding:5px 0"><div style="min-width:0"><div style="font-size:13px">${esc(w.nom)}</div><div class="muted">${w.prix?esc(w.prix)+' € visé':'—'}</div></div><div style="display:flex;gap:4px"><button data-a="wbuy" data-i="${w.id}" style="font-size:12px;height:auto;padding:4px 10px">Acheté</button><button data-a="wdel" data-i="${w.id}" aria-label="Retirer" style="font-size:12px;height:auto;padding:4px 8px"><i class="ti ti-x" aria-hidden="true"></i></button></div></div>`).join(''):'<p class="muted" style="margin:0">Rien pour le moment. Notez ici les vins à racheter ou à découvrir.</p>'}
 <div class="g2" style="margin-top:8px"><div><label class="sr-only" for="wn">Vin à acheter</label><input id="wn" data-in="wn" placeholder="Vin à acheter" style="width:100%"/></div><div><label class="sr-only" for="wp">Prix visé</label><input id="wp" data-in="wp" type="number" min="0" placeholder="Prix visé (€)" style="width:100%"/></div></div><div class="err" id="e_w"></div><div class="btns"><button data-a="wadd2">Ajouter à la liste</button></div></div>
 <h3 style="margin-top:16px">Plan de cave</h3><div class="card"><p class="muted" style="margin:0">Casiers, étagères et places se modifient dans l'onglet Cave, bouton Plan. ${S.racks.length} casier(s), ${ncells()} places.</p><div class="btns"><button data-a="gotoplan">Ouvrir le plan</button></div></div>
 <h3 style="margin-top:16px">Import et export</h3><p class="muted" style="margin:0 0 8px">Colonnes reconnues : nom, domaine, appellation, couleur, millesime, quantite, prix. Séparateur ; ou ,</p>
 <label class="sr-only" for="csv">Contenu CSV</label><textarea id="csv" data-in="csv" placeholder="Collez un CSV ici, ou choisissez un fichier">${esc(U.csv)}</textarea><div class="err" id="e_csv" aria-live="polite"></div>
 <div class="btns"><button data-a="csvimp">Importer le texte</button><button data-a="csvfile">Choisir un fichier</button><button data-a="csvexp">Exporter CSV</button></div><input type="file" id="csvf" accept=".csv,text/csv,text/plain" data-ch="csvfile" style="display:none" aria-label="Fichier CSV"/>
 <h3 style="margin-top:16px">Sauvegarde</h3><p class="muted" style="margin:0 0 8px">Dernier export : ${S.lastExp?fmt(S.lastExp):'jamais'}. Une copie automatique est gardée chaque jour (3 dernières).</p>
 <label class="sr-only" for="io">Données JSON</label><textarea id="io" data-in="io" placeholder="Collez ici une sauvegarde JSON à importer">${esc(U.io)}</textarea><div class="err" id="e_io" aria-live="polite"></div>
 <div class="btns"><button data-a="exp">Afficher</button><button data-a="expf">Télécharger .json</button><button data-a="cp">Copier</button><button data-a="imp">Importer</button></div>
 ${snaps.length?`<div class="card" style="margin-top:10px"><div class="muted" style="margin-bottom:4px">Copies automatiques</div>${snaps.map((s,i)=>`<div class="row" style="padding:4px 0"><span style="font-size:13px">${fmt(s.d)} · ${s.n} bouteilles</span><button data-a="restore" data-i="${i}" style="font-size:12px;height:auto;padding:4px 10px">Restaurer</button></div>`).join('')}</div>`:''}
 <h3 style="margin-top:16px">Données</h3><div class="btns" style="margin-top:0"><button data-a="vide">Vider la cave</button><button data-a="demo">Charger la démo</button></div>
 <h3 style="margin-top:16px">Confidentialité</h3><p class="muted" style="margin:0">Les données sont stockées sur cet appareil et synchronisées avec votre cave partagée. Exportez régulièrement une sauvegarde.</p>`;
}
function fld(id,lab,type,extra){return`<label class="lbl" for="f_${id}">${lab}</label><input id="f_${id}" data-f="${id}" type="${type||'text'}" value="${esc(F[id])}" ${extra||''} style="width:100%"/><div class="err" id="e_${id}">${esc(U.err[id]||'')}</div>`}
function add(){
 const ed=U.editId,sl=U.slot?`${rname(U.slot[0])} · étagère ${U.slot[1]+1} · place ${U.slot[2]+1}`:'automatique';
 const opts=Object.keys(KB).sort((a,b)=>KB[a].r.localeCompare(KB[b].r)||KB[a].n.localeCompare(KB[b].n)).map(k=>`<option value="${k}" ${F.app===k?'selected':''}>${KB[k].r} · ${KB[k].n}</option>`).join('');
 return`<div class="card"><div class="row" style="align-items:flex-start"><h3 style="margin:0">${ed?'Modifier la bouteille':'Nouvelle bouteille'}</h3>${ed?'':`<span class="muted" style="text-align:right">Place : ${esc(sl)}</span>`}</div>
 ${fld('nom','Cuvée *')}${fld('dom','Domaine')}
 <label class="lbl" for="f_app">Appellation (préremplit la fiche)</label><select id="f_app" data-f="app" style="width:100%"><option value="">Autre / non listée</option>${opts}</select>
 <label class="lbl" for="f_type">Couleur</label><select id="f_type" data-f="type" style="width:100%">${Object.keys(TL).map(k=>`<option value="${k}" ${F.type===k?'selected':''}>${TL[k]}</option>`).join('')}</select>
 <div class="g2"><div>${fld('mill','Millésime *','number','min="1950" max="'+Y+'"')}</div>${ed?'<div></div>':`<div>${fld('qty','Quantité','number','min="1" max="12"')}</div>`}
 <div>${fld('prix','Prix (€)','number','min="0"')}</div><div>${fld('entree','Date d\'entrée','date')}</div>
 <div>${fld('g0','Garde dès (ans)','number','min="0"')}</div><div>${fld('g1','Garde jusqu\'à (ans)','number','min="0"')}</div></div>
 ${fld('cepage','Cépages')}
 <div class="btns"><button class="pri" data-a="save" data-more="0">${ed?'Enregistrer':'Ajouter'}</button>${ed?'':'<button data-a="save" data-more="1">Ajouter et continuer</button>'}<button data-a="cancel">Annuler</button>${U.slot&&!ed?'<button data-a="noslot">Place auto</button>':''}</div>
 <div class="err" id="e_all" aria-live="polite">${esc(U.err.all||'')}</div></div>`;
}
function render(){
 nav();const v=$('#view');
 v.innerHTML=U.tab==='cave'?cave():U.tab==='plats'?plats():U.tab==='rappels'?rappels():U.tab==='suivi'?suivi():U.tab==='plus'?plus():add();
 if(U.tab==='cave'&&U.sel&&!U.edit){try{const d=$('#det');if(d)d.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
}
const NOSLOT='Aucune place libre : ajoutez des emplacements dans Cave, bouton Plan';
const A={
 tab(e){U.tab=e.dataset.t;U.err={};U.editId=null;if(U.tab!=='add')U.slot=null;if(U.tab!=='cave')U.edit=false;render()},
 gotoplan(){U.tab='cave';U.edit=true;U.view='plan';render()},
 editmode(){U.edit=!U.edit;U.view='plan';U.sel=null;U.moving=null;render()},
 addtab(){if(!S.racks.length){U.edit=true;U.tab='cave';toast('Construisez d\'abord un casier');render();return}F=blank();U.editId=null;U.tab='add';render()},
 cancel(){U.tab='cave';U.editId=null;U.slot=null;F=blank();U.err={};render()},
 filt(e){U.filter=e.dataset.f;render()},
 view(e){U.view=e.dataset.v;render()},
 clh(){U.hl=[];render()},
 bot(e){if(U.moving){toast('Choisissez un emplacement libre');return}const id=+e.dataset.i;U.sel=U.sel===id?null:id;U.tasting=null;render()},
 slot(e){const s=[+e.dataset.r,+e.dataset.w,+e.dataset.c];
  if(U.moving){const b=S.bottles.find(x=>x.id===U.moving);b.s=s;U.sel=b.id;U.moving=null;save();toast('Bouteille déplacée');render()}
  else{F=blank();U.editId=null;U.slot=s;U.tab='add';render()}},
 cadd(e){const rk=S.racks[+e.dataset.k],r=+e.dataset.r,c=+e.dataset.c;if(r>15||c>15){toast('Taille maximale atteinte');return}const k=r+','+c;if(!rk.cells.includes(k))rk.cells.push(k);save();render()},
 cdel(e){const i=+e.dataset.k,r=+e.dataset.r,c=+e.dataset.c,rk=S.racks[i];if(S.bottles.some(b=>b.s[0]===i&&b.s[1]===r&&b.s[2]===c)){toast('Emplacement occupé');return}rk.cells=rk.cells.filter(x=>x!==r+','+c);save();render()},
 shadd(e){const rk=S.racks[+e.dataset.k];let mr=-1;rk.cells.forEach(x=>{mr=Math.max(mr,+x.split(',')[0])});if(mr>=15){toast('Taille maximale atteinte');return}const len=mr<0?6:rk.cells.filter(x=>+x.split(',')[0]===mr).length;for(let c=0;c<len;c++)rk.cells.push((mr+1)+','+c);save();render()},
 rkdel(e){const k=+e.dataset.k;if(S.bottles.some(b=>b.s[0]===k)){toast('Ce casier contient des bouteilles');return}
  snapU();S.racks.splice(k,1);S.bottles.forEach(b=>{if(b.s[0]>k)b.s[0]--});save();toast('Casier supprimé',1);render()},
 nrmk(){const w=U.nr,er=$('#e_nr');if(!w.counts.length||!w.counts.every(n=>n>=1&&n<=16)){er.textContent='Chaque étagère doit contenir entre 1 et 16 bouteilles';return}
  S.racks.push(mkRack(w.nom.trim()||'Casier '+String.fromCharCode(65+S.racks.length),w.counts));S.onb=true;U.nr={nom:'',n:4,counts:[6,6,6,6]};save();toast('Casier créé');render()},
 mv(e){U.moving=+e.dataset.i;U.view='plan';render()},
 mvx(){U.moving=null;render()},
 del(e){snapU();const id=+e.dataset.i;S.bottles=S.bottles.filter(b=>b.id!==id);U.sel=null;save();toast('Bouteille supprimée',1);render()},
 dup(e){const b=S.bottles.find(x=>x.id===+e.dataset.i);const r=addB(Object.assign({},b,{rappelFait:false}),1);if(!r){toast(NOSLOT);return}save();U.sel=r[0].id;toast('Bouteille ajoutée');render()},
 edit(e){const b=S.bottles.find(x=>x.id===+e.dataset.i);F=Object.assign(blank(),{nom:b.nom,dom:b.dom||'',app:b.app||'',type:b.type,mill:b.mill,cepage:b.cepage||'',prix:b.prix||'',g0:b.g0,g1:b.g1,entree:b.entree});U.editId=b.id;U.tab='add';render()},
 phbtn(){const f=$('#ph');if(f)f.click()},
 open(e){U.tasting={id:+e.dataset.i,n:0,c:''};render()},
 star(e){U.tasting.n=+e.dataset.n;render();const t=$('#tcom');if(t)t.value=U.tasting.c},
 tno(){U.tasting=null;render()},
 tok(e){snapU();const id=+e.dataset.i,b=S.bottles.find(x=>x.id===id);S.hist.push(Object.assign({},b,{bu:iso(T),note:U.tasting.n,com:U.tasting.c.trim()}));S.bottles=S.bottles.filter(x=>x.id!==id);U.sel=null;U.tasting=null;save();toast('Dégustation enregistrée',1);render()},
 rebuy(e){const h=S.hist[+e.dataset.i];F=Object.assign(blank(),{nom:h.nom,dom:h.dom||'',app:h.app||'',type:h.type,mill:h.mill,cepage:h.cepage||'',prix:h.prix||'',g0:h.g0,g1:h.g1});U.slot=null;U.editId=null;U.tab='add';toast('Fiche préremplie');render()},
 dish(e){const d=e.dataset.d,i=U.tags.indexOf(d);if(i>=0)U.tags.splice(i,1);else U.tags.push(d);render()},
 occ(e){U.occ=e.dataset.o;render()},
 see(e){U.hl=e.dataset.i.split(',').map(Number);U.filter='all';U.q='';U.sel=null;U.view='plan';U.edit=false;U.tab='cave';render()},
 rok(e){const b=S.bottles.find(x=>x.id===+e.dataset.i);b.rappelFait=true;save();toast('Rappel clôturé');render()},
 snz(e){const b=S.bottles.find(x=>x.id===+e.dataset.i);b.snooze=iso(addD(T,90));save();toast('Reporté de 3 mois');render()},
 ics(e){const b=S.bottles.find(x=>x.id===+e.dataset.i);dlf('rappel-cave.ics',ics([b]),'text/calendar')},
 icsall(){const L=S.bottles.filter(b=>!b.rappelFait);if(!L.length){toast('Rien à exporter');return}dlf('rappels-cave.ics',ics(L),'text/calendar')},
 undo(){if(!U.undo)return;S=JSON.parse(U.undo);U.undo=null;U.sel=null;flush();toast('Action annulée');render()},
 vide(){snapU();S=Object.assign(freshS(),{racks:S.racks,onb:true});U.sel=null;U.hl=[];save();toast('Cave vidée',1);render()},
 demo(){snapU();seed();U.sel=null;U.hl=[];U.edit=false;save();toast('Démo chargée',1);render()},
 wdemo(){seed();save();render()},
 wbuild(){S.onb=true;U.edit=true;save();render()},
 wcsv(){S.onb=true;save();U.tab='plus';render()},
 noslot(){U.slot=null;render()},
 wadd2(){const n=($('#wn').value||'').trim(),er=$('#e_w');if(!n){er.textContent='Indiquez un nom de vin';return}S.wish.push({id:Date.now(),nom:n,prix:$('#wp').value});save();render()},
 wdel(e){S.wish=S.wish.filter(w=>w.id!==+e.dataset.i);save();render()},
 wbuy(e){const w=S.wish.find(x=>x.id===+e.dataset.i);F=Object.assign(blank(),{nom:w.nom,prix:w.prix||''});S.wish=S.wish.filter(x=>x.id!==w.id);save();U.editId=null;if(!S.racks.length){A.addtab();return}U.tab='add';render()},
 csvimp(){const er=$('#e_csv'),rows=parseCSV(U.csv);if(!rows){er.textContent='CSV vide ou invalide : une ligne d\'en-tête puis les bouteilles';return}snapU();const r=importRows(rows);save();U.csv='';U.tab='cave';toast(r.ok+' importée(s)'+(r.skip?', '+r.skip+' ignorée(s)':'')+(r.full?', plus de place pour '+r.full:''),1);render()},
 csvfile(){$('#csvf').click()},
 csvexp(){if(!S.bottles.length){toast('Cave vide');return}dlf('ma-cave.csv',csvOut(),'text/csv')},
 exp(){U.io=JSON.stringify(S);S.lastExp=iso(T);save();render()},
 expf(){S.lastExp=iso(T);save();dlf('la-cave-a-gigi.json',JSON.stringify(S),'application/json')},
 cp(){const t=JSON.stringify(S);S.lastExp=iso(T);save();try{navigator.clipboard.writeText(t).then(()=>toast('Copié'),()=>{U.io=t;render();toast('Copie bloquée : texte affiché')})}catch(x){U.io=t;render();toast('Copie bloquée : texte affiché')}},
 restore(e){try{const a=JSON.parse(localStorage.getItem('cave_snaps')||'[]'),s=a[+e.dataset.i];snapU();S=JSON.parse(s.j);migR();flush();toast('Copie restaurée',1);render()}catch(x){toast('Restauration impossible')}},
 imp(){const er=$('#e_io');
  try{const o=JSON.parse(U.io);if(!o||!Array.isArray(o.bottles)||!Array.isArray(o.racks))throw 0;
   if(!o.racks.every(r=>r&&typeof r.nom==='string'&&(Array.isArray(r.cells)||(r.cols>0&&r.rows>0)))||!o.bottles.every(b=>b&&Array.isArray(b.s)&&b.nom!==undefined&&b.mill))throw 0;
   snapU();o.hist=Array.isArray(o.hist)?o.hist:[];o.wish=Array.isArray(o.wish)?o.wish:[];o.v=4;o.onb=true;o.id=Math.max(o.id||1,...o.bottles.map(b=>b.id+1),1);S=o;migR();U.io='';U.sel=null;flush();toast('Sauvegarde importée',1);render()}
  catch(x){er.textContent='Format invalide : collez une sauvegarde exportée depuis cette application'}},
 save(e){
  const er={};const nom=F.nom.trim(),m=parseInt(F.mill,10),q=parseInt(F.qty,10)||1;
  if(!nom)er.nom='Indiquez le nom de la cuvée';
  if(!(m>=1950&&m<=Y))er.mill='Millésime entre 1950 et '+Y;
  if(!U.editId&&(q<1||q>12))er.qty='Entre 1 et 12';
  U.err=er;
  if(Object.keys(er).length){render();return}
  const k=KB[F.app]||GEN[F.type];
  const g0=F.g0===''?k.g[0]:+F.g0,g1=F.g1===''?k.g[1]:+F.g1;
  const data={nom:nom,dom:F.dom.trim(),app:F.app,type:F.type,mill:m,cepage:F.cepage.trim()||k.c,prix:F.prix,g0:g0,g1:Math.max(g0,g1),entree:F.entree||iso(T)};
  if(U.editId){const b=S.bottles.find(x=>x.id===U.editId);Object.assign(b,data);save();U.sel=b.id;U.editId=null;U.tab='cave';F=blank();toast('Fiche mise à jour');render();return}
  const r=addB(data,q,U.slot);
  if(!r){U.err={all:NOSLOT};render();return}
  save();U.slot=null;U.err={};
  if(e.dataset.more==='1'){F=Object.assign(blank(),{type:F.type,app:F.app,entree:F.entree,g0:F.g0,g1:F.g1,cepage:F.cepage});toast(q+' ajoutée(s), suivante');render();return}
  U.sel=r[0].id;U.tab='cave';F=blank();toast(q+' bouteille(s) ajoutée(s)');render();
 }
};
const root=$('.app');
root.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(el&&A[el.dataset.a])A[el.dataset.a](el)});
root.addEventListener('keydown',ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.getAttribute&&ev.target.getAttribute('role')==='button'){ev.preventDefault();ev.target.click()}});
root.addEventListener('input',ev=>{const t=ev.target,k=t.dataset.in;
 if(k==='txt'){U.txt=t.value;$('#res').innerHTML=pairRes();return}
 if(k==='n'){U.n=t.value;$('#res').innerHTML=pairRes();return}
 if(k==='q'){U.q=t.value;$('#racks').innerHTML=bodyHtml();return}
 if(k==='io'){U.io=t.value;return}
 if(k==='csv'){U.csv=t.value;return}
 if(k==='tcom'){U.tasting.c=t.value;return}
 if(k==='nrnom'){U.nr.nom=t.value;return}
 if(k==='nrn'){const n=cl(parseInt(t.value,10)||1,1,12),c=U.nr.counts;U.nr.n=n;while(c.length<n)c.push(c.length?c[c.length-1]:6);c.length=n;$('#nrc').innerHTML=wizCounts();return}
 if(k==='nrc'){U.nr.counts[+t.dataset.i]=parseInt(t.value,10)||0;const er=$('#e_nr');if(er)er.textContent='';return}
 if(k==='wn'||k==='wp'){const er=$('#e_w');if(er)er.textContent='';return}
 if(k==='bn'){const b=S.bottles.find(x=>x.id===+t.dataset.i);if(b){b.note=t.value;save()}return}
 if(t.dataset.f&&t.tagName==='INPUT'){F[t.dataset.f]=t.value;const er=$('#e_'+t.dataset.f);if(er)er.textContent=''}});
root.addEventListener('change',ev=>{const t=ev.target;
 if(t.dataset.f==='app'){F.app=t.value;const k=KB[t.value];if(k){F.type=k.t;F.cepage=k.c;F.g0=k.g[0];F.g1=k.g[1]}render()}
 else if(t.dataset.f==='type'){F.type=t.value}
 else if(t.dataset.ch==='sort'){U.sort=t.value;render()}
 else if(t.dataset.ch==='rkn'){const r=S.racks[+t.dataset.k];r.nom=t.value.trim()||r.nom;save();toast('Nom mis à jour');render()}
 else if(t.dataset.ch==='csvfile'){const f=t.files[0];if(!f)return;if(f.size>2e6){toast('Fichier trop volumineux');return}const r=new FileReader();r.onload=()=>{U.csv=String(r.result);render();toast('Fichier chargé : vérifiez puis importez')};r.readAsText(f)}
 else if(t.dataset.ch==='photo'){const f=t.files[0],b=S.bottles.find(x=>x.id===+t.dataset.i);if(!f||!b)return;
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,420/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);PH[pk(b)]=c.toDataURL('image/jpeg',.6);savePH();toast('Photo ajoutée');render()};im.onerror=()=>toast('Image illisible');im.src=String(r.result)};r.readAsDataURL(f)}});
if(!load()){S=freshS()}
snapDaily();render();
