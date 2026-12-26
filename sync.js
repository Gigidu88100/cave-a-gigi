(()=>{
const SB_URL='https://thjpwzdaqmvgdczpvilk.supabase.co',SB_KEY='sb_publishable_JM4vIHpFanfuv7agnX05dQ_oztx5M1u';
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const Q=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const canon=o=>Array.isArray(o)?'['+o.map(canon)+']':o&&typeof o==='object'?'{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+canon(o[k]))+'}':JSON.stringify(o);
let ME=null,CUR=null,BASE=null,muted=false,timer=null,hold=false,recov=false,listening=false,stage='',chain=Promise.resolve();
const _set=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){_set.call(this,k,v);if(k==='cave_v4'&&!muted&&CUR)sched()};
const setSt=(t,ok)=>{const e=Q('#sy');if(e)e.innerHTML='<span style="color:'+(ok?'#639922':'#ba7517')+'">●</span> '+E(t)};
const queue=f=>(chain=chain.then(f,f));
const typing=()=>/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||'');
const emsg=e=>(e&&(e.message||e.details||e.hint||e.code))||String(e);
const fail=e=>{console.warn(e);setSt(navigator.onLine?'Erreur de synchronisation : '+emsg(e):'Hors ligne : synchronisé plus tard',0)};
const saveBase=()=>{try{_set.call(localStorage,'gigi_base',JSON.stringify({cave:CUR.id,rev:CUR.rev,data:BASE}))}catch(e){}};
function merge(base,loc,rem){
 const bs=base||{racks:[],bottles:[],hist:[],wish:[]},M=clone(rem);
 M.racks=M.racks||[];M.bottles=M.bottles||[];M.hist=M.hist||[];M.wish=M.wish||[];
 const idx=a=>new Map((a||[]).map(x=>[x.id,x]));
 const B=idx(bs.bottles),L=idx(loc.bottles),R=idx(M.bottles);
 let mx=Math.max(M.id||1,loc.id||1,0,...R.keys(),...L.keys());
 L.forEach((v,id)=>{const b=B.get(id);
  if(!b){if(R.has(id)&&canon(R.get(id))!==canon(v)){mx++;R.set(mx,Object.assign(clone(v),{id:mx}))}else R.set(id,clone(v))}
  else if(canon(b)!==canon(v))R.set(id,clone(v))});
 B.forEach((v,id)=>{if(!L.has(id))R.delete(id)});
 M.bottles=[...R.values()];M.id=mx+1;
 const cr=canon(bs.racks||[]);
 if(canon(M.racks)===cr)M.racks=clone(loc.racks||[]);
 else if(canon(loc.racks||[])!==cr)(loc.racks||[]).forEach((rk,i)=>{if(!M.racks[i])M.racks[i]=clone(rk);else M.racks[i].cells=[...new Set([...M.racks[i].cells,...rk.cells])]});
 const hk=h=>[h.nom,h.mill,h.bu,h.note].join('|'),seen=new Set(M.hist.map(hk));
 (loc.hist||[]).forEach(h=>{if(!seen.has(hk(h))){M.hist.push(clone(h));seen.add(hk(h))}});
 const bw=idx(bs.wish),lw=idx(loc.wish),rw=idx(M.wish);
 lw.forEach((v,id)=>{if(!bw.has(id))rw.set(id,v)});bw.forEach((v,id)=>{if(!lw.has(id))rw.delete(id)});M.wish=[...rw.values()];
 const cells=new Set();M.racks.forEach((rk,i)=>rk.cells.forEach(c=>cells.add(i+','+c)));
 const occ=new Set(),lost=[];
 M.bottles.forEach(b=>{const k=b.s.join(',');if(!cells.has(k)||occ.has(k))lost.push(b);else occ.add(k)});
 lost.forEach(b=>{let f=null;
  M.racks.some((rk,i)=>rk.cells.some(c=>{const k=i+','+c;if(!occ.has(k)){f=[i,...c.split(',').map(Number)];occ.add(k);return true}return false}));
  if(!f&&M.racks.length){const rk=M.racks[0];let n=0;while(rk.cells.includes('15,'+n))n++;rk.cells.push('15,'+n);f=[0,15,n];occ.add('0,15,'+n)}
  if(f)b.s=f});
 M.onb=true;M.lastExp=loc.lastExp||M.lastExp;return M;
}
function apply(m){muted=true;S=m;try{migR()}catch(e){}S.onb=true;U.sel=null;try{localStorage.setItem('cave_v4',JSON.stringify(S))}catch(e){}muted=false;render()}
async function push(d){
 d=d||0;if(!CUR)return;
 const loc=clone(S),{data,error}=await sb.rpc('push_cave',{c:CUR.id,expected:CUR.rev,d:loc});
 if(error)throw error;
 if(data.ok){CUR.rev=data.rev;BASE=loc;saveBase();setSt('Synchronisé',1);return}
 if(d>3)throw new Error('conflits répétés');
 const m=merge(BASE,S,data.data);CUR.rev=data.rev;BASE=clone(data.data);apply(m);await push(d+1);
}
async function pull(){
 if(!CUR)return;
 const{data:r,error}=await sb.from('caves').select('rev,data').eq('id',CUR.id).single();
 if(error)throw error;
 if(r.rev<=CUR.rev)return;
 if(typing()){hold=true;return}
 const dirty=canon(S)!==canon(BASE),m=dirty?merge(BASE,S,r.data):r.data;
 CUR.rev=r.rev;BASE=clone(r.data);saveBase();apply(m);
 if(dirty)await push();else setSt('Synchronisé',1);
}
function sched(){clearTimeout(timer);setSt('Modifications en attente…',0);timer=setTimeout(()=>queue(()=>push().catch(fail)),1500)}
async function boot(){
 stage='invitations';
 const inv=await sb.rpc('accept_invites');
 if(inv.error)throw inv.error;
 stage='lecture des membres';
 const{data:mem,error}=await sb.from('cave_members').select('cave_id,role');
 if(error)throw error;
 let cid;
 if(!mem.length){stage='création de la cave';const r=await sb.rpc('create_cave',{n:'La cave à gigi'});if(r.error)throw r.error;cid=r.data}
 else{mem.sort((a,b)=>(a.role==='owner')-(b.role==='owner'));cid=mem[0].cave_id}
 stage='lecture de la cave';
 const{data:row,error:e2}=await sb.from('caves').select('id,rev,data').eq('id',cid).single();
 if(e2)throw e2;
 CUR={id:cid,rev:row.rev};
 const has=row.data&&row.data.racks,local=clone(S);
 let base=null;try{const b=JSON.parse(localStorage.getItem('gigi_base')||'null');if(b&&b.cave===cid)base=b.data}catch(e){}
 let target;
 stage='fusion des données';
 if(!has){BASE={};target=local}
 else{
  BASE=clone(row.data);
  if(base)target=merge(base,local,row.data);
  else if(local.bottles&&local.bottles.length&&confirm('Fusionner la cave de cet appareil avec la cave partagée ?\nOK = fusionner, Annuler = garder uniquement la cave partagée'))target=merge(null,local,row.data);
  else target=row.data;
 }
 stage='affichage';
 apply(target);
 stage='envoi vers le serveur';
 if(canon(target)!==canon(BASE))await push();else{saveBase()}
 stage='';
}
function listen(){
 if(listening)return;listening=true;
 sb.channel('cave-'+CUR.id).on('postgres_changes',{event:'UPDATE',schema:'public',table:'caves',filter:'id=eq.'+CUR.id},()=>queue(()=>pull().catch(fail))).subscribe();
 setInterval(()=>{if(!document.hidden)queue(()=>pull().catch(fail))},60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue(()=>pull().catch(fail))});
 document.addEventListener('focusout',()=>setTimeout(()=>{if(hold&&!typing()){hold=false;queue(()=>pull().catch(fail))}},300));
}
async function acct(){
 const el=Q('#acct');if(!el||!CUR)return;
 const[m,i]=await Promise.all([sb.from('cave_members').select('user_id,role,profiles(email)').eq('cave_id',CUR.id),sb.from('cave_invites').select('email').eq('cave_id',CUR.id)]);
 const mem=m.data||[],inv=i.data||[],owner=mem.some(x=>x.user_id===ME.id&&x.role==='owner');
 el.innerHTML=`<div class="bx"><h3>Famille et partage</h3>
 ${mem.map(x=>`<div class="r"><span>${E(x.profiles&&x.profiles.email)}${x.role==='owner'?' · propriétaire':''}${x.user_id===ME.id?' (vous)':''}</span>${owner&&x.role!=='owner'?`<button data-x="rm" data-u="${E(x.user_id)}">Retirer</button>`:''}</div>`).join('')}
 ${inv.map(x=>`<div class="r"><span>${E(x.email)} · invitation en attente</span></div>`).join('')}
 ${owner?`<label class="sr-only" for="ie">Inviter</label><div class="r"><input id="ie" type="email" placeholder="Inviter une adresse e-mail" style="flex:1"><button class="p" data-x="inv">Inviter</button></div>`:'<div class="m">Seul le propriétaire peut inviter ou retirer des membres.</div>'}
 <div class="m" id="im" aria-live="polite"></div></div>
 <div class="bx"><h3>Mon compte</h3><div class="m">${E(ME.email)}</div>
 ${recov?'<div class="m" style="color:#7B1E3A">Choisissez un nouveau mot de passe ci-dessous.</div>':''}
 <label class="sr-only" for="np">Nouveau mot de passe</label><div class="r"><input id="np" type="password" autocomplete="new-password" placeholder="Nouveau mot de passe (12 caractères min.)" style="flex:1"><button data-x="pw">Changer</button></div>
 <div class="m" id="pm" aria-live="polite"></div><button data-x="out">Se déconnecter</button></div>`;
}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('#acct [data-x]');if(!b)return;const a=b.dataset.x;
 if(a==='out'){await sb.auth.signOut();location.reload()}
 if(a==='inv'){const e=Q('#ie').value.trim().toLowerCase(),m=Q('#im');if(!e){m.textContent='Saisissez une adresse';return}
  const{data,error}=await sb.rpc('invite',{c:CUR.id,em:e});
  m.textContent=error?'Invitation impossible : '+emsg(error):data==='added'?'Ajouté à la cave':'Invitation en attente : cette personne doit avoir un compte';acct()}
 if(a==='rm'){await sb.rpc('remove_member',{c:CUR.id,u:b.dataset.u});acct()}
 if(a==='pw'){const p=Q('#np').value,m=Q('#pm');if(p.length<12){m.textContent='12 caractères minimum';return}
  const{error}=await sb.auth.updateUser({password:p});m.textContent=error?'Échec : '+error.message:'Mot de passe modifié';if(!error){Q('#np').value='';recov=false}}
});
async function start(session){
 ME=session.user;
 let err='';
 const ok=await Promise.race([
  boot().then(()=>true).catch(e=>{console.warn(e);err=(stage?stage+' : ':'')+emsg(e);return false}),
  new Promise(r=>setTimeout(()=>{err=(stage?stage+' : ':'')+'délai dépassé';r(false)},9000))
 ]);
 document.documentElement.classList.remove('locked');
 if(ok){setSt('Synchronisé',1);listen();acct()}else setSt('Hors ligne : cave locale'+(err?' — '+err:''),0);
}
Q('#gf').addEventListener('submit',async ev=>{ev.preventDefault();const m=Q('#gm');m.textContent='Connexion…';
 const{data,error}=await sb.auth.signInWithPassword({email:Q('#ge').value.trim().toLowerCase(),password:Q('#gp').value});
 if(error){m.textContent='Adresse ou mot de passe incorrect';return}
 Q('#gp').value='';m.textContent='';start(data.session)});
Q('#gr').onclick=async()=>{const e=Q('#ge').value.trim().toLowerCase(),m=Q('#gm');
 if(!e){m.textContent='Saisissez votre adresse, puis réessayez';return}
 await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});m.textContent='Si cette adresse existe, un e-mail vient d\'être envoyé'};
sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')recov=true});
window.addEventListener('online',()=>queue(async()=>{if(!CUR){const s=(await sb.auth.getSession()).data.session;if(s)await start(s)}else{await pull();await push()}}).catch(fail));
sb.auth.getSession().then(({data})=>{if(data.session)start(data.session)});
})();
