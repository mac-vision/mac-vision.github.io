/* MAC Vision | Supabase Auth + REST com revisões e deteção de conflitos.
 * Ficheiro publicável: só contém a chave publishable, nunca segredos administrativos.
 * Todas as autorizações de loja são validadas pelas políticas RLS do PostgreSQL.
 */
(function(){
'use strict';
// Match the existing employee selector typography on the sale form, including its mobile breakpoints.
const saleFontStyle=document.createElement('style');
saleFontStyle.id='mac-sale-uniform-field-font';
saleFontStyle.textContent=`
#page-sales #saleForm :is(#saleKind,#saleLabel,#saleQuantity,#saleCatalogValue,#saleUnitPoints){font-size:16px!important}
@media(max-width:600px){#page-sales #saleForm :is(#saleKind,#saleLabel,#saleQuantity,#saleCatalogValue,#saleUnitPoints){font-size:clamp(13px,3.4vw,16px)!important}}
@media(max-width:560px){#page-sales #saleForm :is(#saleKind,#saleLabel,#saleQuantity,#saleCatalogValue,#saleUnitPoints){font-size:13px!important}}
`;
document.head.appendChild(saleFontStyle);
// Match the 30 × 30 px calendar day cells, without changing shift colours or edit controls.
const scheduleLegendSize=document.createElement('style');
scheduleLegendSize.id='mac-schedule-legend-size';
scheduleLegendSize.textContent=`
html body #page-schedule #shiftLegend .mac-shift-legend-group>.tag .mac-schedule-code,
html body #page-schedule #shiftLegend .tag .mac-schedule-code{
 box-sizing:border-box!important;width:30px!important;min-width:30px!important;max-width:30px!important;
 height:30px!important;min-height:30px!important;max-height:30px!important;flex:0 0 30px!important;
 border-radius:6px!important;padding:2px!important;font-size:10px!important;font-weight:750!important;
 line-height:1!important;letter-spacing:0!important;display:grid!important;place-items:center!important;
}
`;
document.head.appendChild(scheduleLegendSize);

// Animate only the existing mobile drawer; its fixed header and navigation handlers stay unchanged.
const mobileMotionStyle=document.createElement('style');
mobileMotionStyle.id='mac-mobile-drawer-motion';
mobileMotionStyle.textContent=`
@media(max-width:900px){
 #mainApp .sidebar #macMobileDrawer{
  display:flex!important;opacity:0;visibility:hidden;pointer-events:none!important;
  transform:translateY(12px);transition:transform 260ms cubic-bezier(.22,.8,.25,1),opacity 220ms ease,visibility 0s linear 260ms;
 }
 #mainApp .sidebar.mobile-open #macMobileDrawer{
  opacity:1;visibility:visible;pointer-events:auto!important;transform:translateY(0);
  transition:transform 260ms cubic-bezier(.22,.8,.25,1),opacity 220ms ease,visibility 0s;
 }
 html body #macMobileBackdrop{
  display:block!important;opacity:0;visibility:hidden;pointer-events:none!important;
  transition:opacity 220ms ease,visibility 0s linear 260ms;
 }
 html body #macMobileBackdrop.is-open{
  opacity:1;visibility:visible;pointer-events:auto!important;transition:opacity 220ms ease,visibility 0s;
 }
 #mainApp .sidebar #mobileMenuToggle .mobile-menu-bars i{transition:transform 240ms ease,opacity 180ms ease}
 #mainApp .sidebar #mobileMenuToggle{transition:background-color 180ms ease,transform 120ms ease}
 #mainApp .sidebar #mobileMenuToggle:active{transform:scale(.94)}
 /* Keep the chat launcher out of the open navigation drawer without changing unread state. */
 body:has(#mainApp .sidebar.mobile-open) #macChatBubble{visibility:hidden!important;pointer-events:none!important;opacity:0!important}
 body:has(#mainApp .sidebar.mobile-open) #macChatPanel{visibility:hidden!important;pointer-events:none!important;opacity:0!important}
}
@media(max-width:900px) and (prefers-reduced-motion:reduce){
 #mainApp .sidebar #macMobileDrawer,#mainApp .sidebar.mobile-open #macMobileDrawer,html body #macMobileBackdrop,html body #macMobileBackdrop.is-open,#mainApp .sidebar #mobileMenuToggle,#mainApp .sidebar #mobileMenuToggle .mobile-menu-bars i{transition:none!important;transform:none}
 #mainApp .sidebar.mobile-open #mobileMenuToggle .mobile-menu-bars i:first-child{transform:translateY(6px) rotate(45deg)}
 #mainApp .sidebar.mobile-open #mobileMenuToggle .mobile-menu-bars i:last-child{transform:translateY(-6px) rotate(-45deg)}
}
`;
document.head.appendChild(mobileMotionStyle);
// Match the iPhone safe-area / status-bar background to the fixed green header.
const mobileStatusBarStyle=document.createElement('style');
mobileStatusBarStyle.id='mac-mobile-green-status-bar';
mobileStatusBarStyle.textContent=`
@media(max-width:900px){
 html[data-theme="uni"] body #mainApp:not(.is-locked)>.sidebar::before{
  background:inherit!important;
  box-shadow:none!important;
 }
}
`;
document.head.appendChild(mobileStatusBarStyle);
 // Keep in-app notices below the fixed mobile header, including top-layer popovers.
 const mobileNoticeStyle=document.createElement('style');
 mobileNoticeStyle.id='mac-mobile-safe-notifications';
 mobileNoticeStyle.textContent=`
 @media(max-width:900px){
  html body:has(#mainApp:not(.is-locked)) .toast,
  html body:has(#mainApp:not(.is-locked)) .toast.bad,
  html body:has(#mainApp:not(.is-locked)) .toast[popover],
  html body:has(#mainApp:not(.is-locked)) .toast[popover].show:popover-open{
   top:max(calc(var(--mac-mobile-header-bottom,calc(70px + env(safe-area-inset-top,0px))) + 14px),var(--mac-toast-top,0px))!important;
   bottom:auto!important;
  }
  html body:has(#mainApp:not(.is-locked)) #macChatNudgeNotice{
   top:calc(var(--mac-mobile-header-bottom,calc(70px + env(safe-area-inset-top,0px))) + 14px)!important;
   right:max(12px,env(safe-area-inset-right,0px))!important;
   width:min(330px,calc(100vw - 24px))!important;
   box-sizing:border-box!important;
  }
 }
 `;
 document.head.appendChild(mobileNoticeStyle);
 // Match the mobile browser toolbar and overscroll background to the open drawer.
 const mobileDrawerChromeStyle=document.createElement('style');
 mobileDrawerChromeStyle.id='mac-mobile-drawer-chrome';
 mobileDrawerChromeStyle.textContent=`
 @media(max-width:900px){
  html:has(#mainApp:not(.is-locked) .sidebar.mobile-open),
  html body:has(#mainApp:not(.is-locked) .sidebar.mobile-open){
   background:#292932!important;overscroll-behavior:none;
   overflow:hidden!important;
  }
  #mainApp:not(.is-locked) .sidebar.mobile-open #macMobileDrawer{
   bottom:0!important;max-height:none!important;
   overscroll-behavior:contain;
  }
  #mainApp .sidebar.mobile-open #macMobileDrawer .nav{
   scrollbar-width:none;overscroll-behavior:contain;
  }
  #mainApp .sidebar.mobile-open #macMobileDrawer .nav::-webkit-scrollbar{display:none}
 }
 `;
 document.head.appendChild(mobileDrawerChromeStyle);
 function syncMobileDrawerChrome(){
  const sidebar=document.querySelector('#mainApp .sidebar'),app=document.getElementById('mainApp'),meta=document.querySelector('meta[name="theme-color"]');
  if(!sidebar||!app||!meta)return;
  const mobile=window.matchMedia('(max-width:900px)');
  let previous=null;
  function update(){
   const open=mobile.matches&&!app.classList.contains('is-locked')&&sidebar.classList.contains('mobile-open');
   if(open){
    if(previous===null)previous=meta.content;
    if(meta.content!=='#292932')meta.content='#292932';
   }else if(previous!==null){
    const color=previous;previous=null;meta.content=color;
   }
  }
  const observer=new MutationObserver(update);
  observer.observe(sidebar,{attributes:true,attributeFilter:['class']});
  observer.observe(app,{attributes:true,attributeFilter:['class']});
  if(mobile.addEventListener)mobile.addEventListener('change',update);else mobile.addListener(update);
  update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',syncMobileDrawerChrome,{once:true});else syncMobileDrawerChrome();


const cfg=window.MAC_CLOUD_CONFIG||{};
const registryKey='rc-clean-install-20261110-registry-v2';
const AUTH_CACHE='mac-vision-cloud-session-v1';
const NAV_CACHE='mac-vision-cloud-navigation-v1';
let resumeCloudNavigation=false,navTrackingInstalled=false;
const navPages=['dashboard','sales','history','imports','daily','tickets','ios','schedule','config'];
const navSettings=['home','appearance','access','employees','weights','data','language','vision'];
const navAppearance={display:'macAppearanceDisplay',themes:'macAppearanceThemes',fonts:'macAppearanceFonts',audio:'macAppearanceAudio'};
const navAccess={stores:'accessStoresPanel',users:'accessUsersPanel',managers:'accessManagersPanel',admins:'accessAdminsPanel'};
const navData={backup:'dataPanelBackup',audit:'dataPanelAudit',delete:'dataPanelDelete'};
function navVisible(id){const el=document.getElementById(id);return !!el&&!el.hidden&&el.getClientRects().length>0;}
function navSubpanel(map){return Object.keys(map).find(k=>navVisible(map[k]))||'';}
function saveCloudNavigation(){
 if(!tokens||!profile||typeof session==='undefined'||!session||document.getElementById('mainApp')?.classList.contains('is-locked'))return;
 if(!navPages.includes(page))return;
 const view=page==='config'&&navSettings.includes(configView)?configView:'home';
 const sub=view==='appearance'?navSubpanel(navAppearance):view==='access'?navSubpanel(navAccess):view==='data'?navSubpanel(navData):'';
 try{sessionStorage.setItem(NAV_CACHE,JSON.stringify({owner:profile.user_id,role:profile.role,store:String(currentShopId||''),page,view,sub}));}catch{}
}
function readCloudNavigation(){
 if(!resumeCloudNavigation||!profile)return null;
 try{
  const saved=JSON.parse(sessionStorage.getItem(NAV_CACHE)||'null');
  if(saved?.owner===profile.user_id&&saved.role===profile.role&&navPages.includes(saved.page))return saved;
  // Existing installations already record the current page; accept it only for the verified account.
  const old=JSON.parse(localStorage.getItem('rc-clean-install-20261110-remembered-session-v1')||'null');
  if(old?.userId===profile.app_user_id&&old.accessKind===(profile.role==='admin'?'administrador':profile.role)&&navPages.includes(old.page))return {page:old.page,store:old.storeId,view:'home',sub:''};
 }catch{}return null;
}
function restoreCloudNavigation(saved){
 if(!saved||!navPages.includes(saved.page))return;
 const button=document.querySelector('#nav [data-go="'+saved.page+'"]');
 if(saved.page!=='dashboard'&&(!button||button.hidden||button.disabled||getComputedStyle(button).display==='none'))return;
 if(saved.page!==page)go(saved.page);
 if(page!=='config'||saved.page!=='config'||!navSettings.includes(saved.view)||saved.view==='home')return;
 const tile=document.querySelector('#configHome [data-config-target="'+saved.view+'"]');
 if(saved.view==='employees')return; // Nested access-only entry is restored through the normal settings menu.
 if(!tile||tile.hidden||tile.disabled||getComputedStyle(tile).display==='none')return;
 showConfigView(saved.view);
 if(configView!==saved.view)return;
 const map=saved.view==='appearance'?navAppearance:saved.view==='access'?navAccess:saved.view==='data'?navData:null;
 if(!map||!Object.hasOwn(map,saved.sub))return;
 const target=document.querySelector('[data-'+saved.view+'-target="'+saved.sub+'"]');
 if(target&&!target.hidden&&!target.disabled&&getComputedStyle(target).display!=='none')target.click();
}
function installCloudNavigationTracking(){
 if(navTrackingInstalled)return;navTrackingInstalled=true;
 const previous=go;go=function(...args){const result=previous.apply(this,args);saveCloudNavigation();return result;};
 document.addEventListener('click',()=>queueMicrotask(saveCloudNavigation),true);
 window.addEventListener('pagehide',saveCloudNavigation);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)saveCloudNavigation();});
}
const endpoint=String(cfg.url||'').replace(/\/$/,'');
let tokens=null,profile=null,access=[],lastCloudError='',bootPromise=null;
let authEpoch=0,signingOut=false,refreshPromise=null,signOutPromise=null;
const versions=new Map(),bases=new Map(),salesReadCache=new Map();
const encode=s=>encodeURIComponent(String(s));
const clone=v=>v===undefined||typeof v==='symbol'?v:structuredClone(v);
// Compare JSON semantically: Postgres JSONB can reorder object keys.
function same(a,b){
 if(a===b)return true;
 if(a==null||b==null||typeof a!=='object'||typeof b!=='object')return false;
 if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>same(v,b[i]));
 const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));
}
// Cache persistente de documentos autorizados, cifrada por sessão/separador.
const cacheSessionKey='mac-vision-cache-v1';
const cacheMaxAge=8*60*60*1000;
let cacheDbPromise=null,cacheScopeMemory=null;
function cacheScope(owner){
 if(!owner||!globalThis.crypto?.subtle||!window.indexedDB)return null;
 try{
  if(cacheScopeMemory?.owner===owner)return cacheScopeMemory;
  const previous=JSON.parse(sessionStorage.getItem(cacheSessionKey)||'null');
  if(previous?.owner===owner&&previous.id&&previous.secret){cacheScopeMemory=previous;return previous;}
  const bytes=crypto.getRandomValues(new Uint8Array(32));
  const next={owner,id:crypto.randomUUID(),secret:btoa(String.fromCharCode(...bytes))};
  sessionStorage.setItem(cacheSessionKey,JSON.stringify(next));cacheScopeMemory=next;
  return next;
 }catch{return null;}
}
function openStoreCache(){
 if(cacheDbPromise)return cacheDbPromise;
 cacheDbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('mac-vision-authorized-cache-v1',1);
  req.onupgradeneeded=()=>{const store=req.result.createObjectStore('docs',{keyPath:'id'});store.createIndex('expires','expires');store.createIndex('scope','scope');};
  req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Cache indisponível.'));
  req.onsuccess=()=>{
   const db=req.result;db.onversionchange=()=>{db.close();cacheDbPromise=null;};
   try{const tx=db.transaction('docs','readwrite');const cursor=tx.objectStore('docs').index('expires').openCursor(IDBKeyRange.upperBound(Date.now()));cursor.onsuccess=()=>{const c=cursor.result;if(c){c.delete();c.continue();}};}catch{}
   resolve(db);
  };
 }).catch(e=>{cacheDbPromise=null;throw e;});
 return cacheDbPromise;
}
async function cacheTransaction(mode,action){
 const db=await openStoreCache();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('docs',mode),store=tx.objectStore('docs');let req;
  try{req=action(store);}catch(e){reject(e);return;}
  tx.oncomplete=()=>resolve(req?.result);tx.onabort=()=>reject(tx.error||Error('Cache interrompida.'));tx.onerror=()=>reject(tx.error);
 });
}
async function cacheCrypto(scope){
 return crypto.subtle.importKey('raw',Uint8Array.from(atob(scope.secret),c=>c.charCodeAt(0)),{name:'AES-GCM'},false,['encrypt','decrypt']);
}
function cacheAad(scope,key,revision){return new TextEncoder().encode(JSON.stringify([scope.id,scope.owner,key,revision]));}
async function readStoreCache(key,revision,owner){
 const scope=cacheScope(owner);if(!scope)return undefined;
 try{
  const row=await cacheTransaction('readonly',store=>store.get(scope.id+'|'+key));
  if(!row||row.revision!==revision||row.expires<Date.now()||profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id)return undefined;
  const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv,additionalData:cacheAad(scope,key,revision)},await cacheCrypto(scope),row.cipher);
  if(profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id)return undefined;
  return JSON.parse(new TextDecoder().decode(clear));
 }catch{return undefined;}
}
async function writeStoreCache(key,row){
 if(!/^store:[^:]+$/.test(String(key))||!row?.data||!Number.isSafeInteger(Number(row.revision)))return;
 const owner=profile?.user_id,scope=cacheScope(owner);if(!scope)return;
 try{
  const revision=Number(row.revision),iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:cacheAad(scope,key,revision)},await cacheCrypto(scope),new TextEncoder().encode(JSON.stringify(row.data)));
  if(profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id)return;
  const id=scope.id+'|'+key;
  await cacheTransaction('readwrite',store=>{
   const req=store.get(id);req.onsuccess=()=>{if(profile?.user_id===owner&&cacheScopeMemory?.id===scope.id&&(!req.result||req.result.revision<=revision))store.put({id,scope:scope.id,revision,iv,cipher,expires:Date.now()+cacheMaxAge});};
   return req;
  });
 }catch{/* Cache opcional: a gravação Cloud continua a ser a confirmação. */}
}
// Recoverable write journal. Only the authenticated session which created a draft can read it.
async function readPending(key){
 if(!/^store:[^:]+$/.test(String(key)))return null;
 const owner=profile?.user_id,scope=cacheScope(owner);if(!scope)return null;
 let row;
 try{row=await cacheTransaction('readonly',store=>store.get(scope.id+'|pending:'+key));}
 catch{return null;}
 if(!row)return null;
 if(profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id||row.expires<Date.now())return null;
 try{
  const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv,additionalData:cacheAad(scope,'pending:'+key,row.revision)},await cacheCrypto(scope),row.cipher);
  if(profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id)throw Error('A sessão mudou.');
  const draft=JSON.parse(new TextDecoder().decode(bytes));
  if(!draft||draft.key!==key||!Number.isSafeInteger(draft.revision)||!draft.id||!draft.value)throw Error('Registo inválido.');
  return draft;
 }catch{throw Error('Não foi possível recuperar a gravação local pendente. Não substituas os dados sem confirmação.');}
}
async function stagePending(key,value){
 if(!/^store:[^:]+$/.test(String(key)))return null;
 const owner=profile?.user_id,scope=cacheScope(owner);
 const old=scope?await readPending(key):null;
 if(profile?.user_id!==owner)throw Error('A sessão mudou.');
 const revision=old?.revision??Number(versions.get(key)||0);
 const base=old?old.base:clone(bases.get(key));
 const draft={key,id:globalThis.crypto?.randomUUID?.()||String(Date.now()),revision,base,value:clone(value)};
 if(!scope)return {...draft,stored:false};
 try{
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:cacheAad(scope,'pending:'+key,revision)},await cacheCrypto(scope),new TextEncoder().encode(JSON.stringify(draft)));
  if(profile?.user_id!==owner||cacheScopeMemory?.id!==scope.id)throw Error('A sessão mudou.');
  await cacheTransaction('readwrite',store=>store.put({id:scope.id+'|pending:'+key,scope:scope.id,revision,iv,cipher,expires:Date.now()+cacheMaxAge,draftId:draft.id}));
  return {...draft,stored:true};
 }catch(e){
  if(profile?.user_id!==owner)throw e;
  // Do not block a healthy Cloud save when storage is disabled/full.
  return {...draft,stored:false};
 }
}
async function clearPending(key,draft){
 if(!draft)return;
 const owner=profile?.user_id,scope=cacheScope(owner);if(!scope)return;
 try{await cacheTransaction('readwrite',store=>{
  const id=scope.id+'|pending:'+key,req=store.get(id);
  req.onsuccess=()=>{if(req.result?.draftId===draft.id&&profile?.user_id===owner&&cacheScopeMemory?.id===scope.id)store.delete(id);};
  return req;
 });}catch{}
}
function clearStoreCache(){
 let scope=cacheScopeMemory;cacheScopeMemory=null;
 try{scope=scope||JSON.parse(sessionStorage.getItem(cacheSessionKey)||'null');sessionStorage.removeItem(cacheSessionKey);}catch{}
 if(!scope?.id)return;
 void cacheTransaction('readwrite',store=>{const cursor=store.index('scope').openCursor(IDBKeyRange.only(scope.id));cursor.onsuccess=()=>{const c=cursor.result;if(c){c.delete();c.continue();}};return cursor;}).catch(()=>{});
}
function shared(key){return key===registryKey||/^store:[^:]+$/.test(String(key));}
function hasConfig(){return /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(endpoint)&&String(cfg.publishableKey||'').startsWith('sb_publishable_');}
function errorFrom(body,status){return Object.assign(new Error(body?.message||body?.msg||body?.error_description||body?.error||`Erro do servidor (${status}).`),{status,code:body?.code});}
let selectedCloudShop='';
function beginTransition(message='Loading'){
 document.body.classList.add('mac-cloud-transition');
 let layer=document.getElementById('macCloudTransition');
 if(!layer){
   layer=document.createElement('div');layer.id='macCloudTransition';layer.setAttribute('role','status');layer.setAttribute('aria-live','polite');
   layer.style.cssText='position:fixed;inset:0;z-index:100000;display:grid;place-content:center;justify-items:center;gap:16px;background:var(--bg,#111827);color:var(--text,#e5e7eb);font:inherit;text-align:center;padding:24px';
   const logo=document.createElement('span');logo.className='brand-mark';logo.textContent=window.rcGetLogoMark?.()||'MAC';
   const caption=document.createElement('span');caption.id='macCloudTransitionText';
   const spinner=document.createElement('span');spinner.className='mac-loading-spinner';spinner.setAttribute('aria-hidden','true');
   logo.classList.add('mac-loading-logo');layer.append(logo,spinner,caption);document.body.append(layer);
   const style=document.createElement('style');style.id='macCloudTransitionStyle';style.textContent='body.mac-cloud-transition #authScreen,body.mac-cloud-transition #mainApp{visibility:hidden!important}';document.head.append(style);
 }
 const caption=document.getElementById('macCloudTransitionText');caption.textContent=message;caption.hidden=!message;
 document.getElementById('macCloudTransition').setAttribute('aria-label',message||'A carregar MAC Vision');
}
function endTransition(){
 document.getElementById('macCloudTransition')?.remove();
 document.getElementById('macCloudTransitionStyle')?.remove();
 document.body.classList.remove('mac-cloud-transition');
}

function gate(){
 let el=document.getElementById('macCloudGate');if(el)return el;
 const screen=document.getElementById('authScreen'),card=screen?.querySelector('.auth-card');
 if(!card)throw Error('Ecrã de entrada MAC Vision indisponível.');
 // Reutilizar a estrutura visual original, sem executar o login local.
 const original=[...card.children].map(node=>({node,hidden:node.hidden}));
 const source=id=>{const node=document.getElementById(id);if(!node)throw Error('Elemento original em falta: '+id);return node;};
 const copy=(id,map={})=>{
   const node=source(id).cloneNode(true);
   for(const item of [node,...node.querySelectorAll('[id],[for]')]){
     if(item.id)item.id=map[item.id]||'cloudOriginal-'+item.id;
     if(item.hasAttribute('for')){const target=item.getAttribute('for');item.setAttribute('for',map[target]||'cloudOriginal-'+target);}
   }
   node.hidden=false;return node;
 };
 el=document.createElement('div');el.id='macCloudGate';el.style.display='contents';
 const brand=copy('rcAuthBrand',{rcAuthBrand:'macCloudBrand'});
 const welcome=copy('macSetupWelcomeRow',{macSetupWelcomeRow:'macCloudWelcome',authTitle:'macCloudTitle',authSubtitle:'macCloudSubtitle'});
 welcome.querySelector('.rc-setup-hero-logo')?.setAttribute('hidden','');
 welcome.querySelector('#macCloudTitle').textContent='Bem-vindo';
 welcome.querySelector('#macCloudSubtitle').textContent='Seleciona o acesso, a loja, o colaborador e a password.';
 welcome.querySelector('#macCloudSubtitle').style.cssText='display:block;font-size:13px;color:#6b7280;font-weight:400;';
 const form=copy('loginForm',{loginForm:'macCloudAuthForm',loginRole:'macCloudRole',loginUser:'macCloudName',loginUserPhoto:'macCloudUserPhoto',macLoginStoreField:'macCloudOriginalStoreField',loginStore:'macCloudOriginalStore',loginPassword:'macCloudPassword',rcLoginButton:'macCloudAuthButton'});
 form.setAttribute('autocomplete','on');
 const role=form.querySelector('#macCloudRole');role.querySelector('option[value="administrador"]').value='admin';role.value='';
 const names=form.querySelector('#macCloudName');names.replaceChildren(new Option('Selecionar user',''));names.disabled=true;names.closest('.auth-step').hidden=true;
 const storeField=form.querySelector('#macCloudOriginalStoreField');storeField.hidden=true;const store=form.querySelector('#macCloudOriginalStore');store.required=false;store.disabled=true;names.closest('.auth-step').before(storeField);store.replaceChildren(new Option('Selecionar loja',''));
 const retry=document.createElement('button');retry.type='button';retry.id='macCloudRetry';retry.className='btn ghost';retry.hidden=true;retry.textContent='Tentar novamente';names.closest('.auth-step').after(retry);
 const button=form.querySelector('#macCloudAuthButton');button.textContent='ENTRAR →';button.hidden=true;button.disabled=true;const password=form.querySelector('#macCloudPassword');password.closest('.auth-step').hidden=true;password.disabled=true;
 const shopForm=document.createElement('form');shopForm.id='macCloudShopForm';shopForm.className='auth-block';shopForm.hidden=true;
 shopForm.innerHTML='<div class="auth-step"><label for="macCloudShop">Loja</label><select id="macCloudShop" required></select></div><button type="submit" class="btn primary auth-btn">ENTRAR →</button><button type="button" class="btn ghost" id="macCloudBack">Voltar</button>';
 const error=copy('authError',{authError:'macCloudError'});error.textContent='';
 const block=document.createElement('div');block.className='auth-block';const panel=document.createElement('div');panel.className='auth-block';const recovery=document.createElement('form');recovery.id='macCloudRecovery';recovery.className='auth-block';recovery.hidden=true;recovery.innerHTML='<p class="smalltext muted">Configuração inicial: entra com a conta técnica de recuperação.</p><div class="auth-step"><label for="macCloudRecoveryEmail">Email</label><input id="macCloudRecoveryEmail" type="email" autocomplete="username" required></div><div class="auth-step"><label for="macCloudRecoveryPassword">Palavra-passe</label><input id="macCloudRecoveryPassword" type="password" autocomplete="current-password" required></div><button class="btn primary auth-btn" type="submit">CONFIGURAR MAC VISION →</button>';panel.append(form,shopForm,recovery);block.append(panel,error);
 el.append(brand,welcome,block);
 const css=document.createElement('style');css.textContent='#authScreen.mac-cloud-login-active .auth-card > :not(#macCloudGate){display:none!important}#authScreen.mac-cloud-login-active .auth-card{width:min(540px,100%);max-width:540px}#macCloudWelcome .mac-setup-welcome-copy{flex:1 1 auto;min-width:0}#macCloudTitle{margin:0 0 5px;line-height:1.18}#macCloudSubtitle{margin:0;line-height:1.42}#macCloudAuthForm .auth-step[hidden],#macCloudAuthForm button[hidden],#macCloudUserPhoto[hidden],#macCloudOriginalStoreField[hidden],#macCloudRetry[hidden],#macCloudAuthForm[hidden],#macCloudRecovery[hidden],#macCloudShopForm[hidden],#macCloudWelcome .rc-setup-hero-logo[hidden]{display:none!important}#macCloudAuthForm .auth-step>select,#macCloudAuthForm .auth-step>input,#macCloudShopForm .auth-step>select,#macCloudRecovery .auth-step>input{font-size:14px!important;color:#6b7280!important;-webkit-text-fill-color:#6b7280!important;font-weight:400!important}#macCloudAuthForm .auth-step>input::placeholder,#macCloudRecovery .auth-step>input::placeholder{color:#6b7280!important;-webkit-text-fill-color:#6b7280!important;opacity:1}#macCloudAuthForm .auth-step>select option,#macCloudShopForm .auth-step>select option{color:#6b7280;font-size:14px}@media(max-width:900px){#authScreen #macCloudGate :is(input:not([type=checkbox]):not([type=radio]),select,textarea){font-size:16px!important}}';
 document.head.append(css);
 original.forEach(({node})=>node.hidden=true);
 screen.classList.add('mac-cloud-login-active');screen.hidden=false;document.body.classList.remove('mac-starting');
 card.appendChild(el);
 for(const node of el.querySelectorAll('.brand-mark'))node.textContent=window.rcGetLogoMark?.()||node.textContent;
 el.restoreOriginal=()=>{el.remove();css.remove();screen.classList.remove('mac-cloud-login-active');original.forEach(({node,hidden})=>node.hidden=hidden);};
 return el;
}
function status(text){const x=document.getElementById('macCloudError');if(x)x.textContent=text||'';lastCloudError=text||'';}
function sessionGet(){try{return JSON.parse(sessionStorage.getItem(AUTH_CACHE)||'null')}catch{return null}}
function sessionSave(t){if(t&&signingOut)throw Error('A sessão terminou.');if(!t){authEpoch++;clearStoreCache();versions.clear();bases.clear();salesReadCache.clear();}tokens=t;try{if(t)sessionStorage.setItem(AUTH_CACHE,JSON.stringify(t));else {sessionStorage.removeItem(AUTH_CACHE);sessionStorage.removeItem(NAV_CACHE)}}catch{}}
async function raw(path,options={}){
 const headers={'apikey':cfg.publishableKey,...options.headers};
 const r=await fetch(endpoint+path,{...options,headers});
 let body;const ct=r.headers.get('content-type')||'';
 if(ct.includes('application/json'))body=await r.json();else body=await r.text();
 if(!r.ok)throw errorFrom(body,r.status);
 return body;
}
async function refresh(){
 if(signingOut||!tokens?.refresh_token)throw Error('Sessão expirada. Volta a iniciar sessão.');
 if(refreshPromise)return refreshPromise;
 const epoch=authEpoch,token=tokens.refresh_token;
 const task=(async()=>{
  const next=await raw('/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refresh_token:token})});
  if(signingOut||epoch!==authEpoch||!tokens)throw Error('A sessão terminou.');
  sessionSave(next);return next;
 })();
 refreshPromise=task;
 try{return await task;}finally{if(refreshPromise===task)refreshPromise=null;}
}
async function authRequest(path,options={},isRetry=false){
 if(signingOut||!tokens?.access_token)throw Error('Não foi iniciada sessão na Cloud.');
 const epoch=authEpoch;
 if(tokens.expires_at && Date.now()/1000>tokens.expires_at-90)await refresh();
 if(signingOut||epoch!==authEpoch||!tokens?.access_token)throw Error('A sessão terminou.');
 try{
  const result=await raw(path,{...options,headers:{Authorization:'Bearer '+tokens.access_token,...options.headers}});
  if(signingOut||epoch!==authEpoch)throw Error('A sessão terminou.');
  return result;
 }catch(e){
  if(!signingOut&&epoch===authEpoch&&!isRetry&&(e.status===401||/JWT|expired|token|401|autentica/i.test(e.message||''))){
   try{await refresh();return authRequest(path,options,true)}catch{}
  }
  throw e;
 }
}
function setBase(key,row){
 if(!row){versions.set(key,0);bases.set(key,undefined);return undefined;}
 versions.set(key,Number(row.revision)||1);bases.set(key,clone(row.data));void writeStoreCache(key,row);return clone(row.data);
}
// Read shared branding from the authorized directory without altering registry revision state.
async function readBrand(){
 const rows=await authRequest('/rest/v1/mac_vision_directory?select=data&order=shop_id.asc');
 return rows.map(row=>row.data?.rcSharedBrand).filter(x=>x&&/^[A-Z0-9]{2,6}$/.test(x.mark||'')).sort((a,b)=>Number(b.updatedAt||0)-Number(a.updatedAt||0))[0]||null;
}
// Read-only sales notifications: never modify merge bases or revisions.
async function peekSales(storeId){
 if(!tokens||profile?.role!=='admin')return [];
 const key='store:'+String(storeId);
 if(!shared(key))return [];
 const owner=profile.user_id, prior=salesReadCache.get(key);
 if(prior?.owner===owner){
  const meta=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=revision&limit=1');
  if(profile?.user_id!==owner)throw Error('A sessão mudou.');
  if(meta[0]&&Number(meta[0].revision)===prior.revision)return prior.sales;
 }
 const rows=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=data,revision&limit=1');
 if(profile?.user_id!==owner)throw Error('A sessão mudou.');
 const row=rows[0],sales=Array.isArray(row?.data?.sales)?row.data.sales:[];
 if(row)salesReadCache.set(key,{owner,revision:Number(row.revision),sales});else salesReadCache.delete(key);
 return sales;
}
async function get(key,fresh=false,canAdopt=()=>true){
 if(!shared(key))throw Error('Esta chave não pertence à base de dados partilhada.');
 if(key===registryKey){
  const shops=await authRequest('/rest/v1/mac_vision_directory?select=data&order=shop_id.asc');
  const reg=shops.map(x=>x.data);
  if(profile?.role==='admin'){const docs=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=revision&limit=1');versions.set(key,Number(docs[0]?.revision||0));}
  else versions.set(key,0);
  bases.set(key,clone(reg));return reg;
 }
 const owner=profile?.user_id;
 if(!fresh&&owner&&(versions.has(key)||cacheScope(owner))){
  const meta=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=revision&limit=1');
  if(profile?.user_id!==owner)throw Error('A sessão mudou.');
  if(!meta[0])return canAdopt()?setBase(key,undefined):undefined;
  const revision=Number(meta[0].revision);
  if(revision===versions.get(key)&&bases.has(key))return clone(bases.get(key));
  const cached=await readStoreCache(key,revision,owner);
  if(profile?.user_id!==owner)throw Error('A sessão mudou.');
  if(cached!==undefined){if(canAdopt()){versions.set(key,revision);bases.set(key,clone(cached));}return cached;}
 }
 const rows=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=data,revision&limit=1',fresh?{cache:'no-store'}:{});
 if(profile?.user_id!==owner)throw Error('A sessão mudou.');
 return canAdopt()?setBase(key,rows[0]):clone(rows[0]?.data);
}
// Background permission checks must never advance the revision of an editable document.
const peekStore=key=>get(key,false,()=>false);
const MISSING=Symbol('missing');
function idFor(row,path){
 if(!row||typeof row!=='object'||Array.isArray(row))return null;
 for(const k of ['id','uuid','saleId','ticketId','macAttachmentKey'])if(row[k]!=null&&String(row[k])!=='')return k+':'+String(row[k]);
 // Horário por colaborador/data; a mesma pessoa pode ter vários códigos ao longo dos dias.
 if(path.endsWith('.schedules')&&row.employee&&row.date)return 'shift:'+row.employee+'|'+row.date;
 return null;
}
function merge(base,local,remote,path='data'){
  // Analysis date is a UI selection, not concurrent business data.
  if(path==='data.selectedDate')return clone(remote===MISSING?local:remote);
  // A deleted presentation-only schedule row/alias must not be resurrected
  // by a stale visibility/name edit. Actual shifts and sales keep strict conflicts.
  if(remote===MISSING&&base!==MISSING&&/^data\.macSchedule(?:Rows|Aliases)ByMonth\.\d{4}-\d{2}\.[^.]+$/.test(path))return MISSING;
 if(same(local,remote))return clone(local);
 if(same(local,base))return clone(remote);
 if(same(remote,base))return clone(local);
 if(Array.isArray(local)&&Array.isArray(remote)&&Array.isArray(base)){
  const all=[...base,...local,...remote];const ids=all.map(x=>idFor(x,path));
  if(ids.some(x=>x===null)||new Set(ids.slice(0,base.length)).size!==base.length ||
     new Set(local.map(x=>idFor(x,path))).size!==local.length ||
     new Set(remote.map(x=>idFor(x,path))).size!==remote.length)
   throw Error('Conflito no campo '+path+'. Recarrega os dados antes de repetir. O registo local não foi substituído.');
  const maps=[base,local,remote].map(a=>new Map(a.map(x=>[idFor(x,path),x])));
  const order=[...new Set([...remote,...local,...base].map(x=>idFor(x,path)))];
  const combined=[];
  for(const id of order){
   const b=maps[0].has(id)?maps[0].get(id):MISSING;
   const l=maps[1].has(id)?maps[1].get(id):MISSING;
   const r=maps[2].has(id)?maps[2].get(id):MISSING;
   const v=merge(b,l,r,path+'['+id+']');if(v!==MISSING)combined.push(v);
  }
  return combined;
 }
 if(local!==MISSING && remote!==MISSING && local && remote && typeof local==='object'&&typeof remote==='object'&&
    !Array.isArray(local)&&!Array.isArray(remote)&&(!base||typeof base==='object'&&!Array.isArray(base))){
   const obj={};for(const k of new Set([...Object.keys(base&&base!==MISSING?base:{}),...Object.keys(local),...Object.keys(remote)])){
    const b=base&&base!==MISSING&&Object.hasOwn(base,k)?base[k]:MISSING;
    const l=Object.hasOwn(local,k)?local[k]:MISSING;
    const r=Object.hasOwn(remote,k)?remote[k]:MISSING;
    const v=merge(b,l,r,path+'.'+k);if(v!==MISSING)obj[k]=v;
   }return obj;
 }
 if(local===MISSING&&remote===MISSING)return MISSING;
 if(local===MISSING&&base!==MISSING&&!same(base,remote))throw Error('Conflito de eliminação em '+path);
 if(remote===MISSING&&base!==MISSING&&!same(base,local))throw Error('Conflito de eliminação em '+path);
 if(base===MISSING){if(local===MISSING)return clone(remote);if(remote===MISSING)return clone(local);}
 throw Error('O mesmo campo foi alterado em simultâneo ('+path+'). Recarrega antes de guardar.');
}
// Store-manager removals are explicit server operations, not inferred from a cached registry diff.
const originalRemoveUser=removeUser;
const managerRemovalBusy=new Set();
removeUser=async function(id,shopId=viewedAccessShop()?.id){
 if(!tokens||profile?.role!=='gestor')return originalRemoveUser.apply(this,arguments);
 if(session?.role!=='gestor'||!shopId||!macCanAdministerStore(shopId))throw Error('Não tens acesso a esta loja.');
 const shop=shopRegistry.find(st=>String(st.id)===String(shopId));
 const user=shop?.users?.find(u=>String(u.id)===String(id));
 if(!user)throw Error('O utilizador já não está nesta loja. Atualiza a lista.');
 if(user.role!=='colaborador'||user.isAreaMaster||user.adminOnly||String(user.id)===String(session.id))throw Error('Só podes remover colaboradores da tua loja.');
 const key=String(shopId)+'|'+String(id);
 if(managerRemovalBusy.has(key))return;
 if(!confirm('Remover o acesso de '+user.name+' à loja '+shop.name+'? O histórico de vendas será mantido.'))return;
 managerRemovalBusy.add(key);
 try{
  const response=await authRequest('/functions/v1/mac-vision-add-collaborator',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'remove',shopId:String(shopId),userId:String(id)})});
  if(!response?.ok)throw Error('Não foi possível remover o colaborador.');
  // Only mutate the local view after the server confirms success.
  shop.users=shop.users.filter(u=>String(u.id)!==String(id));
  const before=bases.get(registryKey);
  if(Array.isArray(before)){
   const prior=before.find(st=>String(st.id)===String(shopId));
   if(prior)prior.users=(prior.users||[]).filter(u=>String(u.id)!==String(id));
  }
  try{const fresh=await get(registryKey);if(Array.isArray(fresh))shopRegistry=fresh;}catch(e){console.warn('A lista será sincronizada na próxima atualização.',e.message);}
  signalMacLocalChange('registry','');renderAccess();renderOptions();
  toast('Colaborador removido da loja.');
 }finally{managerRemovalBusy.delete(key);}
};
// Associate an existing employee using only their server-side identity; never copy password hashes from the browser.
async function associateCloudEmployee(sourceShopId,userId,targetShopIds){
 const result=await authRequest('/functions/v1/mac-vision-add-collaborator',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'associate',sourceShopId:String(sourceShopId),userId:String(userId),targetShopIds:targetShopIds.map(String)})});
 if(!result?.ok)throw Error('Não foi possível associar o colaborador.');
 const fresh=await get(registryKey);if(Array.isArray(fresh))shopRegistry=fresh;
 return result;
}
let cloudAssociationBusy=false;
document.addEventListener('submit',async event=>{
 if(event.target?.id!=='editUserForm'||!tokens||profile?.role!=='gestor')return;
 const E=id=>document.getElementById(id);
 const sourceShopId=E('editUserStoreId')?.value,userId=E('editUserId')?.value;
 const targets=[...new Set([...document.querySelectorAll('#macEditUserStoresList input:checked:not(:disabled)')].map(el=>el.value).filter(id=>id&&id!==sourceShopId))];
 if(!targets.length)return;
 event.preventDefault();event.stopImmediatePropagation();
 if(typeof macEditDailyTargets!=='undefined'&&macEditDailyTargets!==null)return toast('Guarda primeiro os objetivos diários, sem selecionar novas lojas. Depois associa o colaborador às restantes lojas.',true);
 if(cloudAssociationBusy)return;
 const source=shopRegistry.find(st=>st.id===sourceShopId),user=source?.users.find(u=>u.id===userId);
 if(!user||user.role!=='colaborador'||!macCanAdministerStore(sourceShopId)||targets.some(id=>!macCanAdministerStore(id)))return toast('Só podes associar colaboradores às lojas que geres.',true);
 if(E('editUserRole')?.value!=='colaborador'||E('editUserStore')?.value!==sourceShopId||E('editUserPassword')?.value||E('editUserPhoto')?.files?.length||E('editUserRemovePhoto')?.checked)return toast('Para associar lojas, mantém o perfil e a password atuais.',true);
 const submit=event.target.querySelector('[type="submit"]');cloudAssociationBusy=true;if(submit)submit.disabled=true;
 try{
  const sourceData=await dataForStore(sourceShopId);
  const staff=sourceData.employees.find(x=>norm(x.name)===norm(user.employee||user.name));
  const details=profileFields(user,staff);
  const fields={editUserName:user.name,editUserCargo:details.cargo,editUserCAV:details.cav,editUserSFID:details.sfid,editUserEmail:details.email,editUserContacto:details.contacto,editUserMoviik:staff?.alias||''};
  if(Object.entries(fields).some(([id,original])=>clean(E(id)?.value||'')!==clean(original||'')))throw Error('Guarda as alterações do perfil separadamente. Para associar lojas, mantém os dados atuais.');
  const result=await associateCloudEmployee(sourceShopId,userId,targets);
  // Register the employee on each destination roster without copying sales, shifts or store targets.
  for(const id of targets){
   const data=await dataForStore(id);
   if(!data.employees.some(x=>norm(x.name)===norm(user.employee||user.name))){
    data.employees.push({name:user.employee||user.name,alias:'',target:9,targets:{},photo:staff?.photo||user.photo||'',cargo:details.cargo||'',cav:details.cav||'',sfid:details.sfid||'',email:details.email||'',contacto:details.contacto||''});
    await writeKey('store:'+id,data);if(id===currentShopId)state=window.__macCloudMergedState||data;
   }
  }
  closeUserProfileEditor();accessViewedStoreId=sourceShopId;renderAccess();renderOptions();signalMacLocalChange('registry','');
  toast('Colaborador associado às lojas selecionadas.');
 }catch(e){toast('Erro ao associar: '+(e.message||String(e)),true);}
 finally{cloudAssociationBusy=false;if(submit)submit.disabled=false;}
},true);
// Revision-guarded JSON changes. Unchanged ticket/import collections never cross the wire.
function storePatch(before,after){
 if(!before||!after||Array.isArray(before)||Array.isArray(after)||typeof before!=='object'||typeof after!=='object')return null;
 const ops=[], eq=same;
 for(const k of new Set([...Object.keys(before),...Object.keys(after)])){
  if(!Object.hasOwn(after,k)){ops.push({op:'remove',path:[k]});continue;}
  const a=before[k],v=after[k];
  if(eq(a,v))continue;
  if(Array.isArray(a)&&Array.isArray(v)){
   const changes=[];
   const n=Math.min(a.length,v.length);
   for(let i=0;i<n&&changes.length<=128;i++)if(!eq(a[i],v[i]))changes.push({op:'set',path:[k,String(i)],value:v[i]});
   if(changes.length<=128&&Math.abs(v.length-a.length)<=128){
    for(let i=a.length-1;i>=v.length;i--)changes.push({op:'remove',path:[k,String(i)]});
    for(let i=a.length;i<v.length;i++)changes.push({op:'set',path:[k,String(i)],value:v[i]});
    if(changes.length<=128&&JSON.stringify(changes).length<JSON.stringify(v).length+40){ops.push(...changes);continue;}
   }
  }
  ops.push({op:'set',path:[k],value:v});
 }
 return ops.length<=512?ops:null;
}
async function put(key,value,context){
 if(!shared(key))throw Error('Chave não partilhada.');
 // A lista de colaboradores inteira é uma operação administrativa; não substituir dados silenciosamente.
 if(key===registryKey){
  if(profile?.role==='gestor'){
   const before=bases.get(key);
   if(!Array.isArray(before)||!Array.isArray(value))throw Error('Atualiza a lista de utilizadores antes de guardar.');
   const changes=[];
   for(const shop of value){
    const prior=before.find(st=>st.id===shop.id);
    if(!prior)throw Error('Apenas administradores podem criar lojas.');
    for(const u of shop.users||[]){
     if(!(prior.users||[]).some(p=>p.id===u.id)){
      if(u.role!=='colaborador')throw Error('Apenas administradores podem criar gestores.');
      changes.push({action:'add',shopId:shop.id,user:u});
     }
    }
    for(const u of prior.users||[]){
     if(!(shop.users||[]).some(p=>p.id===u.id)){
      if(u.role!=='colaborador'||u.isAreaMaster||u.adminOnly)throw Error('Apenas podes eliminar colaboradores das tuas lojas.');
      changes.push({action:'remove',shopId:shop.id,userId:u.id});
     }
    }
   }
   if(!changes.length){
    const sameUsers=value.every(st=>{const old=before.find(x=>x.id===st.id);return old&&same(st.users,old.users);});
    if(sameUsers)return {data:clone(before),merged:!same(before,value)};
    throw Error('Não é possível guardar alterações do perfil por esta operação.');
   }
   const adds=changes.filter(x=>x.action==='add'),removes=changes.filter(x=>x.action==='remove');
   const identity=adds[0]?.user?.id;
   if(removes.length&&(changes.length!==1)||adds.some(x=>x.user.id!==identity))throw Error('Seleciona apenas um colaborador de cada vez.');
   try{
    if(adds.length){
     const source=before.find(st=>(st.users||[]).some(u=>u.id===identity&&u.role==='colaborador'));
     if(source)await associateCloudEmployee(source.id,identity,adds.map(x=>x.shopId));
     else{
      const first=adds[0];
      await authRequest('/functions/v1/mac-vision-add-collaborator',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(first)});
      if(adds.length>1)await associateCloudEmployee(first.shopId,identity,adds.slice(1).map(x=>x.shopId));
     }
    }else await authRequest('/functions/v1/mac-vision-add-collaborator',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(changes[0])});
   }catch(e){
    // Restore the authoritative directory after a rejected mutation.
    try{const latest=await get(key);if(Array.isArray(latest)){shopRegistry=latest;renderAccess();renderOptions();}}catch{}
    throw e;
   }
   const fresh=await get(key);
   return {data:fresh,merged:!same(fresh,value)};
  }
  if(profile?.role!=='admin')throw Error('Apenas administradores podem alterar o registo de lojas e utilizadores.');
  const revision=Number(versions.get(key)||0);
  if(revision){
   const result=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&revision=eq.'+revision,{method:'PATCH',headers:{'Content-Type':'application/json','Prefer':'return=representation'},body:JSON.stringify({data:value})});
   if(!result.length)throw Error('A lista de utilizadores foi alterada por outra sessão. Atualiza a página antes de guardar.');
   versions.set(key,Number(result[0].revision));
  }else{
   try{const inserted=await authRequest('/rest/v1/mac_vision_docs',{method:'POST',headers:{'Content-Type':'application/json','Prefer':'return=representation'},body:JSON.stringify({key,data:value})});versions.set(key,Number(inserted[0]?.revision||1));}
   catch(e){throw Error('Outro administrador já iniciou a configuração. Recarrega a página antes de guardar: '+e.message);}
  }
  bases.set(key,clone(value));return {data:clone(value),merged:false};
 }
 let base=clone(context?context.base:bases.get(key)),revision=Number(context?context.revision:versions.get(key)||0),candidate=clone(value);
 let patchBase=base;
 for(let attempt=0;attempt<4;attempt++){
  try{
   if(revision===0){
    const ins=await authRequest('/rest/v1/mac_vision_docs',{method:'POST',headers:{'Content-Type':'application/json','Prefer':'return=representation'},body:JSON.stringify({key,data:candidate})});
    const actual=setBase(key,ins[0]);return {data:clone(actual),merged:!same(actual,value)};
   }
   const normalized=JSON.parse(JSON.stringify(candidate)),ops=storePatch(patchBase,normalized);
   let useLegacy=ops===null;
   if(!useLegacy){
    try{
     const next=await authRequest('/rest/v1/rpc/mac_vision_patch_store',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_key:key,p_revision:revision,p_ops:ops})});
     if(next!==null&&Number.isSafeInteger(Number(next))&&Number(next)>=revision){
      // The server may preserve sales omitted by an outdated client. Read back the authoritative document.
      const touchesSales=ops.some(op=>op.path[0]==='sales'||op.path[0]==='__macSaleDeleteIds');
      const actual=touchesSales?await get(key,true):setBase(key,{data:normalized,revision:Number(next)});
      if(!actual)throw Error('Não foi possível confirmar os dados guardados.');
      return {data:clone(actual),merged:!same(actual,value)};
     }
    }catch(error){if(error.code==='PGRST202'||error.code==='42883')useLegacy=true;else throw error;}
   }
   if(useLegacy){
    const updated=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&revision=eq.'+revision,{method:'PATCH',headers:{'Content-Type':'application/json','Prefer':'return=representation'},body:JSON.stringify({data:candidate})});
    if(updated.length){const actual=setBase(key,updated[0]);return {data:clone(actual),merged:!same(actual,value)};}
   }
  }catch(e){if(!/duplicate key|23505|409|unique/i.test(e.message))throw e;}
  // Outro utilizador gravou primeiro: juntar apenas alterações independentes.
  const rows=await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key)+'&select=data,revision&limit=1');
  const latest=rows[0];if(!latest)throw Error('A loja foi eliminada entretanto.');
  candidate=merge(base,value,latest.data);
  revision=Number(latest.revision);patchBase=latest.data;
 }
 throw Error('A loja foi alterada muitas vezes durante a gravação. Tenta novamente.');
}
async function remove(key){
 if(!shared(key))throw Error('Chave não partilhada.');
 await authRequest('/rest/v1/mac_vision_docs?key=eq.'+encode(key),{method:'DELETE'});
 versions.delete(key);bases.delete(key);
}
function loadGate(){
 return new Promise((resolve,reject)=>{
  const el=gate();
  if(!hasConfig()){status('A configuração da ligação está incompleta.');return;}
  const form=document.getElementById('macCloudAuthForm'),shopForm=document.getElementById('macCloudShopForm');
  const roleInput=document.getElementById('macCloudRole'),nameInput=document.getElementById('macCloudName'),retry=document.getElementById('macCloudRetry'),loginButton=document.getElementById('macCloudAuthButton');
  const storeInput=document.getElementById('macCloudOriginalStore'),storeField=document.getElementById('macCloudOriginalStoreField'),userLabel=form.querySelector('label[for="macCloudName"]');
  const passwordInput=document.getElementById('macCloudPassword'),passwordField=passwordInput.closest('.auth-step'),userField=nameInput.closest('.auth-step');
  const collaborator=()=>roleInput.value==='colaborador';
  let listRequest=0,photoRequest=0;
  const photoBox=document.getElementById('macCloudUserPhoto');
  photoBox.style.cssText='margin-top:17px;display:flex;justify-content:center;align-items:center;gap:12px;text-align:left;min-width:0';
  function clearUserPreview(){
    photoRequest++;
    photoBox.replaceChildren();
    photoBox.hidden=true;
    photoBox.style.display='none';
  }
  function drawUserPreview(name,cargo,photo){
    photoBox.replaceChildren();
    photoBox.hidden=false;
    photoBox.style.display='flex';
    const avatar=document.createElement('span');
    avatar.className='employee-avatar login';
    avatar.setAttribute('aria-label','Fotografia de '+name);
    const pieces=name.trim().split(/\s+/).filter(Boolean);
    const initials=((pieces[0]?.[0]||'')+(pieces.length>1?pieces[pieces.length-1][0]:'' )).toUpperCase();
    if(typeof photo==='string'&&photo.length<220000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo)){
      const img=document.createElement('img');
      img.alt='';img.src=photo;
      img.addEventListener('error',()=>{avatar.textContent=initials;},{once:true});
      avatar.append(img);
    }else avatar.textContent=initials;
    const info=document.createElement('div');
    info.style.cssText='min-width:0;display:flex;flex-direction:column;gap:2px;line-height:1.25';
    const title=document.createElement('strong');
    title.style.cssText='font-size:15px;overflow-wrap:anywhere';
    title.textContent=name;
    const sub=document.createElement('span');
    sub.className='photo-hint';sub.style.fontSize='12px';sub.textContent=cargo;
    info.append(title,sub);photoBox.append(avatar,info);
  }
  async function loadUserPreview(){
    clearUserPreview();
    const req=photoRequest,name=nameInput.value,role=roleInput.value,shopId=collaborator()?storeInput.value:undefined;
    if(!name||!role)return;
    const fallback=role==='admin'?'Administrador':role==='gestor'?'Gestor de Loja':'Colaborador';
    drawUserPreview(name,fallback,'');
    try{
      const result=await raw('/functions/v1/mac-vision-login-list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role,name,...(shopId?{shopId}:{})})});
      if(req!==photoRequest||name!==nameInput.value||role!==roleInput.value||(shopId!==undefined&&shopId!==storeInput.value))return;
      const p=result?.profile;
      if(p&&typeof p.name==='string')drawUserPreview(p.name,typeof p.cargo==='string'&&p.cargo?p.cargo:fallback,p.photo);
    }catch(e){console.warn('Pré-visualização do perfil indisponível.');}
  }
  clearUserPreview();
  function syncLoginButton(){
    const showStore=collaborator();
    const showUser=!!roleInput.value&&(!showStore||!!storeInput.value);
    const showPassword=showUser&&!nameInput.disabled&&!!nameInput.value;
    storeField.hidden=!showStore;userField.hidden=!showUser;
    passwordField.hidden=!showPassword;passwordInput.disabled=!showPassword;
    loginButton.hidden=!showPassword;loginButton.disabled=!showPassword;
    if(!showPassword)passwordInput.value='';
  }
  function resetNames(label){
    clearUserPreview();nameInput.disabled=true;nameInput.replaceChildren(new Option(label,''));syncLoginButton();
  }
  async function loadShops(){
    const req=++listRequest;retry.hidden=true;status('');
    resetNames('Selecionar primeiro a loja');
    storeInput.disabled=true;storeInput.replaceChildren(new Option('A carregar lojas…',''));
    try{
      const result=await raw('/functions/v1/mac-vision-login-list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'colaborador'})});
      if(req!==listRequest||!collaborator())return;
      if(!Array.isArray(result?.shops))throw Error('Lista de lojas indisponível.');
      const shops=result.shops.filter(x=>typeof x?.id==='string'&&x.id&&typeof x.name==='string'&&x.name.trim()).sort((a,b)=>Number(/^P-/i.test(b.name.trim()))-Number(/^P-/i.test(a.name.trim()))||a.name.trim().localeCompare(b.name.trim(),'pt-PT',{sensitivity:'base',numeric:true}));
      storeInput.replaceChildren(new Option(shops.length?'Selecionar loja':'Sem lojas registadas',''),...shops.map(x=>new Option(x.name,x.id)));
      storeInput.disabled=!shops.length;
    }catch(err){
      if(req!==listRequest||!collaborator())return;
      storeInput.replaceChildren(new Option('Lista de lojas indisponível',''));
      retry.hidden=false;status('Não foi possível carregar as lojas. '+err.message);
    }finally{if(req===listRequest)syncLoginButton();}
  }
  async function loadUsers(){
    const role=roleInput.value,shopId=collaborator()?storeInput.value:undefined,req=++listRequest;
    document.getElementById('macCloudRecovery').hidden=true;
    retry.hidden=true;status('');
    resetNames(!role?'Selecionar utilizador':collaborator()&&!shopId?'Selecionar primeiro a loja':'A carregar utilizadores…');
    if(!role||(collaborator()&&!shopId))return;
    try{
      const result=await raw('/functions/v1/mac-vision-login-list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role,...(shopId?{shopId}:{})})});
      if(req!==listRequest||role!==roleInput.value||(shopId!==undefined&&shopId!==storeInput.value))return;
      if(!Array.isArray(result?.names))throw Error('Resposta inválida.');
      const names=result.names.filter(n=>typeof n==='string'&&n.trim());
      nameInput.replaceChildren(new Option(names.length?(collaborator()?'Selecionar colaborador':'Selecionar utilizador'):(collaborator()?'Sem colaboradores nesta loja':'Sem utilizadores registados'),''),...names.map(n=>new Option(n,n)));
      nameInput.disabled=!names.length;
      document.getElementById('macCloudRecovery').hidden=role!=='admin'||names.length>0;
    }catch(err){
      if(req!==listRequest||role!==roleInput.value)return;
      nameInput.replaceChildren(new Option('Lista indisponível',''));
      retry.hidden=false;status('Não foi possível carregar os utilizadores. '+err.message);
    }finally{if(req===listRequest)syncLoginButton();}
  }
  function changeRole(){
    passwordInput.value='';storeField.hidden=!collaborator();storeInput.required=collaborator();
    storeInput.disabled=true;storeInput.replaceChildren(new Option('Selecionar loja',''));
    if(userLabel)userLabel.textContent=collaborator()?'Colaborador':'User';
    document.getElementById('macCloudRecovery').hidden=true;
    if(collaborator())void loadShops();else void loadUsers();
  }
  roleInput.addEventListener('change',changeRole);
  storeInput.addEventListener('change',()=>{passwordInput.value='';void loadUsers();});
  nameInput.addEventListener('change',()=>{passwordInput.value='';status('');void loadUserPreview();syncLoginButton();});
  retry.addEventListener('click',()=>{if(collaborator()&&storeInput.disabled)void loadShops();else void loadUsers();});
  syncLoginButton();
  const finish=()=>{if(window.matchMedia('(max-width:900px)').matches&&el.contains(document.activeElement))document.activeElement.blur();beginTransition('');el.restoreOriginal();resolve();};
  document.getElementById('macCloudRecovery').addEventListener('submit',async e=>{
   e.preventDefault();const button=e.currentTarget.querySelector('button'),pw=document.getElementById('macCloudRecoveryPassword');button.disabled=true;status('');
   try{const t=await raw('/auth/v1/token?grant_type=password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:document.getElementById('macCloudRecoveryEmail').value.trim(),password:pw.value})});sessionSave(t);await loadProfile();if(profile?.role!=='admin'||profile.app_user_id)throw Error('Conta sem autorização de configuração inicial.');const rows=await authRequest('/rest/v1/mac_vision_directory?select=shop_id&limit=1');if(rows.length)throw Error('A aplicação já está configurada.');finish();}catch(e){sessionSave(null);profile=null;access=[];status('Não foi possível recuperar a configuração: '+e.message);}finally{pw.value='';button.disabled=false;}
  });
  async function chooseShop(requestedShop=''){
    // Administradores e gestores entram diretamente; a loja inicial é resolvida em autoLogin.
    if(profile?.role==='admin'||profile?.role==='gestor'){selectedCloudShop='';finish();return;}
    const rows=await authRequest('/rest/v1/mac_vision_directory?select=shop_id,data&order=shop_id.asc');
    const choices=rows.filter(x=>(x.data?.users||[]).some(u=>String(u.id)===String(profile.app_user_id)));
    if(requestedShop){if(!choices.some(x=>x.shop_id===requestedShop)||!access.some(a=>a.shop_id===requestedShop))throw Error('O colaborador não está autorizado a entrar nesta loja.');selectedCloudShop=requestedShop;finish();return;}
    if(choices.length<2){selectedCloudShop=choices[0]?.shop_id||'';finish();return;}
    const select=document.getElementById('macCloudShop');
    select.replaceChildren(new Option('Selecionar loja',''),...choices.map(x=>new Option(x.data?.name||x.shop_id,x.shop_id)));
    form.hidden=true;shopForm.hidden=false;select.focus();
  }
  shopForm.addEventListener('submit',e=>{e.preventDefault();const shop=document.getElementById('macCloudShop').value;if(!shop)return;selectedCloudShop=shop;finish();});
  document.getElementById('macCloudBack').addEventListener('click',async()=>{try{await authRequest('/auth/v1/logout',{method:'POST'})}catch{}sessionSave(null);profile=null;access=[];selectedCloudShop='';shopForm.hidden=true;form.hidden=false;changeRole();});
  form.addEventListener('submit',async e=>{
   e.preventDefault();const button=document.getElementById('macCloudAuthButton');if(button.disabled||button.hidden)return;button.disabled=true;status('');
   const pw=document.getElementById('macCloudPassword');
    if(window.matchMedia('(max-width:900px)').matches)pw.blur();
   try{
    const name=document.getElementById('macCloudName').value.trim(),role=document.getElementById('macCloudRole').value;
    const shopId=role==='colaborador'?storeInput.value:undefined;
    if(role==='colaborador'&&!shopId)throw Error('Seleciona a loja.');
    const t=await raw('/functions/v1/mac-vision-name-login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,role,password:pw.value,...(shopId?{shopId}:{})})});
    sessionSave(t);await loadProfile();await chooseShop(shopId);
   }catch(err){sessionSave(null);profile=null;access=[];const invalid=/^(?:Utilizador, perfil ou palavra-passe inválidos\.?|Palavra-passe incorreta\.?|Password incorreta\.?)$/i.test(String(err.message||'').trim());if(invalid&&typeof window.macShowNoPermissionPopup==='function'){status('');window.macShowNoPermissionPopup('password');}else status('Não foi possível entrar: '+err.message);}finally{pw.value='';syncLoginButton();}
  });
  (async()=>{
   const cached=sessionGet();if(!cached?.access_token)return;
   beginTransition('');
   try{sessionSave(cached);await loadProfile();resumeCloudNavigation=true;finish()}catch(e){sessionSave(null);profile=null;access=[];status('A sessão anterior terminou. Entra novamente.');endTransition();}
  })();
 });
}
async function loadProfile(){
 const user=await authRequest('/auth/v1/user');if(!user?.id)throw Error('Não foi possível validar o utilizador.');
 const p=await authRequest('/rest/v1/mac_vision_profiles?user_id=eq.'+encode(user.id)+'&select=*&limit=1');
 if(!p.length)throw Error('A tua conta ainda não tem autorização MAC Vision. Pede ao administrador para configurar o perfil.');
 profile=p[0];access=await authRequest('/rest/v1/mac_vision_shop_access?user_id=eq.'+encode(user.id)+'&select=shop_id,can_write');
}
// New employee accounts carry an onboarding marker; existing accounts are unchanged.
// Suggest the grammatical greeting from familiar first names; this is not a determination of gender.
const welcomeNamesF=new Set('ana maria joana catarina ines beatriz mariana sofia rita filipa vanessa teresa carolina sara marta claudia patricia helena susana isabel sofia ines diana raquel andreia daniela cristina fernanda alina rafaela bruna alice amelia margarida luisa tatiana monica sandra carla cecilia laura leonor francisca matilde julia juliana elisabete elizabeth luana gabriela leticia victoria vitoria camila bianca renata debora fatima paula amanda alicia aline jessica carina joaquim'.split(' ').filter(x=>x!=='joaquim'));
const welcomeNamesM=new Set('tiago joao jose miguel luis luiz pedro paulo ricardo anderson cristiano goncalo raphael rafael william antonio manuel francisco diogo andre bruno nuno carlos jorge david daniel rodrigo hugo filipe fabio ruben rui sergio marcos marco lucas alexandre antonio afonso duarte tomas martim joaquim fernando andre artur henrique gustavo eduardo samuel gabriel roberto rodrigo alex joel nelson renato vitor'.split(' '));
function suggestWelcomeGreeting(name){
 const first=String(name||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[\s-]+/)[0];
 return welcomeNamesF.has(first)?'feminino':welcomeNamesM.has(first)?'masculino':'neutro';
}
const createAccountBeforeWelcome=makeUser;
makeUser=async function(...args){
 const account=await createAccountBeforeWelcome.apply(this,args);
 if(['colaborador','gestor'].includes(account?.role)){
  account.macWelcomePending=true;
  account.welcomeGreeting=suggestWelcomeGreeting(account.name);
 }
 return account;
};
async function welcomeRequest(action,fields={}){
 return authRequest('/functions/v1/mac-vision-welcome',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields})});
}
async function showFirstEmployeeWelcome(){
 if(!['colaborador','gestor'].includes(profile?.role)||!session||document.getElementById('macEmployeeWelcome'))return;
 const owner=profile.user_id,role=profile.role,isManager=role==='gestor';
 const result=await welcomeRequest('status');
 if(!result?.pending||profile?.user_id!==owner||!session)return;
 const dialog=document.createElement('dialog');dialog.id='macEmployeeWelcome';dialog.lang='pt-PT';dialog.setAttribute('aria-labelledby','macEmployeeWelcomeTitle');
 const style=document.createElement('style');
 style.textContent=`
 #macEmployeeWelcome{width:min(450px,calc(100vw - 28px));max-height:calc(100dvh - 36px);overflow:auto;box-sizing:border-box;border:1px solid var(--border);border-radius:22px;padding:24px;background:var(--surface);color:var(--text);box-shadow:0 25px 80px #0006;text-align:center}
 #macEmployeeWelcome::backdrop{background:rgba(10,15,23,.54);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
 #macEmployeeWelcome .welcome-mark{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 15px;border-radius:19px;background:#bad80a;color:#202510;font-weight:900;font-size:21px}
 #macEmployeeWelcome .welcome-mark{overflow:hidden;border-radius:50%;background:var(--surface2);width:80px;height:80px}
 #macEmployeeWelcome .welcome-mark .employee-avatar{width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;border-radius:50%!important;display:grid!important;place-items:center!important;overflow:hidden!important;font-size:26px!important}
 #macEmployeeWelcome .welcome-mark img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
 #macEmployeeWelcome h2{font-size:23px;line-height:1.2;margin:0 0 9px}
 #macEmployeeWelcome p{font-size:14px;line-height:1.55;margin:0 0 14px;color:var(--muted)}
 #macEmployeeWelcome .welcome-motivation{background:var(--surface2);border:1px solid var(--border);border-radius:14px;padding:16px;margin:16px 0;text-align:justify;text-justify:inter-word;box-sizing:border-box;max-width:100%;overflow-wrap:normal;hyphens:none}
 #macEmployeeWelcome .welcome-motivation strong{display:block;margin-bottom:7px;font-size:15px;color:var(--text)}
 #macEmployeeWelcome .welcome-motivation p{margin:0;text-align:justify;text-justify:inter-word;line-height:1.6;hyphens:none;overflow-wrap:normal}
 #macEmployeeWelcome .welcome-motivation,
 #macEmployeeWelcome .welcome-motivation :is(strong,p){hyphens:none!important;-webkit-hyphens:none!important;word-break:normal!important;overflow-wrap:normal!important;white-space:normal!important;box-sizing:border-box;max-width:100%}
 #macEmployeeWelcome[data-welcome-role="gestor"] .welcome-motivation strong{text-align:center!important;line-height:1.35;margin-bottom:12px;text-wrap:balance}
 #macEmployeeWelcome[data-welcome-role="gestor"] .welcome-motivation p{text-align:justify!important;text-align-last:left;text-justify:inter-word;line-height:1.6}
 #macEmployeeWelcome .welcome-motivation p{text-align:justify!important;text-align-last:left;text-justify:inter-word}
 @media(max-width:380px){#macEmployeeWelcome{padding:18px}#macEmployeeWelcome .welcome-motivation{padding:12px}}
 #macEmployeeWelcome .welcome-actions{display:grid;gap:9px;margin-top:17px}
 #macEmployeeWelcome .welcome-actions button{width:100%;min-height:43px;white-space:normal}
 #macEmployeeWelcome .field{text-align:left;margin:12px 0}
 #macEmployeeWelcome .field input{width:100%;box-sizing:border-box}
 #macEmployeeWelcome [hidden]{display:none!important}
 #macEmployeeWelcomeError{color:var(--red)!important;font-size:12px!important;margin:10px 0!important;min-height:0}
 @media(prefers-reduced-motion:no-preference){#macEmployeeWelcome[open]{animation:macEmployeeWelcomeEnter .24s ease-out}@keyframes macEmployeeWelcomeEnter{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}}
 `;
 dialog.innerHTML='<div class="welcome-mark" aria-hidden="true">MAC</div><h2 id="macEmployeeWelcomeTitle"></h2><div id="macWelcomeIntro"><div class="welcome-motivation"><strong>🚀 Cada atendimento é uma oportunidade!</strong><p>Escuta o cliente, identifica as suas necessidades e apresenta a melhor solução. Trabalha com foco, confiança e ambição. Cada venda conta e cada conquista <span style="white-space:nowrap">aproxima-te</span> dos teus objetivos. Vamos fazer acontecer!</p></div><p>Personaliza a tua password para começares esta nova etapa com segurança.</p><div class="welcome-actions"><button type="button" class="btn primary" id="macWelcomeChange">🔑 Alterar password</button></div></div><form id="macWelcomePasswordForm" hidden autocomplete="off"><div class="field"><label for="macWelcomeCurrent">Password atual</label><input id="macWelcomeCurrent" type="password" required autocomplete="current-password" inputmode="numeric" value="1234"></div><div class="field"><label for="macWelcomeNew">Nova password</label><input id="macWelcomeNew" type="password" required minlength="4" maxlength="64" pattern="[0-9]{4,64}" inputmode="numeric" autocomplete="new-password" placeholder="Mínimo 4 números"></div><div class="field"><label for="macWelcomeConfirm">Confirmar nova password</label><input id="macWelcomeConfirm" type="password" required minlength="4" maxlength="64" pattern="[0-9]{4,64}" inputmode="numeric" autocomplete="new-password"></div><div class="welcome-actions"><button type="submit" class="btn primary">Começar a vender →</button><button type="button" class="btn ghost" id="macWelcomeBack">Voltar</button></div></form><p id="macEmployeeWelcomeError" role="alert"></p>';
 const E=id=>dialog.querySelector('#'+id);
 const user=currentStore()?.users?.find(u=>String(u.id)===String(session.id)&&u.role===role);
 const name=String(session.name||session.employee||'');
 const greeting=['masculino','feminino','neutro'].includes(user?.welcomeGreeting)?user.welcomeGreeting:suggestWelcomeGreeting(name);
 E('macEmployeeWelcomeTitle').textContent=(greeting==='feminino'?'Bem-vinda, ':greeting==='masculino'?'Bem-vindo, ':'Boas-vindas, ')+name+'!';
 if(isManager){
  dialog.dataset.welcomeRole='gestor';
  dialog.querySelector('.welcome-motivation strong').textContent='🚀 Lidera com atitude. Vende para ganhar!';
  dialog.querySelector('.welcome-motivation p').textContent='Hoje começa uma nova etapa. Lidera pelo exemplo, inspira a tua equipa e transforma cada desafio numa oportunidade. Entra em cada dia com ambição, foco e determinação. Cada atendimento conta, cada venda faz a diferença e cada objetivo é uma oportunidade de superação. Acredita na tua equipa, exige o melhor de ti e nunca percas a vontade de vencer. Juntos, vamos mais longe!';
  E('macWelcomeCurrent').defaultValue='';E('macWelcomeCurrent').value='';
 }
 if(!isManager)dialog.querySelector('.welcome-motivation').hidden=true;
 const mark=dialog.querySelector('.welcome-mark');
 const activeAvatar=document.querySelector('#activeUserPhoto .employee-avatar');
 if(activeAvatar)mark.replaceChildren(activeAvatar.cloneNode(true));
 else mark.innerHTML=avatarFor(name,user?.photo||'');
 mark.removeAttribute('aria-hidden');
 let busy=false;
 const form=E('macWelcomePasswordForm'),intro=E('macWelcomeIntro'),error=E('macEmployeeWelcomeError');
 function showForm(on){intro.hidden=on;form.hidden=!on;error.textContent='';if(!on)form.reset();else E('macWelcomeCurrent').focus();}
 function closeWelcome(){form.reset();dialog.close();dialog.remove();style.remove();}
 async function complete(action,fields={}){
  if(busy)return;busy=true;error.textContent='';
  const buttons=[...dialog.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);
  try{
   const response=await welcomeRequest(action,fields);
   if(!response?.ok)throw Error('Não foi possível guardar. Tenta novamente.');
   if(profile?.user_id!==owner)return;
   for(const shop of shopRegistry)for(const u of shop.users||[])if(String(u.id)===String(session.id)&&u.role===role){u.macWelcomePending=false;u.macWelcomeCompletedAt=new Date().toISOString();}
   closeWelcome();if(response.changed&&typeof toast==='function')toast('Password alterada com sucesso.');
  }catch(e){error.textContent=e.message||'Não foi possível guardar. Tenta novamente.';}
  finally{busy=false;buttons.forEach(b=>b.disabled=false);}
 }
 E('macWelcomeChange').addEventListener('click',()=>showForm(true));
 E('macWelcomeBack').addEventListener('click',()=>showForm(false));
 form.addEventListener('submit',e=>{
  e.preventDefault();const currentPassword=E('macWelcomeCurrent').value,newPassword=E('macWelcomeNew').value;
  if(newPassword!==E('macWelcomeConfirm').value){error.textContent='As passwords não coincidem.';return;}
  if(currentPassword===newPassword){error.textContent='Escolhe uma password diferente da atual.';return;}
  void complete('password',{currentPassword,newPassword});
 });
 dialog.addEventListener('cancel',e=>e.preventDefault());
 document.head.append(style);document.body.append(dialog);dialog.showModal();
 if(!isManager)await new Promise(resolve=>dialog.addEventListener('close',resolve,{once:true}));
}

const dailyMotivationBank={"themes":[["🚀","Supera os teus limites","Hoje tens uma nova oportunidade de mostrar até onde consegues chegar."],["🎯","Transforma metas em conquistas","Um objetivo alcança-se com escolhas concretas, não apenas com boas intenções."],["🔥","Faz da atitude a tua força","A energia que trazes para a loja pode transformar o ritmo de todo o teu dia."],["💪","Enfrenta os desafios","Uma resposta negativa não determina o resultado do próximo atendimento."],["💎","Eleva a qualidade","O cliente recorda a atenção que recebeu muito depois de esquecer os detalhes do produto."],["🏆","Trabalha para conquistar","Uma conquista comercial vale ainda mais quando nasce de uma solução útil para o cliente."],["⚡","Começa com energia","O início do turno é a tua oportunidade de definir o tom das próximas horas."],["📈","Evolui em cada atendimento","Cada conversa traz uma lição que pode melhorar a tua próxima abordagem."],["🤝","Ganha a confiança","A confiança não se exige: constrói-se quando ouves, esclareces e cumpres."],["🧠","Mantém a serenidade","Mesmo num atendimento exigente, a calma dá-te espaço para escolher a melhor resposta."],["🌟","Valoriza o teu talento","O teu conhecimento ganha valor quando o transformas em ajuda concreta para alguém."],["🥇","Cultiva uma mentalidade vencedora","O verdadeiro progresso mede-se pela vontade de melhorar, mesmo depois de um bom resultado."],["🧭","Mantém o rumo","Um dia movimentado torna-se mais simples quando sabes qual é a tua prioridade."],["💡","Cria oportunidades","Não esperes pelo cliente perfeito para fazeres uma grande venda."],["🦁","Arrisca uma abordagem melhor","Experimentar uma pergunta diferente pode abrir uma conversa que parecia terminada."],["🔑","Persiste com inteligência","Persistir não é insistir sempre da mesma forma, mas adaptar a tua estratégia."],["❤️","Dá significado ao teu trabalho","Por trás de cada pedido existe alguém que espera ser compreendido e bem atendido."],["⏳","Aproveita cada momento","Os minutos entre atendimentos também podem preparar as oportunidades que se seguem."],["🧩","Faz a diferença na equipa","Uma equipa mais forte começa na disponibilidade de cada pessoa para partilhar e aprender."],["🎖️","Honra o teu compromisso","A consistência nas tarefas menos visíveis sustenta os resultados que todos reconhecem."],["🚀","Vai além do esperado","Superar um objetivo começa por não considerar suficiente aquilo que ainda podes melhorar."],["👑","Constrói motivos de orgulho","Imagina terminar o turno sabendo que deste o teu melhor em cada oportunidade."]],"actions":[["escuta","Faz perguntas abertas antes de apresentar uma proposta, para perceber o que realmente interessa ao cliente."],["clareza","Explica as vantagens de cada solução de forma simples, sem promessas que não possas cumprir."],["preparação","Revê as ofertas e os produtos antes de começares, para responderes com segurança quando surgir uma dúvida."],["atenção","Repara nas pequenas pistas durante a conversa, porque podem revelar necessidades ainda não mencionadas."],["iniciativa","Apresenta uma alternativa relevante quando a primeira proposta não responde ao que o cliente procura."],["disciplina","Organiza as prioridades do turno e protege o tempo destinado aos contactos e seguimentos."],["empatia","Adapta a tua abordagem ao ritmo do cliente e dá-lhe espaço para esclarecer o que o preocupa."],["curiosidade","Explora uma necessidade adicional sem presumir que todos os clientes procuram a mesma coisa."],["rigor","Confirma os detalhes da venda e das condições antes de concluir o registo."],["autonomia","Resolve o que está ao teu alcance e pede apoio quando a resposta exige conhecimento adicional."],["colaboração","Partilha com um colega uma abordagem que tenha resultado e aproveita também as ideias da equipa."],["organização","Mantém os teus próximos passos definidos para não deixares oportunidades pendentes por esquecimento."],["adaptabilidade","Se a conversa não avançar, muda a pergunta ou a forma de explicar em vez de repetires a mesma proposta."],["autenticidade","Fala com naturalidade e recomenda apenas aquilo que faz sentido para a situação apresentada."],["prática","Escolhe uma competência comercial que queiras aperfeiçoar e pratica-a conscientemente nos atendimentos."],["responsabilidade","Assume o acompanhamento de cada compromisso até o cliente ter uma resposta clara."],["observação","Identifica o que facilitou os melhores atendimentos e aplica esse conhecimento nas próximas conversas."],["objetividade","Define uma pequena meta para o próximo período do turno e acompanha o progresso sem perder qualidade."],["paciência","Dá tempo ao cliente para decidir e responde às suas dúvidas com respeito."],["comunicação","Confirma se a pessoa compreendeu a proposta antes de avançar para o passo seguinte."],["aprendizagem","Quando algo correr menos bem, identifica uma melhoria concreta que possas aplicar ainda hoje."],["proatividade","Utiliza os momentos mais tranquilos para preparar contactos e verificar oportunidades que mereçam seguimento."]],"endings":[["coragem","Não deixes que um resultado menos favorável retire a coragem necessária para tentares novamente."],["confiança","Confia no que sabes e permite que a experiência te ensine aquilo que ainda não dominas."],["determinação","Termina o turno com a certeza de que não desististe perante o primeiro obstáculo."],["foco","Concentra-te no próximo passo bem executado em vez de te deixares dominar pela distância até à meta."],["ambição","Usa cada progresso como incentivo para procurares um resultado ainda melhor."],["resiliência","O que importa depois de uma dificuldade é a forma como escolhes continuar."],["equilíbrio","Um excelente desempenho também depende de respeitares o teu ritmo e manteres a cabeça clara."],["consistência","São as pequenas conquistas de hoje que constroem os grandes resultados de amanhã."],["dedicação","O cuidado que colocas nas pequenas tarefas dá valor ao trabalho que realizas."],["humildade","Celebra aquilo que corre bem e conserva a abertura para aprender com o que pode melhorar."],["entusiasmo","Leva contigo a satisfação de ajudar alguém a encontrar uma solução que lhe seja útil."],["perseverança","Uma sequência de esforços bem orientados pode mudar o rumo de um dia inteiro."],["serenidade","Responde aos imprevistos com ponderação e não permitas que te roubem a qualidade do atendimento."],["compromisso","Faz com que a última conversa do turno receba o mesmo cuidado que a primeira."],["imaginação","Uma boa ideia aplicada no momento certo pode transformar uma conversa comum numa oportunidade."],["otimismo","Um novo atendimento é uma possibilidade em aberto, independentemente do que aconteceu antes."],["profissionalismo","Deixa que a qualidade das tuas ações fale pelo teu trabalho."],["propósito","Recorda que um resultado sustentável começa numa relação comercial honesta e útil."],["crescimento","Quando terminares o dia, reconhece também o que aprendeste, não apenas aquilo que vendeste."],["integridade","Escolhe sempre a solução correta para o cliente, mesmo quando isso exige mais esforço."],["vontade","O teu próximo avanço começa na decisão de fazer alguma coisa melhor do que ontem."],["orgulho","Que o teu balanço do dia inclua a satisfação de teres trabalhado com brio e respeito."]]};
const dailyMotivationSize=22*22*22;
function dailyMotivationCopy(slot){
 const {themes,actions,endings}=dailyMotivationBank;
 const [icon,theme,first]=themes[slot%22], [skill,second]=actions[Math.floor(slot/22)%22], [value,third]=endings[Math.floor(slot/484)%22];
 return {title:icon+' '+theme+' com '+skill+' e '+value+'!',paragraphs:[first,second,third]};
}
function motivationDate(when=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(when);
 const field=key=>parts.find(p=>p.type===key)?.value;
 return field('year')+'-'+field('month')+'-'+field('day');
}
function motivationScheduled(storeState,user,date){
 if(user?.role!=='colaborador'||!Array.isArray(storeState?.schedules))return false;
 const person=norm(user.employee||user.name||'');if(!person)return false;
 return storeState.schedules.some(row=>{
  if(row?.date!==date||norm(row.employee)!==person)return false;
  const code=String(row.code||'').trim().toUpperCase();
  if(!['A','B','C','D','E','G','H','I'].includes(code))return false;
  const hours=storeState.codeTimes?.[code]||START_DATA.codeTimes?.[code]||{};
  const start=hours.start||row.start,end=hours.end||row.end;
  const valid=value=>/^(?:[01]?\d|2[0-3]):[0-5]\d$|^24:00$/.test(String(value||''));
  return valid(start)&&valid(end)&&String(start)!==String(end);
 });
}
let dailyMotivationBusy=false,dailyMotivationChecked='',dailyWelcomeReady=null;
function appendDailyMotivationTargets(dialog,person,user){
 const identity=norm(user?.employee||person.employee||user?.name||person.name||'');
 const staff=identity?(state.employees||[]).find(e=>norm(e.name)===identity):null;
 const targets=staff?.dailyTargets||{};
 const groups=[[['points','⚖️','PONDERADOS']],[['fixed','🏠','FIXO'],['mobile','📱','MÓVEL'],['marks','🎯','MARCAÇÕES'],['business','💼','+ NEGÓCIOS']],[['nc','📺','NC'],['alarms','🚨','ALARMES'],['energyTv','⚡','ENERGIA']]];
 const section=document.createElement('section');section.className='daily-targets';section.setAttribute('aria-label','Objetivos diários');
 const title=document.createElement('h3');title.textContent='🎯 Objetivos diários';section.append(title);
 const grid=document.createElement('div');grid.className='daily-targets-grid';
 const fmt=(n,d=2)=>n.toLocaleString('pt-PT',{maximumFractionDigits:d});
 for(const [index,defs] of groups.entries()){
  const row=document.createElement('div');row.className='daily-target-row daily-target-row-'+(index+1);
  for(const [key,emoji,label] of defs){
   const n=targets[key];if(typeof n!=='number'||!Number.isFinite(n)||n<0)continue;
   const item=document.createElement('div');item.className='daily-target-item';
   const icon=document.createElement('span');icon.className='daily-target-icon';icon.textContent=emoji;icon.setAttribute('aria-hidden','true');
   const caption=document.createElement('span');caption.className='daily-target-caption';caption.textContent=label;
   const value=document.createElement('strong');value.textContent=fmt(n);
   item.append(icon,caption,value);row.append(item);
  }
  if(row.childElementCount)grid.append(row);
 }
 if(grid.childElementCount)section.append(grid);
 else{const empty=document.createElement('p');empty.className='daily-target-empty';empty.textContent='Ainda não tens objetivos diários definidos.';section.append(empty);}
 dialog.querySelector('.daily-message').after(section);
}
async function showDailyMotivation(){
 if(dailyMotivationBusy||signingOut||dailyWelcomeReady!==session||profile?.role!=='colaborador'||session?.role!=='colaborador'||document.hidden||document.getElementById('macEmployeeWelcome')||document.getElementById('macDailyMotivation'))return;
 const owner=profile.user_id,person=session,shop=currentShopId,date=motivationDate(),key=owner+'|'+date;
 if(dailyMotivationChecked===key||!motivationScheduled(state,person,date))return;
 dailyMotivationBusy=true;
 const valid=()=>!signingOut&&profile?.user_id===owner&&session===person&&currentShopId===shop&&motivationDate()===date&&motivationScheduled(state,person,date);
 const existing=()=>authRequest('/rest/v1/mac_vision_daily_motivation?select=slot&user_id=eq.'+encode(owner)+'&work_date=eq.'+encode(date)+'&limit=1');
 try{
  if((await existing()).length){dailyMotivationChecked=key;return;}
  if(!valid())return;
  let slot=null;
  const first=crypto.getRandomValues(new Uint32Array(1))[0]%dailyMotivationSize;
  for(let i=0;i<dailyMotivationSize&&valid();i++){
   const candidate=(first+i)%dailyMotivationSize;
   const result=await authRequest('/rest/v1/rpc/mac_claim_daily_motivation',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_slot:candidate})});
   if(Number.isInteger(result)&&result===candidate){slot=result;break;}
   if((await existing()).length){dailyMotivationChecked=key;return;}
   if(i>=127){console.warn('Sem mensagem disponível nesta tentativa.');return;}
  }
  if(slot===null||!valid())return;
  dailyMotivationChecked=key;
  const copy=dailyMotivationCopy(slot),user=currentStore()?.users?.find(u=>String(u.id)===String(person.id));
  const name=String(person.name||person.employee||''),firstName=name.trim().split(/\s+/)[0]||name;
  const greeting=['masculino','feminino','neutro'].includes(user?.welcomeGreeting)?user.welcomeGreeting:suggestWelcomeGreeting(name);
  const dialog=document.createElement('dialog');dialog.id='macDailyMotivation';dialog.lang='pt-PT';dialog.setAttribute('aria-labelledby','macDailyMotivationTitle');
  dialog.innerHTML='<div class="daily-photo"></div><h2 id="macDailyMotivationTitle"></h2><p class="daily-date"></p><div class="daily-message"><h3></h3><div class="daily-paragraphs"></div></div><button type="button" class="btn primary">Começar a vender →</button>';
  const avatar=document.querySelector('#activeUserPhoto .employee-avatar'),mark=dialog.querySelector('.daily-photo');
  if(avatar)mark.append(avatar.cloneNode(true));else mark.innerHTML=avatarFor(name,user?.photo||'');
  dialog.querySelector('h2').textContent=(greeting==='feminino'?'Bem-vinda, ':greeting==='masculino'?'Bem-vindo, ':'Boas-vindas, ')+firstName+'!';
  dialog.querySelector('.daily-date').textContent=new Intl.DateTimeFormat('pt-PT',{timeZone:'Europe/Lisbon',dateStyle:'long'}).format(new Date());
  dialog.querySelector('h3').textContent=copy.title;
  for(const sentence of copy.paragraphs){const p=document.createElement('p');p.textContent=sentence;dialog.querySelector('.daily-paragraphs').append(p);}
  appendDailyMotivationTargets(dialog,person,user);
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);dialog.showModal();
 }catch(error){console.warn('Motivação diária indisponível:',error.message);}
 finally{dailyMotivationBusy=false;}
}
const dailyStyle=document.createElement('style');dailyStyle.id='mac-daily-motivation-style';dailyStyle.textContent=`
#macDailyMotivation{width:min(450px,calc(100vw - 28px));max-height:calc(100dvh - 36px);overflow:auto;box-sizing:border-box;border:1px solid var(--border);border-radius:22px;padding:24px;background:var(--surface);color:var(--text);box-shadow:0 25px 80px #0006;text-align:center}
#macDailyMotivation::backdrop{background:rgba(10,15,23,.54);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#macDailyMotivation .daily-photo{display:grid;place-items:center;width:76px;height:76px;margin:0 auto 13px;border-radius:50%;overflow:hidden;background:var(--surface2)}
#macDailyMotivation .daily-photo .employee-avatar{width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;border-radius:50%!important;display:grid!important;place-items:center!important;overflow:hidden!important;font-size:26px!important}
#macDailyMotivation .daily-photo img{width:100%;height:100%;object-fit:cover}
#macDailyMotivation h2{font-size:23px;margin:0 0 6px;line-height:1.25}
#macDailyMotivation .daily-date{font-size:12px;color:var(--muted);margin:5px 0}
#macDailyMotivation .daily-message{background:var(--surface2);border:1px solid var(--border);border-radius:14px;padding:16px;margin:17px 0}
#macDailyMotivation h3{font-size:16px;line-height:1.4;margin:0 0 14px;text-wrap:balance}
#macDailyMotivation .daily-paragraphs{display:grid;gap:14px}
#macDailyMotivation .daily-paragraphs p{font-size:14px;line-height:1.6;color:var(--text);margin:0;text-align:center;word-break:normal;overflow-wrap:normal;hyphens:none!important;-webkit-hyphens:none!important}
#macDailyMotivation .daily-targets{background:var(--surface2);border:1px solid var(--border);border-radius:14px;padding:13px;margin:0 0 17px;text-align:center}
#macDailyMotivation .daily-targets h3{margin:0 0 10px}
#macDailyMotivation .daily-targets-grid{display:grid;gap:7px}
#macDailyMotivation .daily-target-row{display:flex;gap:5px;min-width:0}
#macDailyMotivation .daily-target-item{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;border:1px solid var(--border);border-radius:9px;padding:8px 2px;background:var(--surface);text-align:center}
#macDailyMotivation .daily-target-icon{font-size:15px;line-height:1.1}
#macDailyMotivation .daily-target-caption{font-size:clamp(7px,2.1vw,10px);font-weight:650;line-height:1.2;white-space:nowrap;letter-spacing:-.2px}
#macDailyMotivation .daily-target-item strong{font-size:16px;color:var(--text);font-variant-numeric:tabular-nums;white-space:nowrap}
#macDailyMotivation .daily-target-row-1 .daily-target-item{flex-direction:row;gap:8px;padding:10px}
#macDailyMotivation .daily-target-row-1 .daily-target-caption{font-size:12px}
#macDailyMotivation .daily-target-row-1 .daily-target-item strong{font-size:22px}
#macDailyMotivation .daily-target-empty{color:var(--muted);font-size:12px;margin:0}
@media(max-width:350px){#macDailyMotivation .daily-targets{padding:8px}#macDailyMotivation .daily-target-row{gap:3px}#macDailyMotivation .daily-target-caption{font-size:7px}}
#macDailyMotivation button{width:100%;min-height:43px;white-space:normal}
@media(max-width:380px){#macDailyMotivation{padding:16px}#macDailyMotivation .daily-message{padding:12px}}
@media(prefers-reduced-motion:no-preference){#macDailyMotivation[open]{animation:macDailyMotivationEnter .24s ease-out}@keyframes macDailyMotivationEnter{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}}
`;document.head.append(dailyStyle);

const shiftBalanceCopy={
 success:{
 greeting:'Parabéns, ',button:'💪 Continuar até ao fim!',
 titles:['Missão cumprida!','Um dia de excelência!','Objetivos conquistados!','O teu foco fez a diferença!','Uma vitória merecida!','O esforço deu frutos!','Excelente desempenho!','Um resultado de orgulho!','Ambição concretizada!','Uma jornada vencedora!','Hoje fizeste a diferença!','Consistência que inspira!','Metas superadas com atitude!','Brilha até ao último minuto!','A dedicação compensa!','Mais um passo em frente!','Um exemplo de determinação!','A qualidade faz a diferença!','Conquista atrás de conquista!','O teu talento em ação!','Um final à altura!','Celebra o teu progresso!'],
 first:'Hoje alcançaste os objetivos comerciais que estavam definidos para ti. O teu esforço merece reconhecimento.',
 second:'Mantém a qualidade do atendimento e termina o turno com a mesma energia.'
 },
 near:{
 greeting:'Muito bem, ',button:'🚀 Vamos à última conquista!',
 titles:['Estás quase a conquistar tudo!','A ponderação está conquistada!','Falta pouco para uma vitória completa!','Mantém o ritmo!','Um excelente ponto de partida!','Completa a conquista!','O próximo passo conta!','Estás no caminho certo!','Aproveita a reta final!','Foco nas oportunidades em falta!','Já venceste uma grande etapa!','A ambição continua!','Um bom resultado pode ser ainda melhor!','Cada família faz a diferença!','Dá o último impulso!','Transforma progresso em conquista!','Concentra-te no que falta!','A tua meta está mais perto!','Hoje já fizeste muito!','Fecha o dia com foco!','Uma oportunidade de ir mais longe!','O último esforço vale a pena!'],
 first:'Parabéns por alcançares a ponderação definida. Ainda existem objetivos de famílias de produto por cumprir.',
 second:'Aproveita as oportunidades que restam, sem perder a qualidade do atendimento.'
 },
 improve:{
 greeting:'Força, ',button:'💪 Nunca deixar de acreditar!',
 titles:['Amanhã é uma nova oportunidade!','O progresso começa na reflexão!','Cada dia ensina algo!','Há espaço para crescer!','Transforma desafios em aprendizagem!','A persistência faz a diferença!','O próximo passo pode mudar tudo!','Melhora uma oportunidade de cada vez!','Mantém a confiança!','Aprende com o dia de hoje!','Faz do foco a tua força!','Um resultado não define o teu talento!','A evolução exige consistência!','Prepara uma nova conquista!','Reforça a tua estratégia!','Ainda podes terminar bem!','Analisa e volta mais forte!','Cada atendimento é uma oportunidade!','Pequenas melhorias, grandes resultados!','A determinação constrói o futuro!','Continua a trabalhar com ambição!','O teu próximo avanço começa hoje!'],
 first:'O resultado está abaixo dos objetivos definidos até este momento. Identifica o que podes melhorar, sem desvalorizar o trabalho que fizeste.',
 second:'Usa os últimos minutos com foco e leva contigo uma aprendizagem concreta para o próximo turno.'
 },
 neutral:{greeting:'Bom trabalho, ',button:'Continuar até ao fim →',titles:['Termina o turno com foco!'],first:'Ainda não tens objetivos comerciais definidos para comparar com o teu desempenho.',second:'Aproveita o tempo restante para concluir os teus compromissos com qualidade.'}
};
const shiftBalanceEndings=['Cada atendimento conta, até ao último minuto.','Fecha o dia com profissionalismo e confiança.','Mantém a atenção às necessidades de cada cliente.','Leva para amanhã o que aprendeste hoje.','A consistência constrói bons resultados.','Valoriza os pequenos passos que te fazem evoluir.','Conclui as tarefas pendentes com rigor.','A tua atitude faz a diferença na equipa.','Termina o dia com a vontade de continuar a crescer.','A qualidade das tuas ações fala pelo teu trabalho.','Faz com que a última conversa tenha o mesmo cuidado da primeira.','Reconhece o progresso e identifica o próximo desafio.','Cada compromisso cumprido fortalece a confiança.','Usa a experiência para aperfeiçoar a próxima abordagem.','O sucesso constrói-se com escolhas bem orientadas.','Mantém a energia e respeita o ritmo de cada cliente.','A dedicação de hoje prepara os resultados de amanhã.','O teu conhecimento ganha valor quando ajuda alguém.','Conserva a ambição sem perder a serenidade.','Acredita na tua capacidade de melhorar.','Termina com brio e prepara o próximo turno.','O trabalho de hoje é a base da próxima conquista.'];
const shiftBalanceGroups=[[['points','⚖️','PONDERADOS']],[['fixed','🏠','FIXO'],['mobile','📱','MÓVEL'],['marks','🎯','MARCAÇÕES'],['business','💼','+ NEGÓCIOS']],[['nc','📺','NC'],['alarms','🚨','ALARMES'],['energyTv','⚡','ENERGIA']]];
function shiftBalanceWindow(now,person){
 const date=motivationDate(now);
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const value=k=>Number(parts.find(x=>x.type===k)?.value);
 const minute=value('hour')*60+value('minute')+value('second')/60;
 const parse=s=>{const m=String(s||'').match(/^([01]?\d|2[0-3]):([0-5]\d)$|^(24):00$/);return m?(m[3]?1440:Number(m[1])*60+Number(m[2])):null;};
 const name=norm(person.employee||person.name||'');
 if(!name)return null;
 const matches=(state.schedules||[]).filter(r=>r.date===date&&norm(employeeName(r.employee))===name&&['A','B','C','D','E','G','H','I'].includes(String(r.code||'').trim().toUpperCase())).map(r=>{
  const code=String(r.code).trim().toUpperCase(),hours=state.codeTimes?.[code]||START_DATA.codeTimes?.[code]||{};
  const start=parse(hours.start||r.start),end=parse(hours.end||r.end);
  return start===null||end===null||start===end?null:{start,end:end===0?1440:end};
 }).filter(x=>x&&x.end>x.start);
 if(!matches.length)return null;
 const end=Math.max(...matches.map(x=>x.end));
 return minute>=end-10&&minute<end?{date,end,remaining:Math.max(1,Math.ceil(end-minute))}:null;
}
function shiftBalanceData(person,date){
 const name=norm(person.employee||person.name||'');
 const staff=(state.employees||[]).find(e=>norm(e.name)===name);
 const targets=staff?.dailyTargets||{};
 const sales=(state.sales||[]).filter(s=>s.date===date&&norm(employeeName(s.employee))===name);
 const k=salesKpis(sales),sum=rows=>rows.reduce((n,s)=>n+num(s.points),0),family=kind=>sum(sales.filter(s=>s.kind===kind));
 const actual={points:sum(sales),fixed:family('fixed'),mobile:family('mobile'),marks:family('mark'),business:family('business'),nc:k.nc,alarms:k.alarms,energyTv:k.energyTv||0};
 const groups=shiftBalanceGroups.map(group=>group.filter(([key])=>typeof targets[key]==='number'&&Number.isFinite(targets[key])&&targets[key]>=0).map(([key,icon,label])=>({key,icon,label,target:targets[key],actual:actual[key]||0,met:(actual[key]||0)+1e-9>=targets[key]})));
 const entries=groups.flat(),points=entries.find(x=>x.key==='points');
 return {groups,entries,scenario:!entries.length?'neutral':entries.every(x=>x.met)?'success':points?.met?'near':'improve'};
}
let shiftBalanceBusy=false,shiftBalanceChecked='',shiftBalanceRetryAt=0;
async function showShiftBalance(){
 if(shiftBalanceBusy||Date.now()<shiftBalanceRetryAt||signingOut||!session||dailyWelcomeReady!==session||profile?.role!=='colaborador'||session.role!=='colaborador'||document.hidden||document.querySelector('#macEmployeeWelcome,#macDailyMotivation,#macDailyShiftBalance'))return;
 const person=session,owner=profile.user_id,shop=currentShopId,windowInfo=shiftBalanceWindow(new Date(),person);
 if(!windowInfo)return;
 const key=owner+'|'+windowInfo.date;if(shiftBalanceChecked===key)return;
 const valid=()=>!signingOut&&session===person&&profile?.user_id===owner&&currentShopId===shop&&!document.hidden&&shiftBalanceWindow(new Date(),person)?.date===windowInfo.date;
 shiftBalanceBusy=true;
 try{
  const history=await authRequest('/rest/v1/mac_vision_daily_shift_balance?select=work_date,scenario,slot&user_id=eq.'+encode(owner)+'&order=work_date.desc&limit=22');
  if(history.some(x=>x.work_date===windowInfo.date)){shiftBalanceChecked=key;return;}
  if(!valid())return;
  const balance=shiftBalanceData(person,windowInfo.date),scenario=balance.scenario,copy=shiftBalanceCopy[scenario];
  const used=new Set(history.slice(0,21).filter(x=>x.scenario===scenario).map(x=>x.slot));
  const options=Array.from({length:22},(_,i)=>i).filter(i=>!used.has(i));
  const slot=options[crypto.getRandomValues(new Uint32Array(1))[0]%options.length];
  const claimed=await authRequest('/rest/v1/mac_vision_daily_shift_balance',{method:'POST',headers:{'Content-Type':'application/json','Prefer':'resolution=ignore-duplicates,return=representation'},body:JSON.stringify({user_id:owner,work_date:windowInfo.date,scenario,slot})});
  if(!Array.isArray(claimed)||!claimed.length){shiftBalanceChecked=key;return;}
  shiftBalanceChecked=key;if(!valid())return;
  const name=String(person.name||person.employee||''),first=name.trim().split(/\s+/)[0]||name,user=currentStore()?.users?.find(u=>String(u.id)===String(person.id));
  const dialog=document.createElement('dialog');dialog.id='macDailyShiftBalance';dialog.lang='pt-PT';dialog.setAttribute('aria-labelledby','macDailyShiftBalanceTitle');
  dialog.innerHTML='<div class="daily-photo"></div><h2 id="macDailyShiftBalanceTitle"></h2><p class="daily-date"></p><p class="daily-date shift-remaining"></p><div class="daily-message"><h3></h3><div class="daily-paragraphs"></div></div><section class="daily-targets"><h3>📊 Balanço diário</h3><div class="daily-targets-grid"></div></section><button type="button" class="btn primary"></button>';
  const avatar=document.querySelector('#activeUserPhoto .employee-avatar'),mark=dialog.querySelector('.daily-photo');
  if(avatar)mark.append(avatar.cloneNode(true));else mark.innerHTML=avatarFor(name,user?.photo||'');
  dialog.querySelector('h2').textContent=copy.greeting+first+'!';
  dialog.querySelector('.daily-date').textContent=new Intl.DateTimeFormat('pt-PT',{timeZone:'Europe/Lisbon',dateStyle:'long'}).format(new Date());
  const remaining=shiftBalanceWindow(new Date(),person)?.remaining||1;
  dialog.querySelector('.shift-remaining').textContent='Faltam '+remaining+' '+(remaining===1?'minuto':'minutos')+' para terminares o teu turno.';
  dialog.querySelector('.daily-message h3').textContent=({success:'🏆 ',near:'🎯 ',improve:'💪 ',neutral:'📋 '})[scenario]+copy.titles[slot%copy.titles.length];
  for(const sentence of [copy.first,copy.second,shiftBalanceEndings[slot]]){const p=document.createElement('p');p.textContent=sentence;dialog.querySelector('.daily-paragraphs').append(p);}
  const fmt=n=>n.toLocaleString('pt-PT',{maximumFractionDigits:2}),grid=dialog.querySelector('.daily-targets-grid');
  for(const [index,entries] of balance.groups.entries()){
   if(!entries.length)continue;
   const row=document.createElement('div');row.className='daily-target-row daily-target-row-'+(index+1);
   for(const e of entries){
    const cell=document.createElement('div');cell.className='daily-target-item '+(e.met?'shift-met':'shift-missed');
    const icon=document.createElement('span');icon.className='daily-target-icon';icon.textContent=e.icon;
    const label=document.createElement('span');label.className='daily-target-caption';label.textContent=e.label;
    const number=document.createElement('strong');number.textContent=fmt(e.actual)+' / '+fmt(e.target);
    cell.append(icon,label,number);
    if(e.key==='points'){const note=document.createElement('small');note.textContent=(e.target>0?fmt(100*e.actual/e.target)+'% · ':'')+(e.met?'Objetivo atingido':'Faltam '+fmt(e.target-e.actual)+' pontos');cell.append(note);}
    row.append(cell);
   }
   grid.append(row);
  }
  if(!balance.entries.length){const p=document.createElement('p');p.className='daily-target-empty';p.textContent='Sem objetivos comerciais definidos.';grid.append(p);}
  else if(scenario==='near'){const missing=document.createElement('p');missing.className='daily-target-empty';missing.textContent='Falta: '+balance.entries.filter(e=>!e.met).map(e=>fmt(e.target-e.actual)+' '+e.label).join(' · ');grid.append(missing);}
  const button=dialog.querySelector('button');button.textContent=copy.button;button.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);dialog.showModal();
 }catch(error){shiftBalanceRetryAt=Date.now()+30000;console.warn('Balanço diário indisponível:',error.message);}
 finally{shiftBalanceBusy=false;}
}
const shiftBalanceStyle=document.createElement('style');shiftBalanceStyle.textContent=dailyStyle.textContent.replaceAll('#macDailyMotivation','#macDailyShiftBalance')+`
#macDailyShiftBalance .daily-target-row-1 .daily-target-item{flex-direction:column;gap:4px}
#macDailyShiftBalance .daily-target-item strong{font-size:clamp(10px,2.7vw,15px)}
#macDailyShiftBalance .daily-target-row-1 .daily-target-item strong{font-size:22px}
#macDailyShiftBalance .daily-target-item small{font-size:11px}
#macDailyShiftBalance .shift-met{background:#e3f1c3;color:#386b00;border-color:#a9ce71}
#macDailyShiftBalance .shift-missed{background:#fde3e6;color:#a91f32;border-color:#e6a3ac}
#macDailyShiftBalance .shift-met strong,#macDailyShiftBalance .shift-missed strong{color:inherit}
html.mac-dark #macDailyShiftBalance .shift-met{background:#164a32;color:#a7f6c6;border-color:#337950}
html.mac-dark #macDailyShiftBalance .shift-missed{background:#572530;color:#ffb8c2;border-color:#a14d5e}
`;document.head.append(shiftBalanceStyle);
window.addEventListener('focus',()=>void showShiftBalance());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void showShiftBalance();});
setInterval(()=>void showShiftBalance(),15000);

async function showWelcomeFlow(){
 const owner=session;dailyWelcomeReady=null;
 try{await showFirstEmployeeWelcome();}catch(e){console.warn('Boas-vindas indisponíveis.',e.message);}
 if(!owner||session!==owner||signingOut)return;
 dailyWelcomeReady=owner;await showDailyMotivation();void showShiftBalance();
}
window.addEventListener('focus',()=>void showDailyMotivation());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void showDailyMotivation();});

async function autoLogin(){
 if(!profile)throw Error('Sem perfil Cloud.');
 const accountId=profile.app_user_id;
 if(!accountId){
  if(profile.role==='admin' && !shopRegistry.some(s=>(s.users||[]).length)){endTransition();return;}
  if(profile.role==='admin'){
   const matches=shopRegistry.flatMap(st=>(st.users||[]).filter(u=>u.isAreaMaster&&String(u.name||'').trim().toLowerCase()===String(profile.display_name||'').trim().toLowerCase()));
   const unique=[...new Map(matches.map(u=>[u.id,u])).values()];
   if(unique.length===1){await bindIdentity(unique[0].id);return autoLogin();}
  }
  throw Error('O administrador tem de associar esta conta Cloud ao utilizador MAC Vision (app_user_id).');
 }
 const allowed=profile.role==='admin'?shopRegistry:shopRegistry.filter(st=>access.some(a=>a.shop_id===st.id));
 const savedNavigation=readCloudNavigation();
 if(savedNavigation?.store&&allowed.some(st=>st.id===savedNavigation.store&&(st.users||[]).some(u=>String(u.id)===String(accountId))))selectedCloudShop=savedNavigation.store;
 // Prefer the last shared store chosen by the verified MAC Vision administrator.
 if(profile.role==='admin'&&allowed.some(st=>(st.users||[]).some(u=>String(u.id)===String(accountId)&&u.role==='gestor'&&u.isAreaMaster===true&&u.adminRole==='mac'))){
  try{const preferred=localStorage.getItem('mac-vision-store-scope-v1:'+profile.user_id);if(preferred&&preferred!=='__all__'&&allowed.some(st=>st.id===preferred&&(st.users||[]).some(u=>String(u.id)===String(accountId)&&u.active!==false)))selectedCloudShop=preferred;}catch{}
 }
 let shop=null,account=null;
 for(const st of [...allowed].sort((a,b)=>Number(b.id===selectedCloudShop)-Number(a.id===selectedCloudShop)||String(a.name||'').localeCompare(String(b.name||''),'pt-PT',{sensitivity:'base',numeric:true}))){const u=(st.users||[]).find(x=>String(x.id)===String(accountId));
  if(u && (profile.role==='admin' ? u.role==='gestor' : profile.role===u.role)){shop=st;account=u;break;}}
 if(!shop||!account)throw Error('Conta Cloud sem loja ou utilizador MAC Vision associado. Confirma as permissões no Supabase.');
 const mgr={};if(account.role==='gestor')for(const st of allowed){if(st.users.some(u=>u.id===account.id))mgr[st.id]=account.id;}
 await loginToStore(shop,account,mgr,profile.role==='admin'?'administrador':'gestor');
 try{restoreCloudNavigation(savedNavigation);}catch(e){console.warn('Não foi possível recuperar a página anterior.',e);}
 resumeCloudNavigation=false;installCloudNavigationTracking();saveCloudNavigation();
 endTransition();
 if(['colaborador','gestor'].includes(profile?.role))void showWelcomeFlow();
}
async function bindIdentity(id){
 if(profile?.role!=='admin')throw Error('Só um administrador pode associar esta conta.');
 const data=await authRequest('/rest/v1/mac_vision_profiles?user_id=eq.'+encode(profile.user_id),{method:'PATCH',headers:{'Content-Type':'application/json','Prefer':'return=representation'},body:JSON.stringify({app_user_id:String(id)})});
 if(!data.length)throw Error('Falha ao associar o administrador.');profile=data[0];
}
async function factoryReset(confirmation){
 if(profile?.role!=='admin')throw Error('Apenas um administrador pode repor a aplicação.');
 const result=await authRequest('/functions/v1/mac-vision-factory-reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({confirmation})});
 if(!result?.reset)throw Error('A reposição da Cloud não foi confirmada.');
 clearStoreCache();versions.clear();bases.clear();salesReadCache.clear();access=[];selectedCloudShop='';if(profile)profile={...profile,app_user_id:null};return result;
}
async function signOut(){
 if(signOutPromise)return signOutPromise;
 signingOut=true;
 const token=tokens?.access_token;
 // Remove authentication immediately, before any network request can delay logout.
 sessionSave(null);profile=null;access=[];selectedCloudShop='';resumeCloudNavigation=false;
 try{if(typeof forgetLocalSession==='function')forgetLocalSession();}catch(e){console.warn('Sessão local:',e);}
 const task=(async()=>{
  try{
   beginTransition('A terminar sessão…');
   if(token){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
    try{await raw('/auth/v1/logout?scope=local',{method:'POST',headers:{Authorization:'Bearer '+token},signal:controller.signal});}
    finally{clearTimeout(timer);}
   }
  }catch(e){console.warn('Logout remoto:',e);}
  finally{location.reload();}
 })();
 signOutPromise=task;
 return task;
}
async function uploadAttachment(blob,id,shopId){
 if(!(blob instanceof Blob))throw Error('Anexo inválido.');
 const path=encode(shopId)+'/'+encode(id);
 const r=await fetch(endpoint+'/storage/v1/object/mac-vision-attachments/'+path,{method:'POST',headers:{apikey:cfg.publishableKey,Authorization:'Bearer '+tokens.access_token,'Content-Type':blob.type||'application/octet-stream','x-upsert':'true'},body:blob});
 if(!r.ok)throw errorFrom(await r.json().catch(()=>({})),r.status);return {id,status:'stored'};
}
async function downloadAttachment(id,shopId){
 const path=encode(shopId)+'/'+encode(id);
 const r=await fetch(endpoint+'/storage/v1/object/authenticated/mac-vision-attachments/'+path,{headers:{apikey:cfg.publishableKey,Authorization:'Bearer '+tokens.access_token}});
 if(r.status===404)return null;if(!r.ok)throw errorFrom(await r.json().catch(()=>({})),r.status);return await r.blob();
}
async function removeAttachment(id,shopId){
 const path=encode(shopId)+'/'+encode(id);
 const r=await fetch(endpoint+'/storage/v1/object/mac-vision-attachments/'+path,{method:'DELETE',headers:{apikey:cfg.publishableKey,Authorization:'Bearer '+tokens.access_token}});
 if(!r.ok&&r.status!==404)throw errorFrom(await r.json().catch(()=>({})),r.status);
}
// Native notification display for incoming Cloud chat messages while the page is running.
const notificationBase=new URL('../',document.currentScript?.src||location.href);
let notificationRegistration=null,notificationOwner='',notificationMembers=[],notificationSeen=new Set(),notificationBaselined=false;
const notificationSupported=()=>window.isSecureContext&&'serviceWorker' in navigator&&'Notification' in window;
const notificationKey=()=>notificationOwner?'mac-chat-native-notifications:'+notificationOwner:'';
function nativeEnabled(){try{return !!notificationKey()&&localStorage.getItem(notificationKey())==='1';}catch{return false}}
function nativePreference(on){try{if(notificationKey())localStorage.setItem(notificationKey(),on?'1':'0');}catch{}}
function syncNativeButton(){
 for(const b of document.querySelectorAll('[data-mac-native-notifications]')){
  const on=notificationSupported()&&Notification.permission==='granted'&&nativeEnabled();
  b.checked=on;
 }
}
function notificationFeedback(message){if(typeof toast==='function')toast(message);else alert(message);}
async function nativeRegistration(){
 if(!notificationSupported())throw Error('Notificações indisponíveis neste navegador.');
 if(!notificationRegistration)notificationRegistration=navigator.serviceWorker.register(new URL('mac-notifications-sw.js',notificationBase),{scope:notificationBase.href}).then(()=>navigator.serviceWorker.ready).catch(e=>{notificationRegistration=null;throw e;});
 return notificationRegistration;
}
function installNativeNotificationControls(){
 if(!document.querySelector('link[rel="manifest"]')){
  const link=document.createElement('link');link.rel='manifest';link.href=new URL('mac-notifications.webmanifest',notificationBase).href;document.head.append(link);
 }
 if(!document.querySelector('link[rel="apple-touch-icon"]')){
  const link=document.createElement('link');link.rel='apple-touch-icon';link.href=new URL('public/apple-touch-icon.png',notificationBase).href;document.head.append(link);
 }
 if(notificationSupported())void nativeRegistration().catch(()=>{});
 const audioRow=document.querySelector('[data-mac-audio="chatNotify"]')?.closest('.mac-switch-row');
 if(audioRow&&!document.querySelector('[data-mac-native-notifications]')){
  const row=document.createElement('label');row.className='mac-switch-row';
  const description=document.createElement('span');description.innerHTML='<strong>Notificações do dispositivo</strong><small>Receber avisos do Chat Vision na central de notificações do iPhone ou Android</small>';
  const button=document.createElement('input');button.type='checkbox';button.dataset.macNativeNotifications='1';button.setAttribute('aria-label','Notificações do dispositivo');
  button.addEventListener('change',async()=>{
   if(!notificationOwner){syncNativeButton();notificationFeedback('Inicia sessão e aguarda a ligação ao Chat Vision.');return;}
   if(!button.checked){nativePreference(false);syncNativeButton();return;}
   if(!notificationSupported()){syncNativeButton();notificationFeedback('No iPhone, adiciona o MAC Vision ao ecrã principal pelo Safari e abre-o a partir do ícone. No Android, utiliza o Chrome.');return;}
   const owner=notificationOwner;button.disabled=true;
   try{
    // Call the permission prompt directly from the click, before waiting on registration.
    const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
    if(permission!=='granted'){notificationFeedback('Autoriza as notificações nas definições do dispositivo ou do navegador.');return;}
    const reg=await nativeRegistration();if(owner!==notificationOwner||!tokens)return;nativePreference(true);syncNativeButton();
    await reg.showNotification('MAC Vision · Chat Vision',{body:'Notificações do dispositivo ativadas.',icon:new URL('public/apple-touch-icon.png',notificationBase).href,tag:'mac-chat-notification-test'});
   }catch(e){if(owner===notificationOwner)nativePreference(false);notificationFeedback('Não foi possível ativar as notificações. '+e.message);}finally{button.disabled=false;syncNativeButton();}
  });
  row.append(description,button);audioRow.after(row);
 }
 syncNativeButton();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installNativeNotificationControls,{once:true});else installNativeNotificationControls();
function observeNativeChat(action,args,result){
 if(!tokens||!profile)return;
 if(action==='hello'){
  const owner=String(result?.user?.id||'');
  if(owner!==notificationOwner){notificationOwner=owner;notificationSeen.clear();notificationBaselined=false;}
  notificationMembers=Array.isArray(result?.members)?result.members:[];syncNativeButton();
  return;
 }
 if(action!=='load'||!notificationOwner||!Array.isArray(result?.messages))return;
 if(Array.isArray(result.members))notificationMembers=result.members;
 const read=new Set(result.readIds||[]),memberships=new Set(notificationMembers.filter(m=>String(m.user_id)===notificationOwner&&m.active!==false).map(m=>String(m.store_id)));
 const incoming=result.messages.filter(m=>m.id!=null&&!m.deleted_at&&String(m.sender_id)!==notificationOwner&&!read.has(m.id)&&!notificationSeen.has(m.id)&&(String(m.recipient_id)===notificationOwner||m.recipient_id==null&&memberships.has(String(m.store_id))));
 for(const m of result.messages)notificationSeen.add(m.id);
 if(notificationSeen.size>4000)notificationSeen=new Set(result.messages.map(m=>m.id));
 if(!notificationBaselined){notificationBaselined=true;return;}
 if(!incoming.length||!notificationSupported()||Notification.permission!=='granted'||!nativeEnabled())return;
 const ownMember=notificationMembers.find(m=>String(m.user_id)===notificationOwner&&String(m.store_id)===String(args.storeId));
 if(result.settings?.[args.storeId]===false&&ownMember?.role==='colaborador')return;
 const chatPanel=document.getElementById('macChatPanel');
 if(!document.hidden&&chatPanel?.classList.contains('mac-chat-manually-open')&&!chatPanel.hidden)return;
 const latest=incoming[incoming.length-1],owner=notificationOwner;
 void nativeRegistration().then(reg=>{
  if(!tokens||owner!==notificationOwner||!nativeEnabled())return;
  return reg.showNotification('MAC Vision · Chat Vision',{body:incoming.length===1?'Recebeste uma nova mensagem.':'Recebeste '+incoming.length+' novas mensagens.',icon:new URL('public/apple-touch-icon.png',notificationBase).href,tag:'mac-chat-'+String(latest.id)});
 }).catch(()=>{});
}
async function chat(action,args={}){
 const result=await authRequest('/rest/v1/rpc/mac_vision_chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_action:action,p_args:args})});
 try{observeNativeChat(action,args,result);}catch(e){console.warn('Notificações do dispositivo indisponíveis.');}
 return result;
}
window.macCloud={readAppearance:async()=>{const rows=await authRequest('/rest/v1/mac_vision_appearance_preferences?select=preferences&limit=1');return rows?.[0]?.preferences||null;},saveAppearance:patch=>authRequest('/rest/v1/rpc/mac_vision_save_appearance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_patch:patch})}),mailUnread:()=>authRequest('/rest/v1/rpc/mac_mail_unread_count',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}),mail:(action,args={})=>action==='contacts'?authRequest('/functions/v1/mac-vision-mail-contacts',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}):authRequest('/rest/v1/rpc/mac_vision_mail',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_action:action,p_args:args})}),shared,get,peekStore,peekSales,put,stagePending,readPending,clearPending,reconcile:merge,remove,readBrand,loadGate,autoLogin,bindIdentity,signOut,factoryReset,chat,beginTransition,endTransition,uploadAttachment,downloadAttachment,removeAttachment,
 get profile(){return profile},get access(){return access},get session(){return tokens},get lastCloudError(){return lastCloudError}
};
})();
