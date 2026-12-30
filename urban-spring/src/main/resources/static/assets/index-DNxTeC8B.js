import{r as zr,a as Mr}from"./react-CxOty8V2.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();var Pe={exports:{}},ee={};var dn;function Dr(){if(dn)return ee;dn=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(t,i,o){var a=null;if(o!==void 0&&(a=""+o),i.key!==void 0&&(a=""+i.key),"key"in i){o={};for(var c in i)c!=="key"&&(o[c]=i[c])}else o=i;return i=o.ref,{$$typeof:r,type:t,key:a,ref:i!==void 0?i:null,props:o}}return ee.Fragment=e,ee.jsx=n,ee.jsxs=n,ee}var ln;function Nr(){return ln||(ln=1,Pe.exports=Dr()),Pe.exports}var F=Nr(),pn=zr(),Lr=Mr();const qr=`<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
<title>Urban — Your neighbourhood, delivered</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap">
<style>
/* Layout: one storefront for everyone. Partner panels (store, rider, admin) never appear in it; the login screen routes people there by their account. */
:root{
  --bg:#f6f5f1; --card:#ffffff; --fg:#1d1c19; --muted:#6c6a62; --line:#e4e2da;
  --accent:#d9480f; --accent-fg:#ffffff; --ok:#2b8a3e; --warn:#b8860b; --bad:#c92a2a; --soft:#fbeee6; --scrim:rgba(20,18,14,.55);
  --display:'Space Grotesk',system-ui,sans-serif; --body:'Inter',system-ui,sans-serif;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#161614; --card:#201f1c; --fg:#f0efe9; --muted:#a3a198; --line:#38362f; --accent:#ff8a4c; --accent-fg:#1a1100; --ok:#51cf66; --warn:#e0b341; --bad:#ff6b6b; --soft:#2d2219; --scrim:rgba(0,0,0,.65); color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#161614; --card:#201f1c; --fg:#f0efe9; --muted:#a3a198; --line:#38362f; --accent:#ff8a4c; --accent-fg:#1a1100; --ok:#51cf66; --warn:#e0b341; --bad:#ff6b6b; --soft:#2d2219; --scrim:rgba(0,0,0,.65); color-scheme:dark}
*{box-sizing:border-box}
body{background:var(--bg);color:var(--fg);font:15px/1.5 var(--body);padding-inline:max(16px,env(safe-area-inset-left,0px)) max(16px,env(safe-area-inset-right,0px));padding-block:0 56px}
.wrap{max-width:1040px;margin:0 auto}
header{position:sticky;top:env(safe-area-inset-top,0px);background:var(--bg);z-index:5;padding-block:10px;border-bottom:1px solid var(--line)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:10}
.bar{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.profile-area{position:relative}
.profile-trigger{width:38px;height:38px;padding:8px;display:grid;place-items:center}
.profile-trigger svg{width:20px;height:20px}
.profile-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:20;width:min(280px,calc(100vw - 32px));padding:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.16)}
.profile-summary{display:grid;gap:2px;padding:8px 10px 12px;border-bottom:1px solid var(--line);margin-bottom:6px;overflow-wrap:anywhere}
.profile-menu button{display:block;width:100%;text-align:left;border:0;background:transparent}
.account-modal{width:min(460px,100%);max-height:92vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px;display:grid;gap:14px}
.logo{font:700 1.4rem var(--display);letter-spacing:.1em;color:var(--accent)}
.sp{flex:1}
button{font:inherit;color:var(--fg);background:var(--card);border:1px solid var(--line);border-radius:8px;padding:7px 13px;cursor:pointer;min-height:36px}
button:hover{border-color:var(--accent)}
button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
button.on{background:var(--fg);color:var(--bg);border-color:var(--fg)}
button.pri{background:var(--accent);color:var(--accent-fg);border-color:var(--accent);font-weight:600}
button.link{border:0;background:none;color:var(--accent);padding:0;min-height:0;text-decoration:underline}
button:disabled{opacity:.45;cursor:not-allowed}
input,select{font:inherit;color:var(--fg);background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-width:0;min-height:38px}
label.f{display:grid;gap:4px;font-size:.88rem;color:var(--muted)}
h1,h2,h3{font-family:var(--display);margin:0;text-wrap:balance}
h2{font-size:1.25rem;margin-bottom:10px} h3{font-size:1rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}
.panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-block:14px;min-width:0}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.between{justify-content:space-between}
.muted{color:var(--muted);font-size:.88rem}
.price{font:700 1.1rem var(--display);font-variant-numeric:tabular-nums}
.pill{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78rem;border:1px solid var(--line);color:var(--muted);white-space:nowrap}
.pill.ok{color:var(--ok);border-color:var(--ok)} .pill.bad{color:var(--bad);border-color:var(--bad)} .pill.warn{color:var(--warn);border-color:var(--warn)}
.shot{aspect-ratio:4/3;border-radius:8px;background:var(--soft);overflow:hidden;max-width:100%}
.shot svg,.thumb svg,.tile svg{display:block;width:100%;height:100%}
.thumb{width:44px;height:33px;border-radius:6px;overflow:hidden;background:var(--soft);flex:none}
.item{display:flex;gap:10px;align-items:center;min-width:0}
.search{flex:1;min-width:180px;max-width:520px}
.search input{width:100%;padding-left:12px}
.hero{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:22px;margin-top:16px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.hero h1{font-size:1.6rem;max-width:20ch}
.hero .art{display:flex;gap:6px}
.hero .art div{width:84px;aspect-ratio:4/3}
.cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:12px;margin-bottom:6px}
.cat{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px;text-align:center;font-size:.85rem;display:grid;gap:4px;cursor:pointer;font-weight:500}
.cat.sel{border-color:var(--accent);outline:2px solid var(--accent)}
.tile{aspect-ratio:4/3;background:var(--soft);border-radius:8px;overflow:hidden}
.qty{display:flex;align-items:center;border:1px solid var(--accent);border-radius:8px;overflow:hidden}
.qty button{border:0;border-radius:0;background:var(--accent);color:var(--accent-fg);min-width:34px;font-weight:700}
.qty span{min-width:28px;text-align:center;font-weight:600}
.steps{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.steps li{display:flex;gap:10px;align-items:center;color:var(--muted)}
.steps li::before{content:"";width:12px;height:12px;border-radius:50%;border:2px solid var(--line);flex:none}
.steps li.done{color:var(--fg)} .steps li.done::before{background:var(--ok);border-color:var(--ok)}
.steps li.now{color:var(--accent);font-weight:600} .steps li.now::before{background:var(--accent);border-color:var(--accent)}
.otp{font:700 1.8rem var(--display);letter-spacing:.3em;font-variant-numeric:tabular-nums}
.tbl{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);white-space:nowrap}
.kpi{font:700 1.7rem var(--display);font-variant-numeric:tabular-nums}
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));background:var(--fg);color:var(--bg);padding:10px 16px;border-radius:10px;max-width:92vw;z-index:40}
.scrim{position:fixed;inset:0;background:var(--scrim);z-index:30;display:grid;place-items:center;padding:16px}
.modal{background:var(--card);border-radius:16px;width:min(760px,100%);max-height:92vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line)}
.modal .side{background:var(--soft);padding:28px;display:grid;align-content:center;gap:14px}
.modal .side h2{font-size:1.5rem;margin:0}
.modal .body{padding:26px;display:grid;gap:12px;align-content:start}
@media(max-width:640px){.modal{grid-template-columns:1fr}.modal .side{display:none}}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(400px,100%);background:var(--card);border-left:1px solid var(--line);z-index:31;padding:16px;padding-top:calc(16px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;gap:10px;overflow:auto}
.seg{display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.seg button{flex:1;border:0;border-radius:0;background:none}
.seg button.on{background:var(--fg);color:var(--bg)}
.err{color:var(--bad);font-size:.88rem}
details summary{cursor:pointer;color:var(--muted);font-size:.85rem}
</style>

<div id="app"></div>
<div id="overlay"></div>
<dialog id="product-preview" aria-labelledby="preview-title">
  <div class="preview-layout">
    <button type="button" class="icon-button preview-close" aria-label="Close product details" autofocus>×</button>
    <div class="preview-art"></div>
    <div class="preview-info"></div>
  </div>
</dialog>
<dialog id="logout-dialog" aria-labelledby="logout-title" aria-describedby="logout-message">
  <div class="logout-content">
    <span class="logout-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/></svg></span>
    <h2 id="logout-title">Log out of Urban?</h2>
    <p id="logout-message">You’ll need to sign in again to access your account on this device.</p>
    <p role="alert" hidden></p>
    <div class="logout-actions">
      <button type="button" autofocus>Cancel</button>
      <button type="button" class="pri">Log out</button>
    </div>
  </div>
</dialog>
<div class="toast" id="toast" hidden role="status"></div>

<script>
'use strict';
window.__urbanCleanup?.();
const documentListeners=[];
const onDocument=(type,listener)=>{document.addEventListener(type,listener);documentListeners.push([type,listener])};
const ME={lat:14.91,lng:78.01,label:'Tadipatri'}, RADIUS=5, COMM=10;
const W={av:.40,di:.25,pr:.20,re:.15};
const STEPS=[['store_pending','Waiting for store'],['accepted','Store accepted'],['preparing','Preparing'],['ready_for_pickup','Ready for pickup'],['rider_assigned','Rider assigned'],['picked_up','Picked up'],['out_for_delivery','Out for delivery'],['delivered','Delivered']];
const hav=(a,b,c,d)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*6371.0088*Math.asin(Math.sqrt(h))};
const rs=n=>'₹'+Number(n).toLocaleString('en-IN');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S, UI={view:'shop',q:'',sort:'featured',pick:{},drawer:false,modal:false,mode:'login',su:'customer',err:'',profileMenu:false,accountView:'',authErrors:{},authBusy:false,showPassword:false,demoOpen:false};
let CART={}, USER=null, stateSnapshot='', renderedSnapshot='';
let themeMode='system';
try{themeMode=localStorage.getItem('urban-theme')||'system'}catch{}
let themeTimer;
function applyTheme(mode=themeMode,animate=true){
  const root=document.documentElement;
  const wasDark=isDarkTheme();
  themeMode=['system','light','dark'].includes(mode)?mode:'system';
  try{localStorage.setItem('urban-theme',themeMode)}catch{}
  const update=()=>{
    if(themeMode==='system')root.removeAttribute('data-theme');
    else root.setAttribute('data-theme',themeMode);
  };
  if(!animate||wasDark===isDarkTheme()||reducedMotion.matches)return update();
  if(document.startViewTransition){
    document.startViewTransition(update);
  }else{
    root.classList.add('theme-changing');
    clearTimeout(themeTimer);
    update();
    themeTimer=setTimeout(()=>root.classList.remove('theme-changing'),400);
  }
}
function isDarkTheme(){
  return themeMode==='dark'||(themeMode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
}
applyTheme(themeMode,false);

/* ---- only the current tab's shopping cart is local; shared app data comes from Neon ---- */
const ses=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
async function authRequest(path,payload){
  let response;
  try{response=await fetch(path,{method:payload?'POST':'GET',credentials:'same-origin',headers:payload?{'Content-Type':'application/json'}:{},body:payload?JSON.stringify(payload):undefined,signal:AbortSignal.timeout(15000)})}
  catch(error){throw new Error(error.name==='TimeoutError'?'That took longer than expected. Please try again.':'Unable to connect. Check your connection and try again.')}
  let data;
  try{data=await response.json()}catch{throw new Error('The service is temporarily unavailable. Please try again.')}
  if(!response.ok)throw new Error(data.error||'The request could not be completed. Please try again.');
  return data;
}
async function mutate(action,payload){
  const result=await authRequest('/api/actions/'+action,payload);
  await refreshState(false);
  const messages={
    'accept-order':'Order accepted.', 'reject-order':'Order declined.',
    'start-preparing':'Preparation started.', 'mark-ready':'Order ready for pickup.',
    'cancel-order':'Order cancelled.', 'approve-store':'Store approved.',
    'approve-rider':'Rider approved.', 'suspend-store':'Store suspended.',
    'toggle-store':'Store availability updated.', 'update-stock':'Stock updated.',
    'update-price':'Price updated.', 'add-stock':'Inventory updated.',
    'confirm-pickup':'Pickup confirmed.', 'pick-up-order':'Pickup confirmed.',
    'start-delivery':'Order out for delivery.', 'complete-delivery':'Delivery complete.'
  };
  const message=result.message||messages[action];
  if(message)say(message,'success');
}
async function setCart(items){
  const previous=CART;
  CART=items;ses('cart',CART);
  if(me()&&me().role==='customer'){
    try{
      const result=await authRequest('/api/cart',{items:CART});
      CART=result.items;ses('cart',CART);
    }catch(error){CART=previous;ses('cart',CART);throw error}
  }
}
async function signInUser(user){
  const guestCart=cartItems();
  const resumeCheckout=UI.resumeCheckout;
  UI.resumeCheckout=false;
  enter(user);
  await refreshState(false);
  if(user.role==='customer'&&Object.keys(guestCart).length){
    const merged={...CART};
    Object.entries(guestCart).forEach(([variantId,quantity])=>{merged[variantId]=Math.min(50,(merged[variantId]||0)+quantity)});
    await setCart(merged);
    if(resumeCheckout){UI.drawer=true;UI.review=true}
  }
}
function rememberUser(u){
  USER=u.email;
  S.users=S.users.filter(x=>x.email!==u.email);
  S.users.push(u);
  if(u.store){const i=S.stores.findIndex(x=>x.id===u.store.id);if(i<0)S.stores.push(u.store);else S.stores[i]=u.store}
}

/* ---- product pictures (inline SVG, no image hosting needed) ---- */
const ART={
 shirt:\`<g><path d="M70 30 100 40 130 30 165 50 150 82 135 74V130H65V74L50 82 35 50Z" fill="#3b6fb6"/><path d="M82 27 100 47 118 27 110 24 100 35 90 24Z" fill="#dbe6f5"/><path d="M100 47V130" stroke="#2a5593" stroke-width="2"/><circle cx="100" cy="64" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="84" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="104" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="122" r="2.6" fill="#dbe6f5"/><rect x="112" y="68" width="16" height="14" rx="2" fill="none" stroke="#2a5593" stroke-width="1.6"/></g>\`,
 trouser:\`<g><path d="M62 22H138L143 136H108L100 64 92 136H57Z" fill="#5b6068"/><rect x="62" y="22" width="76" height="11" fill="#3f434a"/><rect x="95" y="22" width="10" height="11" fill="#caa24a"/><path d="M100 33V64M70 40Q76 58 84 62M130 40Q124 58 116 62" stroke="#3f434a" stroke-width="1.8" fill="none"/></g>\`,
 oil:\`<g><rect x="90" y="28" width="20" height="28" fill="#e8a317"/><rect x="85" y="17" width="30" height="14" rx="3" fill="#c0392b"/><rect x="70" y="48" width="60" height="88" rx="12" fill="#f2b01e"/><rect x="77" y="72" width="46" height="44" rx="4" fill="#fff8e6"/><circle cx="100" cy="90" r="9" fill="#f2b01e"/><path d="M100 76v-5M100 109v-5M86 90h-5M119 90h-5" stroke="#f2b01e" stroke-width="2"/><rect x="85" y="106" width="30" height="3" fill="#c9a24b"/><path d="M78 56V130" stroke="#fff" stroke-opacity=".5" stroke-width="3"/></g>\`,
 rice:\`<g><path d="M58 40Q100 22 142 40L148 132Q100 144 52 132Z" fill="#efe3c0"/><path d="M58 40Q100 52 142 40" stroke="#c9b27a" stroke-width="2.4" fill="none"/><rect x="72" y="66" width="56" height="46" rx="7" fill="#2f7d4f"/><ellipse cx="90" cy="82" rx="6" ry="2.6" fill="#fff" transform="rotate(-25 90 82)"/><ellipse cx="102" cy="78" rx="6" ry="2.6" fill="#fff" transform="rotate(15 102 78)"/><ellipse cx="113" cy="84" rx="6" ry="2.6" fill="#fff" transform="rotate(-10 113 84)"/><text x="100" y="105" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">5 KG</text></g>\`
};
const art=id=>\`<svg viewBox="0 0 200 150" role="img" aria-label="\${esc(id)}" xmlns="http://www.w3.org/2000/svg">\${ART[id]||''}</svg>\`;
const pidOf=v=>(S.products.find(p=>p.v.some(x=>x.id===v))||{}).id;
const store=id=>S.stores.find(s=>s.id===id);
const vname=v=>{for(const p of S.products)for(const x of p.v)if(x.id===v)return p.name+' ('+x.l+')';return v};
const avail=(s,v)=>{const i=S.inv[s+'|'+v];return i?i.stock-i.res:0};
const eligible=s=>s.status==='approved'&&s.open&&hav(s.lat,s.lng,ME.lat,ME.lng)<=RADIUS;
const ord=id=>S.orders.find(o=>o.id===Number(id));
const me=()=>USER&&S.users.find(u=>u.email===USER);

/* ---- store selection engine (same rules as the real database functions) ---- */
function rank(items,exclude=[]){
  const out=[];
  for(const s of S.stores){
    if(!eligible(s)||exclude.includes(s.id))continue;
    let sub=0,head=Infinity,ok=true;
    for(const [v,q] of Object.entries(items)){const i=S.inv[s.id+'|'+v];if(!i||i.stock-i.res<q){ok=false;break}sub+=i.price*q;head=Math.min(head,(i.stock-i.res)/q)}
    if(!ok)continue;
    const d=hav(s.lat,s.lng,ME.lat,ME.lng);
    const sc={av:Math.min(1,Math.max(0,(head-1)/3)),di:Math.max(0,1-d/RADIUS),pr:Math.max(0,1-s.prep/60),re:s.rel};
    out.push({s,sub,d,score:W.av*sc.av+W.di*sc.di+W.pr*sc.pr+W.re*sc.re});
  }
  return out.sort((a,b)=>b.score-a.score||a.d-b.d);
}
const cartItems=()=>Object.fromEntries(Object.entries(CART).filter(([,q])=>q>0));
function say(message,tone='notice'){
  const toast=document.getElementById('toast');
  toast.dataset.tone=tone;
  toast.innerHTML=icon(tone==='success'?'check':'info');
  toast.append(document.createTextNode(message));
  toast.hidden=false;
  motion(toast,[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}]);
  clearTimeout(say.t);
  say.t=setTimeout(()=>toast.hidden=true,tone==='success'?3000:5000);
}
const val=id=>(document.getElementById(id)||{}).value||'';
const normalizePhone=value=>String(value||'').replace(/[\\s()-]/g,'');
const captureForm=id=>{const form=document.getElementById(id);return form?Array.from(form.elements).filter(x=>x.id).map(x=>[x.id,x.value]):[]};
const restoreForm=values=>values.forEach(([id,value])=>{const field=document.getElementById(id);if(field)field.value=value});

/* ---- actions ---- */
const A={
  home:()=>{if(category){location.assign(location.pathname);return}UI.view='shop';UI.q='';window.scrollTo({top:0})},
  browse:()=>{UI.view='shop';requestAnimationFrame(()=>document.getElementById('products')?.scrollIntoView({block:'start'}))},
  clearsearch:()=>{UI.q='';},
  view:v=>{UI.view=v;UI.orderFilter='all';window.scrollTo({top:0,behavior:'instant'})},
  filterorders:filter=>{UI.orderFilter=filter},
  drawer:()=>{UI.drawer=!UI.drawer;UI.review=false;UI.cartError=''},
  closeall:()=>{UI.drawer=false;UI.modal=false;UI.resumeCheckout=false},
  review:()=>{
    if(!USER){A.openlogin();UI.drawer=false;UI.resumeCheckout=true;return}
    UI.review=true;
  },
  editbag:()=>{UI.review=false;UI.cartError=''},
  removeitem:v=>setCart(Object.fromEntries(Object.entries(cartItems()).filter(([id])=>id!==v))),
  openlogin:()=>{UI.modal=true;UI.mode='login';UI.err='';UI.authErrors={};UI.showPassword=false;UI.demoOpen=false},
  mode:m=>{UI.mode=m;UI.err='';UI.authErrors={};UI.showPassword=false},
  profilemenu:()=>{UI.profileMenu=!UI.profileMenu},
  account:page=>{UI.profileMenu=false;UI.accountView=page},
  accountorders:()=>{UI.accountView='';A.view('orders')},
  accountbag:()=>{UI.accountView='';A.drawer()},
  closeaccount:()=>{UI.accountView=''},
  async signup(){
    const name=val('su-name').trim(),email=val('su-email').trim().toLowerCase(),pw=val('su-pw'),role=UI.su;
    const phone=role==='customer'?normalizePhone(val('su-phone').trim()):'';
    const shopName=role==='store'?val('su-shop').trim():'',vehicle=role==='rider'?val('su-veh').trim():'';
    UI.authErrors={};UI.err='';
    if(name.length<2||name.length>100)UI.authErrors['su-name']='Enter your name (2–100 characters).';
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||email.length>254)UI.authErrors['su-email']='Enter a valid email address.';
    if(pw.length<8||new TextEncoder().encode(pw).length>72)UI.authErrors['su-pw']='Use at least 8 characters, up to 72 bytes.';
    if(phone&&!/^[6-9]\\d{9}$/.test(phone))UI.authErrors['su-phone']='Enter a 10-digit Indian mobile number, or leave this blank.';
    if(role==='store'&&(!shopName||shopName.length>150))UI.authErrors['su-shop']='Enter your shop name (up to 150 characters).';
    if(role==='rider'&&(!vehicle||vehicle.length>30))UI.authErrors['su-veh']='Enter your vehicle number (up to 30 characters).';
    if(Object.keys(UI.authErrors).length)return;
    const {user}=await authRequest('/api/auth/signup',{name,email,password:pw,role,shopName,phone,vehicle});
    await signInUser(user);say(role==='customer'?'You’re in! Welcome to Urban.':'Account created. Your partner dashboard is ready.','success');
  },
  add:async v=>{await setCart({...CART,[v]:(CART[v]||0)+1})},
  qty:async(v,d)=>{await setCart({...CART,[v]:Math.max(0,(CART[v]||0)+Number(d))})},
  async login(){
    UI.authErrors={};UI.err='';
    const email=val('lg-email').trim();
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||email.length>254)UI.authErrors['lg-email']='Enter a valid email address.';
    if(!val('lg-pw'))UI.authErrors['lg-pw']='Enter your password.';
    if(Object.keys(UI.authErrors).length)return;
    const {user}=await authRequest('/api/auth/login',{email:val('lg-email').trim().toLowerCase(),password:val('lg-pw')});
    await signInUser(user);
  },
  async google(){
    if(typeof window.urbanSignInWithGoogle!== 'function')throw new Error('Google sign-in is not configured.');
    const idToken=await window.urbanSignInWithGoogle();
    const {user}=await authRequest('/api/auth/google',{idToken});
    await signInUser(user);
  },
  async logout(){
    await authRequest('/api/auth/logout',{});
    USER=null;CART={};ses('cart',null);UI.view='shop';UI.drawer=false;UI.modal=false;UI.profileMenu=false;UI.accountView='';
    try{await refreshState(false)}
    catch{S.users=[];S.orders=[];S.audit=[];S.cart={};say('Logged out. Refresh to reload the shop.')}
  },
  async place(){
    if(!USER||!UI.review)return;
    const items=cartItems();
    if(!Object.keys(items).length){say('Your cart is empty.');return}
    const result=await authRequest('/api/orders',{items});
    CART={};ses('cart',CART);UI.drawer=false;UI.review=false;A.view('orders');
    try{await refreshState(false);say('Order #'+result.id+' placed.','success')}
    catch{say('Order #'+result.id+' placed. Reload to see the latest status.')}
  },
  accept:id=>mutate('accept-order',{orderId:id}),
  reject:id=>mutate('reject-order',{orderId:id}),
  prep:id=>mutate('start-preparing',{orderId:id}),
  ready:id=>mutate('mark-ready',{orderId:id}),
  cancel:id=>mutate('cancel-order',{orderId:id}),
  assign:id=>{const riderEmail=val('rd-'+id);if(!riderEmail){say('Choose a rider first.');return}return mutate('assign-rider',{orderId:id,riderEmail})},
  pickup:id=>mutate(nodePartnerApi?'confirm-pickup':'pick-up-order',{orderId:id,code:val('otp-'+id)}),
  refreshjobs:()=>refreshState(false),
  start:id=>mutate('start-delivery',{orderId:id}),
  deliver:id=>mutate('complete-delivery',{orderId:id,code:val('otp-'+id)}),
  approve:id=>mutate('approve-store',{storeId:id}),
  suspend:id=>mutate('suspend-store',{storeId:id}),
  open:id=>mutate('toggle-store',{storeId:id}),
  approverider:email=>mutate('approve-rider',{email}),
  stock(id){const [,variantId]=id.split('|');return mutate('update-stock',{variantId,stock:val('st-'+id.replace('|',''))})},
  price(id){const [,variantId]=id.split('|');return mutate('update-price',{variantId,price:val('pr-'+id.replace('|',''))})},
  addstock(sid){
    const variantId=val('ns-v'),price=Number(val('ns-p')),stock=Number(val('ns-s'));
    if(!variantId||!(price>0)||!(stock>=0)){say('Choose a product and enter price and stock.');return}
    return mutate('add-stock',{variantId,price,stock});
  },
};
function enter(u){rememberUser(u);UI.modal=false;UI.err='';UI.view=u.role==='customer'?'shop':'home';UI.profileMenu=false;UI.accountView=''}

/* ---- shared pieces ---- */
const orderLines=o=>Object.entries(o.items).map(([v,q])=>\`\${q} × \${esc(vname(v))}\`).join(', ');


const icon=(name)=>{
  const paths={
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    truck:'<path d="M3 17V5h11v12H9m5-9h4l4 5v4h-2m-6 0h2M3 17h2"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>',
    bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shop:'<path d="m4 3-2 6a3 3 0 0 0 5 2 3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 5-2l-2-6H4Z"/><path d="M4 12v9h16v-9M9 21v-7h6v7"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v1"/>',
    receipt:'<path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21Z M9 8h6m-6 4h4"/>',
    person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3v.1"/>',
    logout:'<path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/>',
    settings:'<path d="M3 7h4m6 0h8M3 17h9m6 0h3"/><circle cx="10" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
    moon:'<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
  };
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.bag)+'</svg>';
};
const brand=()=>'<span class="brand-mark">u<span></span></span><span>urban<span class="brand-dot">.</span></span>';

/* ---- customer storefront ---- */
function emptyBagArt(){
  return \`<svg class="empty-bag-art" viewBox="0 0 160 120" aria-hidden="true">
    <circle cx="80" cy="59" r="54" fill="var(--peach)"/>
    <ellipse cx="81" cy="105" rx="44" ry="5" fill="var(--fg)" opacity=".1"/>
    <g transform="rotate(-7 80 60)">
      <path d="M57 44h53l7 55-13 4H46Z" fill="var(--accent)"/>
      <path d="M102 44h8l7 55-13 4Z" opacity=".18"/>
      <path d="M64 52V36a14 14 0 0 1 28 0v16" fill="none" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>
      <path d="M65 68v8a11 11 0 0 0 22 0v-8m0 5v13" fill="none" stroke="var(--accent-fg)" stroke-width="7" stroke-linecap="round"/>
    </g>
    <path d="M129 12l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM23 52l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="var(--ok)"/>
  </svg>\`;
}
function visibleProducts(){
  const q=UI.q.trim().toLowerCase();
  const list=S.products.filter(p=>(!category||category.name==='All'||p.cat===category.name)&&(!q||(p.name+' '+p.brand+' '+p.cat+' '+p.desc).toLowerCase().includes(q))).map(p=>{
    const vs=p.v.map(x=>{const st=S.stores.filter(eligible).filter(s=>avail(s.id,x.id)>0);return st.length?{...x,price:Math.min(...st.map(s=>S.inv[s.id+'|'+x.id].price)),max:Math.max(...st.map(s=>avail(s.id,x.id)))}:null}).filter(Boolean);
    return vs.length?{p,vs}:null}).filter(Boolean);
  const price=({p,vs})=>(vs.find(v=>v.id===UI.pick[p.id])||vs[0]).price;
  if(UI.sort==='price-low')list.sort((a,b)=>price(a)-price(b));
  if(UI.sort==='price-high')list.sort((a,b)=>price(b)-price(a));
  return list;
}
function filterSummary(){
  if(!UI.q.trim())return '';
  return \`<span>Searching for <b>“\${esc(UI.q.trim())}”</b></span><button class="link" data-a="clearsearch">Clear filters \${icon('close')}</button>\`;
}
function grid(){
  const list=visibleProducts();
  const count=document.getElementById('product-count');
  if(count)count.textContent=list.length+(list.length===1?' find':' finds')+' from your neighbourhood';
  const heading=document.getElementById('products-heading');
  if(heading&&!category)heading.textContent=UI.q.trim()?'Your search results.':'Your everyday, upgraded.';
  const filters=document.getElementById('active-filter');
  if(filters){filters.innerHTML=filterSummary();filters.hidden=!UI.q.trim()}
  if(!list.length&&category)return \`<div class="empty-state">\${icon('search')}<h3>No finds just yet</h3>\${UI.q.trim()?'<p>Try another search in this category.</p><button data-a="clearsearch" class="pri">Clear search</button>':'<p>There are no products available here right now.</p><a href="?category=all">Browse all products</a>'}</div>\`;
  if(!list.length)return '<div class="empty-state">'+icon('search')+'<h3>No finds just yet</h3><p>Try a different search or browse all local favourites.</p><button data-a="clearsearch" class="pri">Explore all products '+icon('arrow')+'</button></div>';
  return list.map(({p,vs},index)=>{
    const v=vs.find(x=>x.id===UI.pick[p.id])||vs[0],n=CART[v.id]||0;
    return \`<article class="card product-card" style="--card-order:\${index}">
      <button class="shot shot-\${esc(p.id)}" data-a="preview" data-x="\${esc(p.id)}" aria-haspopup="dialog" aria-label="View details for \${esc(p.name)}"><span class="product-tag">\${p.cat==="Men's Fashion"?'Everyday style':'Pantry essential'}</span>\${art(p.id)}<span class="preview-hint">\${icon('arrow')}</span></button>
      <div class="product-info"><span class="product-brand">\${esc(p.brand)}</span><h3><button class="product-name" data-a="preview" data-x="\${esc(p.id)}" aria-haspopup="dialog">\${esc(p.name)}</button></h3><p class="product-description">\${esc(p.desc)}</p>
      <div class="variant-row">\${vs.length>1?\`<select data-c="pick" data-x="\${p.id}" aria-label="Choose variant for \${esc(p.name)}">\${vs.map(x=>\`<option value="\${x.id}" \${x.id===v.id?'selected':''}>\${esc(x.l)}</option>\`).join('')}</select>\`:\`<span class="variant-label">\${esc(v.l)}</span>\`}<span class="stock-note \${v.max<=3?'low-stock':''}">\${v.max<=3?'Few left':'In stock'}</span></div>
      <div class="product-bottom"><span class="price">\${rs(v.price)}</span>\${n?\`<div class="qty"><button data-a="qty" data-x="\${v.id}" data-y="-1" aria-label="Remove one \${esc(p.name)}">&minus;</button><span aria-live="polite">\${n}</span><button data-a="qty" data-x="\${v.id}" data-y="1" aria-label="Add one \${esc(p.name)}">+</button></div>\`:\`<button class="add-button" data-a="add" data-x="\${v.id}" aria-label="Add \${esc(p.name)} \${esc(v.l)}">Add <span>+</span></button>\`}</div></div></article>\`;
  }).join('');
}
const preview=document.getElementById('product-preview');
const previewInfo=preview.querySelector('.preview-info');
let previewItem,previewBusy=false;
function updatePreview(v){
  const {p,vs}=previewItem;
  UI.pick[p.id]=v.id;
  const qty=CART[v.id]||0;
  previewInfo.innerHTML=\`
    <span class="eyebrow">\${esc(p.brand)} · \${esc(p.cat)}</span>
    <h2 id="preview-title">\${esc(p.name)}</h2>
    <p>\${esc(p.desc)}</p>
    <div class="preview-price" aria-live="polite"><strong>\${rs(v.price)}</strong>
      <span class="stock-note \${v.max<=3?'low-stock':''}">\${v.max<=3?'Few left':'In stock'}</span>
    </div>
    <div class="preview-options" role="group" aria-label="Available options">
      \${vs.map(x=>\`<button data-variant="\${esc(x.id)}" aria-pressed="\${x===v}">\${esc(x.l)}\${x===v?icon('check'):''}</button>\`).join('')}
    </div>
    <div class="preview-area">\${icon('pin')} Central \${esc(ME.label)} · Cash on delivery</div>
    <p role="alert" hidden></p>
    <div class="preview-actions">
      \${qty?\`<div class="qty"><button data-delta="-1" aria-label="Remove one">−</button><span aria-live="polite">\${qty}</span><button data-delta="1" aria-label="Add one" \${qty>=Math.min(v.max,50)?'disabled':''}>+</button></div>
      <button class="pri" data-viewbag>View bag \${icon('arrow')}</button>\`:
      \`<button class="pri" data-delta="1">\${icon('bag')} Add to bag</button>\`}
    </div>\`;
}
function openPreview(id){
  previewItem=visibleProducts().find(({p})=>p.id===id);
  if(!previewItem)return;
  const {p,vs}=previewItem;
  const picture=preview.querySelector('.preview-art');
  picture.className='preview-art shot-'+p.id;
  picture.innerHTML=ART[p.id]?art(p.id):icon('bag');
  updatePreview(vs.find(v=>v.id===UI.pick[id])||vs[0]);
  preview.showModal();
  preview.scrollTop=0;
}
preview.oncancel=e=>{if(previewBusy)e.preventDefault()};
preview.onclose=()=>{
  const trigger=document.activeElement;
  const id=previewItem.p.id;
  render();
  if(!UI.drawer){
    const selector=trigger.classList.contains('product-name')?'.product-name':'.shot';
    [...document.querySelectorAll(selector)].find(el=>el.dataset.x===id)?.focus({preventScroll:true});
  }
};
preview.onclick=async e=>{
  e.stopPropagation();
  if(previewBusy)return;
  const button=e.target.closest('button');
  if(e.target===preview||button?.matches('.preview-close')){preview.close();return}
  if(!button)return;
  const {p,vs}=previewItem;
  if(button.hasAttribute('data-viewbag')){A.drawer();preview.close();return}
  if(button.dataset.variant){
    updatePreview(vs.find(v=>v.id===button.dataset.variant));
    previewInfo.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    motion(previewInfo.querySelector('.preview-price strong'),[{opacity:.4,translate:'0 5px'},{opacity:1,translate:'0 0'}]);
    return;
  }
  const v=vs.find(x=>x.id===UI.pick[p.id]);
  previewBusy=true;
  preview.setAttribute('aria-busy','true');
  try{
    await A.qty(v.id,button.dataset.delta);
    updatePreview(v);
    const next=previewInfo.querySelector('[data-delta="'+button.dataset.delta+'"]:enabled')||previewInfo.querySelector('[data-delta]');
    next.focus({preventScroll:true});
    motion(previewInfo.querySelector('.qty span'),[{scale:.75},{scale:1.15},{scale:1}]);
  }catch(error){
    const alert=previewInfo.querySelector('[role=alert]');
    alert.hidden=false;alert.textContent=error.message;
  }finally{previewBusy=false;preview.removeAttribute('aria-busy')}
};
const accountPages={profile:'Profile',settings:'Settings',help:'Help'};
const initials=u=>esc(u.name.trim().split(/\\s+/).slice(0,2).map(word=>Array.from(word)[0]).join('').toUpperCase());
function customerProfileMenu(u){
  return \`<div class="profile-area">
    <button class="profile-trigger" data-a="profilemenu" aria-label="Profile menu" aria-haspopup="menu" aria-expanded="\${UI.profileMenu}" title="Profile">
      \${initials(u)}
    </button>
    \${UI.profileMenu?\`<div class="profile-menu" role="menu">
      <div class="profile-summary"><b>\${esc(u.name)}</b><span class="muted">\${esc(u.email)}</span></div>
      \${Object.entries(accountPages).map(([key,label])=>\`<button role="menuitem" data-a="account" data-x="\${key}">\${icon(key==='profile'?'person':key)}\${label}</button>\`).join('')}
      <button role="menuitem" data-a="logout">\${icon('logout')}Log out</button>
    </div>\`:''}
  </div>\`;
}
const categories=[
  {slug:'all',name:'All',label:'Everything',desc:'A little of everything',artwork:'grid'},
  {slug:'mens-fashion',name:"Men's Fashion",label:'Everyday style',desc:'Good fits. Great finds.',artwork:'shirt'},
  {slug:'groceries',name:'Groceries',label:'Pantry essentials',desc:'Your daily must-haves',artwork:'rice'}
];
const categorySlug=new URLSearchParams(location.search).get('category');
const category=categories.find(c=>c.slug===categorySlug);
const categoryTitle=c=>c.name==='All'?'Everything':c.name;
if(category)document.title=categoryTitle(category)+' | Urban';

function categoryHeader(){
  return \`<div class="category-page">
    <a class="category-home" href="\${esc(location.pathname)}">\${icon('arrow')} Back to home</a>
    <div class="category-intro cat-\${categories.indexOf(category)}">
      <div><span class="eyebrow">SHOP BY CATEGORY</span><h1 id="products-heading">\${esc(categoryTitle(category))}</h1></div>
      <div class="category-art" aria-hidden="true">\${category.name==='Groceries'?art('oil')+art('rice'):category.name==='All'?art('shirt')+art('rice'):art('shirt')+art('trouser')}</div>
    </div>
    <nav aria-label="Product categories">\${categories.map(c=>\`<a href="?category=\${c.slug}" \${c===category?'aria-current="page"':''}>\${esc(categoryTitle(c))}</a>\`).join('')}</nav>
  </div>\`;
}
function catalogue(){
  return \`
    <section class="products-section" id="products" aria-labelledby="products-heading">\${category?categoryHeader():\`<div class="section-heading"><div><span class="eyebrow">CURATED CLOSE TO HOME</span><h2 id="products-heading">\${UI.q.trim()?'Your search results.':'Your everyday, upgraded.'}</h2></div></div>\`}
    <div class="catalogue-toolbar"><span id="product-count" role="status" aria-live="polite">\${visibleProducts().length} \${visibleProducts().length===1?'find':'finds'} from your neighbourhood</span><label class="sort-control">Sort by<select id="product-sort" data-c="sort" aria-label="Sort products"><option value="featured" \${UI.sort==='featured'?'selected':''}>Featured</option><option value="price-low" \${UI.sort==='price-low'?'selected':''}>Price: low to high</option><option value="price-high" \${UI.sort==='price-high'?'selected':''}>Price: high to low</option></select></label></div><div id="active-filter" class="active-filter" \${!UI.q.trim()?'hidden':''}>\${filterSummary()}</div><div class="grid product-grid" id="grid">\${grid()}</div></section>\`;
}
function shop(u){
  const n=Object.values(cartItems()).reduce((a,b)=>a+b,0);
  return \`<div class="announcement"><span>A little more local. A lot more convenient.</span><span>Made for \${ME.label} \${icon('pin')}</span></div>
  <header class="store-header"><div class="wrap bar"><button class="logo" data-a="home" aria-label="Urban home">\${brand()}</button>
    <details class="delivery-location"><summary>\${icon('pin')}<span><small>DELIVERING IN</small><b>\${ME.label} <span class="location-chevron">⌄</span></b></span></summary><div class="delivery-area-panel"><b>Your local delivery area</b><p>Urban currently lists stores within \${RADIUS} km of central \${ME.label}. Product availability depends on open stores and their stock.</p><span>Delivery estimates appear in your bag.</span></div></details>
    <div class="search">\${icon('search')}<input id="q" type="search" placeholder="What are you looking for?" value="\${esc(UI.q)}" aria-label="Search products"><span class="search-hint">Explore local</span></div>
    <div class="header-actions"><button class="icon-button theme-toggle" data-a="theme" aria-label="Toggle colour theme">\${icon('moon')}\${icon('sun')}</button>\${u?\`<button class="orders-button" data-a="view" data-x="orders" aria-label="My orders" title="My orders">\${icon('receipt')}<span>My orders</span></button>\${customerProfileMenu(u)}\`:'<button class="login-button" data-a="openlogin">Sign in</button>'}
    <button class="cart-button" data-a="drawer" aria-label="Open bag, \${n} items">\${icon('bag')}<span>My bag</span><b>\${n}</b></button></div></div></header>
  <main class="wrap storefront" id="main-content">
  \${UI.view==='orders'&&u?myOrders(u):category?catalogue():\`
    <section class="hero quick-hero">
      <div class="hero-copy"><span class="eyebrow"><span class="live-dot"></span> TADIPATRI'S EVERYDAY STORE</span><h1>Good things.<br><em>Closer than ever.</em></h1><p>Groceries, everyday style, and your favourite local shops. All in one place.</p><button class="pri hero-cta" data-a="browse">Explore the neighbourhood \${icon('arrow')}</button></div>
      <div class="quick-hero-art" aria-hidden="true"><div class="hero-art-circle"></div><span class="hero-sticker">SHOP LOCAL.<br>FEEL GOOD.</span><div class="hero-art-shirt">\${art('shirt')}</div><div class="hero-art-rice">\${art('rice')}</div><div class="hero-art-oil">\${art('oil')}</div><span class="hero-art-caption">Daily essentials. Local favourites.</span></div>
    </section>
    <div class="benefit-strip"><div>\${icon('pin')}<span>Serving <b>central Tadipatri</b></span></div><div>\${icon('shop')}<span>Support <b>local stores</b></span></div><div>\${icon('bag')}<span>Pay <b>on delivery</b></span></div></div>
    <section class="category-section" aria-labelledby="category-heading"><div class="section-heading"><div><span class="eyebrow">A LITTLE OF WHAT YOU LOVE</span><h2 id="category-heading">Shop by category</h2></div><span class="section-aside">Local finds. Everyday favourites.</span></div>
    <div class="cats">\${categories.map(({slug,label,desc,artwork:a},i)=>\`<a class="cat cat-\${i}" href="?category=\${slug}"><span class="category-copy"><b>\${label}</b><small>\${desc}</small><span class="category-link">Shop now \${icon('arrow')}</span></span><span class="tile">\${a==='grid'?icon('grid'):art(a)}</span></a>\`).join('')}</div></section>
    <div class="shopping-edits"><a class="shopping-edit pantry-edit" href="?category=groceries"><span><small>THE DAILY TOP-UP</small><b>A happier pantry<br>starts here.</b><span class="edit-cta">Shop groceries \${icon('arrow')}</span></span><span class="edit-art">\${art('oil')}\${art('rice')}</span></a><a class="shopping-edit style-edit" href="?category=mens-fashion"><span><small>YOUR EVERYDAY WARDROBE</small><b>Fresh fits.<br>Found nearby.</b><span class="edit-cta">Explore fashion \${icon('arrow')}</span></span><span class="edit-art">\${art('shirt')}\${art('trouser')}</span></a></div>
    \${catalogue()}
    <section class="nearby-section" aria-labelledby="nearby-heading"><div class="section-heading"><div><span class="eyebrow">THE PEOPLE BEHIND YOUR ORDER</span><h2 id="nearby-heading">Local shops, ready for you.</h2></div><span class="section-aside">Open in our service area</span></div><div class="nearby-grid">\${S.stores.filter(eligible).map(s=>\`<article class="nearby-store"><span class="nearby-store-icon">\${icon('shop')}</span><div><h3>\${esc(s.name)}</h3><p>\${hav(s.lat,s.lng,ME.lat,ME.lng).toFixed(1)} km from central \${ME.label}</p><span class="store-open"><span></span>Accepting orders</span></div></article>\`).join('')||'<p class="muted">No stores are open in our service area right now. Please check back soon.</p>'}</div></section>
    <section class="local-banner"><span class="local-banner-icon">\${icon('shop')}</span><div><span class="eyebrow">SMALL SHOPS. BIG HEART.</span><h2>Good for you. Great for your neighbourhood.</h2><p>Every order keeps a local story going. Thanks for shopping close to home.</p></div><span class="local-stamp">LOVE<br>YOUR<br><b>LOCAL ↗</b></span></section>
  \`}
  </main><footer class="wrap footer"><span class="logo">\${brand()}</span><p>Your neighbourhood. A little closer.</p><span>Made for everyday life in \${ME.label}.</span><button class="link" data-a="openlogin">Partner with Urban \${icon('arrow')}</button></footer>\${n&&!UI.drawer?\`<button class="mobile-bag" data-a="drawer">\${icon('bag')}<span>\${n} item\${n===1?'':'s'} in your bag</span><b>View bag →</b></button>\`:''}\`;
}
const orderDate=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const orderGroup=o=>['delivered','cancelled'].includes(o.status)?o.status:'active';
function orderTrack(status){
  const stage=STEPS.findIndex(([key])=>key===status);
  if(stage<0)return '';
  const progress=stage===0?0:stage<5?1:stage<7?2:3;
  const labels=['Placed',stage===1?'Accepted':stage===3?'Ready':stage===4?'Rider assigned':'Preparing','On the way','Delivered'];
  const icons=['bag','shop','truck','check'];
  return \`<ol class="order-track" aria-label="Delivery progress">\${labels.map((label,i)=>\`
    <li class="\${i<progress?'past':i===progress?'current':''}" \${i===progress?'aria-current="step"':''}>
      <span>\${icon(i<progress?'check':icons[i])}</span>\${label}
    </li>\`).join('')}</ol>\`;
}
function orderCard(o){
  const group=orderGroup(o),active=group==='active';
  const status=group==='cancelled'?'Cancelled':STEPS.find(([key])=>key===o.status)?.[1]||'Order received';
  const shopName=store(o.store)?.name;
  const date=o.createdAt&&new Date(o.createdAt);
  const lines=Object.entries(o.items);
  const last=Array.isArray(o.hist)?o.hist.at(-1):null;
  const reason=last?.note||(Array.isArray(last)?last[1]:'');
  return \`<article class="order-card order-\${group}" data-status="\${esc(o.status)}" aria-labelledby="order-\${o.id}">
    <div class="order-top">
      <div class="order-status">
        <span class="order-symbol">\${icon(active?'clock':group==='delivered'?'check':'close')}</span>
        <div><h2 id="order-\${o.id}">\${status}</h2>
          <div class="order-meta">Order #\${o.id}\${date&&Number.isFinite(date.getTime())?\` · <time datetime="\${date.toISOString()}">\${orderDate.format(date)}</time>\`:''}</div>
        </div>
      </div>
      <div class="order-total"><strong>\${rs(o.total)}</strong><small>Cash on delivery</small></div>
    </div>
    \${active?orderTrack(o.status):''}
    \${group==='cancelled'&&reason?\`<p class="order-reason">\${esc(reason)}</p>\`:''}
    <div class="order-body">
      <div class="order-products">
        \${shopName?\`<div class="order-shop">\${icon('shop')}\${esc(shopName)}</div>\`:''}
        \${lines.map(([v,q])=>{
          const product=S.products.find(p=>p.v.some(x=>x.id===v));
          const variant=product?.v.find(x=>x.id===v);
          return \`<div class="order-item">
            <span class="order-art" aria-hidden="true">\${ART[product?.id]?art(product.id):icon('bag')}</span>
            <div><strong>\${esc(product?.name||v)}</strong><small>\${variant?esc(variant.l)+' · ':''}Qty \${esc(q)}</small></div>
          </div>\`;
        }).join('')}
      </div>
      \${active&&o.drop!=null?\`<div class="order-code">
        <div><strong>Delivery code</strong><small>Share with the rider only when your order arrives.</small></div>
        <b>\${esc(o.drop)}</b>
      </div>\`:''}
    </div>
    \${['store_pending','accepted'].includes(o.status)?\`<div class="order-actions">
      <button data-a="askcancel">Cancel order</button>
      <div class="order-confirm" hidden>
        <strong>Cancel order #\${o.id}?</strong>
        <button data-a="keeporder">Keep order</button>
        <button data-a="cancel" data-x="\${o.id}">Yes, cancel</button>
      </div>
    </div>\`:''}
  </article>\`;
}
function myOrders(u){
  const mine=S.orders.filter(o=>(o.cust||o.customerEmail)===u.email).sort((a,b)=>
    (Date.parse(b.createdAt)||0)-(Date.parse(a.createdAt)||0)||b.id-a.id);
  const filters={all:'All',active:'Active',delivered:'Delivered',cancelled:'Cancelled'};
  const filter=UI.orderFilter||'all';
  const shown=filter==='all'?mine:mine.filter(o=>orderGroup(o)===filter);
  return \`<section class="order-page" data-filter="\${filter}">
    <div class="order-heading"><div><span class="eyebrow">YOUR ACCOUNT</span><h1>My orders</h1></div>
      <button data-a="view" data-x="shop">\${icon('arrow')} Continue shopping</button>
    </div>
    \${mine.length?\`<div class="order-tabs" role="group" aria-label="Filter orders">
      \${Object.entries(filters).map(([key,label])=>\`<button data-a="filterorders" data-x="\${key}" aria-pressed="\${filter===key}">\${label}<span>\${key==='all'?mine.length:mine.filter(o=>orderGroup(o)===key).length}</span>\${filter===key?'<i aria-hidden="true"></i>':''}</button>\`).join('')}
    </div>\`:''}
    \${shown.length?shown.map(orderCard).join(''):\`<div class="order-empty">
      \${mine.length?icon('receipt'):emptyBagArt()}<h2>\${mine.length?'No '+filters[filter].toLowerCase()+' orders.':'Your first local find is waiting.'}</h2>
      \${mine.length?\`<button class="pri" data-a="filterorders" data-x="all">View all orders</button>\`:\`
        <p>When you place an order, you can follow it here.</p><button class="pri" data-a="view" data-x="shop">Start exploring \${icon('arrow')}</button>\`}
    </div>\`}
  </section>\`;
}
function bagLine(v,q,offer,review){
  const product=S.products.find(p=>p.v.some(x=>x.id===v));
  const variant=product?.v.find(x=>x.id===v);
  const price=offer?S.inv[offer.s.id+'|'+v].price:null;
  const id=esc(v);
  const name=esc(product?.name||v);
  return \`<li class="bag-line">
    <div class="bag-art" aria-hidden="true">\${product?art(product.id):icon('bag')}</div>
    <div class="bag-description"><strong>\${name}</strong><small>\${esc(variant?.l||'Unavailable')}\${price!=null?' · '+rs(price)+' each':''}</small></div>
    <strong class="bag-price">\${price!=null?rs(price*q):'—'}</strong>
    \${review?\`<span class="bag-units">Qty \${q}</span>\`:\`
      <button class="bag-remove" data-a="removeitem" data-x="\${id}" aria-label="Remove \${name}">Remove</button>
      <div class="qty" role="group" aria-label="Quantity for \${name}">
        <button data-a="qty" data-x="\${id}" data-y="-1" aria-label="Fewer">−</button><span>\${q}</span>
        <button data-a="qty" data-x="\${id}" data-y="1" aria-label="More" \${q>=50?'disabled':''}>+</button>
      </div>\`}
  </li>\`;
}
function drawer(u){
  const items=cartItems(),keys=Object.keys(items);
  const count=Object.values(items).reduce((sum,q)=>sum+q,0);
  const offer=count?rank(items)[0]:null;
  const review=!!(UI.review&&offer&&u);
  const title=review?'Review order':'Your cart';
  const action=review?'Place order':u?'Review order':'Login to place order';
  return \`<div class="scrim" data-a="closeall"></div>
    <aside class="drawer bag-panel" role="dialog" aria-labelledby="bag-title" aria-modal="true">
      <header class="bag-header">
        <div><span class="eyebrow">\${review?'02 / CHECKOUT':'01 / YOUR BAG'}</span><h2 id="bag-title">\${title}</h2></div>
        <button class="icon-button" data-a="drawer" aria-label="Close cart">\${icon('close')}</button>
      </header>
      <div class="bag-scroll">
      \${count?\`
        <div class="bag-delivery">\${icon('pin')}<div><strong>Central \${esc(ME.label)}</strong>
          <small>Fixed demo delivery area</small></div>
          \${offer?\`<span>\${icon('clock')} \${offer.s.prep+Math.ceil(offer.d*4)+5} min est.</span>\`:''}
        </div>
        <div class="bag-section"><h3>\${count} \${count===1?'item':'items'}</h3>
          <button class="link" data-a="\${review?'editbag':'drawer'}">\${review?'Edit bag':'+ Add items'}</button>
        </div>
        <ul class="bag-items">\${keys.map(v=>bagLine(v,items[v],offer,review)).join('')}</ul>
        \${offer?\`
          <div class="bag-payment">\${icon('check')}<div><strong>Cash on delivery</strong>
          <small>\${review?'Pay the delivery partner when your order arrives.':'You can review your order before placing it.'}</small></div></div>
          <p class="bag-note">Prices and availability are confirmed when a nearby store is assigned.</p>
        \`:\`<p class="bag-warning" role="alert">No nearby store can fill this bag. Reduce quantities or remove an item to continue.</p>\`}
      \`:\`<div class="empty-state cart-empty">\${emptyBagArt()}<h3>Room for something good.</h3><p>Your bag is empty.</p><button class="pri" data-a="drawer">Keep exploring \${icon('arrow')}</button></div>\`}
      </div>
      \${UI.cartError?\`<p class="bag-warning" role="alert">\${esc(UI.cartError)}</p>\`:''}
      \${offer?\`<div class="bag-footer">
        <div role="status"><span>Estimated total</span><strong>\${rs(offer.sub)}</strong></div>
        <button class="pri" data-a="\${review?'place':'review'}">\${action} \${icon('arrow')}</button>
      </div>\`:''}
    </aside>\`;
}
const demoAccounts=[['Customer','customer@urban.app','Customer@2026'],['Store','store@urban.app','Store@2026'],['Rider','rider@urban.app','Rider@2026'],['Admin','admin@urban.app','UrbanAdmin@2026']];
function authField(id,label,type='text',autocomplete='',placeholder='',optional=false){
  const error=UI.authErrors[id];
  const password=type==='password';
  const hint=password&&UI.mode==='signup'?'Use 8 or more characters. You can include spaces.':id==='su-phone'?'Used as a contact number. Phone verification is not enabled.':'';
  return \`<div class="auth-field"><label for="\${id}">\${label}\${optional?'<span class="optional-label">Optional</span>':''}</label><div class="auth-input-wrap"><input id="\${id}" type="\${password&&UI.showPassword?'text':type}" autocomplete="\${autocomplete}" placeholder="\${placeholder}" \${optional?'':'required'} \${id==='su-phone'?'inputmode="tel" maxlength="20"':''} \${type==='email'?'maxlength="254" autocapitalize="none" spellcheck="false"':''} \${id==='su-name'?'maxlength="100"':''} \${id==='su-shop'?'maxlength="150"':''} \${id==='su-veh'?'maxlength="30"':''} aria-invalid="\${!!error}" \${error||hint?\`aria-describedby="\${id}-\${error?'error':'hint'}"\`:''}>\${password?\`<button type="button" class="password-toggle" data-a="togglepassword" aria-controls="\${id}" aria-label="\${UI.showPassword?'Hide':'Show'} password" aria-pressed="\${UI.showPassword}">\${UI.showPassword?'Hide':'Show'}</button>\`:''}</div>\${error?\`<span class="field-error" id="\${id}-error">\${esc(error)}</span>\`:hint?\`<span class="field-hint" id="\${id}-hint">\${hint}</span>\`:''}</div>\`;
}
function loginModal(){
  const su=UI.mode==='signup';
  return \`<div class="scrim" data-a="closeall"><section class="modal auth-modal" role="dialog" aria-modal="true" aria-label="\${su?'Create account':'Login'}">
    <aside class="side auth-side"><span class="logo">\${brand()}</span><div><span class="eyebrow">YOUR NEIGHBOURHOOD. YOUR PEOPLE.</span><h2>Good things<br>start with<br><em>hello.</em></h2><p>A full pantry. A fresh fit. A familiar shop.<br>Your everyday, a little easier.</p></div><div class="auth-illustration">\${art('shirt')}\${art('rice')}</div><div class="auth-perks"><span>\${icon('shop')}Your local stores, together</span><span>\${icon('bag')}A bag that follows your account</span><span>\${icon('pin')}Made for Tadipatri</span></div></aside>
    <form class="body auth-body" id="authform" novalidate aria-busy="\${UI.authBusy}">
      <div class="auth-heading"><div><span class="eyebrow">\${su?'MAKE YOURSELF AT HOME':'HELLO AGAIN, NEIGHBOUR'}</span><h2 id="auth-title">\${su?'Join your neighbourhood.':'Welcome back.'}</h2><p>\${su?'Create an account and find your place at Urban.':'Sign in to pick up where you left off.'}</p></div><button class="icon-button" type="button" data-a="closeall" aria-label="Close login">\${icon('close')}</button></div>
      <div class="seg auth-tabs" aria-label="Account access"><button type="button" class="\${!su?'on':''}" data-a="mode" data-x="login" aria-pressed="\${!su}">Login</button><button type="button" class="\${su?'on':''}" data-a="mode" data-x="signup" aria-pressed="\${su}">Create account</button></div>
      \${su?\`<fieldset class="role-picker"><legend>I’m here to</legend><div>\${[['customer','Shop','bag'],['store','Sell','shop'],['rider','Deliver','pin']].map(([value,label,glyph])=>\`<label class="role-option"><input type="radio" name="account-role" value="\${value}" data-c="surole" \${UI.su===value?'checked':''}><span>\${icon(glyph)}\${label}</span></label>\`).join('')}</div></fieldset>\`:''}
      \${UI.err?\`<div class="auth-error" role="alert" tabindex="-1">\${esc(UI.err)}</div>\`:''}
      \${su?authField('su-name','Your name','text','name','e.g. Priya Reddy'):''}
      \${authField(su?'su-email':'lg-email','Email','email','email','you@example.com')}
      \${authField(su?'su-pw':'lg-pw','Password','password',su?'new-password':'current-password',su?'Create a password':'Enter your password')}
      \${su&&UI.su==='customer'?authField('su-phone','Mobile number','tel','tel-national','10-digit mobile number',true):''}
      \${su&&UI.su==='store'?authField('su-shop','Shop name','text','organization','Your local shop name'):''}
      \${su&&UI.su==='rider'?authField('su-veh','Vehicle number','text','','e.g. AP 02 AB 1234'):''}
      \${su&&UI.su!=='customer'?\`<div class="partner-notice">\${icon('clock')}<span>\${UI.su==='store'?'Your store will be reviewed before it can receive orders.':'Your rider account will be reviewed before you can take deliveries.'}</span></div>\`:''}
      <button class="pri auth-submit" type="submit" data-a="\${su?'signup':'login'}">\${su?'Create account':'Continue'} \${icon('arrow')}</button>
      \${!su?'<button type="button" data-a="google">Continue with Google</button>':''}
      <p class="auth-footnote">\${su?'Already a neighbour?':'New around here?'} <button type="button" class="link" data-a="mode" data-x="\${su?'login':'signup'}">\${su?'Log in':'Create your account'}</button></p>
      <details class="demo-credentials" \${UI.demoOpen?'open':''}><summary>Explore with a demo account <span>4 roles</span></summary><p>Try the experience without creating an account.</p><div class="demo-credentials-grid">\${demoAccounts.map(([label,email],i)=>\`<button type="button" class="demo-account" data-a="demologin" data-x="\${i}"><strong>\${label}</strong><small>\${email}</small></button>\`).join('')}</div></details>
    </form></section></div>\`;
}
function markAuthBusy(busy){
  UI.authBusy=busy;
  const form=document.getElementById('authform');
  if(!form)return;
  form.setAttribute('aria-busy',String(busy));
  form.querySelectorAll('button,input').forEach(el=>el.disabled=busy);
  if(busy){const submit=form.querySelector('[type="submit"]');submit.innerHTML='<span class="auth-spinner" aria-hidden="true"></span> One moment…'}
}
function focusAuthError(){
  const invalid=document.querySelector('#authform [aria-invalid="true"]')||document.querySelector('.auth-error');
  invalid?.focus();invalid?.scrollIntoView({block:'nearest'});
}
function accountContent(u){
  if(UI.accountView==='settings')return \`
    <fieldset class="appearance"><legend>Appearance</legend>
      <div class="theme-options">\${[['system','Device','settings'],['light','Light','sun'],['dark','Dark','moon']].map(([key,label,glyph])=>\`
        <label><input type="radio" name="appearance" value="\${key}" \${themeMode===key?'checked':''}>
          <span class="theme-sample sample-\${key}">\${icon(glyph)}</span>
          <strong>\${label}</strong>
        </label>\`).join('')}</div>
    </fieldset>
    <p class="account-note">Choose Device to follow your system theme. Your choice is saved in this browser.</p>\`;
  if(UI.accountView==='help')return \`
    <h3>Shopping help</h3>
    <div class="account-faq">
      <details><summary>Where is my order?</summary><p>Open My orders to see the latest store and rider updates. Share your delivery code only when your order arrives.</p></details>
      <details><summary>Can I cancel an order?</summary><p>Choose Cancel order in My orders before the store starts preparing it. Confirm the cancellation when prompted.</p></details>
      <details><summary>How do delivery and payment work?</summary><p>Delivery is currently fixed to central \${esc(ME.label)}. Pay the rider in cash when the order arrives.</p></details>
    </div>
    <button class="account-link" data-a="accountorders">View my orders \${icon('arrow')}</button>\`;
  const orders=S.orders.filter(o=>(o.cust||o.customerEmail)===u.email);
  const count=Object.values(cartItems()).reduce((sum,q)=>sum+q,0);
  return \`<div class="account-shortcuts">
    <button data-a="accountorders">\${icon('truck')}<span>My orders<small>\${orders.length} total</small></span>\${icon('arrow')}</button>
    <button data-a="accountbag">\${icon('bag')}<span>My bag<small>\${count} \${count===1?'item':'items'}</small></span>\${icon('arrow')}</button>
  </div>
  <dl class="account-info">
    <div><dt>Email</dt><dd>\${esc(u.email)}</dd></div>
    <div><dt>Mobile</dt><dd>\${u.phone?esc(u.phone):'Not added'}</dd></div>
  </dl>
  <div class="account-area">\${icon('pin')}<div><strong>Central \${esc(ME.label)}</strong><small>Fixed demo delivery area</small></div></div>\`;
}
function accountDialog(u){
  return \`<div class="scrim" data-a="closeaccount"><section class="account-modal" role="dialog" aria-modal="true" aria-label="\${accountPages[UI.accountView]}">
    <header class="account-header"><span class="account-avatar">\${initials(u)}</span>
      <div><span class="eyebrow">MY ACCOUNT</span><h2>\${esc(u.name)}</h2></div>
      <button class="icon-button" data-a="closeaccount" aria-label="Close account">\${icon('close')}</button>
    </header>
    <div class="account-tabs" role="group" aria-label="Account sections">
      \${Object.entries(accountPages).map(([key,label])=>\`<button data-a="account" data-x="\${key}" aria-pressed="\${key===UI.accountView}">\${label}</button>\`).join('')}
    </div>
    <div class="account-content">\${accountContent(u)}</div>
  </section></div>\`;
}

/* ---- Partner dashboards ---- */
const nodePartnerApi=window.urbanBackend==='node'||!document.querySelector('.legacy-app');
const workspace={tab:'',query:'',busy:false,filter:'all'};
const statusName=status=>STEPS.find(([key])=>key===status)?.[1]||String(status).replaceAll('_',' ');
const statusBadge=status=>\`<span class="work-badge" data-status="\${esc(status)}">\${esc(statusName(status))}</span>\`;
const workButton=(action,id,label,primary=false)=>\`<button class="\${primary?'pri':''}" data-a="\${action}" data-x="\${esc(id)}">\${label}</button>\`;
const workOrder=(o,body='')=>\`<article class="work-card">
  <div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}<b class="work-price">\${rs(o.total)}</b></div>
  <p>\${orderLines(o)}</p>\${body}</article>\`;
function partnerDashboard(u,title,glyph,subtitle,metrics,sections,notice=''){
  const tab=sections.find(section=>section[0]===workspace.tab)||sections[0];
  return \`<header class="partner-header"><div class="wrap bar">
    <span class="logo">\${brand()}</span><span class="pill">\${title}</span>
    <button class="icon-button" data-a="theme" aria-label="Toggle colour theme">\${icon('moon')}\${icon('sun')}</button>
    <button data-a="logout">Log out</button>
  </div></header>
  <main id="main-content" class="wrap workspace" data-role="\${u.role}">
    \${u.role==='admin'?notice:\`<section class="work-hero partner-welcome">
      <div><span class="eyebrow">\${esc(ME.label)} / \${title}</span>
      <h1>Hello, \${esc(u.name.trim().split(/\\s+/)[0])}<span>.</span></h1>
      <p>\${esc(subtitle)}</p></div>\${u.role==='rider'?riderArt():\`<div class="work-emblem" aria-hidden="true">\${icon(glyph)}</div>\`}
    </section>
    \${notice}
    <div class="work-metrics">\${metrics.map(([label,value,symbol])=>\`<div>\${icon(symbol)}<span>\${label}</span><strong>\${value}</strong></div>\`).join('')}</div>\`}
    \${tab?\`<div class="work-tabs" role="group" aria-label="Dashboard sections">
      \${sections.map(section=>\`<button data-a="worktab" data-x="\${section[0]}" aria-pressed="\${section===tab}">\${section[0]} <span>\${section[1].length}</span></button>\`).join('')}
    </div>
    <section class="work-section">
      <div class="work-tools"><h2>\${tab[0]}</h2>
      \${tab[1].length?\`<label>\${icon('search')}<input type="search" id="work-search" aria-label="Search \${tab[0]}" placeholder="Search \${tab[0].toLowerCase()}" value="\${esc(workspace.query)}"></label>\`:''}
      \${u.role==='rider'?'<button class="rider-refresh" data-a="refreshjobs"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6"/></svg>Refresh</button>':''}</div>
      \${tab[3]||''}
      <div class="work-list">\${tab[1].join('')}</div>
      <div class="work-empty" \${tab[1].length?'hidden':''}>\${icon(glyph)}<p>\${tab[1].length?'No matches. Try another search.':tab[2]}</p></div>
    </section>\`:''}
  </main>\`;
}
function searchWorkspace(){
  const list=document.querySelector('.work-list');
  if(!list||!list.children.length)return;
  const query=workspace.query.trim().toLowerCase();
  for(const card of list.children){
    const matches=workspace.filter==='all'||card.dataset.group===workspace.filter;
    card.hidden=!matches||!(card.dataset.search??card.textContent).toLowerCase().includes(query);
  }
  document.querySelector('.work-empty').hidden=!!list.querySelector(':scope > :not([hidden])');
}
function storePanel(u){
  const s=store(u.storeId);
  const page=(...args)=>partnerDashboard(u,'Store partner','shop',...args);
  if(!s)return page('No shop is linked to this account.',[],[],'<p class="work-note">Contact an administrator to link your shop.</p>');
  const orders=S.orders.filter(o=>o.store===s.id);
  const active=orders.filter(o=>orderGroup(o)==='active');
  const stock=Object.keys(S.inv).filter(k=>k.startsWith(s.id+'|'));
  const notice=\`<div class="work-note">\${statusBadge(s.status)}<strong>\${s.open?'Open':'Closed'}</strong>
    \${nodePartnerApi?workButton('open',s.id,s.open?'Close shop':'Open shop'):'<span>Availability is managed by an admin.</span>'}</div>\`;
  const cards=active.map(o=>{
    const controls={
      store_pending:workButton('accept',o.id,'Accept',true)+workButton('reject',o.id,'Reject'),
      accepted:workButton('prep',o.id,'Start preparing',true),
      preparing:workButton('ready',o.id,'Mark ready for pickup',true)
    };
    const pickup=['ready_for_pickup','rider_assigned'].includes(o.status)&&o.pick!=null;
    return workOrder(o,\`<div class="work-line">\${controls[o.status]||''}\${pickup?\`<span>Pickup code</span><b class="work-code">\${esc(o.pick)}</b>\`:''}</div>\`);
  });
  const inventory=stock.map(k=>{
    const [sid,v]=k.split('|'),i=S.inv[k];
    return \`<article class="work-card">
      <div class="work-line"><span class="work-art">\${art(pidOf(v))}</span><strong>\${esc(vname(v))}</strong><b class="work-price">\${rs(i.price)}</b></div>
      <p>\${i.stock-i.res} available · \${i.res} reserved · \${i.stock} in stock</p>
      \${nodePartnerApi?\`<div class="work-line">
        <label>Price ₹ <input id="pr-\${esc(sid+v)}" type="number" min="1" value="\${i.price}"></label>\${workButton('price',k,'Save price')}
        <label>Stock <input id="st-\${esc(sid+v)}" type="number" min="\${i.res}" value="\${i.stock}"></label>\${workButton('stock',k,'Save stock')}</div>\`:''}
    </article>\`;
  });
  const free=S.products.flatMap(p=>p.v.filter(v=>!S.inv[s.id+'|'+v.id]));
  const add=nodePartnerApi?\`<div class="work-line work-note"><select id="ns-v" aria-label="Product"><option value="">Choose product</option>\${free.map(v=>\`<option value="\${esc(v.id)}">\${esc(vname(v.id))}</option>\`).join('')}</select>
    <input id="ns-p" type="number" min="1" aria-label="Price" placeholder="Price ₹"><input id="ns-s" type="number" min="0" aria-label="Stock" placeholder="Stock">\${workButton('addstock',s.id,'Add',true)}</div>\`:'<p class="work-note">Inventory is read-only on this server.</p>';
  return page(s.name,[['New orders',active.filter(o=>o.status==='store_pending').length,'bag'],['In progress',active.filter(o=>o.status!=='store_pending').length,'clock'],['Products',stock.length,'grid']],[
    ['Orders',cards,'No active orders. New orders will appear here.'],
    ['Inventory',inventory,'No products listed.',add],
    ['History',orders.filter(o=>orderGroup(o)!=='active').map(o=>workOrder(o)),'No past orders yet.']
  ],notice);
}
function riderArt(){
  return \`<svg class="rider-art" viewBox="0 0 340 176" aria-hidden="true">
    <circle cx="196" cy="107" r="99" fill="#ffffff0c"/>
    <path d="M0 152h340M12 125h23V76h34v49h18V50h39v75h97V63h35v62h11V94h42v31h25" fill="none" stroke="#98b89f" stroke-width="2" opacity=".36"/>
    <path d="M54 88h40m-58 13h42m-14 14h40" stroke="#c5e3b4" stroke-width="3" stroke-linecap="round"/>
    <g class="scooter">
      <g fill="#1b2522" stroke="#fff3dd" stroke-width="7"><circle cx="128" cy="132" r="20"/><circle cx="245" cy="132" r="20"/></g>
      <path d="M97 127q1-37 36-37h47v23h25l17-49h10l19 42q-24-4-33 25H98Z" fill="#ff895b"/>
      <path d="M121 90h59m54-24-9-19h-17m33 77-12-32" stroke="#19251f" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M220 48h19v17h-17Z" fill="#fff3dd"/>
      <rect x="92" y="43" width="61" height="46" rx="8" fill="#c5e3b4"/>
      <path d="M112 57v10a10 10 0 0 0 20 0V57" stroke="#243c32" stroke-width="6" fill="none"/>
      <circle cx="195" cy="30" r="14" fill="#f6b589"/>
      <path d="M177 34a18 18 0 0 1 34-12h-17l-5 13Z" fill="#ff895b"/>
      <path d="M164 78h30l-2 30h13" stroke="#829abf" stroke-width="13" stroke-linejoin="round" fill="none"/>
      <path d="M153 76q1-32 29-38l15 9-16 30Z" fill="#fff3dd"/>
      <path d="M182 48l12 14 20-11" fill="none" stroke="#f6b589" stroke-width="8" stroke-linecap="round"/>
    </g>
  </svg>\`;
}
function riderCard(o){
  const pickup=o.status==='rider_assigned',delivery=o.status==='out_for_delivery',done=o.status==='delivered';
  const shop=store(o.store),name=esc(shop?.name||'Store unavailable');
  const total=rs(o.total);
  const header=\`<div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}</div>\`;
  if(done)return \`<article class="work-card rider-history">\${header}
    <div class="work-line">\${icon('shop')}\${name}<b class="work-price">\${total}</b></div>
    <p>\${orderLines(o)}</p>\${Number.isFinite(Date.parse(o.createdAt))?\`<small>Ordered \${esc(orderDate.format(new Date(o.createdAt)))}</small>\`:''}</article>\`;
  const target=pickup?shop:ME;
  const canNavigate=target&&Number.isFinite(target.lat)&&Number.isFinite(target.lng);
  const label=pickup?'Pickup':'Delivery';
  const instructions=pickup?'Ask the store for the four-digit pickup code.':delivery?
    'Collect '+total+' in cash and ask for the delivery code.':'Start delivery when you leave the store.';
  return \`<article class="work-card rider-job" data-order="\${o.id}">
    <div class="rider-summary">\${header}<div class="rider-cash"><small>Cash due</small><b>\${total}</b></div></div>
    <div class="rider-stops">
      <div class="\${pickup?'next-stop':'past-stop'}"><span>\${icon(pickup?'shop':'check')}</span>
        <div><small>\${pickup?'Pick up from':'Picked up from'}</small><strong>\${name}</strong></div></div>
      <div class="\${pickup?'':'next-stop'}"><span>\${icon('pin')}</span>
        <div><small>Drop-off · Demo location</small><strong>Central \${esc(ME.label)}</strong></div></div>
    </div>
    \${canNavigate?\`<a class="rider-directions" target="_blank" rel="noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=\${target.lat},\${target.lng}">\${icon('pin')} Directions to \${pickup?'store':'demo drop-off'} \${icon('arrow')}</a>\`:''}
    <div class="rider-package">\${icon('bag')}<span>\${orderLines(o)}</span></div>
    <div class="rider-task">
      <p id="hint-\${o.id}">\${instructions}</p>
      \${pickup||delivery?\`<div class="work-line work-verify"><input id="otp-\${o.id}" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\${label} code" aria-label="\${label} code" aria-describedby="hint-\${o.id}">
        \${workButton(pickup?'pickup':'deliver',o.id,pickup?'Confirm pickup':'Complete delivery',true)}</div>\`:
        workButton('start',o.id,'Start delivery',true)}
    </div>
  </article>\`;
}
function waitingPickupCard(o){
  return \`<article class="work-card rider-waiting">
    <div class="work-line"><strong>Order #\${esc(o.id)}</strong>\${statusBadge(o.status)}</div>
    <div class="work-line">\${icon('shop')}<strong>\${esc(store(o.store)?.name||'Local store')}</strong></div>
    <p>Awaiting assignment. Pickup controls will appear here if an admin assigns this order to you.</p>
  </article>\`;
}
function riderPanel(u){
  const page=(...args)=>partnerDashboard(u,'Rider','truck',...args);
  if(u.status!=='approved')return page('Your delivery workspace',[],[],\`<p class="work-note">\${statusBadge(u.status)} Deliveries are available only to approved riders.</p>\`);
  const assigned=S.orders.filter(o=>o.rider===u.email);
  const waiting=S.orders.filter(o=>o.status==='ready_for_pickup'&&!o.rider);
  const priority=['out_for_delivery','picked_up','rider_assigned'];
  const active=assigned.filter(o=>priority.includes(o.status)).sort((a,b)=>priority.indexOf(a.status)-priority.indexOf(b.status));
  const done=assigned.filter(o=>o.status==='delivered');
  const pickups=active.filter(o=>o.status==='rider_assigned').length;
  const summary=active.length?active.length+' active '+(active.length===1?'delivery':'deliveries')+' in '+ME.label:
    waiting.length?waiting.length+' '+(waiting.length===1?'order':'orders')+' awaiting assignment.':'Your delivery queue is clear.';
  return page(summary,[
    ['Pickups',pickups,'shop'],['In transit',active.length-pickups,'truck'],['Delivered',done.length,'check']
  ],[['Deliveries',[...active.map(riderCard),...waiting.map(waitingPickupCard)],'No deliveries assigned right now. New assignments will appear here automatically.'],
    ['Completed',done.map(riderCard),'Completed deliveries will appear here.']]);
}
function adminOverview(u,counts,approvals){
  const total=S.orders.length;
  const active=total-counts.delivered-counts.cancelled;
  const percent=count=>total?100*count/total:0;
  const delivered=S.orders.filter(o=>o.status==='delivered');
  const sum=key=>{
    const value=delivered.reduce((n,o)=>n+Number(o[key]||0),0);
    return '₹'+value.toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2});
  };
  const jump=(section,filter,symbol,label,count)=>\`<button data-a="adminjump" data-x="\${section}" data-filter="\${filter}">
    \${icon(symbol)}<span>\${label}</span><b>\${count}</b>\${icon('arrow')}</button>\`;
  return \`<section class="admin-head partner-welcome">
    <div><span class="eyebrow">\${esc(ME.label)} / ADMIN</span><h1>Operations overview</h1></div>
    <span class="admin-identity">\${icon('person')}\${esc(u.name)}</span>
  </section>
  <div class="admin-overview">
    <section class="admin-sales">
      <span>Delivered sales</span><strong>\${sum('total')}</strong>
      <div>Commission <b>\${sum('comm')}</b></div>
    </section>
    <section class="admin-mix" aria-label="Order breakdown">
      <div class="admin-ring" style="--delivered:\${percent(counts.delivered)}%;--ongoing:\${percent(counts.delivered+active)}%">
        <div><b>\${total}</b>Orders</div>
      </div>
      <dl><div><dt>Active</dt><dd>\${active}</dd></div><div><dt>Delivered</dt><dd>\${counts.delivered}</dd></div><div><dt>Cancelled</dt><dd>\${counts.cancelled}</dd></div></dl>
    </section>
    <div class="admin-jumps">
      \${jump('Orders','ready','truck','Awaiting rider',counts.ready)}
      \${jump('Approvals','all','clock','Pending approvals',approvals)}
    </div>
  </div>\`;
}
function adminPanel(u){
  const riders=S.users.filter(x=>x.role==='rider');
  const owned=new Set(S.users.filter(x=>x.role==='store'&&x.storeId).map(x=>x.storeId));
  const workload=new Map();
  for(const o of S.orders){
    if(o.rider&&orderGroup(o)==='active')workload.set(o.rider,(workload.get(o.rider)||0)+1);
  }
  const load=r=>workload.get(r.email)||0;
  const approved=riders.filter(r=>r.status==='approved').sort((a,b)=>load(a)-load(b));
  const counts={ready:0,active:0,delivered:0,cancelled:0};
  const groups={ready:'Ready',active:'Ongoing',delivered:'Delivered',cancelled:'Cancelled'};
  const group=o=>o.status==='ready_for_pickup'&&!o.rider?'ready':orderGroup(o);
  const sorted=[...S.orders].sort((a,b)=>Number(group(b)==='ready')-Number(group(a)==='ready'));
  const orders=sorted.map(o=>{
    const key=group(o);
    counts[key]++;
    const shop=store(o.store)?.name||'Store unavailable';
    const rider=riders.find(r=>r.email===o.rider)?.name||o.rider;
    const lines=orderLines(o);
    const date=Number.isFinite(Date.parse(o.createdAt))?orderDate.format(new Date(o.createdAt)):'';
    const search=esc('#'+o.id+' '+shop+' '+(rider||'')+' '+statusName(o.status)+' '+date);
    return \`<article class="work-card admin-order" data-group="\${key}" data-search="\${search} \${lines}">
      <div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}<b class="work-price">\${rs(o.total)}</b></div>
      \${date?\`<small>\${date}</small>\`:''}
      <div class="admin-source">\${icon('shop')}\${esc(shop)}</div>
      <p>\${lines}</p>
      \${rider?\`<div class="admin-source">\${icon('truck')}\${esc(rider)}</div>\`:''}
      \${key==='ready'?\`<div class="admin-assign">
        \${approved.length?\`<label>Assign an approved rider<select id="rd-\${o.id}" aria-label="Rider"><option value="">Choose rider</option>
        \${approved.map(r=>\`<option value="\${esc(r.email)}">\${esc(r.name)} · \${load(r)} active\${r.vehicle?' · '+esc(r.vehicle):''}</option>\`).join('')}</select></label>
        \${workButton('assign',o.id,'Assign rider',true)}\`:
        \`<span>No approved riders yet.</span>\${workButton('adminjump','Riders','Review riders')}\`}
      </div>\`:''}
    </article>\`;
  });
  const filters=\`<div class="admin-filters" role="group" aria-label="Filter orders">
    \${Object.entries({all:'All',...groups}).map(([key,label])=>\`<button data-a="adminfilter" data-x="\${key}" aria-pressed="\${workspace.filter===key}">\${label} <span>\${key==='all'?orders.length:counts[key]}</span></button>\`).join('')}
  </div>\`;
  const approvals=[];
  const shops=S.stores.map(s=>{
    const card=\`<article class="work-card admin-partner"><div class="work-line">\${icon('shop')}<strong>\${esc(s.name)}</strong>\${statusBadge(s.status)}</div>
      <p>\${hav(s.lat,s.lng,ME.lat,ME.lng).toFixed(1)} km · Reliability \${Number(s.rel).toFixed(2)} · \${s.prep} min prep</p>
      <div class="work-line">\${s.status==='approved'?\`<b>\${s.open?'Open':'Closed'}</b>\${workButton('open',s.id,s.open?'Close shop':'Open shop')}\${workButton('suspend',s.id,'Suspend')}\`:owned.has(s.id)?workButton('approve',s.id,s.status==='suspended'?'Reactivate store':'Approve store',true):'Waiting for owner signup'}</div></article>\`;
    if(s.status==='pending'&&owned.has(s.id))approvals.push(card);
    return card;
  });
  const people=riders.map(r=>{
    const card=\`<article class="work-card admin-partner"><div class="work-line">\${icon('truck')}<strong>\${esc(r.name)}</strong>\${statusBadge(r.status)}</div>
      <p>\${esc(r.vehicle||'No vehicle listed')} · \${esc(r.email)}</p>
      \${r.status==='approved'?\`<b>\${load(r)} active deliveries</b>\`:workButton('approverider',r.email,'Approve rider',true)}</article>\`;
    if(r.status==='pending')approvals.push(card);
    return card;
  });
  const events=(S.audit||[]).map(e=>\`<details class="work-card"><summary>\${esc(e.actor_name||e.actor_email||'System')} · \${esc(e.action)}</summary>
    <p>\${esc(e.entity_type)} #\${esc(e.entity_id)} · \${esc(e.actor_role||'system')} · \${new Date(e.created_at).toLocaleString()}</p>
    <pre>\${esc(JSON.stringify({before:e.before_state,after:e.after_state,details:e.details},null,2))}</pre></details>\`);
  return partnerDashboard(u,'Admin','grid','',[],[
    ['Orders',orders,'No orders yet.',filters],['Approvals',approvals,'No store or rider applications awaiting approval.'],
    ['Stores',shops,'No stores yet.'],['Riders',people,'No riders yet.'],['Activity',events,'No activity recorded yet.']
  ],adminOverview(u,counts,approvals.length));
}

/* ---- render ---- */
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function motion(node,frames,duration=240){
  if(!node?.animate||reducedMotion.matches)return;
  return node.animate(frames,{duration,easing:'cubic-bezier(.22,.75,.25,1)'});
}
let resizeAnimation;
function updateAuth(mode,role){
  const modal=document.querySelector('.auth-modal');
  const form=modal.querySelector('form');
  const tabs=form.querySelector('.auth-tabs');
  const switching=mode!==UI.mode;
  if(!switching&&role===UI.su)return;
  const height=modal.getBoundingClientRect().height;
  resizeAnimation?.cancel();
  const preserved=captureForm('authform');
  const email=val(UI.mode==='login'?'lg-email':'su-email');
  UI.demoOpen=form.querySelector('details').open;
  if(switching)A.mode(mode);
  else {UI.su=role;UI.err='';UI.authErrors={}}
  const template=document.createElement('template');
  template.innerHTML=loginModal();
  const next=template.content.querySelector('form');
  modal.setAttribute('aria-label',next.closest('.auth-modal').getAttribute('aria-label'));
  form.querySelector('.auth-heading').replaceWith(next.querySelector('.auth-heading'));
  while(tabs.nextSibling)tabs.nextSibling.remove();
  const nextTabs=next.querySelector('.auth-tabs');
  while(nextTabs.nextSibling)form.append(nextTabs.nextSibling);
  for(const button of tabs.querySelectorAll('button')){
    const active=button.dataset.x===mode;
    button.classList.toggle('on',active);
    button.setAttribute('aria-pressed',String(active));
  }
  restoreForm(preserved);
  form.querySelector('[type=email]').value=email;
  if(switching)form.scrollTop=0;
  const target=modal.offsetHeight;
  resizeAnimation=motion(modal,[{height:height+'px'},{height:target+'px'}],300);
  const direction=mode==='signup'?1:-1;
  const selector=switching?'.auth-heading>div,.auth-tabs~*:not(.demo-credentials)':'.auth-field:last-of-type,.partner-notice';
  for(const field of form.querySelectorAll(selector)){
    motion(field,[{opacity:0,translate:switching?direction*14+'px 0':'0 6px'},{opacity:1,translate:'0 0'}]);
  }
  form.querySelector(switching?'.auth-tabs .on':'.role-option input:checked')?.focus({preventScroll:true});
}
function updateOrderEffects(page,previous,oldTab,focused){
  if(!page)return;
  const changed=page.dataset.filter!==previous?.dataset.filter;
  const marker=page.querySelector('.order-tabs i');
  if(changed&&marker&&oldTab){
    const rect=marker.getBoundingClientRect();
    motion(marker,[{transform:'translateX('+(oldTab.left-rect.left)+'px) scaleX('+oldTab.width/rect.width+')'},{transform:'none'}],300);
  }
  if(changed&&!reducedMotion.matches){
    page.querySelectorAll('.order-card,.order-empty').forEach((card,i)=>{
      card.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],
        {duration:320,delay:Math.min(i,4)*45,fill:'backwards',easing:'cubic-bezier(.2,.75,.25,1)'});
    });
  }
  if(!changed){
    const prior=new Map([...previous.querySelectorAll('.order-card')].map(card=>[card.getAttribute('aria-labelledby'),card]));
    for(const card of page.querySelectorAll('.order-card')){
      const old=prior.get(card.getAttribute('aria-labelledby'));
      if(old?.dataset.status!==card.dataset.status){
        motion(card.querySelector('.order-symbol'),[{scale:.75},{scale:1.12},{scale:1}],420);
        motion(card.querySelector('.order-track .current'),[{opacity:.25},{opacity:1}],400);
      }
      const confirm=card.querySelector('.order-confirm');
      if(confirm&&old?.querySelector('.order-confirm:not([hidden])')){
        confirm.hidden=false;
        card.querySelector('[data-a=askcancel]').hidden=true;
        if(old.contains(focused))confirm.querySelector('button').focus({preventScroll:true});
      }
    }
  }
}
let dialogReturnAction='openlogin';
function render(){
  const previousWorkspace=document.querySelector('.workspace');
  const drafts=previousWorkspace?Array.from(previousWorkspace.querySelectorAll('.work-list input,.work-list select,.work-note input,.work-note select'))
    .filter(el=>el.value!==el.defaultValue&&el.id)
    .map(el=>[el.id,el.value,el.closest('.work-card')?.querySelector('.work-badge')?.dataset.status]):[];
  const previousTab=previousWorkspace?.querySelector('[aria-pressed=true]')?.dataset.x;
  if(!previousWorkspace){workspace.tab='';workspace.query='';workspace.filter='all'}
  const oldBag=document.querySelector('.bag-panel');
  const scroll=oldBag?.querySelector('.bag-scroll').scrollTop;
  const active=oldBag?.contains(document.activeElement)?document.activeElement.dataset:null;
  const hadDialog=!!document.querySelector('#overlay [role="dialog"]');
  if(!hadDialog)dialogReturnAction=document.activeElement?.closest('[data-a]')?.dataset.a||'openlogin';
  const u=me(),app=document.getElementById('app'),ov=document.getElementById('overlay');
  const keep=document.activeElement&&document.activeElement.id==='q'?document.activeElement.selectionStart:null;
  const previousCount=app.querySelector('.cart-button b')?.textContent;
  const firstLoad=!app.firstElementChild;
  const previousOrders=app.querySelector('.order-page');
  const oldTab=previousOrders?.querySelector('.order-tabs i')?.getBoundingClientRect();
  const focused=document.activeElement;
  app.innerHTML=!u||u.role==='customer'?shop(u):({store:storePanel,rider:riderPanel,admin:adminPanel}[u.role])(u);
  updateOrderEffects(app.querySelector('.order-page'),previousOrders,oldTab,focused);
  const dashboard=app.querySelector('.workspace');
  if(dashboard){
    if(!previousWorkspace&&dashboard.dataset.role==='admin'){
      motion(dashboard.querySelector('.admin-overview'),[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],360);
      motion(dashboard.querySelector('.admin-ring'),[{scale:.8,opacity:.4},{scale:1,opacity:1}],480);
    }
    for(const [id,value,status] of drafts){
      const field=document.getElementById(id);
      if(field&&field.closest('.work-card')?.querySelector('.work-badge')?.dataset.status===status)field.value=value;
    }
    searchWorkspace();
    const tab=dashboard.querySelector('[aria-pressed=true]');
    if(!previousWorkspace)motion(dashboard.querySelector('.work-hero'),[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],320);
    if(previousTab!==tab?.dataset.x){
      if(previousWorkspace)tab?.focus({preventScroll:true});
      motion(dashboard.querySelector('.work-section'),[{opacity:.2,translate:'0 9px'},{opacity:1,translate:'0 0'}],280);
    }
  }
  ov.innerHTML=(UI.drawer&&(!u||u.role==='customer')?drawer(u):'')+(UI.modal&&!u?loginModal():'')+(UI.accountView&&u&&u.role==='customer'?accountDialog(u):'');
  const dialog=ov.querySelector('[role="dialog"]');
  if(dialog?.matches('.account-modal')){
    dialogReturnAction='profilemenu';
    if(!hadDialog)motion(dialog,[{opacity:0,translate:'0 16px',scale:.97},{opacity:1,translate:'0 0',scale:1}],300);
  }
  const bag=ov.querySelector('.bag-panel');
  if(bag){
    if(!oldBag)motion(bag,[{translate:'100% 0'},{translate:'0 0'}],270);
    const sameStep=oldBag?.querySelector('h2').textContent===bag.querySelector('h2').textContent;
    if(oldBag&&!sameStep)motion(bag.querySelector('.bag-scroll'),[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);
    if(sameStep)bag.querySelector('.bag-scroll').scrollTop=scroll;
    const next=active&&Array.from(bag.querySelectorAll('button:enabled')).find(({dataset:d})=>
      d.a===active.a&&d.x===active.x&&d.y===active.y);
    (next||bag.querySelector('button')).focus({preventScroll:true});
  }
  if(firstLoad)motion(app.querySelector('.quick-hero'),[{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],360);
  const count=app.querySelector('.cart-button b');
  if(previousCount!=null&&count&&count.textContent!==previousCount)
    motion(count,[{scale:1},{scale:1.26},{scale:1}],300);
  if(dialog&&!hadDialog){
    motion(ov.querySelector('.scrim'),[{opacity:0},{opacity:1}],180);
    motion(ov.querySelector('.auth-modal'),[{translate:'0 14px',scale:.98},{translate:'0 0',scale:1}],280);
  }
  app.inert=!!dialog;
  if(dialog&&!bag&&(!hadDialog||oldBag))requestAnimationFrame(()=>dialog.querySelector('input,button,select')?.focus());
  if(!dialog&&hadDialog)document.querySelector(\`[data-a="\${dialogReturnAction}"]\`)?.focus({preventScroll:true});
  if(keep!==null){const q=document.getElementById('q');q.focus();q.setSelectionRange(keep,keep)}
  renderedSnapshot=stateSnapshot;
}
onDocument('keydown',e=>{
  if(e.key==='Enter'&&e.target.closest('.rider-task input')){
    e.preventDefault();
    e.target.closest('.rider-task').querySelector('button').click();
    return;
  }
  if(e.target.closest('.profile-area')){
    if(!UI.profileMenu&&['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      e.target.click();
      return;
    }
    if(UI.profileMenu){
      const items=Array.from(document.querySelectorAll('.profile-menu button'));
      const index=items.indexOf(e.target);
      const keys={ArrowDown:(index+1)%items.length,ArrowUp:(index-1+items.length)%items.length,Home:0,End:items.length-1};
      if(Object.hasOwn(keys,e.key)){e.preventDefault();items[keys[e.key]].focus();return}
      if(e.key==='Tab'){
        e.preventDefault();UI.profileMenu=false;render();
        document.querySelector(e.shiftKey?'.profile-trigger':'.cart-button')?.focus();
        return;
      }
      if(e.key==='Escape'){
        UI.profileMenu=false;render();document.querySelector('.profile-trigger').focus();return;
      }
    }
  }
  if(e.key==='Escape'&&e.target.closest('.order-confirm')){
    e.target.closest('.order-confirm').querySelector('[data-a=keeporder]').click();
    return;
  }
  if(e.key==='Enter'&&e.target.id==='q'){e.preventDefault();document.getElementById('products')?.scrollIntoView({block:'start'})}
  if(e.key==='Escape'&&!UI.authBusy&&!UI.cartBusy&&(UI.modal||UI.drawer||UI.accountView||UI.profileMenu)){A.closeall();UI.accountView='';UI.profileMenu=false;render()}
  if(e.key==='Tab'){
    const dialog=document.querySelector('#overlay [role="dialog"]');
    if(!dialog)return;
    const fields=[...dialog.querySelectorAll('button,input,select,summary,a[href]')].filter(el=>!el.disabled&&el.getClientRects().length&&!el.matches('input[type=radio]:not(:checked)'));
    const first=fields[0],last=fields.at(-1);
    if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first?.focus()}
  }
});
const logoutDialog=document.getElementById('logout-dialog');
const logoutError=logoutDialog.querySelector('[role=alert]');
const logoutConfirm=logoutDialog.querySelector('.pri');
logoutDialog.oncancel=e=>{if(logoutConfirm.disabled)e.preventDefault()};
logoutDialog.onclick=async e=>{
  e.stopPropagation();
  if(logoutConfirm.disabled)return;
  if(e.target===logoutDialog||e.target.closest('button[autofocus]')){logoutDialog.close();return}
  if(!e.target.closest('.pri'))return;
  logoutError.hidden=true;
  logoutDialog.querySelectorAll('button').forEach(button=>button.disabled=true);
  logoutConfirm.textContent='Logging out…';
  try{
    await A.logout();
    logoutDialog.close();
    render();
    document.querySelector('.login-button')?.focus({preventScroll:true});
  }catch(error){
    logoutError.textContent=error.message;
    logoutError.hidden=false;
  }finally{
    logoutConfirm.textContent='Log out';
    logoutDialog.querySelectorAll('button').forEach(button=>button.disabled=false);
  }
};
onDocument('click',async e=>{
  if(UI.cartBusy)return;
  const summary=e.target.closest('.demo-credentials summary');
  if(summary){
    const form=summary.closest('form');
    // Wait for the native disclosure to expand before measuring the form.
    requestAnimationFrame(()=>{
      if(summary.isConnected&&summary.parentElement.open){
        form.scrollTo({top:form.scrollHeight,behavior:reducedMotion.matches?'instant':'smooth'});
      }
    });
    return;
  }
  const closeProfile=UI.profileMenu&&!e.target.closest('.profile-area');
  const b=e.target.closest('[data-a]');
  if(!b){if(closeProfile){UI.profileMenu=false;render()}return}
  if(b.getAttribute('type')==='submit')return;
  if(workspace.busy)return;
  if(b.dataset.a==='preview'){
    if(closeProfile)UI.profileMenu=false;
    openPreview(b.dataset.x);
    return;
  }
  if(b.dataset.a==='logout'){
    if(UI.profileMenu){
      UI.profileMenu=false;
      render();
      document.querySelector('.profile-trigger')?.focus({preventScroll:true});
    }
    logoutError.hidden=true;
    logoutDialog.showModal();
    return;
  }
  if(b.dataset.a==='adminfilter'){
    workspace.filter=b.dataset.x;
    for(const chip of b.parentElement.children)chip.setAttribute('aria-pressed',String(chip===b));
    searchWorkspace();
    motion(document.querySelector('.work-list'),[{opacity:.35,translate:'0 5px'},{opacity:1,translate:'0 0'}]);
    return;
  }
  if(b.dataset.a==='worktab'||b.dataset.a==='adminjump'){
    if(b.getAttribute('aria-pressed')==='true')return;
    workspace.tab=b.dataset.x;workspace.query='';workspace.filter=b.dataset.filter||'all';render();
    if(b.dataset.a==='adminjump'){
      const tabs=document.querySelector('.work-tabs');
      tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      tabs.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'});
    }
    return;
  }
  if(b.closest('.workspace')){
    const action=b.dataset.a,id=b.dataset.x;
    if(['pickup','deliver'].includes(action)){
      const field=document.getElementById('otp-'+id);
      const expected=action==='pickup'?ord(id)?.pick:ord(id)?.drop;
      field.setCustomValidity(!/^\\d{4}$/.test(field.value)?'Enter a four-digit code.':
        expected!=null&&String(expected)!==field.value?'Check the code and try again.':'');
      if(!field.reportValidity())return;
    }
    if(action==='assign'){
      const rider=val('rd-'+id);
      if(!rider){say('Choose a rider first.');return}
      if(ord(id)?.status!=='ready_for_pickup'||ord(id).rider||!S.users.some(r=>r.email===rider&&r.role==='rider'&&r.status==='approved')){
        render();say('Availability changed. Check the order and rider again.');return;
      }
    }
    if(['reject','suspend'].includes(action)&&!window.confirm(action==='reject'?'Reject order #'+id+'?':'Suspend this store?'))return;
    workspace.busy=true;b.disabled=true;b.setAttribute('aria-busy','true');
    try{
      await A[action](id);
      if(action==='assign')say('Rider assigned to order #'+id+'.','success');
      if(['pickup','start','deliver'].includes(action))workspace.query='';
      if(['price','stock'].includes(action)){
        const input=document.getElementById((action==='price'?'pr-':'st-')+id.replace('|',''));
        input.defaultValue=input.value;
      }
      if(action==='addstock'&&S.inv[id+'|'+val('ns-v')]){
        for(const field of b.closest('.work-note').querySelectorAll('input,select'))field.value='';
      }
      render();
      if(action==='refreshjobs'){
        const refresh=document.querySelector('.rider-refresh');
        if(refresh){
          refresh.focus({preventScroll:true});
          const original=refresh.innerHTML;
          refresh.innerHTML=icon('check')+'Updated';
          setTimeout(()=>{refresh.innerHTML=original},1600);
        }
      }
      if(['pickup','start','deliver'].includes(action)){
        const job=document.querySelector(\`.rider-job[data-order="\${id}"]\`);
        motion(job,[{opacity:.6,translate:'0 8px'},{opacity:1,translate:'0 0'}],260);
        (job?.querySelector('.rider-task button')||document.querySelector('.rider-refresh'))?.focus();
      }
    }
    catch(error){say(error.message)}
    finally{workspace.busy=false;b.disabled=false;b.removeAttribute('aria-busy')}
    return;
  }
  if(UI.authBusy&&UI.modal)return;
  if(b.dataset.a==='theme'){
    if(closeProfile){UI.profileMenu=false;render()}
    applyTheme(isDarkTheme()?'light':'dark');
    return;
  }
  if(b.dataset.a==='mode'){updateAuth(b.dataset.x,UI.su);return}
  if(b.dataset.a==='account'&&b.closest('.account-modal')){
    const page=b.dataset.x;
    if(page===UI.accountView)return;
    const panel=b.closest('.account-modal');
    const content=panel.querySelector('.account-content');
    const height=panel.offsetHeight;
    const direction=Object.keys(accountPages).indexOf(page)>Object.keys(accountPages).indexOf(UI.accountView)?1:-1;
    UI.accountView=page;
    panel.setAttribute('aria-label',accountPages[page]);
    panel.querySelectorAll('.account-tabs button').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===b)));
    content.innerHTML=accountContent(me());
    content.scrollTop=0;
    motion(panel,[{height:height+'px'},{height:panel.offsetHeight+'px'}],280);
    motion(content,[{opacity:0,translate:(direction*12)+'px 0'},{opacity:1,translate:'0 0'}],270);
    return;
  }
  if(['askcancel','keeporder'].includes(b.dataset.a)){
    const actions=b.closest('.order-actions');
    const ask=actions.querySelector('[data-a=askcancel]');
    const confirm=actions.querySelector('.order-confirm');
    ask.hidden=b===ask;
    confirm.hidden=!ask.hidden;
    motion(ask.hidden?confirm:ask,[{opacity:.2,translate:'0 5px'},{opacity:1,translate:'0 0'}]);
    (ask.hidden?confirm.querySelector('button'):ask).focus();
    return;
  }
  if(b.dataset.a==='cancel')b.disabled=true;
  if(b.dataset.a==='togglepassword'){
    UI.showPassword=!UI.showPassword;
    const input=document.getElementById(b.getAttribute('aria-controls'));
    input.type=UI.showPassword?'text':'password';b.textContent=UI.showPassword?'Hide':'Show';b.setAttribute('aria-label',(UI.showPassword?'Hide':'Show')+' password');b.setAttribute('aria-pressed',String(UI.showPassword));return;
  }
  if(b.dataset.a==='demologin'){
    const account=demoAccounts[Number(b.dataset.x)];UI.demoOpen=true;UI.err='';UI.authErrors={};
    markAuthBusy(true);
    try{const {user}=await authRequest('/api/auth/login',{email:account[1],password:account[2]});await signInUser(user)}catch(error){UI.err=error.message}
    finally{markAuthBusy(false);render();focusAuthError()}
    return;
  }
  if(b.classList.contains('scrim')&&e.target!==b)return;
  const preserved=UI.modal?captureForm('authform'):[];
  if(closeProfile)UI.profileMenu=false;
  const pending=UI.drawer&&['qty','removeitem','place'].includes(b.dataset.a);
  if(pending){
    UI.cartBusy=true;UI.cartError='';
    if(b.dataset.a!=='place')UI.review=false;
    b.closest('.bag-panel').setAttribute('aria-busy','true');
    if(b.dataset.a==='place')b.textContent='Placing order…';
  }
  try{await A[b.dataset.a](b.dataset.x,b.dataset.y)}
  catch(error){if(pending)UI.cartError=error.message;else say(error.message)}
  finally{UI.cartBusy=false}
  render();
  if(b.dataset.a==='filterorders')document.querySelector('.order-tabs [aria-pressed="true"]')?.focus({preventScroll:true});
  if(b.dataset.a==='profilemenu')document.querySelector(UI.profileMenu?'.profile-menu button':'.profile-trigger')?.focus({preventScroll:true});
  if(b.dataset.a==='clearsearch'){
    motion(document.getElementById('grid'),[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);
  }
  restoreForm(preserved);
});
onDocument('submit',async e=>{
  if(e.target.id!=='authform')return;
  e.preventDefault();const b=e.target.querySelector('[type=submit]'),preserved=captureForm('authform');
  if(!b||UI.authBusy)return;
  markAuthBusy(true);
  try{await A[b.dataset.a]()}catch(error){UI.err=error.message}
  finally{markAuthBusy(false);render();restoreForm(preserved);focusAuthError()}
});
onDocument('change',e=>{
  if(e.target.dataset.c==='sort'){
    UI.sort=e.target.value;
    const list=document.getElementById('grid');
    list.innerHTML=grid();
    motion(list,[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);
    return;
  }
  const t=e.target;if(t.dataset.c==='pick'){UI.pick[t.dataset.x]=t.value;render()}
  if(t.dataset.c==='surole')updateAuth(UI.mode,t.value);
  if(t.name==='appearance')applyTheme(t.value);
});
onDocument('input',e=>{
  if(e.target.id==='work-search'){workspace.query=e.target.value;searchWorkspace()}
  if(e.target.id.startsWith('otp-'))e.target.setCustomValidity('');
  if(e.target.id==='q'){UI.q=e.target.value;if(UI.view==='orders'){UI.view='shop';render()}else document.getElementById('grid').innerHTML=grid()}
});
S={users:[],stores:[],products:[],inv:{},orders:[],seq:1001,audit:[]};CART=ses('cart')||{};UI.modal=false;
async function refreshState(shouldRender=true){
  const result=await authRequest('/api/state');
  const previousUser=USER;
  USER=result.user?result.user.email:null;
  S=result.state;
  if(result.user&&result.user.role==='customer'){CART=S.cart||{};ses('cart',CART)}
  if(USER&&!S.users.some(u=>u.email===USER))S.users.unshift(result.user);
  if(previousUser&&!USER){UI.modal=true;UI.view='shop'}
  stateSnapshot=JSON.stringify(S);
  if(shouldRender)render();
  return {state:S,pendingRender:stateSnapshot!==renderedSnapshot};
}
refreshState().then(()=>{
  // Let visitors browse before asking them to sign in.
  render();
}).catch(()=>{
  UI.modal=true;
  UI.err='We could not reach the shop. Please try again shortly.';
  render();
});
let syncWarning=false;
const syncTimer=setInterval(async()=>{
  if(document.hidden||UI.cartBusy||workspace.busy||logoutDialog.open||preview.open)return;
  try{
    const result=await refreshState(false);
    syncWarning=false;
    const active=document.activeElement;
    if(result.pendingRender&&(!UI.accountView||!USER)&&!document.querySelector('#authform')&&(!active||!['INPUT','SELECT','TEXTAREA'].includes(active.tagName)))render();
  }catch(error){
    if(!syncWarning){say('Live sync paused: '+error.message);syncWarning=true}
  }
},4000);
window.__urbanCleanup=()=>{clearInterval(syncTimer);clearTimeout(say.t);documentListeners.forEach(([type,listener])=>document.removeEventListener(type,listener));delete window.__urbanCleanup};
<\/script>

</body></html>
`,Br=`/* Urban: a warm, neighbourhood-first storefront. */\r
:root {\r
  --bg:#faf9f6;\r
  --card:#fff;\r
  --fg:#262721;\r
  --muted:#64665e;\r
  --line:#e8e7df;\r
  --accent:#c54520;\r
  --accent-fg:#fff;\r
  --soft:#f2eee5;\r
  --ok:#4d765b;\r
  --display:'Arial',sans-serif;\r
  --body:'Segoe UI',Arial,sans-serif;\r
  --hero:#f3eee4;\r
  --mint:#e5eadf;\r
  --peach:#f8e7da;\r
  --lavender:#eae6f1;\r
  --shadow:0 16px 45px #2c30200a;\r
  --theme-sun:none;\r
  --theme-moon:block;\r
  color-scheme:light\r
}\r
:root[data-theme=dark] {\r
  --theme-sun:block;\r
  --theme-moon:none;\r
  --bg:#191c19;\r
  --card:#232722;\r
  --fg:#f3f1e9;\r
  --muted:#a9ada1;\r
  --line:#3a4037;\r
  --accent:#ff9b71;\r
  --accent-fg:#231b16;\r
  --soft:#2c332b;\r
  --ok:#a3c8a5;\r
  --hero:#2b3028;\r
  --mint:#343e31;\r
  --peach:#48352c;\r
  --lavender:#36313f;\r
  --shadow:0 16px 45px #0002;\r
  color-scheme:dark\r
}\r
@media(prefers-color-scheme:dark) {\r
  :root:not([data-theme=light]) {\r
    --theme-sun:block;\r
    --theme-moon:none;\r
    --bg:#191c19;\r
    --card:#232722;\r
    --fg:#f3f1e9;\r
    --muted:#a9ada1;\r
    --line:#3a4037;\r
    --accent:#ff9b71;\r
    --accent-fg:#231b16;\r
    --soft:#2c332b;\r
    --ok:#a3c8a5;\r
    --hero:#2b3028;\r
    --mint:#343e31;\r
    --peach:#48352c;\r
    --lavender:#36313f;\r
    --shadow:0 16px 45px #0002;\r
    color-scheme:dark\r
  }\r
}\r
html {\r
  scroll-behavior:smooth;\r
  scroll-padding-top:125px\r
}\r
body {\r
  padding:0;\r
  font-size:14px;\r
  line-height:1.55;\r
  letter-spacing:.005em\r
}\r
button,input,select {\r
  font:inherit\r
}\r
button {\r
  min-height:44px;\r
  border-radius:12px;\r
  transition:background .18s,transform .18s,border-color .18s,box-shadow .18s\r
}\r
button:hover {\r
  box-shadow:0 4px 12px #00000006\r
}\r
button:active {\r
  transform:translateY(1px)\r
}\r
button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible {\r
  outline:3px solid var(--accent);\r
  outline-offset:4px\r
}\r
button:disabled {\r
  transform:none\r
}\r
button.pri {\r
  display:inline-flex;\r
  align-items:center;\r
  justify-content:center;\r
  gap:18px;\r
  padding:13px 21px;\r
  font-weight:650\r
}\r
button.pri:hover {\r
  filter:brightness(.95);\r
  box-shadow:0 6px 18px #e65b3220\r
}\r
.icon {\r
  width:21px;\r
  height:21px;\r
  flex-shrink:0;\r
  vertical-align:middle\r
}\r
.wrap {\r
  max-width:1240px;\r
  width:calc(100% - 96px)\r
}\r
.announcement {\r
  display:flex;\r
  justify-content:space-between;\r
  align-items:center;\r
  padding:9px max(48px,calc((100% - 1240px)/2));\r
  background:#293a2c;\r
  color:#f1f3e9;\r
  font-size:11px;\r
  letter-spacing:.045em\r
}\r
.announcement span:last-child {\r
  display:flex;\r
  align-items:center;\r
  gap:8px\r
}\r
.announcement .icon {\r
  width:13px;\r
  height:13px\r
}\r
header {\r
  background:var(--bg);\r
  border-bottom:1px solid var(--line);\r
  padding:21px 0;\r
  top:0\r
}\r
.bar {\r
  gap:28px;\r
  flex-wrap:nowrap\r
}\r
.logo {\r
  display:inline-flex;\r
  align-items:center;\r
  gap:9px;\r
  letter-spacing:-2px;\r
  font:800 32px/1 var(--display);\r
  color:var(--fg);\r
  border:0;\r
  padding:0;\r
  background:none;\r
  flex-shrink:0;\r
  text-decoration:none\r
}\r
.logo:hover {\r
  box-shadow:none\r
}\r
.brand-dot {\r
  color:var(--accent)\r
}\r
.brand-mark {\r
  background:var(--accent);\r
  color:var(--accent-fg);\r
  display:grid;\r
  place-items:center;\r
  width:35px;\r
  height:38px;\r
  border-radius:10px;\r
  font-size:34px;\r
  letter-spacing:-2px;\r
  padding-bottom:7px;\r
  position:relative\r
}\r
.brand-mark>span {\r
  position:absolute;\r
  right:7px;\r
  top:9px;\r
  width:4px;\r
  height:4px;\r
  background:var(--accent-fg);\r
  border-radius:50%\r
}\r
.delivery-location {\r
  display:flex;\r
  align-items:center;\r
  gap:9px;\r
  flex-shrink:0\r
}\r
.delivery-location>.icon {\r
  color:var(--accent);\r
  width:19px\r
}\r
.delivery-location span {\r
  display:grid;\r
  gap:2px\r
}\r
.delivery-location small {\r
  font-size:8px;\r
  letter-spacing:1.1px;\r
  font-weight:650;\r
  color:var(--muted)\r
}\r
.delivery-location b {\r
  font-size:12px\r
}\r
.search {\r
  position:relative;\r
  max-width:none;\r
  min-width:100px;\r
  flex:1\r
}\r
.search>.icon {\r
  position:absolute;\r
  left:15px;\r
  top:15px;\r
  color:var(--muted);\r
  width:18px;\r
  height:18px\r
}\r
.search input {\r
  background:var(--soft);\r
  border:1px solid transparent;\r
  border-radius:12px;\r
  height:48px;\r
  padding:0 105px 0 43px;\r
  width:100%;\r
  font-size:12px\r
}\r
.search input:focus {\r
  background:var(--card);\r
  border-color:var(--line)\r
}\r
.search-hint {\r
  position:absolute;\r
  right:14px;\r
  top:16px;\r
  color:var(--muted);\r
  font-size:10px;\r
  pointer-events:none\r
}\r
.header-actions {\r
  display:flex;\r
  align-items:center;\r
  gap:13px;\r
  flex-shrink:0\r
}\r
.login-button,.orders-button {\r
  border:0;\r
  background:transparent;\r
  font-size:12px;\r
  font-weight:650;\r
  padding:10px 4px;\r
  white-space:nowrap\r
}\r
.icon-button {\r
  width:40px;\r
  height:40px;\r
  display:grid;\r
  place-items:center;\r
  padding:8px;\r
  border:0;\r
  background:transparent\r
}\r
.theme-toggle {\r
  color:var(--muted)\r
}\r
header [data-a=theme] svg:first-child { display:var(--theme-moon); }\r
header [data-a=theme] svg:last-child { display:var(--theme-sun); }\r
.orders-button .icon { display:none; }\r
header [data-a=theme],.header-actions .orders-button,.header-actions .login-button {\r
  border-radius:12px;\r
}\r
@media (hover:hover) {\r
  header [data-a=theme]:hover,.header-actions :is(.orders-button,.login-button):hover {\r
    background:var(--soft);\r
    color:var(--accent);\r
  }\r
}\r
@media (prefers-reduced-motion: no-preference) {\r
  ::view-transition-group(root),\r
  ::view-transition-old(root),\r
  ::view-transition-new(root) {\r
    animation-duration: 340ms;\r
    animation-timing-function: ease-in-out;\r
    pointer-events: none;\r
  }\r
  ::view-transition { pointer-events: none; }\r
  .theme-changing,\r
  .theme-changing body,\r
  .theme-changing .legacy-app * {\r
    transition-property: background-color, color, border-color, box-shadow;\r
    transition-duration: 340ms;\r
    transition-timing-function: ease-in-out;\r
  }\r
}\r
.cart-button {\r
  background:var(--fg);\r
  color:var(--bg);\r
  display:flex;\r
  align-items:center;\r
  gap:10px;\r
  border:0;\r
  padding:12px 15px;\r
  font-size:12px;\r
  font-weight:600\r
}\r
.cart-button .icon {\r
  width:18px\r
}\r
.cart-button b {\r
  background:var(--bg);\r
  color:var(--fg);\r
  width:21px;\r
  height:21px;\r
  display:grid;\r
  place-items:center;\r
  border-radius:6px;\r
  font-size:10px\r
}\r
.storefront {\r
  padding-top:30px\r
}\r
.hero {\r
  position:relative;\r
  isolation:isolate;\r
  overflow:hidden;\r
  display:grid;\r
  grid-template-columns:1.1fr 1fr;\r
  gap:0;\r
  background:var(--hero);\r
  border:0;\r
  border-radius:24px;\r
  margin:0;\r
  padding:0;\r
  min-height:475px\r
}\r
.hero-copy {\r
  padding:50px 0 48px 52px;\r
  position:relative;\r
  z-index:2\r
}\r
.eyebrow {\r
  font-size:9px;\r
  letter-spacing:1.6px;\r
  font-weight:700;\r
  color:var(--muted);\r
  display:flex;\r
  align-items:center;\r
  gap:8px\r
}\r
.live-dot {\r
  width:6px;\r
  height:6px;\r
  display:inline-block;\r
  background:var(--accent);\r
  border-radius:50%;\r
  box-shadow:0 0 0 4px #e65b3210\r
}\r
.hero h1 {\r
  font-size:clamp(35px,4vw,57px);\r
  line-height:1.07;\r
  letter-spacing:-2.7px;\r
  margin:25px 0 19px;\r
  max-width:none;\r
  font-weight:750\r
}\r
.hero h1 em {\r
  font-style:normal;\r
  color:var(--accent)\r
}\r
.hero-copy>p {\r
  max-width:320px;\r
  color:var(--muted);\r
  font-size:13px;\r
  line-height:1.8;\r
  margin:0 0 25px\r
}\r
.hero-cta {\r
  font-size:12px;\r
  min-height:48px;\r
  border-radius:10px!important\r
}\r
.hero-cta .icon {\r
  width:18px\r
}\r
.hero-proof {\r
  display:flex;\r
  align-items:center;\r
  gap:7px;\r
  font-size:10px;\r
  color:var(--muted);\r
  margin-top:20px\r
}\r
.hero-proof .icon {\r
  width:14px;\r
  height:14px\r
}\r
.hero-scene {\r
  position:relative;\r
  align-self:stretch;\r
  min-height:475px\r
}\r
.orbit {\r
  position:absolute;\r
  width:365px;\r
  height:365px;\r
  border:1px solid #989e7d30;\r
  border-radius:50%;\r
  top:60px;\r
  left:35px\r
}\r
.orbit-two {\r
  width:430px;\r
  height:430px;\r
  top:27px;\r
  left:3px\r
}\r
.scene-label {\r
  position:absolute;\r
  right:38px;\r
  top:40px;\r
  transform:rotate(7deg);\r
  font-size:10px;\r
  letter-spacing:2px;\r
  font-weight:700;\r
  color:var(--ok);\r
  text-align:center;\r
  line-height:1.6\r
}\r
.scene-spark {\r
  position:absolute;\r
  color:var(--accent);\r
  font-size:50px;\r
  font-weight:400\r
}\r
.spark-one {\r
  left:20px;\r
  top:32px;\r
  transform:rotate(12deg)\r
}\r
.spark-two {\r
  right:29px;\r
  bottom:84px;\r
  font-size:32px\r
}\r
.floating-product {\r
  position:absolute;\r
  background:#e5e9df;\r
  color:#29352d;\r
  padding:18px 16px 13px;\r
  box-shadow:0 18px 30px #2c30201a;\r
  border-radius:13px\r
}\r
.fashion-float {\r
  width:217px;\r
  left:12px;\r
  top:98px;\r
  transform:rotate(-12deg);\r
  z-index:2\r
}\r
.fashion-float>span {\r
  font-size:8px;\r
  letter-spacing:1.3px;\r
  font-weight:650\r
}\r
.fashion-float>svg {\r
  width:100%;\r
  height:170px;\r
  filter:drop-shadow(0 14px 7px #29436620)\r
}\r
.fashion-float>div {\r
  display:flex;\r
  justify-content:space-between;\r
  font-size:10px;\r
  font-weight:600;\r
  padding-top:10px;\r
  border-top:1px solid #29352d20\r
}\r
.fashion-float b {\r
  font-size:17px;\r
  line-height:1\r
}\r
.grocery-bag {\r
  position:absolute;\r
  right:38px;\r
  top:130px;\r
  width:220px;\r
  height:245px;\r
  transform:rotate(8deg);\r
  z-index:3\r
}\r
.bag-handle {\r
  position:absolute;\r
  width:100px;\r
  height:135px;\r
  border:12px solid #b8814c;\r
  border-radius:70px 70px 0 0;\r
  top:5px;\r
  left:61px;\r
  z-index:0\r
}\r
.bag-products {\r
  display:flex;\r
  position:absolute;\r
  top:-29px;\r
  width:100%;\r
  height:180px;\r
  z-index:1\r
}\r
.bag-products>div:first-child {\r
  width:55%;\r
  transform:rotate(-13deg) translateY(-4px)\r
}\r
.bag-products>div:last-child {\r
  width:70%;\r
  margin-left:-22px;\r
  transform:rotate(7deg)\r
}\r
.bag-products svg {\r
  height:100%;\r
  width:100%;\r
  filter:drop-shadow(0 4px 3px #53340d15)\r
}\r
.bag-front {\r
  position:absolute;\r
  inset:90px 0 0;\r
  background:#d4aa77;\r
  clip-path:polygon(3% 0,97% 0,100% 100%,0 100%);\r
  border-radius:0 0 7px 7px;\r
  display:flex;\r
  flex-direction:column;\r
  align-items:center;\r
  justify-content:center;\r
  box-shadow:inset -14px 0 #b68a5460;\r
  color:#433824\r
}\r
.bag-front>span:first-child {\r
  font-size:42px;\r
  letter-spacing:-3px;\r
  font-weight:750;\r
  line-height:1.1\r
}\r
.bag-front small {\r
  font-size:7px;\r
  letter-spacing:1.7px;\r
  margin-top:4px\r
}\r
.bag-smile {\r
  font-size:43px;\r
  height:27px;\r
  line-height:.6;\r
  margin-top:13px\r
}\r
.delivery-badge {\r
  position:absolute;\r
  display:flex;\r
  gap:11px;\r
  align-items:center;\r
  background:var(--card);\r
  box-shadow:0 10px 35px #252d1910;\r
  border:1px solid var(--line);\r
  border-radius:13px;\r
  padding:14px 16px;\r
  bottom:34px;\r
  left:55px;\r
  z-index:4;\r
  transform:rotate(-3deg)\r
}\r
.delivery-badge>span {\r
  display:grid;\r
  place-items:center;\r
  width:35px;\r
  height:35px;\r
  background:var(--mint);\r
  color:var(--ok);\r
  border-radius:10px\r
}\r
.delivery-badge div {\r
  display:grid;\r
  gap:3px\r
}\r
.delivery-badge b {\r
  font-size:10px\r
}\r
.delivery-badge small {\r
  font-size:9px;\r
  color:var(--muted)\r
}\r
.delivery-badge>.icon {\r
  margin-left:16px;\r
  width:17px;\r
  color:var(--ok)\r
}\r
.benefit-strip {\r
  display:flex;\r
  justify-content:center;\r
  gap:65px;\r
  border-bottom:1px solid var(--line);\r
  padding:23px 10px;\r
  color:var(--muted);\r
  font-size:11px\r
}\r
.benefit-strip>div {\r
  display:flex;\r
  align-items:center;\r
  gap:10px\r
}\r
.benefit-strip .icon {\r
  width:17px;\r
  height:17px;\r
  color:var(--ok)\r
}\r
.benefit-strip b {\r
  font-weight:600;\r
  color:var(--fg)\r
}\r
.section-heading {\r
  display:flex;\r
  justify-content:space-between;\r
  gap:20px;\r
  align-items:end;\r
  margin-bottom:21px\r
}\r
.section-heading .eyebrow {\r
  font-size:8px;\r
  margin-bottom:8px\r
}\r
.section-heading h2 {\r
  font-size:27px;\r
  line-height:1.2;\r
  letter-spacing:-1px;\r
  margin:0\r
}\r
.section-aside {\r
  font-size:11px;\r
  color:var(--muted)\r
}\r
.category-section {\r
  padding:38px 0 32px\r
}\r
.cats {\r
  grid-template-columns:repeat(3,minmax(0,1fr));\r
  gap:16px;\r
  margin:0\r
}\r
.cat {\r
  position:relative;\r
  display:flex;\r
  align-items:center;\r
  text-align:left;\r
  border:1px solid transparent;\r
  border-radius:16px;\r
  padding:24px;\r
  gap:0;\r
  overflow:hidden;\r
  min-height:144px\r
}\r
.cat:hover {\r
  transform:translateY(-3px);\r
  box-shadow:var(--shadow)\r
}\r
.cat-0 {\r
  background:var(--mint)\r
}\r
.cat-1 {\r
  background:var(--peach)\r
}\r
.cat-2 {\r
  background:var(--lavender)\r
}\r
.cat.sel {\r
  outline:0;\r
  border:1px solid var(--fg)\r
}\r
.category-copy {\r
  display:grid;\r
  gap:5px;\r
  position:relative;\r
  z-index:2\r
}\r
.category-copy>b {\r
  font-size:17px;\r
  letter-spacing:-.5px\r
}\r
.category-copy small {\r
  font-size:10px;\r
  color:var(--muted)\r
}\r
.category-link {\r
  display:flex;\r
  gap:8px;\r
  align-items:center;\r
  font-size:9px;\r
  font-weight:650;\r
  margin-top:14px\r
}\r
.category-link .icon {\r
  width:13px;\r
  height:13px\r
}\r
.cat .tile {\r
  width:120px;\r
  height:105px;\r
  position:absolute;\r
  right:-9px;\r
  top:22px;\r
  background:none;\r
  transform:rotate(10deg);\r
  opacity:.9\r
}\r
.cat-0 .tile {\r
  display:grid;\r
  place-items:center;\r
  right:10px\r
}\r
.cat-0 .tile .icon {\r
  width:57px;\r
  height:57px;\r
  color:#6b7f5b;\r
  stroke-width:1.1\r
}\r
.products-section {\r
  padding:12px 0 42px;\r
  scroll-margin-top:128px\r
}\r
.product-grid {\r
  grid-template-columns:repeat(4,minmax(0,1fr));\r
  gap:20px\r
}\r
.product-card {\r
  border-radius:17px;\r
  padding:7px;\r
  gap:0;\r
  transition:transform .2s,box-shadow .2s;\r
  overflow:hidden;\r
}\r
.product-card:hover {\r
  transform:translateY(-5px);\r
  box-shadow:var(--shadow)\r
}\r
.shot {\r
  position:relative;\r
  border-radius:12px;\r
  aspect-ratio:1.2;\r
  background:var(--soft)\r
}\r
.shot-shirt {\r
  background:var(--mint)\r
}\r
.shot-trouser {\r
  background:var(--lavender)\r
}\r
.shot-oil {\r
  background:var(--peach)\r
}\r
.shot-rice {\r
  background:var(--hero)\r
}\r
.shot>svg {\r
  padding:25px 14px 12px;\r
  transition:transform .3s;\r
  filter:drop-shadow(0 12px 8px #35362812)\r
}\r
.product-card:hover .shot>svg {\r
  transform:scale(1.06) rotate(-2deg)\r
}\r
.product-tag {\r
  position:absolute;\r
  left:11px;\r
  top:11px;\r
  z-index:1;\r
  background:var(--card);\r
  padding:4px 8px;\r
  border-radius:5px;\r
  font-size:7px;\r
  letter-spacing:.3px;\r
  font-weight:550\r
}\r
.product-info {\r
  padding:17px 10px 10px;\r
  display:flex;\r
  flex:1;\r
  flex-direction:column\r
}\r
.product-brand {\r
  text-transform:uppercase;\r
  letter-spacing:1.3px;\r
  color:var(--muted);\r
  font-size:8px\r
}\r
.product-info h3 {\r
  font-size:14px;\r
  letter-spacing:-.3px;\r
  margin-top:6px;\r
  line-height:1.35\r
}\r
.product-description {\r
  font-size:10px;\r
  color:var(--muted);\r
  margin:6px 0 14px;\r
  line-height:1.5\r
}\r
.variant-row {\r
  display:flex;\r
  align-items:center;\r
  justify-content:space-between;\r
  gap:7px;\r
  margin-top:auto\r
}\r
.variant-row select {\r
  font-size:10px;\r
  border-radius:6px;\r
  min-height:28px;\r
  padding:3px 6px;\r
  max-width:65%;\r
  background:var(--bg)\r
}\r
.variant-label {\r
  font-size:10px;\r
  color:var(--muted);\r
  line-height:28px\r
}\r
.stock-note {\r
  font-size:8px;\r
  color:var(--ok);\r
  white-space:nowrap\r
}\r
.stock-note:before {\r
  content:'';\r
  width:4px;\r
  height:4px;\r
  display:inline-block;\r
  background:currentColor;\r
  border-radius:50%;\r
  margin-right:4px;\r
  vertical-align:middle\r
}\r
.low-stock {\r
  color:var(--warn)\r
}\r
.product-bottom {\r
  display:flex;\r
  align-items:center;\r
  justify-content:space-between;\r
  padding-top:15px;\r
  margin-top:14px;\r
  border-top:1px solid var(--line)\r
}\r
.price {\r
  font-size:20px;\r
  font-weight:650;\r
  letter-spacing:-.7px\r
}\r
.add-button {\r
  display:flex;\r
  align-items:center;\r
  justify-content:space-between;\r
  gap:20px;\r
  color:var(--accent);\r
  border:1px solid var(--accent);\r
  background:transparent;\r
  min-height:36px;\r
  padding:5px 13px;\r
  border-radius:8px;\r
  font-size:11px;\r
  font-weight:650\r
}\r
.add-button:hover {\r
  background:var(--accent);\r
  color:var(--accent-fg)\r
}\r
.add-button span {\r
  font-size:18px;\r
  font-weight:400\r
}\r
.qty {\r
  border-radius:8px\r
}\r
.qty button {\r
  min-width:29px;\r
  min-height:34px;\r
  padding:3px 7px\r
}\r
.qty span {\r
  font-size:12px;\r
  min-width:25px\r
}\r
.local-banner {\r
  display:flex;\r
  align-items:center;\r
  gap:25px;\r
  background:var(--mint);\r
  border-radius:18px;\r
  padding:30px 36px;\r
  margin-bottom:42px\r
}\r
.local-banner-icon {\r
  display:grid;\r
  place-items:center;\r
  width:65px;\r
  height:65px;\r
  border-radius:50%;\r
  border:1px solid #79926b40;\r
  flex-shrink:0\r
}\r
.local-banner-icon .icon {\r
  width:30px;\r
  height:30px;\r
  color:var(--ok)\r
}\r
.local-banner h2 {\r
  font-size:22px;\r
  letter-spacing:-.6px;\r
  margin:8px 0\r
}\r
.local-banner p {\r
  font-size:11px;\r
  margin:0;\r
  color:var(--muted)\r
}\r
.local-banner .eyebrow {\r
  font-size:8px\r
}\r
.local-stamp {\r
  margin-left:auto;\r
  flex-shrink:0;\r
  transform:rotate(8deg);\r
  border:1px solid var(--ok);\r
  border-radius:50%;\r
  width:92px;\r
  height:92px;\r
  text-align:center;\r
  display:flex;\r
  flex-direction:column;\r
  justify-content:center;\r
  color:var(--ok);\r
  font-size:10px;\r
  line-height:1.3;\r
  letter-spacing:1px\r
}\r
.local-stamp b {\r
  font-size:13px\r
}\r
.footer {\r
  display:flex;\r
  align-items:center;\r
  gap:20px;\r
  border-top:1px solid var(--line);\r
  padding:25px 0 35px;\r
  color:var(--muted);\r
  font-size:10px\r
}\r
.footer .logo {\r
  font-size:23px;\r
  letter-spacing:-1px\r
}\r
.footer .brand-mark {\r
  width:26px;\r
  height:28px;\r
  font-size:26px;\r
  border-radius:7px;\r
  padding-bottom:6px\r
}\r
.footer .brand-mark>span {\r
  width:3px;\r
  height:3px;\r
  right:5px;\r
  top:7px\r
}\r
.footer>span:not(.logo) {\r
  margin-left:auto\r
}\r
.footer .link {\r
  display:flex;\r
  align-items:center;\r
  gap:5px;\r
  text-decoration:none;\r
  color:var(--fg);\r
  font-size:10px\r
}\r
.footer .icon {\r
  width:12px\r
}\r
.mobile-bag {\r
  display:none\r
}\r
.empty-state {\r
  grid-column:1/-1;\r
  text-align:center;\r
  background:var(--card);\r
  border:1px dashed var(--line);\r
  border-radius:18px;\r
  padding:48px 20px;\r
  color:var(--muted);\r
  display:flex;\r
  flex-direction:column;\r
  align-items:center;\r
  gap:10px\r
}\r
.empty-state>.icon {\r
  height:40px;\r
  width:40px;\r
  color:var(--accent);\r
  margin-bottom:8px\r
}\r
.empty-state h3 {\r
  font-size:20px;\r
  color:var(--fg)\r
}\r
.empty-state p {\r
  font-size:12px;\r
  margin:0 0 10px\r
}\r
.empty-state button {\r
  font-size:12px\r
}\r
.panel {\r
  border-radius:17px;\r
  padding:24px;\r
  box-shadow:0 3px 10px #00000002\r
}\r
.panel input,.panel select {\r
  min-height:44px\r
}\r
.tbl {\r
  padding:10px 20px\r
}\r
.tbl th {\r
  font-size:10px;\r
  text-transform:uppercase;\r
  letter-spacing:1px;\r
  color:var(--muted);\r
  padding:16px 8px\r
}\r
.tbl td {\r
  padding:15px 8px;\r
  font-size:12px\r
}\r
.pill {\r
  font-size:10px;\r
  padding:4px 10px\r
}\r
.kpi {\r
  font-size:34px;\r
  letter-spacing:-1px\r
}\r
.steps {\r
  gap:12px;\r
  margin-top:20px;\r
  font-size:12px\r
}\r
.steps li::before {\r
  width:10px;\r
  height:10px\r
}\r
.scrim {\r
  backdrop-filter:blur(8px);\r
  background:#18221970;\r
  padding:24px\r
}\r
.modal {\r
  width:min(840px,100%);\r
  grid-template-columns:.9fr 1.1fr;\r
  border-radius:24px;\r
  box-shadow:0 30px 100px #0003;\r
}\r
.modal .side {\r
  background:var(--mint);\r
  padding:36px;\r
  align-content:center;\r
  gap:20px\r
}\r
.modal .side>.logo {\r
  margin-bottom:24px\r
}\r
.modal .side h2 {\r
  font-size:35px;\r
  line-height:1.12;\r
  letter-spacing:-1.6px\r
}\r
.modal .side h2 em {\r
  font-style:normal;\r
  color:var(--accent)\r
}\r
.modal .side .muted {\r
  font-size:11px\r
}\r
.login-art {\r
  display:flex;\r
  margin:15px -20px 0\r
}\r
.login-art svg {\r
  width:55%;\r
  height:130px;\r
  transform:rotate(-10deg)\r
}\r
.login-art svg+svg {\r
  transform:rotate(9deg);\r
  margin-left:-25px\r
}\r
.modal .body {\r
  padding:30px;\r
  gap:16px\r
}\r
.modal .body h2 {\r
  font-size:22px;\r
  letter-spacing:-.7px;\r
  margin:0 0 3px\r
}\r
.modal .body .muted {\r
  font-size:11px\r
}\r
.modal .seg {\r
  background:var(--soft);\r
  padding:4px;\r
  border:0;\r
  border-radius:10px\r
}\r
.modal .seg button {\r
  font-size:12px;\r
  border-radius:7px;\r
  min-height:35px\r
}\r
.modal .seg button.on {\r
  background:var(--card);\r
  color:var(--fg);\r
  box-shadow:0 2px 5px #0001\r
}\r
.modal label.f {\r
  font-size:11px;\r
  gap:6px;\r
  color:var(--fg);\r
  font-weight:600\r
}\r
.modal input,.modal select {\r
  min-height:44px;\r
  font-size:13px;\r
  border-radius:9px;\r
  background:var(--bg);\r
  font-weight:400\r
}\r
.modal .pri {\r
  font-size:12px\r
}\r
.modal .body>.muted {\r
  text-align:center\r
}\r
.demo-credentials h3 {\r
  font-size:11px!important;\r
  color:var(--muted);\r
  font-weight:500\r
}\r
.demo-account {\r
  background:var(--bg);\r
  border-radius:9px;\r
  min-height:48px!important\r
}\r
.demo-account strong {\r
  font-size:11px!important\r
}\r
.demo-account small {\r
  font-size:9px!important\r
}\r
.account-modal {\r
  padding:28px;\r
  border-radius:22px\r
}\r
.drawer {\r
  width:min(440px,100%);\r
  padding:28px;\r
  gap:22px;\r
  box-shadow:-15px 0 80px #0001;\r
  animation:slide-in .25s\r
}\r
.drawer h2 {\r
  font-size:25px;\r
  letter-spacing:-.8px\r
}\r
.drawer>.row:not(:first-child) {\r
  padding-bottom:18px;\r
  border-bottom:1px solid var(--line);\r
  gap:15px\r
}\r
.drawer .item {\r
  font-size:12px;\r
  flex:1\r
}\r
.drawer .thumb {\r
  width:55px;\r
  height:55px;\r
  border-radius:10px;\r
  flex-shrink:0\r
}\r
.drawer .price {\r
  font-size:24px\r
}\r
.drawer>.muted {\r
  font-size:12px\r
}\r
.empty-bag-art { width:150px; max-height:20dvh; margin-bottom:8px; }\r
.cart-empty p,.cart-empty button { font-size:14px; }\r
@media (prefers-reduced-motion:no-preference) {\r
  .empty-bag-art { animation:bag-arrival .45s ease-out; transform-origin:50% 88%; }\r
  @keyframes bag-arrival {\r
    from { opacity:0; transform:translateY(8px) rotate(-8deg); }\r
    65% { transform:rotate(3deg); }\r
  }\r
}\r
.cart-empty {\r
  border:0;\r
  background:transparent;\r
  margin:auto 0;\r
  padding:30px 8px\r
}\r
.toast {\r
  bottom:calc(24px + env(safe-area-inset-bottom,0px));\r
  width:max-content;\r
  max-width:min(420px,calc(100vw - 32px));\r
  padding:12px 18px 12px 12px;\r
  border:1px solid var(--line);\r
  border-radius:16px;\r
  box-shadow:0 10px 32px #0002;\r
  font-size:14px;\r
  line-height:1.4;\r
  overflow-wrap:anywhere;\r
  pointer-events:none;\r
}\r
.toast:not([hidden]) { display:flex; align-items:center; gap:10px; }\r
.toast .icon {\r
  flex:none;\r
  width:28px;\r
  height:28px;\r
  padding:4px;\r
  border-radius:50%;\r
  background:var(--peach);\r
  color:var(--accent);\r
}\r
.toast[data-tone=success] .icon { background:var(--mint); color:var(--ok); }\r
.profile-trigger {\r
  border-radius:50%;\r
  background:var(--soft);\r
  border:0\r
}\r
.profile-menu {\r
  border-radius:15px;\r
  padding:12px;\r
  box-shadow:var(--shadow)\r
}\r
.profile-menu button {\r
  font-size:12px\r
}\r
.profile-summary b {\r
  font-size:14px\r
}\r
.profile-summary .muted {\r
  font-size:11px\r
}\r
body:has(#overlay [role=dialog]) {\r
  overflow:hidden\r
}\r
.skip-link {\r
  position:fixed;\r
  top:-100px;\r
  left:20px;\r
  z-index:100;\r
  background:var(--fg);\r
  color:var(--bg);\r
  padding:12px;\r
  border-radius:8px\r
}\r
.skip-link:focus {\r
  top:10px\r
}\r
@keyframes arrive {\r
  from {\r
    opacity:0;\r
    transform:translateY(12px)\r
  }\r
  to {\r
    opacity:1;\r
    transform:translateY(0)\r
  }\r
}\r
@keyframes slide-in {\r
  from {\r
    transform:translateX(100%)\r
  }\r
  to {\r
    transform:translateX(0)\r
  }\r
}\r
@media(min-width:1450px) {\r
  .hero {\r
    min-height:505px\r
  }\r
  .hero-copy {\r
    padding-top:60px\r
  }\r
  .hero-scene {\r
    min-height:505px\r
  }\r
  .fashion-float {\r
    left:35px;\r
    top:110px;\r
    width:240px\r
  }\r
  .fashion-float>svg {\r
    height:180px\r
  }\r
  .grocery-bag {\r
    right:60px;\r
    top:155px\r
  }\r
  .delivery-badge {\r
    left:80px;\r
    bottom:38px\r
  }\r
}\r
@media(max-width:1100px) {\r
  .wrap {\r
    width:calc(100% - 56px)\r
  }\r
  .announcement {\r
    padding-inline:28px\r
  }\r
  .bar {\r
    gap:18px\r
  }\r
  .delivery-location {\r
    display:none\r
  }\r
  .hero-copy {\r
    padding-left:35px\r
  }\r
  .hero h1 {\r
    font-size:46px\r
  }\r
  .hero-scene {\r
    transform:scale(.9);\r
    transform-origin:center right\r
  }\r
  .hero {\r
    min-height:450px\r
  }\r
  .hero-scene {\r
    min-height:450px\r
  }\r
  .fashion-float {\r
    left:-5px;\r
    width:200px\r
  }\r
  .grocery-bag {\r
    right:6px;\r
    width:200px\r
  }\r
  .scene-label {\r
    right:10px\r
  }\r
  .orbit {\r
    left:-10px\r
  }\r
  .orbit-two {\r
    left:-42px\r
  }\r
  .delivery-badge {\r
    left:5px;\r
    bottom:15px\r
  }\r
  .cat {\r
    padding:19px\r
  }\r
  .category-copy>b {\r
    font-size:15px\r
  }\r
  .cat .tile {\r
    right:-24px;\r
    width:110px;\r
    opacity:.65\r
  }\r
  .cat-0 .tile {\r
    right:-4px\r
  }\r
  .product-grid {\r
    gap:14px\r
  }\r
  .product-info {\r
    padding-inline:6px\r
  }\r
  .product-info h3 {\r
    font-size:12px\r
  }\r
  .product-description {\r
    font-size:9px\r
  }\r
  .header-actions {\r
    gap:12px\r
  }\r
  .search-hint {\r
    display:none\r
  }\r
  .search input {\r
    padding-right:15px\r
  }\r
  .local-banner h2 {\r
    font-size:20px\r
  }\r
  .footer {\r
    gap:14px\r
  }\r
  .footer>p {\r
    display:none\r
  }\r
}\r
@media(max-width:780px) {\r
  .wrap {\r
    width:calc(100% - 36px)\r
  }\r
  .announcement {\r
    padding:8px 18px;\r
    justify-content:center\r
  }\r
  .announcement span:last-child {\r
    display:none\r
  }\r
  header {\r
    padding:14px 0\r
  }\r
  .bar {\r
    flex-wrap:wrap;\r
    gap:12px\r
  }\r
  .logo {\r
    font-size:28px\r
  }\r
  .brand-mark {\r
    width:31px;\r
    height:33px;\r
    font-size:30px\r
  }\r
  .header-actions {\r
    margin-left:auto;\r
    gap:11px\r
  }\r
  .search {\r
    order:3;\r
    flex-basis:100%;\r
    width:100%\r
  }\r
  .search input {\r
    height:43px\r
  }\r
  .search>.icon {\r
    top:12px\r
  }\r
  .cart-button {\r
    padding:10px 12px;\r
    min-height:40px\r
  }\r
  .theme-toggle {\r
    width:32px;\r
    min-height:32px;\r
    height:32px;\r
    padding:5px\r
  }\r
  .cart-button>span {\r
    display:none\r
  }\r
  .login-button,.orders-button {\r
    font-size:11px\r
  }\r
  .storefront {\r
    padding-top:18px\r
  }\r
  .hero {\r
    grid-template-columns:1fr 1fr;\r
    min-height:400px;\r
    border-radius:18px\r
  }\r
  .hero-copy {\r
    padding:30px 0 30px 27px\r
  }\r
  .hero h1 {\r
    font-size:37px;\r
    letter-spacing:-1.7px;\r
    margin-top:22px\r
  }\r
  .hero-copy>p {\r
    font-size:11px;\r
    max-width:240px\r
  }\r
  .hero-copy>.eyebrow {\r
    font-size:7px;\r
    letter-spacing:1px\r
  }\r
  .hero-cta {\r
    font-size:10px;\r
    padding:11px 13px!important;\r
    gap:12px!important\r
  }\r
  .hero-proof {\r
    font-size:8px\r
  }\r
  .hero-scene {\r
    min-height:400px;\r
    transform:scale(.78);\r
    transform-origin:center right;\r
    width:380px;\r
    justify-self:end;\r
    margin-left:-100px\r
  }\r
  .hero-copy {\r
    z-index:5\r
  }\r
  .hero-scene .fashion-float {\r
    left:0\r
  }\r
  .grocery-bag {\r
    right:0;\r
    top:110px\r
  }\r
  .delivery-badge {\r
    bottom:8px;\r
    left:25px\r
  }\r
  .scene-label {\r
    top:20px\r
  }\r
  .spark-one {\r
    top:10px\r
  }\r
  .spark-two {\r
    bottom:30px\r
  }\r
  .benefit-strip {\r
    gap:20px;\r
    padding:19px 0;\r
    font-size:9px\r
  }\r
  .benefit-strip>div {\r
    gap:6px\r
  }\r
  .benefit-strip .icon {\r
    width:14px\r
  }\r
  .section-heading h2 {\r
    font-size:25px\r
  }\r
  .section-aside {\r
    font-size:9px\r
  }\r
  .category-section {\r
    padding:30px 0 22px\r
  }\r
  .cats {\r
    gap:10px\r
  }\r
  .cat {\r
    padding:17px;\r
    min-height:140px;\r
    align-items:start\r
  }\r
  .category-copy>b {\r
    font-size:14px\r
  }\r
  .category-copy small {\r
    font-size:9px\r
  }\r
  .cat .tile {\r
    width:75px;\r
    height:70px;\r
    top:auto;\r
    bottom:2px;\r
    right:-4px;\r
    opacity:.65\r
  }\r
  .cat-0 .tile .icon {\r
    width:38px;\r
    height:38px\r
  }\r
  .category-link {\r
    margin-top:25px\r
  }\r
  .product-grid {\r
    grid-template-columns:repeat(2,minmax(0,1fr));\r
    gap:16px\r
  }\r
  .product-info {\r
    padding:16px 10px 10px\r
  }\r
  .product-info h3 {\r
    font-size:15px\r
  }\r
  .product-description {\r
    font-size:11px\r
  }\r
  .product-brand {\r
    font-size:9px\r
  }\r
  .product-tag {\r
    font-size:8px\r
  }\r
  .variant-row select,.variant-label {\r
    font-size:11px\r
  }\r
  .stock-note {\r
    font-size:9px\r
  }\r
  .product-bottom {\r
    padding-top:14px\r
  }\r
  .local-banner {\r
    padding:25px;\r
    gap:17px\r
  }\r
  .local-banner-icon {\r
    width:45px;\r
    height:45px\r
  }\r
  .local-banner h2 {\r
    font-size:18px\r
  }\r
  .local-banner p {\r
    font-size:10px\r
  }\r
  .local-stamp {\r
    display:none\r
  }\r
  .footer {\r
    flex-wrap:wrap;\r
    gap:14px\r
  }\r
  .footer>span:not(.logo) {\r
    margin-left:auto\r
  }\r
  .footer .link {\r
    width:100%;\r
    justify-content:flex-end\r
  }\r
  .modal .body {\r
    padding:25px\r
  }\r
  .modal .side {\r
    padding:25px\r
  }\r
  .modal .side h2 {\r
    font-size:28px\r
  }\r
  .modal .side>.logo {\r
    margin-bottom:15px\r
  }\r
  .panel {\r
    padding:18px\r
  }\r
  .section-heading {\r
    gap:12px\r
  }\r
  .section-aside {\r
    max-width:130px;\r
    text-align:right\r
  }\r
}\r
@media(max-width:540px) {\r
  html {\r
    scroll-padding-top:145px\r
  }\r
  .hero {\r
    grid-template-columns:1fr;\r
    min-height:0\r
  }\r
  .hero-copy {\r
    padding:30px 27px 0\r
  }\r
  .hero h1 {\r
    font-size:43px;\r
    letter-spacing:-2px;\r
    line-height:1.05;\r
    margin:21px 0 16px\r
  }\r
  .hero-copy>p {\r
    max-width:270px;\r
    font-size:12px;\r
    margin-bottom:20px\r
  }\r
  .hero-cta {\r
    font-size:11px;\r
    min-height:46px\r
  }\r
  .hero-proof {\r
    font-size:9px;\r
    margin-top:15px\r
  }\r
  .hero-scene {\r
    min-height:280px;\r
    width:370px;\r
    justify-self:center;\r
    transform:scale(.75);\r
    transform-origin:center center;\r
    margin:-10px 0 -25px\r
  }\r
  .fashion-float {\r
    top:30px;\r
    width:190px;\r
    left:10px!important\r
  }\r
  .fashion-float>svg {\r
    height:140px\r
  }\r
  .grocery-bag {\r
    top:65px;\r
    width:190px;\r
    height:220px;\r
    right:5px\r
  }\r
  .bag-front {\r
    inset:80px 0 0\r
  }\r
  .scene-label {\r
    top:3px;\r
    right:5px;\r
    font-size:9px\r
  }\r
  .spark-one {\r
    top:-5px;\r
    left:10px;\r
    font-size:34px\r
  }\r
  .spark-two {\r
    bottom:0;\r
    right:-8px\r
  }\r
  .orbit {\r
    width:270px;\r
    height:270px;\r
    top:5px;\r
    left:45px\r
  }\r
  .orbit-two {\r
    width:330px;\r
    height:330px;\r
    top:-25px;\r
    left:15px\r
  }\r
  .delivery-badge {\r
    bottom:-17px;\r
    left:50px;\r
    padding:10px 12px\r
  }\r
  .hero .eyebrow {\r
    font-size:8px\r
  }\r
  .benefit-strip {\r
    justify-content:space-between;\r
    gap:10px;\r
    font-size:8px;\r
    padding:20px 0\r
  }\r
  .benefit-strip>div {\r
    flex-direction:column;\r
    gap:5px;\r
    text-align:center\r
  }\r
  .benefit-strip .icon {\r
    width:17px;\r
    height:17px\r
  }\r
  .section-heading {\r
    align-items:center\r
  }\r
  .section-heading h2 {\r
    font-size:23px;\r
    letter-spacing:-.8px\r
  }\r
  .section-heading .eyebrow {\r
    font-size:7px;\r
    letter-spacing:1.2px\r
  }\r
  .category-section .section-aside {\r
    display:none\r
  }\r
  .cats {\r
    grid-template-columns:1fr;\r
    gap:9px\r
  }\r
  .cat {\r
    min-height:93px;\r
    padding:17px 19px;\r
    align-items:center;\r
    border-radius:12px\r
  }\r
  .category-copy {\r
    gap:2px\r
  }\r
  .category-copy>b {\r
    font-size:15px\r
  }\r
  .category-copy small {\r
    font-size:10px\r
  }\r
  .category-link {\r
    position:absolute;\r
    right:-42px;\r
    top:9px;\r
    font-size:0;\r
    margin:0\r
  }\r
  .category-link .icon {\r
    width:16px;\r
    height:16px\r
  }\r
  .cat .tile {\r
    width:100px;\r
    height:84px;\r
    right:5px;\r
    top:4px;\r
    opacity:1\r
  }\r
  .cat-0 .tile {\r
    right:10px\r
  }\r
  .cat-0 .tile .icon {\r
    height:42px;\r
    width:42px\r
  }\r
  .products-section {\r
    padding-top:12px;\r
    padding-bottom:30px\r
  }\r
  .product-grid {\r
    gap:10px\r
  }\r
  .product-card {\r
    padding:5px;\r
    border-radius:13px\r
  }\r
  .product-info {\r
    padding:13px 5px 7px\r
  }\r
  .product-info h3 {\r
    font-size:12px;\r
    letter-spacing:-.2px\r
  }\r
  .product-description {\r
    font-size:9px;\r
    min-height:27px;\r
    margin-bottom:10px\r
  }\r
  .product-brand {\r
    font-size:7px;\r
    letter-spacing:1px\r
  }\r
  .product-tag {\r
    font-size:6px;\r
    left:7px;\r
    top:7px;\r
    padding:3px 5px\r
  }\r
  .shot {\r
    aspect-ratio:1.05;\r
    border-radius:9px\r
  }\r
  .shot>svg {\r
    padding:23px 5px 7px\r
  }\r
  .variant-row select {\r
    font-size:9px;\r
    max-width:62%;\r
    padding-left:3px\r
  }\r
  .variant-label {\r
    font-size:9px\r
  }\r
  .stock-note {\r
    font-size:7px\r
  }\r
  .stock-note:before {\r
    width:3px;\r
    height:3px;\r
    margin-right:3px\r
  }\r
  .product-bottom {\r
    margin-top:10px;\r
    padding-top:11px;\r
    gap:5px\r
  }\r
  .price {\r
    font-size:17px\r
  }\r
  .add-button {\r
    font-size:10px;\r
    padding:4px 9px;\r
    gap:11px;\r
    min-height:34px\r
  }\r
  .qty button {\r
    min-width:25px;\r
    padding:3px 6px;\r
    min-height:32px\r
  }\r
  .qty span {\r
    min-width:21px;\r
    font-size:11px\r
  }\r
  .local-banner {\r
    padding:24px 20px;\r
    align-items:start;\r
    gap:12px;\r
    margin-bottom:25px\r
  }\r
  .local-banner-icon {\r
    width:33px;\r
    height:33px\r
  }\r
  .local-banner-icon .icon {\r
    width:19px;\r
    height:19px\r
  }\r
  .local-banner .eyebrow {\r
    font-size:6px;\r
    letter-spacing:1px\r
  }\r
  .local-banner h2 {\r
    font-size:19px;\r
    line-height:1.2;\r
    margin:8px 0;\r
    max-width:220px\r
  }\r
  .local-banner p {\r
    font-size:10px;\r
    line-height:1.6\r
  }\r
  .footer {\r
    padding-bottom:30px;\r
    row-gap:12px\r
  }\r
  .footer>span:not(.logo) {\r
    font-size:8px;\r
    max-width:130px;\r
    text-align:right\r
  }\r
  .footer .link {\r
    font-size:10px\r
  }\r
  .mobile-bag {\r
    position:fixed;\r
    bottom:calc(14px + env(safe-area-inset-bottom,0px));\r
    left:18px;\r
    right:18px;\r
    display:flex;\r
    align-items:center;\r
    gap:10px;\r
    background:var(--fg);\r
    color:var(--bg);\r
    box-shadow:0 8px 30px #0003;\r
    border:0;\r
    padding:14px 16px;\r
    border-radius:13px;\r
    z-index:15;\r
    font-size:11px\r
  }\r
  .mobile-bag>b {\r
    margin-left:auto;\r
    font-size:11px\r
  }\r
  .mobile-bag .icon {\r
    width:18px\r
  }\r
  .storefront:has(+.footer+.mobile-bag)+.footer {\r
    padding-bottom:100px\r
  }\r
  .toast {\r
    bottom:calc(84px + env(safe-area-inset-bottom,0px));\r
  }\r
  .scrim {\r
    padding:12px\r
  }\r
  .modal {\r
    grid-template-columns:1fr;\r
    border-radius:20px;\r
    max-height:calc(100dvh - 24px)\r
  }\r
  .modal .side {\r
    display:none\r
  }\r
  .modal .body {\r
    padding:24px 20px;\r
    gap:14px\r
  }\r
  .modal .body h2 {\r
    font-size:23px\r
  }\r
  .demo-credentials-grid {\r
    grid-template-columns:1fr 1fr!important\r
  }\r
  .demo-account {\r
    padding:8px!important\r
  }\r
  .demo-account small {\r
    font-size:8px!important\r
  }\r
  .drawer {\r
    padding:22px 18px\r
  }\r
  .account-modal {\r
    padding:24px 18px\r
  }\r
  .panel .row {\r
    gap:8px\r
  }\r
  .panel {\r
    overflow-wrap:anywhere\r
  }\r
  .bar>.pill {\r
    font-size:8px\r
  }\r
  .bar>.muted {\r
    font-size:10px\r
  }\r
  .bar>button:not(.logo) {\r
    font-size:11px\r
  }\r
  .search input {\r
    font-size:12px\r
  }\r
  .profile-trigger {\r
    width:34px;\r
    height:34px;\r
    min-height:34px\r
  }\r
  .header-actions {\r
    gap:9px\r
  }\r
}\r
@media(prefers-reduced-motion:reduce) {\r
  html {\r
    scroll-behavior:auto\r
  }\r
  *,*::before,*::after {\r
    animation:none!important;\r
    transition:none!important;\r
    scroll-behavior:auto!important\r
  }\r
}\r
.partner-welcome {\r
  padding-top:34px;\r
  padding-bottom:8px\r
}\r
.partner-welcome h1 {\r
  font-size:38px;\r
  letter-spacing:-1.6px;\r
  margin:9px 0 4px\r
}\r
.partner-welcome h1 span {\r
  color:var(--accent)\r
}\r
.partner-welcome p {\r
  font-size:12px;\r
  color:var(--muted);\r
  margin:0 0 12px\r
}\r
.partner-header .bar {\r
  flex-wrap:wrap\r
}\r
.partner-header .icon-button {\r
  margin-left:auto\r
}\r
.partner-header .logo {\r
  font-size:28px\r
}\r
button[aria-busy=true] {\r
  cursor:wait\r
}\r
.partner-header~main.wrap {\r
  padding-bottom:40px\r
}\r
@media(max-width:540px) {\r
  .partner-welcome h1 {\r
    font-size:31px\r
  }\r
  .partner-welcome {\r
    padding-top:24px\r
  }\r
  .partner-header .bar {\r
    gap:10px\r
  }\r
  .partner-header .sp {\r
    display:none\r
  }\r
  .partner-header .bar>.muted {\r
    flex-basis:60%;\r
    order:2\r
  }\r
  .partner-header .bar>button:last-child {\r
    order:3;\r
    margin-left:auto\r
  }\r
  .partner-header .pill {\r
    font-size:9px\r
  }\r
  .partner-header .logo {\r
    font-size:26px\r
  }\r
}\r
@media(max-width:540px) {\r
  .hero h1 {\r
    font-size:clamp(32px,9vw,43px)\r
  }\r
  .hero {\r
    padding-bottom:16px\r
  }\r
  .hero-scene {\r
    margin-bottom:0\r
  }\r
  .product-bottom .add-button,.product-bottom .qty button {\r
    min-height:40px\r
  }\r
  .product-description {\r
    font-size:10px\r
  }\r
  .stock-note {\r
    font-size:8px\r
  }\r
  .variant-row {\r
    gap:4px\r
  }\r
}\r
\r
/* Home page catalogue controls and readable mobile details. */\r
.catalogue-toolbar {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding: 0 0 20px;\r
  color: var(--muted);\r
  font-size: 12px;\r
}\r
.sort-control {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  white-space: nowrap;\r
}\r
.sort-control select {\r
  width: 206px;\r
  min-height: 44px;\r
  padding: 8px 12px 8px 38px;\r
  border: 1px solid var(--line);\r
  border-radius: 13px;\r
  color: var(--fg);\r
  font-size: 13px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  /* Three descending bars leave the native picker and keyboard behavior intact. */\r
  --bar: linear-gradient(var(--accent) 0 0);\r
  background: var(--bar) 14px calc(50% - 5px) / 16px 2px no-repeat,\r
              var(--bar) 14px center / 11px 2px no-repeat,\r
              var(--bar) 14px calc(50% + 5px) / 6px 2px no-repeat var(--card);\r
}\r
.sort-control select:hover { border-color: var(--accent); }\r
.sort-control select:focus-visible {\r
  outline: 2px solid var(--accent);\r
  outline-offset: 2px;\r
}\r
@supports (appearance: base-select) {\r
  .sort-control select, .sort-control select::picker(select) { appearance: base-select; }\r
  .sort-control select { align-items: center; }\r
  .sort-control select::picker-icon {\r
    content: "";\r
    width: 7px;\r
    height: 7px;\r
    margin: 0 4px 4px auto;\r
    border: solid currentColor;\r
    border-width: 0 1.8px 1.8px 0;\r
    transform: rotate(45deg);\r
  }\r
  .sort-control select:open { border-color: var(--accent); }\r
  .sort-control select:open::picker-icon { transform: translateY(3px) rotate(225deg); }\r
  .sort-control select::picker(select) {\r
    margin-block: 6px;\r
    padding: 5px;\r
    border: 1px solid var(--line);\r
    border-radius: 15px;\r
    background: var(--card);\r
    color: var(--fg);\r
    box-shadow: 0 12px 32px #0002, 0 2px 6px #0001;\r
  }\r
  .sort-control option {\r
    display: flex;\r
    align-items: center;\r
    min-height: 44px;\r
    padding: 9px 12px;\r
    border-radius: 10px;\r
    font-size: 13px;\r
    font-weight: 500;\r
    cursor: pointer;\r
  }\r
  .sort-control option:hover { background: var(--soft); }\r
  .sort-control option:checked { background: var(--peach); font-weight: 700; }\r
  .sort-control option::checkmark { order: 1; margin-left: auto; color: var(--accent); }\r
  .sort-control option:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }\r
  @media (prefers-reduced-motion: no-preference) {\r
    .sort-control select { transition: border-color .18s; }\r
    .sort-control select::picker-icon { transition: transform .2s; }\r
    .sort-control select:open::picker(select) { animation: arrive .17s ease-out; }\r
    .sort-control option { transition: background-color .15s; }\r
  }\r
}\r
.active-filter {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 15px;\r
  background: var(--soft);\r
  border-radius: 10px;\r
  padding: 10px 15px;\r
  margin-bottom: 18px;\r
  font-size: 12px;\r
  overflow-wrap: anywhere;\r
}\r
.active-filter b { color: var(--fg); }\r
.active-filter .link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  min-height: 32px;\r
  flex-shrink: 0;\r
  text-decoration: none;\r
  font-size: 12px;\r
}\r
.active-filter .icon { width: 14px; height: 14px; }\r
.storefront .product-description { font-size: 12px; }\r
.storefront .product-brand { font-size: 10px; }\r
.storefront .stock-note { font-size: 10px; }\r
.storefront .variant-row select { min-height: 36px; }\r
@media (max-width: 540px) {\r
  .hero-copy > p { font-size: 13px; }\r
  .hero-proof { font-size: 10px; }\r
  .benefit-strip { font-size: 10px; }\r
  .category-copy small { font-size: 12px; }\r
  .catalogue-toolbar { flex-wrap: wrap; gap: 10px; font-size: 12px; }\r
  .sort-control { width: 100%; justify-content: space-between; }\r
  .sort-control select { flex: 1; max-width: 220px; font-size: 13px; }\r
  .storefront .product-info h3 { font-size: 14px; }\r
  .storefront .product-description { font-size: 11px; min-height: 33px; }\r
  .storefront .product-brand { font-size: 9px; }\r
  .storefront .stock-note { font-size: 10px; }\r
  .storefront .variant-row { align-items: start; flex-direction: column; gap: 5px; }\r
  .storefront .variant-row select { max-width: 100%; width: 100%; min-height: 44px; font-size: 12px; }\r
  .storefront .variant-label { font-size: 12px; line-height: 44px; }\r
  .product-bottom .add-button, .product-bottom .qty button { min-height: 44px; }\r
  .active-filter { align-items: start; font-size: 12px; padding: 10px 12px; }\r
  .active-filter .link { min-height: 44px; }\r
  .store-header .search input { font-size: 16px; }\r
}\r
`,jr=`/* Shopping-first home: compact promotion, categories and local availability. */\r
.storefront :is(a.cat, a.shopping-edit, .category-page a) { text-decoration: none; color: var(--fg); }\r
.category-page .category-home { display: inline-flex; gap: 8px; align-items: center; min-height: 44px; font-size: 13px; }\r
.category-home .icon { transform: rotate(180deg); width: 17px; }\r
.category-intro {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 16px clamp(16px, 4vw, 48px);\r
  border-radius: 20px;\r
  overflow: hidden;\r
}\r
.category-intro h1 { margin: 8px 0 0; font-size: clamp(26px, 5vw, 52px); letter-spacing: -.045em; line-height: 1.05; }\r
.category-art { width: min(32%, 250px); flex-shrink: 0; display: flex; }\r
.category-art svg { width: 58%; height: clamp(82px, 13vw, 140px); transform: rotate(-12deg); }\r
.category-art svg + svg { margin-left: -16%; transform: rotate(10deg); }\r
.category-page nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0; }\r
.category-page nav a {\r
  display: inline-flex;\r
  align-items: center;\r
  min-height: 44px;\r
  padding: 0 clamp(10px, 2vw, 20px);\r
  border: 1px solid var(--line);\r
  border-radius: 24px;\r
  font-size: clamp(12px, 2vw, 14px);\r
  font-weight: 600;\r
}\r
.category-page nav a:hover { border-color: var(--accent); }\r
.storefront .category-page nav [aria-current] { color: var(--bg); background: var(--fg); }\r
@media (prefers-reduced-motion:no-preference) {\r
  .store-header .search input { transition: background .2s, box-shadow .2s; }\r
  .store-header .search:focus-within input { box-shadow: 0 0 0 6px color-mix(in srgb,var(--accent) 10%,transparent); }\r
  .delivery-location[open] .delivery-area-panel,.profile-menu { animation: arrive .2s ease-out; }\r
  .storefront :is(.category-link,.edit-cta,.hero-cta) .icon,\r
  .storefront .tile svg,.edit-art,.quick-hero-art svg,.store-header .cart-button .icon {\r
    transition: transform .3s cubic-bezier(.22,.75,.25,1);\r
  }\r
  .storefront :is(.cat,.shopping-edit,.add-button):active { scale: .98; }\r
  @media (hover:hover) {\r
    .storefront :is(.cat,.shopping-edit,.hero-cta):hover .icon { transform: translateX(4px); }\r
    .storefront .cat:hover .tile svg,.shopping-edit:hover .edit-art { transform: scale(1.07); }\r
    .quick-hero:hover .hero-art-shirt svg { transform: translateY(-5px) rotate(3deg); }\r
    .quick-hero:hover .hero-art-rice svg { transform: translateY(-4px) rotate(-3deg); }\r
    .store-header .cart-button:hover .icon { transform: rotate(-9deg); }\r
    .shopping-edit:hover { transform: translateY(-3px); box-shadow: var(--shadow); }\r
  }\r
}\r
.store-header .delivery-location { position: relative; display: block; }\r
.delivery-location summary { display: flex; align-items: center; gap: 9px; cursor: pointer; list-style: none; min-height: 44px; }\r
.delivery-location summary::-webkit-details-marker { display: none; }\r
.delivery-location summary > .icon { color: var(--accent); width: 20px; }\r
.delivery-location summary > span { display: grid; gap: 3px; }\r
.delivery-location summary b { font-size: 14px; }\r
.delivery-location .location-chevron { display: inline; margin-left: 7px; }\r
.delivery-location summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; border-radius: 8px; }\r
.delivery-area-panel { position: absolute; top: calc(100% + 15px); left: 0; width: 300px; padding: 20px; background: var(--card); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow); z-index: 10; font-size: 13px; }\r
.delivery-area-panel p { margin: 10px 0; color: var(--muted); line-height: 1.7; }\r
.delivery-area-panel > span { font-size: 12px; color: var(--ok); }\r
.storefront { padding-top: 22px; }\r
.quick-hero { min-height: 300px; grid-template-columns: 1.1fr 1fr; background: var(--mint); border-radius: 20px; }\r
.quick-hero .hero-copy { padding: 32px 0 32px 38px; }\r
.quick-hero h1 { font-size: 46px; margin: 17px 0 13px; letter-spacing: -2px; line-height: 1.03; }\r
.quick-hero .hero-copy > p { margin: 0 0 18px; font-size: 13px; max-width: 340px; }\r
.quick-hero .hero-cta { min-height: 44px; padding: 11px 17px; }\r
.quick-hero-art { position: relative; min-height: 300px; overflow: hidden; }\r
.hero-art-circle { position: absolute; width: 280px; height: 280px; background: var(--card); opacity: .45; border-radius: 50%; left: 90px; top: 20px; }\r
.hero-sticker { position: absolute; right: 35px; top: 24px; z-index: 2; width: 83px; height: 83px; border-radius: 50%; background: #f6d86b; color: #343323; display: grid; place-content: center; text-align: center; font-size: 11px; font-weight: 800; line-height: 1.3; transform: rotate(12deg); }\r
.quick-hero-art svg { width: 100%; height: 100%; filter: drop-shadow(0 15px 10px #26382118); }\r
.hero-art-shirt { position: absolute; width: 230px; height: 220px; top: 26px; left: 25px; transform: rotate(-13deg); }\r
.hero-art-rice { position: absolute; width: 200px; height: 195px; top: 95px; right: 36px; transform: rotate(10deg); }\r
.hero-art-oil { position: absolute; width: 130px; height: 180px; top: 120px; left: 180px; transform: rotate(-5deg); }\r
.hero-art-caption { position: absolute; left: 80px; bottom: 15px; font-size: 11px; color: var(--ok); }\r
.benefit-strip { justify-content: space-between; padding: 17px 8px; font-size: 12px; }\r
.category-section { padding: 27px 0 22px; }\r
.category-section .section-heading { margin-bottom: 15px; }\r
.category-section .eyebrow { display: none; }\r
.category-section h2, .products-section h2, .nearby-section h2 { font-size: 24px; }\r
.cats { display: flex; gap: 15px; }\r
.cat { flex: 1; min-height: 115px; border-radius: 14px; padding: 20px; }\r
.cat .tile { top: 10px; right: 6px; width: 110px; height: 95px; }\r
.category-copy small { font-size: 11px; }\r
.category-link { margin-top: 10px; }\r
.shopping-edits { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin: 0 0 30px; }\r
.shopping-edit { display: flex; position: relative; overflow: hidden; border: 0; padding: 24px; text-align: left; min-height: 160px; border-radius: 15px; }\r
.pantry-edit { background: var(--peach); }\r
.style-edit { background: var(--lavender); }\r
.shopping-edit > span:first-child { display: grid; align-content: start; gap: 10px; position: relative; z-index: 1; }\r
.shopping-edit small { font-size: 9px; letter-spacing: 1px; color: var(--muted); }\r
.shopping-edit b { font-size: 26px; letter-spacing: -.7px; line-height: 1.1; }\r
.edit-cta { display: flex; align-items: center; gap: 9px; font-size: 11px; font-weight: 650; margin-top: 6px; }\r
.edit-cta .icon { width: 16px; height: 16px; }\r
.edit-art { position: absolute; right: 0; top: 16px; width: 45%; height: 145px; display: flex; }\r
.edit-art svg { width: 65%; height: 100%; transform: rotate(-12deg); flex-shrink: 0; }\r
.edit-art svg + svg { margin-left: -32%; transform: rotate(10deg); }\r
.products-section { padding-top: 0; }\r
.products-section .section-heading { margin-bottom: 10px; }\r
.product-info h3 { font-size: 15px; }\r
.nearby-section { margin: 0 0 30px; }\r
.nearby-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(260px,1fr)); gap: 16px; }\r
.nearby-store { display: flex; align-items: center; gap: 16px; background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 20px; }\r
.nearby-store-icon { display: grid; place-items: center; width: 54px; height: 54px; background: var(--mint); color: var(--ok); border-radius: 12px; flex-shrink: 0; }\r
.nearby-store-icon .icon { width: 28px; height: 28px; }\r
.nearby-store h3 { font-size: 15px; letter-spacing: -.3px; }\r
.nearby-store p { margin: 4px 0 7px; font-size: 12px; color: var(--muted); }\r
.store-open { display: flex; align-items: center; gap: 6px; color: var(--ok); font-size: 11px; }\r
.store-open > span { width: 5px; height: 5px; background: currentColor; border-radius: 50%; }\r
@media (max-width:1100px) {\r
  .store-header .bar { gap: 16px; }\r
  .delivery-location summary b { font-size: 12px; }\r
  .delivery-location small { font-size: 7px; }\r
  .quick-hero h1 { font-size: 41px; }\r
  .hero-art-shirt { left: -15px; }\r
  .hero-art-rice { right: 0; }\r
  .hero-art-oil { left: 110px; }\r
  .hero-art-circle { left: 30px; }\r
  .hero-art-caption { left: 20px; }\r
  .category-copy b { font-size: 15px; }\r
  .cat .tile { right: -15px; width: 100px; }\r
}\r
@media (max-width:420px) {\r
  .store-header .header-actions { gap:4px; }\r
  .store-header .header-actions :is(.theme-toggle,.orders-button,.profile-trigger) {\r
    width:38px;\r
    height:40px;\r
    padding:0;\r
    place-items:center;\r
  }\r
  .store-header .orders-button .icon { display:block; margin:auto; width:20px; }\r
  .store-header .orders-button span { display:none; }\r
  .store-header .login-button { font-size:12px; }\r
  .store-header .cart-button { padding:9px; gap:6px; }\r
}\r
@media (max-width:370px) {\r
  .store-header .logo { font-size:22px; gap:5px; }\r
  .store-header .brand-mark { width:27px; height:30px; font-size:27px; }\r
  .store-header .header-actions { gap:2px; }\r
  .store-header .cart-button { padding-inline:6px; gap:4px; }\r
}\r
@media (max-width:780px) {\r
  .store-header .delivery-location { order: 2; width: 100%; }\r
  .delivery-location summary { min-height: 32px; gap: 7px; }\r
  .delivery-location summary > span { display: flex; align-items: center; gap: 7px; }\r
  .delivery-location small { font-size: 9px; }\r
  .delivery-location summary b { font-size: 12px; }\r
  .delivery-area-panel { top: 100%; width: min(320px,calc(100vw - 36px)); }\r
  .store-header .bar { gap: 8px 12px; }\r
  .quick-hero { min-height: 260px; }\r
  .quick-hero .hero-copy { padding: 27px 0 27px 25px; }\r
  .quick-hero h1 { font-size: 35px; letter-spacing: -1.5px; }\r
  .quick-hero .hero-copy > p { font-size: 12px; max-width: 260px; }\r
  .quick-hero-art { min-height: 260px; }\r
  .hero-art-shirt { width: 175px; height: 170px; left: -15px; }\r
  .hero-art-rice { width: 160px; height: 160px; right: -10px; top: 95px; }\r
  .hero-art-oil { width: 100px; height: 125px; left: 85px; top: 120px; }\r
  .hero-art-circle { width: 230px; height: 230px; left: 5px; }\r
  .hero-sticker { right: 15px; width: 62px; height: 62px; font-size: 9px; }\r
  .hero-art-caption { font-size: 9px; bottom: 12px; }\r
  .benefit-strip { font-size: 10px; gap: 12px; }\r
  .cat { padding: 15px; min-height: 135px; }\r
  .cat .tile { width: 75px; height: 70px; right: 0; top: auto; bottom: 0; }\r
  .category-copy small { font-size: 10px; max-width: 120px; }\r
  .category-link { margin-top: 20px; }\r
  .shopping-edit { padding: 19px; min-height: 155px; }\r
  .shopping-edit b { font-size: 23px; }\r
  .shopping-edit small { font-size: 7px; }\r
  .edit-art { opacity: .75; width: 42%; top: 34px; }\r
  .edit-cta { font-size: 10px; }\r
  .nearby-grid { grid-template-columns: 1fr 1fr; }\r
  .nearby-store { padding: 15px; gap: 10px; }\r
  .nearby-store h3 { font-size: 13px; }\r
  .nearby-store p { font-size: 10px; }\r
}\r
@media (max-width:540px) {\r
  .storefront { padding-top: 14px; }\r
  .announcement { display: none; }\r
  .quick-hero { grid-template-columns: 1.3fr .7fr; min-height: 235px; border-radius: 14px; padding-bottom: 0; }\r
  .quick-hero .hero-copy { padding: 22px 0 23px 20px; }\r
  .quick-hero .hero-copy > .eyebrow { font-size: 6px; letter-spacing: .7px; white-space: nowrap; }\r
  .quick-hero h1 { font-size: 29px; letter-spacing: -1.2px; margin: 16px 0 10px; line-height: 1.05; }\r
  .quick-hero .hero-copy > p { font-size: 11px; line-height: 1.6; margin-bottom: 15px; max-width: 195px; }\r
  .quick-hero .hero-cta { gap: 8px!important; font-size: 9px; padding: 10px!important; white-space: nowrap; }\r
  .quick-hero .hero-cta .icon { width: 14px; }\r
  .quick-hero-art { min-height: 235px; overflow: visible; }\r
  .hero-art-circle { width: 160px; height: 160px; left: -15px; top: 45px; }\r
  .hero-art-shirt { width: 130px; height: 120px; left: -5px; top: 35px; }\r
  .hero-art-rice { width: 105px; height: 110px; right: -10px; top: 125px; }\r
  .hero-art-oil { width: 65px; height: 100px; left: -10px; top: 130px; }\r
  .hero-sticker { width: 45px; height: 45px; font-size: 6px; right: 10px; top: 14px; }\r
  .hero-art-caption { display: none; }\r
  .benefit-strip { font-size: 9px; padding: 13px 0; }\r
  .benefit-strip > div { gap: 5px; }\r
  .category-section { padding: 23px 0 18px; }\r
  .category-section h2,.products-section h2,.nearby-section h2 { font-size: 21px; }\r
  .cats { gap: 8px; }\r
  .cat { display: flex; flex-direction: column-reverse; justify-content: flex-end; align-items: center; padding: 10px 5px 12px; text-align: center; min-height: 133px; gap: 6px; }\r
  .cat .tile { position: static; width: 75px; height: 68px; transform: none; opacity: 1; }\r
  .cat-0 .tile .icon { width: 36px; height: 36px; }\r
  .category-copy { display: block; }\r
  .category-copy > b { font-size: 11px; letter-spacing: -.2px; }\r
  .category-copy small { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\r
  .category-link { display: none; }\r
  .shopping-edits { gap: 9px; margin-bottom: 25px; }\r
  .shopping-edit { padding: 14px 12px; min-height: 180px; border-radius: 12px; }\r
  .shopping-edit > span:first-child { gap: 8px; }\r
  .shopping-edit small { font-size: 6px; letter-spacing: .5px; }\r
  .shopping-edit b { font-size: 20px; }\r
  .edit-cta { font-size: 9px; gap: 4px; margin-top: 48px; }\r
  .edit-cta .icon { width: 12px; height: 12px; }\r
  .edit-art { top: 65px; right: 0; width: 60%; height: 80px; opacity: .95; }\r
  .nearby-grid { grid-template-columns: 1fr; }\r
  .nearby-store { padding: 17px; }\r
  .nearby-store h3 { font-size: 15px; }\r
  .nearby-store p { font-size: 11px; }\r
  .nearby-section .section-aside { display: none; }\r
  .nearby-section .eyebrow { font-size: 7px; }\r
  .products-section { scroll-margin-top: 180px; }\r
}\r
@media (max-width:360px) {\r
  .quick-hero h1 { font-size: 26px; }\r
  .quick-hero .hero-copy { padding-left: 15px; }\r
  .quick-hero .hero-copy > .eyebrow { font-size: 5px; }\r
  .quick-hero .hero-cta { font-size: 8px; }\r
  .quick-hero .hero-copy > p { max-width: 165px; }\r
  .category-copy > b { font-size: 10px; }\r
  .shopping-edit b { font-size: 18px; }\r
}\r
.product-card button.shot { width: 100%; padding: 0; border: 0; cursor: zoom-in; }\r
.product-card .product-name {\r
  display: block;\r
  text-align: left;\r
  padding: 0;\r
  min-height: 0;\r
  background: none;\r
  border: 0;\r
  border-radius: 3px;\r
  font: inherit;\r
  letter-spacing: inherit;\r
}\r
.product-name:hover { text-decoration: underline; text-underline-offset: 3px; }\r
.preview-hint, .preview-close, .preview-art { display: grid; place-items: center; }\r
.preview-hint {\r
  position: absolute;\r
  bottom: 9px;\r
  right: 9px;\r
  width: 28px;\r
  height: 28px;\r
  border-radius: 50%;\r
  color: var(--fg);\r
  background: var(--card);\r
  transform: rotate(-45deg);\r
}\r
.shot .preview-hint .icon { width: 15px; height: 15px; padding: 0; }\r
body:has(#product-preview[open]) { overflow: hidden; }\r
#product-preview {\r
  width: min(800px, calc(100% - 32px));\r
  max-height: calc(100dvh - 40px);\r
  color: var(--fg);\r
  background: var(--card);\r
  margin: auto;\r
  padding: 0;\r
  border: 1px solid var(--line);\r
  border-radius: 24px;\r
  box-shadow: 0 24px 90px #0003;\r
  overscroll-behavior: contain;\r
}\r
#product-preview::backdrop { background: #151b1780; backdrop-filter: blur(7px); }\r
.preview-layout { display: grid; grid-template-columns: 42% minmax(0,1fr); }\r
#product-preview .preview-close {\r
  position: absolute;\r
  top: 14px;\r
  right: 14px;\r
  z-index: 1;\r
  border-radius: 50%;\r
  width: 44px;\r
  height: 44px;\r
  background: var(--bg);\r
  font-size: 24px;\r
  padding: 0;\r
}\r
.preview-art { background-image: radial-gradient(circle, #ffffff30 0 37%, transparent 37.5% 45%, #ffffff24 45.5% 46%, transparent 46.5%); }\r
.preview-art svg { width: 100%; height: 100%; max-height: 340px; filter: drop-shadow(0 18px 12px #231b161f); }\r
.preview-info { padding: 46px 30px 30px; overflow-wrap: anywhere; }\r
.preview-info .eyebrow { display: block; padding-right: 36px; text-transform: uppercase; }\r
.preview-info h2 { font-size: clamp(26px, 4vw, 35px); line-height: 1.1; letter-spacing: -.045em; margin: 12px 0; }\r
.preview-info p { color: var(--muted); font-size: 14px; line-height: 1.55; margin: 10px 0; }\r
.preview-price, .preview-actions, .preview-options, .preview-options button, .preview-area {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
}\r
.preview-price { margin: 20px 0; }\r
.preview-price strong { font-size: 26px; letter-spacing: -.04em; }\r
.preview-price .stock-note { font-size: 12px; }\r
.preview-options button { font-size: 14px; font-weight: 600; border-radius: 12px; }\r
.preview-options button[aria-pressed=true] { background: var(--peach); border-color: var(--accent); }\r
.preview-options .icon { width: 16px; height: 16px; }\r
.preview-area { margin: 24px 0 16px; padding-top: 18px; border-top: 1px solid var(--line); font-size: 12px; gap: 6px; }\r
.preview-area .icon { width: 16px; color: var(--ok); }\r
.preview-actions .pri { flex: 1 1 125px; font-size: 14px; padding: 12px; gap: 10px; min-height: 48px; }\r
.preview-actions .qty button { min-width: 44px; height: 46px; }\r
.preview-actions .qty button:focus-visible { outline: 2px solid var(--accent-fg); outline-offset: -4px; }\r
.preview-actions .qty span { min-width: 32px; }\r
#product-preview[aria-busy] button { opacity: .65; cursor: wait; }\r
@media (max-width: 660px) {\r
  .preview-layout { grid-template-columns: minmax(0,1fr); }\r
  .preview-art { height: clamp(135px, 27dvh, 240px); }\r
  .preview-art svg { max-height: clamp(135px, 27dvh, 240px); }\r
  .preview-info { padding: 20px; }\r
  .preview-info h2 { margin: 8px 0; }\r
  .preview-price { margin: 12px 0; }\r
  .preview-area { margin: 16px 0; padding-top: 12px; }\r
  .preview-hint { width: 23px; height: 23px; bottom: 5px; right: 5px; }\r
}\r
@media (prefers-reduced-motion:no-preference) {\r
  #product-preview[open] { animation: arrive .24s ease-out; }\r
  .preview-hint, .preview-art svg { transition: transform .3s ease; }\r
  @media (hover:hover) {\r
    .product-card:hover .preview-hint { transform: rotate(0); }\r
    .preview-art:hover svg { transform: scale(1.06) rotate(-3deg); }\r
  }\r
}\r
`,Fr=`.auth-modal { width: min(900px, 100%); grid-template-columns: .9fr 1.1fr; max-height: min(860px, calc(100dvh - 48px)); overflow: hidden; }\r
.auth-modal .auth-side { padding: 35px; display: flex; flex-direction: column; gap: 30px; overflow: hidden; }\r
.auth-side > .logo { margin: 0!important; }\r
.auth-side .eyebrow { font-size: 8px; letter-spacing: 1px; margin-bottom: 17px; }\r
.auth-side h2 { font-size: 45px!important; line-height: 1.04!important; letter-spacing: -2px!important; }\r
.auth-side p { font-size: 12px; color: var(--muted); line-height: 1.8; margin: 17px 0 0; }\r
.auth-illustration { display: flex; align-items: center; margin: -10px -30px; min-height: 125px; }\r
.auth-illustration svg { width: 62%; height: 160px; transform: rotate(-12deg); filter: drop-shadow(0 12px 10px #0000000c); }\r
.auth-illustration svg+svg { margin-left: -24%; transform: rotate(10deg); }\r
.auth-perks { display: grid; gap: 15px; padding-top: 22px; margin-top: auto; border-top: 1px solid var(--line); font-size: 11px; }\r
.auth-perks > span { display: flex; align-items: center; gap: 10px; }\r
.auth-perks .icon { color: var(--ok); width: 17px; height: 17px; }\r
.auth-modal .auth-body { overflow-y: auto; overscroll-behavior: contain; padding: 30px; display: flex; flex-direction: column; gap: 17px; min-height: 0; }\r
.auth-heading { display: flex; gap: 10px; justify-content: space-between; align-items: flex-start; }\r
.auth-heading .eyebrow { font-size: 8px; letter-spacing: 1.1px; margin-bottom: 10px; }\r
.auth-heading h2 { font-size: 26px!important; letter-spacing: -.9px!important; line-height: 1.15; }\r
.auth-heading p { font-size: 12px; color: var(--muted); margin: 9px 0 0; line-height: 1.5; }\r
.auth-heading .icon-button { flex-shrink: 0; width: 36px; height: 36px; min-height: 36px; background: var(--soft); border-radius: 50%; margin-right: -6px; }\r
.auth-tabs { flex-shrink: 0; position: relative; isolation: isolate; }\r
.auth-tabs::before {\r
  content: '';\r
  position: absolute;\r
  inset: 4px auto 4px 4px;\r
  width: calc(50% - 4px);\r
  background: var(--card);\r
  border-radius: 7px;\r
  box-shadow: 0 2px 6px #0001;\r
  pointer-events: none;\r
}\r
.auth-tabs:has([data-x=signup].on)::before { transform: translateX(100%); }\r
.auth-modal .auth-tabs button { position: relative; color: var(--muted); }\r
.auth-modal .auth-tabs button.on { background: transparent; box-shadow: none; color: var(--fg); font-weight: 650; }\r
.auth-modal .auth-tabs button:focus-visible { outline-offset: -2px; }\r
.auth-modal { grid-template-rows: minmax(0, 1fr); }\r
.auth-modal .auth-body { overflow-x: hidden; max-height: inherit; }\r
.auth-modal .auth-body > * { flex-shrink: 0; }\r
@media (prefers-reduced-motion:no-preference) {\r
  .auth-tabs::before { transition: transform .3s cubic-bezier(.22,.75,.25,1); }\r
  .auth-modal .auth-tabs button { transition: color .22s; }\r
  .auth-input-wrap input { transition: border-color .18s, box-shadow .18s; }\r
  .auth-input-wrap input:focus { box-shadow: 0 0 0 5px color-mix(in srgb,var(--accent) 12%,transparent); }\r
  .auth-submit .icon,.role-option .icon { transition: transform .2s; }\r
  .auth-submit:hover .icon { transform: translateX(4px); }\r
  .role-option:hover .icon { transform: translateY(-2px); }\r
  .auth-error,.field-error,.demo-credentials[open] .demo-credentials-grid { animation: arrive .21s ease-out; }\r
}\r
.auth-field { display: grid; gap: 7px; }\r
.auth-field > label { display: flex; gap: 8px; align-items: center; font-size: 12px; font-weight: 600; }\r
.optional-label { font-size: 10px; color: var(--muted); font-weight: 400; }\r
.auth-modal [data-a=google] { min-height:46px; font-size:14px; font-weight:600; border-radius:12px; background:var(--card); }\r
.auth-modal [data-a=google]:hover { background:var(--soft); }\r
.auth-input-wrap { position: relative; }\r
.auth-modal .auth-input-wrap input { width: 100%; font-size: 14px; min-height: 47px; padding: 11px 13px; background: var(--bg); border-radius: 10px; }\r
.auth-input-wrap:has(.password-toggle) input { padding-right: 64px; }\r
.password-toggle { position: absolute; top: 2px; right: 2px; height: 43px; min-height: 43px; border: 0; background: transparent; font-size: 11px; font-weight: 600; padding: 8px 12px; color: var(--muted); }\r
.password-toggle:hover { color: var(--accent); box-shadow: none; }\r
.field-hint { font-size: 10px; color: var(--muted); line-height: 1.55; }\r
.field-error { color: var(--bad); font-size: 11px; line-height: 1.5; }\r
.auth-input-wrap input[aria-invalid=true] { border-color: var(--bad); }\r
.auth-error { padding: 12px 14px; border-radius: 10px; background: color-mix(in srgb,var(--bad) 8%,var(--card)); border: 1px solid color-mix(in srgb,var(--bad) 30%,var(--card)); color: var(--bad); font-size: 12px; line-height: 1.6; }\r
.role-picker { margin: 0; padding: 0; border: 0; min-width: 0; }\r
.role-picker legend { font-size: 12px; font-weight: 600; margin-bottom: 8px; }\r
.role-picker > div { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; }\r
.role-option { cursor: pointer; position: relative; }\r
.role-option input { position: absolute; opacity: 0; width: 1px; height: 1px; min-height: 0; }\r
.role-option > span { display: flex; align-items: center; justify-content: center; gap: 7px; border: 1px solid var(--line); border-radius: 10px; font-size: 11px; min-height: 48px; background: var(--bg); transition: background .15s,border-color .15s; }\r
.role-option .icon { width: 18px; height: 18px; }\r
.role-option input:checked + span { color: var(--accent); border-color: var(--accent); background: color-mix(in srgb,var(--accent) 7%,var(--card)); font-weight: 650; }\r
.role-option input:focus-visible + span { outline: 3px solid var(--accent); outline-offset: 3px; }\r
.role-option input:disabled + span { opacity: .6; cursor: wait; }\r
.partner-notice { display: flex; gap: 9px; padding: 12px; background: var(--mint); border-radius: 10px; color: var(--ok); font-size: 11px; line-height: 1.55; }\r
.partner-notice .icon { width: 16px; height: 16px; margin-top: 1px; }\r
.auth-modal .auth-submit { width: 100%; min-height: 48px; font-size: 13px; gap: 12px; flex-shrink: 0; }\r
.auth-footnote { margin: 0; font-size: 11px; text-align: center; color: var(--muted); }\r
.auth-footnote .link { font-size: 11px; min-height: 32px; text-decoration: none; font-weight: 600; }\r
.auth-modal .demo-credentials { margin-top: 0; padding-top: 16px; border-top: 1px solid var(--line); }\r
.demo-credentials summary { display: flex; align-items: center; justify-content: space-between; gap: 10px; list-style: none; min-height: 36px; font-size: 11px; color: var(--muted); cursor: pointer; }\r
.demo-credentials summary::-webkit-details-marker { display: none; }\r
.demo-credentials summary > span { border: 1px solid var(--line); font-size: 9px; padding: 2px 7px; border-radius: 5px; }\r
.demo-credentials summary > span::after { content: ' +'; }\r
.demo-credentials[open] summary > span::after { content: ' −'; }\r
.demo-credentials > p { color: var(--muted); font-size: 10px; margin: 5px 0 12px; }\r
.demo-credentials-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\r
.demo-account { display: grid; gap: 4px; text-align: left; padding: 10px!important; min-width: 0; min-height: 55px!important; }\r
.demo-account strong { font-size: 11px!important; }\r
.demo-account small { color: var(--muted); font-size: 9px!important; overflow-wrap: anywhere; }\r
.auth-spinner { width: 16px; height: 16px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: auth-spin .7s linear infinite; }\r
@keyframes auth-spin { to { transform: rotate(360deg); } }\r
@media(max-height:740px) {\r
  .auth-side .auth-perks { display: none; }\r
}\r
@media(max-height:590px) {\r
  .auth-side .auth-illustration { display: none; }\r
}\r
@media(max-width:780px) {\r
  .auth-modal { grid-template-columns: .8fr 1.2fr; }\r
  .auth-modal .auth-side { padding: 28px; }\r
  .auth-side h2 { font-size: 36px!important; }\r
  .auth-modal .auth-body { padding: 25px; }\r
}\r
@media(max-width:640px) {\r
  .auth-modal { grid-template-columns: 1fr; max-height: calc(100dvh - 24px); width: min(440px,100%); border-radius: 20px; }\r
  .auth-modal .auth-side { display: none; }\r
  .auth-modal .auth-body { padding: 25px 20px; gap: 16px; }\r
  .auth-modal .auth-input-wrap input { font-size: 16px; }\r
  .auth-heading h2 { font-size: 25px!important; }\r
  .auth-field > label { font-size: 13px; }\r
  .role-option > span { font-size: 12px; }\r
  .auth-heading .eyebrow { font-size: 7px; }\r
  .auth-footnote,.auth-footnote .link { font-size: 12px; }\r
  .auth-footnote .link { min-height: 40px; }\r
  .field-hint,.field-error { font-size: 11px; }\r
  .demo-credentials summary { min-height: 44px; font-size: 12px; }\r
}\r
@media(prefers-reduced-motion:reduce) {\r
  .auth-spinner { animation: none; }\r
}\r
`,Hr=`body:has(.bag-panel) { overflow: hidden; }
.drawer.bag-panel {
  --gutter: clamp(16px, 5vw, 26px);
  width: min(464px, 100%);
  gap: 0;
  padding: 0;
  animation: none;
  background: var(--bg);
  overflow: hidden;
  font-size: 14px;
  box-shadow: -16px 0 60px #0002;
}
.bag-header, .bag-section, .bag-footer > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.bag-header, .bag-footer {
  flex: none;
  background: var(--card);
  padding: 18px var(--gutter);
}
.bag-header { padding-top: max(18px, env(safe-area-inset-top)); border-bottom: 1px solid var(--line); }
.bag-header h2 { margin: 4px 0 0; }
.bag-header .icon-button { border-radius: 50%; background: var(--soft); width: 44px; height: 44px; }
.bag-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 20px var(--gutter); }
.bag-delivery, .bag-payment {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  background: var(--mint);
  border-radius: 16px;
}
.bag-delivery > .icon, .bag-payment > .icon { width: 20px; height: 20px; color: var(--ok); flex: none; }
.bag-delivery > span { margin-left: auto; white-space: nowrap; font-weight: 600; font-size: 12px; }
.bag-delivery span .icon { width: 15px; height: 15px; vertical-align: middle; }
.bag-panel small, .bag-note, .bag-units { display: block; color: var(--muted); font-size: 12px; line-height: 1.5; margin-top: 4px; }
.bag-section { margin: 14px 0 6px; }
.bag-section h3 { margin: 0; font-size: 16px; }
.bag-section .link, .bag-line .bag-remove { min-height: 44px; font-size: 13px; font-weight: 600; }
.bag-items { list-style: none; margin: 0; padding: 0 14px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; }
.bag-line {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px 12px;
  padding: 16px 0;
}
.bag-line + .bag-line { border-top: 1px solid var(--line); }
.bag-art { display: grid; place-items: center; height: 64px; background: var(--soft); border-radius: 12px; }
.bag-art svg { width: 100%; }
.bag-description { overflow-wrap: anywhere; }
.bag-price { justify-self: end; font-variant-numeric: tabular-nums; }
.bag-line .bag-remove { grid-column: 1; justify-self: start; background: none; border: none; color: var(--muted); padding: 0; }
.bag-line .bag-remove:hover { color: var(--fg); text-decoration: underline; }
.bag-line .qty { grid-column: 2 / -1; justify-self: end; background: var(--accent); color: var(--accent-fg); border-radius: 12px; }
.bag-line .qty button { min-width: 44px; min-height: 44px; font-size: 18px; }
.bag-line .qty button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
.bag-units { grid-column: 2 / -1; margin: 0; }
.bag-payment { margin-top: 16px; background: var(--card); border: 1px solid var(--line); }
.bag-note { margin: 14px 4px; }
.bag-warning { padding: 12px 16px; margin: 12px 0; border-radius: 12px; background: var(--peach); line-height: 1.5; }
.bag-footer { border-top: 1px solid var(--line); padding-bottom: max(16px, env(safe-area-inset-bottom)); }
.bag-footer strong { font-size: 23px; letter-spacing: -.5px; }
.bag-footer .pri { margin-top: 14px; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%; min-height: 52px; border-radius: 14px; }
.bag-panel[aria-busy=true] button { cursor: progress; opacity: .7; }
@media (max-width: 380px) {
  .bag-line { grid-template-columns: 48px minmax(0, 1fr) auto; gap: 8px; }
  .bag-delivery { flex-wrap: wrap; padding: 12px; }
}
@media (max-height: 480px) {
  .bag-header, .bag-footer { padding-block: 8px; }
  .bag-header .eyebrow { display: none; }
  .bag-footer .pri { margin-top: 5px; min-height: 44px; }
}
`,Vr=`.order-page {
  --inset: clamp(18px, 3vw, 32px);
  width: min(100%, 1000px);
  margin: 12px auto 72px;
  font-size: 14px;
}
.order-heading, .order-top, .order-body, .order-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.order-heading h1 { margin: 6px 0 0; font-size: clamp(30px, 4vw, 44px); letter-spacing: -.055em; line-height: 1.1; }
.order-heading button, .order-shop, .order-tabs, .order-tabs button, .order-status, .order-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.order-heading button { font-weight: 600; font-size: 13px; padding-inline: 16px; }
.order-heading button .icon { width: 17px; transform: rotate(180deg); }
.order-tabs { margin: 22px 0; gap: 20px; border-bottom: 1px solid var(--line); }
.order-tabs button {
  position: relative;
  padding: 0 4px 10px;
  border: 0;
  border-bottom: 3px solid transparent;
  background: transparent;
  border-radius: 0;
  font-weight: 600;
  color: var(--muted);
}
.order-tabs button:hover, .order-tabs [aria-pressed=true] { color: var(--fg); }
.order-tabs i { position: absolute; inset: auto 0 -3px; height: 3px; background: var(--accent); border-radius: 4px; transform-origin: left; }
.order-tabs span { background: var(--soft); padding: 3px 7px; border-radius: 12px; font-size: 11px; }
.order-tabs [aria-pressed=true] span { background: var(--fg); color: var(--bg); }
.order-card, .order-empty {
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--card);
  box-shadow: var(--shadow);
  margin: 0 0 22px;
  overflow: hidden;
}
.order-top { padding: 24px var(--inset); }
.order-active { background: linear-gradient(115deg, color-mix(in srgb, var(--peach) 48%, transparent), transparent 48%) var(--card); }
.order-active .order-symbol { background: var(--accent); color: var(--accent-fg); }
.order-status { gap: 15px; }
.order-symbol {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: 16px;
  background: var(--peach);
  color: var(--accent);
}
.order-symbol .icon { width: 25px; height: 25px; }
.order-delivered .order-symbol { background: var(--mint); color: var(--ok); }
.order-cancelled .order-symbol { background: var(--soft); color: var(--muted); }
.order-card h2 { font-size: 21px; letter-spacing: -.035em; line-height: 1.15; margin: 0; }
.order-meta, .order-card small, .order-reason { display: block; font-size: 13px; margin-top: 5px; color: var(--muted); line-height: 1.45; }
.order-reason { margin: 0 var(--inset) 18px; }
.order-total { text-align: right; flex: none; }
.order-total strong { font-size: 24px; letter-spacing: -.045em; }
.order-track {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0 var(--inset) 24px;
  background: var(--bg);
  border-radius: 16px;
  padding: 22px 0 18px;
}
.order-track li { position: relative; text-align: center; font-size: 13px; color: color-mix(in srgb,var(--muted) 78%,var(--fg)); }
.order-track li:not(:first-child)::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 3px;
  top: 18px;
  right: 50%;
  background: var(--line);
}
.order-track span {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin: 0 auto 10px;
  background: var(--bg);
  border: 2px solid var(--line);
  border-radius: 50%;
}
.order-track .current, .order-track .past { color: var(--fg); font-weight: 650; }
.order-track li:is(.current,.past)::before, .order-track :is(.current,.past) span { background: var(--accent); border-color: var(--accent); }
.order-track .past .icon { width: 15px; height: 15px; color: var(--accent-fg); stroke-width: 3; }
.order-track span .icon { width: 18px; height: 18px; }
.order-track .current span { color: var(--accent-fg); border: 3px solid var(--bg); box-shadow: 0 0 0 2px var(--accent); }
.order-track .current span::after { content: ''; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--accent); }
.order-body { border-top: 1px solid var(--line); padding: 22px var(--inset); }
.order-products { min-width: 0; display: grid; gap: 14px; overflow-wrap: anywhere; }
.order-shop { font-size: 13px; font-weight: 600; gap: 7px; }
.order-shop .icon { width: 17px; height: 17px; color: var(--muted); }
.order-item { gap: 14px; font-size: 15px; }
.order-art { display: grid; place-items: center; width: 68px; height: 64px; flex: none; background: var(--soft); border-radius: 14px; }
.order-art svg { max-width: 100%; }
.order-code { position: relative; }
.order-code::before { content: ''; position: absolute; inset: 20% auto 20% 0; width: 3px; background: var(--ok); border-radius: 0 4px 4px 0; }
.order-code { background: var(--mint); border-radius: 16px; padding: 18px; width: min(46%, 378px); flex: none; }
.order-code small { color: var(--fg); opacity: .82; font-size: 12px; }
.order-code b { border: 1px dashed var(--ok); background: var(--card); font-size: 22px; letter-spacing: .16em; padding: 10px 9px 10px 13px; border-radius: 10px; font-variant-numeric: tabular-nums; }
.order-actions { padding: 0 var(--inset) 18px; text-align: right; }
.order-actions button { font-size: 13px; color: var(--fg); }
.order-actions button:hover { background: var(--peach); }
.order-confirm:not([hidden]) { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
.order-confirm [data-a=cancel] { background: var(--peach); border-color: transparent; }
.order-empty { margin-top: 26px; text-align: center; padding: 52px 20px; }
.order-empty > .icon { width: 58px; height: 58px; padding: 13px; background: var(--peach); color: var(--accent); border-radius: 18px; }
.order-empty p { color: var(--muted); margin-bottom: 24px; }
@keyframes order-signal {
  from { transform: scale(1); opacity: .55; }
  75%, to { transform: scale(1.42); opacity: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .order-track .current span::after { animation: order-signal 2.6s ease-out infinite; }
  .order-art svg, .order-heading .icon { transition: transform .3s ease; }
  .order-card { transition: box-shadow .3s, border-color .3s; }
  @media (hover: hover) {
    .order-card:hover { border-color: color-mix(in srgb,var(--accent) 32%,var(--line)); box-shadow: 0 12px 30px #15170910; }
    .order-item:hover .order-art svg { transform: rotate(-6deg) scale(1.09); }
    .order-heading button:hover .icon { transform: translateX(-3px) rotate(180deg); }
  }
}
@media (max-width: 740px) {
  .order-body { flex-direction: column; align-items: stretch; }
  .order-code { width: 100%; padding: 14px; gap: 12px; }
  .order-actions button { width: 100%; }
  .order-confirm strong { width: 100%; text-align: center; }
  .order-confirm button { flex: 1; }
  .order-tabs { justify-content: space-between; gap: 4px; font-size: 12px; }
  .order-tabs button { padding-inline: 0; gap: 4px; }
  .order-tabs span { padding: 2px 5px; }
}
@media (max-width: 540px) {
  .store-header:has(+ main .order-page) .orders-button { display: none; }
  .order-page { --inset: 14px; }
  .order-heading { gap: 6px; flex-wrap: wrap; }
  .order-heading button { font-size: 12px; padding: 6px 9px; gap: 5px; }
  .order-heading h1 { font-size: 27px; }
  .order-top { padding-block: 18px; align-items: flex-start; gap: 8px; }
  .order-card h2 { font-size: 16px; }
  .order-status { gap: 8px; }
  .order-symbol { width: 32px; height: 32px; border-radius: 10px; }
  .order-symbol .icon { width: 18px; }
  .order-total strong { font-size: 18px; }
  .order-meta, .order-total small { font-size: 11px; }
  .order-track { margin: 0 8px 16px; }
  .order-track li { font-size: 11px; }
  .order-body { padding-block: 16px; }
  .order-code b { font-size: 18px; }
  .order-code small { font-size: 11px; }
}
@media (max-width: 380px) {
  .order-tabs { display: grid; grid-template-columns: repeat(4,1fr); }
  .order-tabs button { flex-direction: column-reverse; gap: 5px; font-size: 11px; }
  .order-symbol { display: none; }
  .order-track li { font-size: 10px; }
}
`,Wr=`.profile-area .profile-trigger, .account-avatar {
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--peach);
  color: var(--fg);
  font-weight: 750;
  letter-spacing: -.04em;
}
.profile-area .profile-trigger { padding: 0; font-size: 13px; }
.profile-trigger[aria-expanded=true] { box-shadow: 0 0 0 2px var(--card), 0 0 0 4px var(--accent); }
.profile-area .profile-menu {
  top: calc(100% + 12px);
  width: min(260px, calc(100vw - 120px));
  border-radius: 18px;
  box-shadow: 0 18px 48px #0002;
  padding: 8px;
}
.profile-menu .profile-summary { padding: 12px; white-space: normal; text-align: left; }
.profile-menu button[role=menuitem] { display: flex; gap: 12px; align-items: center; padding-inline: 12px; font-size: 14px; }
.profile-menu button[role=menuitem]:is(:hover,:focus-visible) { background: var(--soft); outline-offset: -2px; }
.profile-menu .icon { width: 18px; }
.profile-menu [data-a=logout] { color: var(--muted); }
.scrim .account-modal {
  --pad: clamp(16px, 4vw, 26px);
  width: min(492px, 100%);
  max-height: calc(100dvh - 48px);
  padding: 0;
  border-radius: 24px;
  box-shadow: 0 24px 100px #0003;
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  font-size: 14px;
}
.account-header {
  display: grid;
  grid-template-columns: auto minmax(0,1fr) auto;
  align-items: center;
  gap: 15px;
  padding: var(--pad);
  background: radial-gradient(circle at 90% 145%, transparent 68px, #ffffff24 69px 70px, transparent 71px 95px, #ffffff24 96px 97px, transparent 98px), var(--mint);
}
.account-header h2 { font-size: clamp(20px, 5vw, 26px); letter-spacing: -.045em; margin: 4px 0 0; line-height: 1.15; overflow-wrap: anywhere; }
.account-avatar { width: 56px; height: 56px; font-size: 21px; background: var(--accent); color: var(--accent-fg); }
.account-header .icon-button { width: 44px; height: 44px; background: var(--card); border-radius: 50%; }
.account-tabs, .theme-options, .account-shortcuts { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; }
.account-tabs { margin: 20px var(--pad) 0; border-radius: 14px; background: var(--soft); padding: 4px; gap: 2px; }
.account-tabs button { background: transparent; border: none; font-size: 13px; font-weight: 600; color: var(--muted); padding-inline: 0; }
.account-tabs button[aria-pressed=true] { background: var(--card); color: var(--fg); box-shadow: 0 2px 6px #0001; }
.account-content { overflow: auto; overscroll-behavior: contain; padding: var(--pad); }
.account-shortcuts { grid-template-columns: repeat(2,minmax(0,1fr)); }
.account-shortcuts button, .account-area, .account-link { display: flex; gap: 10px; align-items: center; padding: 16px 12px; text-align: left; font-size: 13px; font-weight: 650; }
.account-shortcuts button { border: none; background: var(--peach); }
.account-shortcuts button + button { background: var(--lavender); }
.account-shortcuts .icon:last-child, .account-link .icon { width: 16px; margin-left: auto; }
.account-content small { display: block; margin-top: 4px; font-size: 12px; font-weight: 400; }
.account-info { margin: 12px 0 16px; }
.account-info div { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.account-info dt, .account-note, .account-faq p { color: color-mix(in srgb,var(--muted) 75%,var(--fg)); }
.account-info dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }
.account-area { background: var(--bg); border-radius: 14px; }
.account-area .icon { color: var(--ok); }
.appearance { padding: 0; border: none; margin: 0; min-width: 0; }
.appearance legend, .account-content h3 { margin: 0 0 15px; padding: 0; font-size: 18px; font-weight: 700; letter-spacing: -.03em; }
.theme-options label { position: relative; border: 2px solid var(--line); padding: 5px; border-radius: 14px; text-align: center; cursor: pointer; font-size: 13px; }
.theme-options input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
.theme-options label:has(:checked) { border-color: var(--accent); }
.theme-options label:has(:focus-visible) { outline: 2px solid var(--fg); outline-offset: 3px; }
.theme-options strong { display: block; padding: 10px 0 6px; }
.theme-sample { display: grid; place-items: center; height: 72px; border-radius: 9px; background: #f3eee4; color: #262721; }
.sample-dark { background: #232722; color: #ff9b71; }
.sample-system { background: linear-gradient(120deg,#f3eee4 50%,#232722 50%); color: #f27341; }
.theme-sample .icon { width: 27px; height: 27px; }
.account-note, .account-faq p { margin: 15px 0 0; font-size: 13px; line-height: 1.6; }
.account-faq details { border-bottom: 1px solid var(--line); }
.account-faq summary { display: flex; justify-content: space-between; gap: 12px; align-items: center; min-height: 48px; cursor: pointer; font-weight: 600; }
.account-faq summary::after { content: '+'; color: var(--accent); font-size: 20px; }
.account-faq details[open] summary::after { content: '−'; }
.account-faq p { margin: 0 0 14px; }
.account-content .account-link { width: 100%; margin-top: 20px; background: var(--soft); border: 0; }
@media (prefers-reduced-motion:no-preference) {
  .account-header .icon, .account-content .icon, .theme-options label { transition: transform .24s ease, border-color .2s; }
  .account-faq details[open] p { animation: arrive .22s ease-out; }
  @media (hover:hover) {
    .account-header button:hover .icon { transform: rotate(90deg); }
    .account-content button:hover .icon:last-child { transform: translateX(3px); }
    .theme-options label:hover { transform: translateY(-3px); }
    .theme-options label:hover .icon { transform: scale(1.12) rotate(-10deg); }
  }
}
@media (max-width: 480px) {
  .scrim .account-modal { max-height: calc(100dvh - 24px); border-radius: 20px; }
  .account-avatar { width: 44px; height: 44px; font-size: 17px; }
  .account-header { gap: 10px; }
  .account-shortcuts button { gap: 7px; padding: 14px 10px; }
  .account-shortcuts .icon:last-child { display: none; }
}
@media (max-height: 480px) {
  .scrim .account-modal { overflow: auto; }
  .account-content { overflow: visible; }
}
body:has(#logout-dialog[open]) { overflow: hidden; }
#logout-dialog {
  width: min(400px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 0;
  color: var(--fg);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 24px;
  box-shadow: 0 24px 80px #0003;
}
#logout-dialog::backdrop { background: #151b1780; backdrop-filter: blur(6px); }
.logout-content { padding: clamp(20px, 5vw, 30px); text-align: center; }
.logout-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  margin: 0 auto;
  background: var(--peach);
  color: var(--accent);
  border-radius: 18px;
}
.logout-icon .icon { width: 26px; height: 26px; }
.logout-content h2 { margin: 16px 0 8px; font-size: 24px; letter-spacing: -.04em; }
.logout-content p { margin: 0; font-size: 14px; line-height: 1.55; color: color-mix(in srgb,var(--muted) 75%,var(--fg)); }
.logout-content [role=alert] { margin-top: 12px; color: var(--fg); background: var(--peach); padding: 10px; border-radius: 10px; }
.logout-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px; }
.logout-actions button { padding: 12px 6px; font-size: 14px; font-weight: 600; }
.logout-actions button:disabled { opacity: .65; cursor: wait; }
@media (prefers-reduced-motion:no-preference) {
  #logout-dialog[open] { animation: arrive .22s ease-out; }
}
`,Gr=`.partner-header .bar, .workspace.wrap { max-width: 1180px; }
.partner-header .bar { gap: 12px; }
.partner-header .bar button { font-size: 13px; font-weight: 600; }
.partner-header .pill { background: var(--soft); color: var(--fg); }
.workspace { --tint: var(--mint); font-size: 14px; padding-top: 24px; overflow-wrap: anywhere; }
.workspace[data-role=rider] { --tint: var(--peach); }
.workspace[data-role=admin] { --tint: var(--lavender); }
.workspace .work-hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  background: var(--tint);
  padding: clamp(22px, 4vw, 42px);
  border-radius: 24px;
  overflow: hidden;
  isolation: isolate;
}
.work-hero h1 { font-size: clamp(30px, 4vw, 48px); letter-spacing: -.055em; line-height: 1.08; }
.work-hero p { margin: 8px 0 0; font-size: 15px; color: var(--fg); }
.work-emblem {
  flex: none;
  display: grid;
  place-items: center;
  width: clamp(66px, 11vw, 116px);
  aspect-ratio: 1;
  background: var(--fg);
  color: var(--bg);
  border-radius: 30%;
  transform: rotate(-9deg);
  margin-right: 6%;
  box-shadow: 0 0 0 20px #ffffff24, 0 0 0 54px #ffffff1c, 0 0 0 98px #ffffff13;
}
.work-emblem .icon { width: 55%; height: 55%; stroke-width: 1.45; }
.work-metrics, .work-list { display: grid; gap: 14px; grid-template-columns: repeat(3,minmax(0,1fr)); }
.work-metrics { margin: 18px 0 26px; }
.work-metrics > div, .work-card, .work-empty {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: clamp(16px, 2vw, 24px);
}
.work-metrics > div { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 6px; }
.work-metrics .icon { grid-area: 1 / 2 / 3; padding: 11px; width: 44px; height: 44px; border-radius: 14px; background: var(--tint); }
.work-metrics span { color: var(--muted); font-size: 13px; font-weight: 600; }
.work-metrics strong { letter-spacing: -.045em; font-size: clamp(24px, 3vw, 34px); line-height: 1; }
.work-tabs, .work-tools, .work-line, .work-note, .work-tools label, .work-line a {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.work-tabs { padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.work-tabs button { font-weight: 600; font-size: 13px; border-radius: 26px; }
.work-tabs span { font-size: 11px; margin-left: 5px; opacity: .78; }
.work-tabs [aria-pressed=true] { background: var(--fg); color: var(--bg); }
.work-tools { justify-content: space-between; margin: 22px 0 16px; }
.work-tools h2 { margin: 0; font-size: 25px; letter-spacing: -.04em; }
.work-tools label { background: var(--card); padding: 0 14px; border-radius: 14px; border: 1px solid var(--line); flex-wrap: nowrap; }
.work-tools label:focus-within { border-color: var(--accent); }
.work-tools input { border: 0; padding: 0; outline: none; min-height: 44px; width: 100%; }
.work-tools .icon { color: var(--muted); }
.work-list { grid-template-columns: repeat(2,minmax(0,1fr)); align-items: start; }
.work-list > :only-child { grid-column: 1 / -1; }
.work-card p, .work-note, .work-empty { color: color-mix(in srgb,var(--muted) 75%,var(--fg)); line-height: 1.6; }
.work-line strong { font-size: 16px; letter-spacing: -.025em; }
.work-price { margin-left: auto; font-size: 19px; letter-spacing: -.04em; }
.work-line a { color: var(--fg); margin-left: auto; text-underline-offset: 4px; }
.work-line a .icon { color: var(--accent); }
.work-card button, .work-note button { font-size: 13px; font-weight: 600; }
.work-card button[aria-busy] { opacity: .6; }
.work-line input, .work-line select { min-height: 44px; max-width: 100%; }
.work-line input[type=number] { width: 90px; }
.work-line input[inputmode=numeric] { width: 138px; }
.work-verify { border-top: 1px solid var(--line); padding-top: 16px; margin-top: 16px; }
.work-verify > * { flex: 1 1 140px; }
.work-art { width: 58px; background: var(--soft); border-radius: 12px; }
.work-art svg { display: block; width: 100%; }
.work-code { background: var(--mint); border-radius: 10px; padding: 10px 14px; font-size: 20px; letter-spacing: .16em; }
.work-note { background: var(--soft); padding: 14px 18px; border-radius: 14px; margin: 14px 0; font-size: 13px; }
.work-note > button { margin-left: auto; }
.work-badge { border-radius: 20px; font-size: 12px; background: var(--peach); color: var(--fg); font-weight: 600; padding: 5px 10px; text-transform: capitalize; }
.work-badge:is([data-status=approved],[data-status=delivered],[data-status=ready_for_pickup]) { background: var(--mint); }
.work-badge:is([data-status=cancelled],[data-status=suspended]) { background: var(--soft); }
.work-empty { text-align: center; padding: 44px 18px; }
.work-empty .icon { width: 52px; height: 52px; padding: 12px; border-radius: 16px; background: var(--tint); color: var(--fg); }
.work-empty p { margin: 8px 0 0; }
.work-card summary { cursor: pointer; font-weight: 600; }
.work-card pre { white-space: pre-wrap; overflow-wrap: anywhere; }
@media (prefers-reduced-motion:no-preference) {
  .work-card, .work-metrics > div, .work-emblem, .work-tabs button { transition: transform .24s, box-shadow .24s, border-color .24s; }
  .work-card[open] pre { animation: arrive .22s ease-out; }
  @media (hover:hover) {
    .work-hero:hover .work-emblem { transform: rotate(0) scale(1.05); }
    .work-card:hover, .work-metrics > div:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
    .workspace button:hover { border-color: var(--accent); }
  }
}
@media (max-width: 800px) {
  .work-list { grid-template-columns: minmax(0,1fr); }
  .work-metrics .icon { display: none; }
  .work-metrics > div { grid-template-columns: 1fr; gap: 8px; }
}
@media (max-width: 540px) {
  .workspace { padding-top: 12px; }
  .work-hero p { font-size: 13px; }
  .work-emblem { margin-right: 0; }
  .work-metrics { gap: 7px; margin: 12px 0 18px; }
  .work-metrics > div { padding: 12px 9px; border-radius: 12px; align-content: space-between; }
  .work-metrics span { font-size: 11px; }
  .work-metrics strong { font-size: 21px; }
  .work-tabs { gap: 6px; }
  .work-tabs button { flex: auto; font-size: 12px; padding-inline: 8px; }
  .work-tools label { width: 100%; }
  .workspace :is(input,select) { font-size: 16px; }
  .work-line a { margin-left: 0; min-height: 44px; }
  .work-line .work-price { font-size: 16px; }
}

/* Rider dashboard */
.workspace[data-role=rider] { max-width: 1040px; --tint: var(--mint); }
[data-role=rider] .work-hero {
  background: linear-gradient(110deg,#19352b,#315444);
  color: #fff9ed;
  padding-block: 26px;
}
[data-role=rider] .work-hero .eyebrow { color: #c5e3b4; text-transform: uppercase; }
[data-role=rider] .work-hero h1 span { color: #ff956a; }
[data-role=rider] .work-hero p { color: #e3ebde; }
.rider-art { width: min(42%, 330px); flex: none; margin-block: -22px; }
[data-role=rider] .work-metrics > :nth-child(2) .icon { background: var(--peach); }
[data-role=rider] .work-metrics > :last-child .icon { background: var(--lavender); }
[data-role=rider] .work-tools h2 { margin-right: auto; }
.rider-refresh, .rider-summary, .rider-stops > div, .rider-package, .rider-directions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.rider-refresh { font-size: 13px; font-weight: 600; min-width: 110px; justify-content: center; }
.rider-refresh .icon, .rider-directions .icon, .rider-package .icon { flex: none; width: 17px; height: 17px; }
.rider-summary { justify-content: space-between; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.rider-summary strong { font-size: 19px; letter-spacing: -.04em; }
.rider-cash { display: grid; text-align: right; gap: 3px; flex: none; }
.rider-cash b { font-size: 22px; letter-spacing: -.04em; }
.rider-stops { display: grid; gap: 22px; margin: 20px 0; }
.rider-stops > div { position: relative; gap: 14px; }
.rider-stops > div:first-child::after {
  content: ''; position: absolute; top: calc(50% + 20px); left: 19px;
  height: 22px; border-left: 2px dashed var(--muted);
}
.rider-stops > div > span { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border-radius: 50%; background: var(--soft); }
.rider-stops .next-stop > span { background: var(--peach); color: var(--accent); }
.rider-stops .past-stop > span { background: var(--mint); color: var(--ok); }
.rider-stops small, .rider-cash small, .rider-history small { display: block; color: color-mix(in srgb,var(--muted) 75%,var(--fg)); font-size: 12px; }
.rider-stops strong { display: block; margin-top: 3px; font-size: 16px; }
.rider-directions { min-height: 46px; background: var(--mint); color: var(--fg); border-radius: 12px; padding: 10px 14px; font-weight: 600; text-decoration: none; }
.rider-directions .icon:last-child { margin-left: auto; transform: rotate(-45deg); }
.rider-package { margin: 18px 0; font-size: 13px; line-height: 1.5; }
.rider-task { border-top: 1px solid var(--line); }
.rider-task p { font-size: 13px; margin: 14px 0 10px; }
.rider-task .work-verify { margin: 0; padding: 0; border: 0; }
.rider-task button.pri { width: 100%; min-height: 50px; font-size: 14px; }
.rider-task input[inputmode=numeric] { font-size: 20px; text-align: center; letter-spacing: .3em; min-height: 50px; background: var(--bg); border-radius: 12px; }
.rider-task input::placeholder { font-size: 14px; letter-spacing: normal; }
.rider-history .work-line + .work-line { margin-top: 20px; }
.rider-waiting .work-line + .work-line { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--line); }
.rider-waiting .icon { color: var(--ok); }
.rider-waiting p { margin: 14px 0 0; padding: 12px 14px; background: var(--soft); border-radius: 12px; font-size: 13px; }
@media (min-width: 801px) {
  .rider-job:only-child {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 36px;
    align-items: center;
  }
  .rider-job:only-child[hidden] { display: none; }
  .rider-job:only-child .rider-summary { grid-column: 1 / -1; }
  .rider-job:only-child .rider-stops { grid-row: 2 / 4; }
  .rider-job:only-child .rider-directions { grid-column: 1; grid-row: 4; }
  .rider-job:only-child .rider-task { grid-column: 2; grid-row: 3 / 5; }
}
@media (max-width: 540px) {
  [data-role=rider] .work-hero { padding: 18px 14px; gap: 0; border-radius: 17px; }
  [data-role=rider] .work-hero h1 { font-size: 25px; }
  [data-role=rider] .work-hero .eyebrow { font-size: 8px; }
  [data-role=rider] .work-hero p { font-size: 12px; }
  [data-role=rider] .work-tools { margin: 12px 0; }
  [data-role=rider] .work-tools:has(label) h2 { display: none; }
  [data-role=rider] .work-tools label { flex: 1; min-width: 0; }
  .rider-art { width: 38%; }
  .rider-stops { gap: 18px; margin-block: 14px; }
}
@media (prefers-reduced-motion:no-preference) {
  .rider-refresh[aria-busy=true] .icon { animation: rider-spin .9s linear infinite; }
  .rider-directions .icon:last-child, .scooter { transition: transform .3s ease; }
  .rider-directions:hover .icon:last-child { transform: translate(2px,-2px) rotate(-45deg); }
  .work-hero:hover .scooter { transform: translateX(14px); }
}
@keyframes rider-spin { to { transform: rotate(360deg); } }
`,Yr=`.admin-head, .admin-identity, .admin-mix, .admin-mix dl div, .admin-source, .admin-assign, .admin-filters {
  display: flex;
  align-items: center;
  gap: 10px;
}
.workspace .admin-head { justify-content: space-between; padding: 6px 0 24px; }
.admin-head .eyebrow { text-transform: uppercase; }
.admin-head h1 { font-size: clamp(27px, 4vw, 40px); margin: 6px 0 0; letter-spacing: -.05em; }
.admin-identity { font-weight: 600; }
.admin-identity .icon { padding: 9px; width: 38px; height: 38px; background: var(--lavender); border-radius: 50%; }
.admin-overview { display: grid; grid-template-columns: 1fr 1.15fr 1fr; gap: 16px; margin-bottom: 26px; }
.admin-sales, .admin-mix, .admin-jumps button { border-radius: 20px; padding: clamp(16px, 2vw, 26px); }
.admin-sales {
  background: repeating-radial-gradient(circle at 100% 0, transparent 0 20px, #ffffff14 21px 22px, transparent 23px 35px) right top / 50% 100% no-repeat,
              linear-gradient(125deg, #272338, #514672);
  color: #fffaf1;
  display: grid;
  align-content: center;
  gap: 8px;
}
.admin-sales strong { font-size: clamp(30px, 3vw, 42px); letter-spacing: -.04em; }
.admin-sales div { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; color: #eee9ff; border-top: 1px solid #fff3; margin-top: 8px; padding-top: 14px; }
.admin-mix { background: var(--card); border: 1px solid var(--line); gap: clamp(14px, 2vw, 24px); }
.admin-ring {
  display: grid;
  place-items: center;
  flex: none;
  width: min(42%, 120px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(#57a580 var(--delivered), #f18a58 0 var(--ongoing), #a6a1b5 0);
}
.admin-ring div { display: grid; place-content: center; width: 80%; height: 80%; background: var(--card); border-radius: 50%; font-size: 12px; text-align: center; }
.admin-ring b { font-size: 25px; }
.admin-mix dl { flex: 1; font-size: 13px; display: grid; gap: 13px; }
.admin-mix dt::before { content: ''; display: inline-block; width: 9px; height: 9px; margin-right: 7px; border-radius: 50%; background: #f18a58; }
.admin-mix div:nth-child(2) dt::before { background: #57a580; }
.admin-mix div:last-child dt::before { background: #a6a1b5; }
.admin-mix dd { margin-left: auto; font-weight: 700; }
.admin-jumps { display: grid; gap: 12px; }
.admin-jumps button {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 12px;
  align-items: center;
  text-align: left;
  background: var(--peach);
  font-weight: 600;
  border: 0;
}
.admin-jumps button + button { background: var(--mint); }
.admin-jumps b { font-size: 23px; }
.admin-jumps .icon:last-child { width: 17px; }
[data-role=admin] .work-tabs { scroll-margin-top: 110px; }
.admin-filters { flex-wrap: wrap; margin-bottom: 16px; gap: 6px; }
.admin-filters button { font-size: 13px; border-color: transparent; background: none; min-height: 40px; padding: 8px 11px; font-weight: 600; }
.admin-filters button[aria-pressed=true] { background: var(--lavender); }
.admin-filters span { margin-left: 4px; }
.admin-order[data-group=ready] { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }
.admin-order small { display: block; color: var(--muted); margin-top: 6px; }
.admin-source { font-weight: 600; margin-top: 14px; font-size: 14px; }
.admin-source .icon { width: 18px; height: 18px; }
.admin-assign { padding-top: 15px; border-top: 1px solid var(--line); align-items: end; flex-wrap: wrap; }
.admin-assign label { display: grid; gap: 7px; flex: 1 1 185px; min-width: 0; font-size: 13px; }
.admin-assign select { min-height: 46px; width: 100%; }
.admin-assign button { min-height: 46px; }
.admin-partner .work-line:last-child > b { margin-right: auto; }
.admin-partner .work-badge { margin-left: auto; }
.admin-partner .work-line > .icon { padding: 9px; width: 38px; height: 38px; border-radius: 12px; background: var(--tint); }
@media (prefers-reduced-motion:no-preference) {
  .admin-jumps .icon:last-child { transition: transform .22s; }
  .admin-jumps button:hover .icon:last-child { transform: translateX(4px); }
}
@media (max-width: 960px) {
  .admin-overview { grid-template-columns: .9fr 1.1fr; }
  .admin-jumps { grid-column: 1 / -1; grid-template-columns: repeat(2,minmax(0,1fr)); }
  .admin-jumps button { padding: 14px; }
}
@media (max-width: 640px) {
  .admin-identity { display: none; }
  .workspace .admin-head { padding-bottom: 16px; }
  .admin-overview { grid-template-columns: minmax(0,1fr); gap: 10px; margin-bottom: 18px; }
  .admin-sales { grid-template-columns: 1fr 1fr; gap: 4px; }
  .admin-sales strong { grid-column: 1; font-size: 25px; }
  .admin-sales div { grid-area: 1 / 2 / 3 / 3; border-top: 0; border-left: 1px solid #fff3; margin: 0; padding: 0 0 0 14px; flex-direction: column; }
  .admin-sales div b { font-size: 20px; }
  .admin-mix { padding: 12px 20px; gap: 24px; }
  .admin-mix dl { margin: 0; gap: 8px; }
  .admin-ring { width: 88px; }
  .admin-jumps { gap: 8px; }
  .admin-jumps button { grid-template-columns: 1fr auto; padding: 12px; font-size: 12px; gap: 5px; border-radius: 14px; }
  .admin-jumps span { grid-row: 2; grid-column: 1 / -1; }
  .admin-jumps .icon:last-child { display: none; }
  .admin-filters button { font-size: 12px; padding-inline: 4px; min-height: 44px; }
  .admin-assign button { flex: auto; }
  [data-role=admin] .work-tabs, .admin-filters { gap: 3px; flex-wrap: nowrap; }
  [data-role=admin] .work-tabs button, .admin-filters button {
    flex: auto;
    border-radius: 12px;
    font-size: clamp(10px, 2.9vw, 13px);
    padding: 7px 2px;
  }
  [data-role=admin] .work-tabs span, .admin-filters span { display: block; margin: 3px 0 0; }
  [data-role=admin] .work-tools { margin-block: 14px; flex-wrap: nowrap; }
  [data-role=admin] .work-tools h2 { font-size: 19px; }
  [data-role=admin] .work-tools label { min-width: 0; max-width: 60%; padding-inline: 8px; gap: 4px; }
  [data-role=admin] .work-tools input::placeholder { font-size: 13px; }
}
@media (max-width: 375px) {
  .partner-header:has(+ [data-role=admin]) .pill { display: none; }
  .partner-header:has(+ [data-role=admin]) .bar > button:last-child { margin-left: 0; }
}
`,Kr=()=>{};var un={};const Fn=function(r){const e=[];let n=0;for(let t=0;t<r.length;t++){let i=r.charCodeAt(t);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&t+1<r.length&&(r.charCodeAt(t+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++t)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Jr=function(r){const e=[];let n=0,t=0;for(;n<r.length;){const i=r[n++];if(i<128)e[t++]=String.fromCharCode(i);else if(i>191&&i<224){const o=r[n++];e[t++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=r[n++],a=r[n++],c=r[n++],s=((i&7)<<18|(o&63)<<12|(a&63)<<6|c&63)-65536;e[t++]=String.fromCharCode(55296+(s>>10)),e[t++]=String.fromCharCode(56320+(s&1023))}else{const o=r[n++],a=r[n++];e[t++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return e.join("")},Hn={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,t=[];for(let i=0;i<r.length;i+=3){const o=r[i],a=i+1<r.length,c=a?r[i+1]:0,s=i+2<r.length,d=s?r[i+2]:0,p=o>>2,h=(o&3)<<4|c>>4;let f=(c&15)<<2|d>>6,m=d&63;s||(m=64,a||(f=64)),t.push(n[p],n[h],n[f],n[m])}return t.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Fn(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Jr(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,t=[];for(let i=0;i<r.length;){const o=n[r.charAt(i++)],c=i<r.length?n[r.charAt(i)]:0;++i;const d=i<r.length?n[r.charAt(i)]:64;++i;const h=i<r.length?n[r.charAt(i)]:64;if(++i,o==null||c==null||d==null||h==null)throw new Xr;const f=o<<2|c>>4;if(t.push(f),d!==64){const m=c<<4&240|d>>2;if(t.push(m),h!==64){const u=d<<6&192|h;t.push(u)}}}return t},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class Xr extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Zr=function(r){const e=Fn(r);return Hn.encodeByteArray(e,!0)},Vn=function(r){return Zr(r).replace(/\./g,"")},Wn=function(r){try{return Hn.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Qr(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}const et=()=>Qr().__FIREBASE_DEFAULTS__,nt=()=>{if(typeof process>"u"||typeof un>"u")return;const r=un.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},rt=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,tt=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,hn=new Set;function Re(r){hn.has(r)||(hn.add(r),console.warn(`[@firebase/util] ${r}`))}function it(r){if(typeof r!="string")return!1;const e=tt.exec(r);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function ot(r){if(!r||typeof r!="object"||Array.isArray(r))return;const e=r;if("forceEnvironment"in e&&(Re("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const n=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!n||!rt.test(n))Re(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const t of Object.keys(e.emulatorHosts)){const i=e.emulatorHosts[t];it(i)||(Re(`Ignoring \`emulatorHosts.${t}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${t}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[t])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const at=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&Wn(r[1]);return e?ot(JSON.parse(e)):void 0},Ke=()=>{try{return Kr()||et()||nt()||at()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},st=r=>Ke()?.emulatorHosts?.[r],Gn=()=>Ke()?.config,Yn=r=>Ke()?.[`_${r}`];class ct{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,t)=>{n?this.reject(n):this.resolve(t),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,t))}}}function b(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function dt(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(b())}function lt(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function pt(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function ut(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ht(){const r=b();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function gt(){try{return typeof indexedDB=="object"}catch{return!1}}function ft(){return new Promise((r,e)=>{try{let n=!0;const t="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(t);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(t),r(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(n){e(n)}})}const mt="FirebaseError";class $ extends Error{constructor(e,n,t){super(n),this.code=e,this.customData=t,this.name=mt,Object.setPrototypeOf(this,$.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,se.prototype.create)}}class se{constructor(e,n,t){this.service=e,this.serviceName=n,this.errors=t}create(e,...n){const t=n[0]||{},i=`${this.service}/${e}`,o=this.errors[e],a=o?xt(o,t):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new $(i,c,t)}}function xt(r,e){try{let n=0,t="";for(;n<r.length;){const i=r.indexOf("{$",n);if(i===-1){t+=r.substring(n);break}const o=r.indexOf("}",i+2);if(o===-1){t+=r.substring(n);break}const a=r.substring(i+2,o),c=e[a];t+=r.substring(n,i)+(c!=null?String(c):`<${a}?>`),n=o+1}return t}catch{return r}}function bt(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function Y(r,e){if(r===e)return!0;const n=Object.keys(r),t=Object.keys(e);for(const i of n){if(!t.includes(i))return!1;const o=r[i],a=e[i];if(gn(o)&&gn(a)){if(!Y(o,a))return!1}else if(o!==a)return!1}for(const i of t)if(!n.includes(i))return!1;return!0}function gn(r){return r!==null&&typeof r=="object"}function ce(r){const e=[];for(const[n,t]of Object.entries(r))Array.isArray(t)?t.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(t));return e.length?"&"+e.join("&"):""}function vt(r,e){const n=new yt(r,e);return n.subscribe.bind(n)}class yt{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(t=>{this.error(t)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,t){let i;if(e===void 0&&n===void 0&&t===void 0)throw new Error("Missing Observer.");wt(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:t},i.next===void 0&&(i.next=Ue),i.error===void 0&&(i.error=Ue),i.complete===void 0&&(i.complete=Ue);const o=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),o}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(t){typeof console<"u"&&console.error&&console.error(t)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function wt(r,e){if(typeof r!="object"||r===null)return!1;for(const n of e)if(n in r&&typeof r[n]=="function")return!0;return!1}function Ue(){}function Z(r){return r&&r._delegate?r._delegate:r}function Je(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function kt(r){return(await fetch(r,{credentials:"include"})).ok}class K{constructor(e,n,t){this.name=e,this.instanceFactory=n,this.type=t,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}const N="[DEFAULT]";class It{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const t=new ct;if(this.instancesDeferred.set(n,t),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&t.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e?.identifier),t=e?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(t)return null;throw i}else{if(t)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(St(e))try{this.getOrInitializeService({instanceIdentifier:N})}catch{}for(const[n,t]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const o=this.getOrInitializeService({instanceIdentifier:i});t.resolve(o)}catch{}}}}clearInstance(e=N){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=N){return this.instances.has(e)}getOptions(e=N){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,t=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(t))throw Error(`${this.name}(${t}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:t,options:n});for(const[o,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(o);t===c&&a.resolve(i)}return i}onInit(e,n){const t=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(t)??new Set;i.add(e),this.onInitCallbacks.set(t,i);const o=this.instances.get(t);return o&&e(o,t),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const t=this.onInitCallbacks.get(n);if(t)for(const i of t)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let t=this.instances.get(e);if(!t&&this.component&&(t=this.component.instanceFactory(this.container,{instanceIdentifier:_t(e),options:n}),this.instances.set(e,t),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(t,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,t)}catch{}return t||null}normalizeInstanceIdentifier(e=N){return this.component?this.component.multipleInstances?e:N:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function _t(r){return r===N?void 0:r}function St(r){return r.instantiationMode==="EAGER"}class Et{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new It(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}var fn;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(fn||(fn={}));var mn;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(mn||(mn={}));var g;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(g||(g={}));const Tt={debug:g.DEBUG,verbose:g.VERBOSE,info:g.INFO,warn:g.WARN,error:g.ERROR,silent:g.SILENT},At=g.INFO,Ct={[g.DEBUG]:"log",[g.VERBOSE]:"log",[g.INFO]:"info",[g.WARN]:"warn",[g.ERROR]:"error"},$t=(r,e,...n)=>{if(e<r.logLevel)return;const t=new Date().toISOString(),i=Ct[e];if(i)console[i](`[${t}]  ${r.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Kn{constructor(e){this.name=e,this._logLevel=At,this._logHandler=$t,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in g))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Tt[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,g.DEBUG,...e),this._logHandler(this,g.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,g.VERBOSE,...e),this._logHandler(this,g.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,g.INFO,...e),this._logHandler(this,g.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,g.WARN,...e),this._logHandler(this,g.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,g.ERROR,...e),this._logHandler(this,g.ERROR,...e)}}const Pt=(r,e)=>e.some(n=>r instanceof n);let xn,bn;function Rt(){return xn||(xn=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ut(){return bn||(bn=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Jn=new WeakMap,Be=new WeakMap,Xn=new WeakMap,Oe=new WeakMap,Xe=new WeakMap;function Ot(r){const e=new Promise((n,t)=>{const i=()=>{r.removeEventListener("success",o),r.removeEventListener("error",a)},o=()=>{n(D(r.result)),i()},a=()=>{t(r.error),i()};r.addEventListener("success",o),r.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&Jn.set(n,r)}).catch(()=>{}),Xe.set(e,r),e}function zt(r){if(Be.has(r))return;const e=new Promise((n,t)=>{const i=()=>{r.removeEventListener("complete",o),r.removeEventListener("error",a),r.removeEventListener("abort",a)},o=()=>{n(),i()},a=()=>{t(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",o),r.addEventListener("error",a),r.addEventListener("abort",a)});Be.set(r,e)}let je={get(r,e,n){if(r instanceof IDBTransaction){if(e==="done")return Be.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Xn.get(r);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return D(r[e])},set(r,e,n){return r[e]=n,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function Mt(r){je=r(je)}function Dt(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const t=r.call(ze(this),e,...n);return Xn.set(t,e.sort?e.sort():[e]),D(t)}:Ut().includes(r)?function(...e){return r.apply(ze(this),e),D(Jn.get(this))}:function(...e){return D(r.apply(ze(this),e))}}function Nt(r){return typeof r=="function"?Dt(r):(r instanceof IDBTransaction&&zt(r),Pt(r,Rt())?new Proxy(r,je):r)}function D(r){if(r instanceof IDBRequest)return Ot(r);if(Oe.has(r))return Oe.get(r);const e=Nt(r);return e!==r&&(Oe.set(r,e),Xe.set(e,r)),e}const ze=r=>Xe.get(r);function Lt(r,e,{blocked:n,upgrade:t,blocking:i,terminated:o}={}){const a=indexedDB.open(r,e),c=D(a);return t&&a.addEventListener("upgradeneeded",s=>{t(D(a.result),s.oldVersion,s.newVersion,D(a.transaction),s)}),n&&a.addEventListener("blocked",s=>n(s.oldVersion,s.newVersion,s)),c.then(s=>{o&&s.addEventListener("close",()=>o()),i&&s.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const qt=["get","getKey","getAll","getAllKeys","count"],Bt=["put","add","delete","clear"],Me=new Map;function vn(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Me.get(e))return Me.get(e);const n=e.replace(/FromIndex$/,""),t=e!==n,i=Bt.includes(n);if(!(n in(t?IDBIndex:IDBObjectStore).prototype)||!(i||qt.includes(n)))return;const o=async function(a,...c){const s=this.transaction(a,i?"readwrite":"readonly");let d=s.store;return t&&(d=d.index(c.shift())),(await Promise.all([d[n](...c),i&&s.done]))[0]};return Me.set(e,o),o}Mt(r=>({...r,get:(e,n,t)=>vn(e,n)||r.get(e,n,t),has:(e,n)=>!!vn(e,n)||r.has(e,n)}));class jt{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ft(n)){const t=n.getImmediate();return`${t.library}/${t.version}`}else return null}).filter(n=>n).join(" ")}}function Ft(r){return r.getComponent()?.type==="VERSION"}const Fe="@firebase/app",yn="0.16.8";const S=new Kn("@firebase/app"),Ht="@firebase/app-compat",Vt="@firebase/analytics-compat",Wt="@firebase/analytics",Gt="@firebase/app-check-compat",Yt="@firebase/app-check",Kt="@firebase/auth",Jt="@firebase/auth-compat",Xt="@firebase/crashlytics",Zt="@firebase/database",Qt="@firebase/data-connect",ei="@firebase/database-compat",ni="@firebase/functions",ri="@firebase/functions-compat",ti="@firebase/installations",ii="@firebase/installations-compat",oi="@firebase/messaging",ai="@firebase/messaging-compat",si="@firebase/performance",ci="@firebase/performance-compat",di="@firebase/remote-config",li="@firebase/remote-config-compat",pi="@firebase/storage",ui="@firebase/storage-compat",hi="@firebase/firestore",gi="@firebase/ai",fi="@firebase/firestore-compat",mi="firebase",xi="13.5.0";const He="[DEFAULT]",bi={[Fe]:"fire-core",[Ht]:"fire-core-compat",[Wt]:"fire-analytics",[Vt]:"fire-analytics-compat",[Yt]:"fire-app-check",[Gt]:"fire-app-check-compat",[Kt]:"fire-auth",[Jt]:"fire-auth-compat",[Xt]:"fire-cls",[Zt]:"fire-rtdb",[Qt]:"fire-data-connect",[ei]:"fire-rtdb-compat",[ni]:"fire-fn",[ri]:"fire-fn-compat",[ti]:"fire-iid",[ii]:"fire-iid-compat",[oi]:"fire-fcm",[ai]:"fire-fcm-compat",[si]:"fire-perf",[ci]:"fire-perf-compat",[di]:"fire-rc",[li]:"fire-rc-compat",[pi]:"fire-gcs",[ui]:"fire-gcs-compat",[hi]:"fire-fst",[fi]:"fire-fst-compat",[gi]:"fire-vertex","fire-js":"fire-js",[mi]:"fire-js-all"};const ye=new Map,vi=new Map,Ve=new Map;function wn(r,e){try{r.container.addComponent(e)}catch(n){S.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,n)}}function te(r){const e=r.name;if(Ve.has(e))return S.debug(`There were multiple attempts to register component ${e}.`),!1;Ve.set(e,r);for(const n of ye.values())wn(n,r);for(const n of vi.values())wn(n,r);return!0}function Zn(r,e){const n=r.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),r.container.getProvider(e)}function I(r){return r==null?!1:r.settings!==void 0}const yi={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},T=new se("app","Firebase",yi);class wi{constructor(e,n,t){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=t,this.container.addComponent(new K("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw T.create("app-deleted",{appName:this._name})}}const de=xi;function Qn(r,e={}){let n=r;typeof e!="object"&&(e={name:e});const t={name:He,automaticDataCollectionEnabled:!0,...e},i=t.name;if(typeof i!="string"||!i)throw T.create("bad-app-name",{appName:String(i)});if(n||(n=Gn()),!n)throw T.create("no-options");const o=ye.get(i);if(o)if(Y(n,o.options)){if(Y(t,o.config))return o;throw T.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(t)})}else throw T.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});const a=new Et(i);for(const s of Ve.values())a.addComponent(s);const c=new wi(n,t,a);return ye.set(i,c),c}function ki(r=He){const e=ye.get(r);if(!e&&r===He&&Gn())return Qn();if(!e)throw T.create("no-app",{appName:r});return e}function H(r,e,n){let t=bi[r]??r;n&&(t+=`-${n}`);const i=t.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${t}" with version "${e}":`];i&&a.push(`library name "${t}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),S.warn(a.join(" "));return}te(new K(`${t}-version`,()=>({library:t,version:e}),"VERSION"))}const Ii="firebase-heartbeat-database",_i=1,ie="firebase-heartbeat-store";let De=null;function er(){return De||(De=Lt(Ii,_i,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(ie)}catch(n){console.warn(n)}}}}).catch(r=>{throw T.create("idb-open",{originalErrorMessage:r.message})})),De}async function Si(r){try{const n=(await er()).transaction(ie),t=await n.objectStore(ie).get(nr(r));return await n.done,t}catch(e){if(e instanceof $)S.warn(e.message);else{const n=T.create("idb-get",{originalErrorMessage:e?.message});S.warn(n.message)}}}async function kn(r,e){try{const t=(await er()).transaction(ie,"readwrite");await t.objectStore(ie).put(e,nr(r)),await t.done}catch(n){if(n instanceof $)S.warn(n.message);else{const t=T.create("idb-set",{originalErrorMessage:n?.message});S.warn(t.message)}}}function nr(r){return`${r.name}!${r.options.appId}`}const Ei=1024,Ti=30;class Ai{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new $i(n),this._heartbeatsCachePromise=this._storage.read().then(t=>(this._heartbeatsCache=t,t))}async triggerHeartbeat(){try{const n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),t=In();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(i=>i.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:n}),this._heartbeatsCache.heartbeats.length>Ti){const i=Pi(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){S.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=In(),{heartbeatsToSend:n,unsentEntries:t}=Ci(this._heartbeatsCache.heartbeats),i=Vn(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,t.length>0?(this._heartbeatsCache.heartbeats=t,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return S.warn(e),""}}}function In(){return new Date().toISOString().substring(0,10)}function Ci(r,e=Ei){const n=[];let t=r.slice();for(const i of r){const o=n.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),_n(n)>e){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),_n(n)>e){n.pop();break}t=t.slice(1)}return{heartbeatsToSend:n,unsentEntries:t}}class $i{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return gt()?ft().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Si(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return kn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return kn(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}else return}}function _n(r){return Vn(JSON.stringify({version:2,heartbeats:r})).length}function Pi(r){if(r.length===0)return-1;let e=0,n=r[0].date;for(let t=1;t<r.length;t++)r[t].date<n&&(n=r[t].date,e=t);return e}function Ri(r){te(new K("platform-logger",e=>new jt(e),"PRIVATE")),te(new K("heartbeat",e=>new Ai(e),"PRIVATE")),H(Fe,yn,r),H(Fe,yn,"esm2020"),H("fire-js","")}const We="firebase-js-sdk-policy",Ui=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let ge,rr=!1;function tr(r){if(!Ui.some(n=>r.startsWith(n)&&(r.length===n.length||r.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function Oi(){if(ge===void 0){ge=null;const r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{ge=r.createPolicy(We,{createScriptURL:tr})}catch{rr=!0}}return ge}function zi(r,e){tr(e);const n=Oi();if(n){r.src=n.createScriptURL(e);return}try{r.src=e}catch(t){throw rr&&S.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${We}" Trusted Types policy. To fix this, add "${We}" to the trusted-types directive of the page's Content-Security-Policy.`),t}}Ri("");var Mi="firebase",Di="13.5.1";H(Mi,Di,"app");function ir(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Ni=ir,or=new se("auth","Firebase",ir());const we=new Kn("@firebase/auth");function ne(r,...e){we.logLevel<=g.WARN&&we.warn(`Auth (${de}): ${r}`,...e)}function me(r,...e){we.logLevel<=g.ERROR&&we.error(`Auth (${de}): ${r}`,...e)}function P(r,...e){throw Ze(r,...e)}function y(r,...e){return Ze(r,...e)}function oe(r,e,n){const t={...Ni(),[e]:n};return new se("auth","Firebase",t).create(e,{appName:r.name})}function L(r){return oe(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Li(r,e,n){const t=n;if(!(e instanceof t))throw t.name!==e.constructor.name&&P(r,"argument-error"),oe(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ze(r,...e){if(typeof r!="string"){const n=e[0],t=[...e.slice(1)];return t[0]&&(t[0].appName=r.name),r._errorFactory.create(n,...t)}return or.create(r,...e)}function l(r,e,...n){if(!r)throw Ze(e,...n)}function A(r){const e="INTERNAL ASSERTION FAILED: "+r;throw me(e),new Error(e)}function B(r,e){r||A(e)}function Ge(){return typeof self<"u"&&self.location?.href||""}function qi(){return Sn()==="http:"||Sn()==="https:"}function Sn(){return typeof self<"u"&&self.location?.protocol||null}function Bi(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(qi()||pt()||"connection"in navigator)?navigator.onLine:!0}function ji(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}class le{constructor(e,n){this.shortDelay=e,this.longDelay=n,B(n>e,"Short delay should be less than long delay!"),this.isMobile=dt()||ut()}get(){return Bi()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}function Qe(r,e){B(r.emulator,"Emulator should always be set here");const{url:n}=r.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}class ar{static initialize(e,n,t){this.fetchImpl=e,n&&(this.headersImpl=n),t&&(this.responseImpl=t)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;A("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;A("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;A("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}const Fi={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};const Hi=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Vi=new le(3e4,6e4),sr=new WeakMap;function Wi(r){return r instanceof $?sr.get(r):void 0}function en(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function Q(r,e,n,t,i={}){return cr(r,i,async()=>{let o={},a={};t&&(e==="GET"?a=t:o={body:JSON.stringify(t)});const c=ce({...a,key:r.config.apiKey}).slice(1),s=await r._getAdditionalHeaders();s["Content-Type"]="application/json",r.languageCode&&(s["X-Firebase-Locale"]=r.languageCode);const d={method:e,headers:s,...o};return lt()||(d.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Je(r.emulatorConfig.host)&&(d.credentials="include"),ar.fetch()(await dr(r,r.config.apiHost,n,c),d)})}async function cr(r,e,n){r._canInitEmulator=!1;const t={...Fi,...e};try{const i=new Yi(r),o=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const a=await o.json();if("needConfirmation"in a)throw fe(r,"account-exists-with-different-credential",a);if(o.ok&&!("errorMessage"in a))return a;{const c=o.ok?a.errorMessage:a.error.message,[s,d]=c.split(" : ");let p;if(s==="FEDERATED_USER_ID_ALREADY_LINKED")p=fe(r,"credential-already-in-use",a);else if(s==="EMAIL_EXISTS")p=fe(r,"email-already-in-use",a);else if(s==="USER_DISABLED")p=fe(r,"user-disabled",a);else{const h=t[s]||s.toLowerCase().replace(/[_\s]+/g,"-");p=d?oe(r,h,d):y(r,h)}throw o.ok||sr.set(p,o.status),p}}catch(i){if(i instanceof $)throw i;P(r,"network-request-failed",{message:String(i)})}}async function Gi(r,e,n,t,i={}){const o=await Q(r,e,n,t,i);return"mfaPendingCredential"in o&&P(r,"multi-factor-auth-required",{_serverResponse:o}),o}async function dr(r,e,n,t){const i=`${e}${n}?${t}`,o=r,a=o.config.emulator?Qe(r.config,i):`${r.config.apiScheme}://${i}`;return Hi.includes(n)&&(await o._persistenceManagerAvailable,o._getPersistenceType()==="COOKIE")?o._getPersistence()._getFinalTarget(a).toString():a}class Yi{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,t)=>{this.timer=setTimeout(()=>t(y(this.auth,"network-request-failed")),Vi.get())})}}function fe(r,e,n){const t={appName:r.name};n.email&&(t.email=n.email),n.phoneNumber&&(t.phoneNumber=n.phoneNumber);const i=y(r,e,t);return i.customData._tokenResponse=n,i}async function Ki(r,e){return Q(r,"POST","/v1/accounts:delete",e)}async function ke(r,e){return Q(r,"POST","/v1/accounts:lookup",e)}function re(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ji(r,e=!1){const n=Z(r),t=await n.getIdToken(e),i=nn(t);l(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const o=typeof i.firebase=="object"?i.firebase:void 0,a=o?.sign_in_provider;return{claims:i,token:t,authTime:re(Ne(i.auth_time)),issuedAtTime:re(Ne(i.iat)),expirationTime:re(Ne(i.exp)),signInProvider:a||null,signInSecondFactor:o?.sign_in_second_factor||null}}function Ne(r){return Number(r)*1e3}function nn(r){const[e,n,t]=r.split(".");if(e===void 0||n===void 0||t===void 0)return me("JWT malformed, contained fewer than 3 sections"),null;try{const i=Wn(n);return i?JSON.parse(i):(me("Failed to decode base64 JWT payload"),null)}catch(i){return me("Caught error parsing JWT payload as JSON",i?.toString()),null}}function En(r){const e=nn(r);return l(e,"internal-error"),l(typeof e.exp<"u","internal-error"),l(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function ae(r,e,n=!1){if(n)return e;try{return await e}catch(t){throw rn(t)&&r.auth.currentUser===r&&await r.auth.signOut(),t}}function rn(r){return r instanceof $?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}class Xi{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const t=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,t)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const t=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},t)}isRetryableError(e){if(rn(e))return!1;const n=e?.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const t=Wi(e);return t!==void 0&&(t===429||t>=500&&t<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}class Ye{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=re(this.lastLoginAt),this.creationTime=re(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}async function Ie(r){const e=r.auth,n=await r.getIdToken(),t=await ae(r,ke(e,{idToken:n}));l(t?.users.length,e,"internal-error");const i=t.users[0];r._notifyReloadListener(i);const o=i.providerUserInfo?.length?lr(i.providerUserInfo):[],a=Qi(r.providerData,o),c=r.isAnonymous,s=!(r.email&&i.passwordHash)&&!a?.length,d=c?s:!1,p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Ye(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(r,p)}async function Zi(r){const e=Z(r);await Ie(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Qi(r,e){return[...r.filter(t=>!e.some(i=>i.providerId===t.providerId)),...e]}function lr(r){return r.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}async function eo(r,e){const n=await cr(r,{},async()=>{const t=ce({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:o}=r.config,a=await dr(r,i,"/v1/token",`key=${o}`),c=await r._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const s={method:"POST",headers:c,body:t};return r.emulatorConfig&&Je(r.emulatorConfig.host)&&(s.credentials="include"),ar.fetch()(a,s)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function no(r,e){return Q(r,"POST","/v2/accounts:revokeToken",en(r,e))}class V{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){l(e.idToken,"internal-error"),l(typeof e.idToken<"u","internal-error"),l(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):En(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){l(e.length!==0,"internal-error");const n=En(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(l(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:t,refreshToken:i,expiresIn:o}=await eo(e,n);this.updateTokensAndExpiration(t,i,Number(o))}updateTokensAndExpiration(e,n,t){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+t*1e3}static fromJSON(e,n){const{refreshToken:t,accessToken:i,expirationTime:o}=n,a=new V;return t&&(l(typeof t=="string","internal-error",{appName:e}),a.refreshToken=t),i&&(l(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),o&&(l(typeof o=="number","internal-error",{appName:e}),a.expirationTime=o),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new V,this.toJSON())}_performRefresh(){return A("not implemented")}}function R(r,e){l(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class v{constructor({uid:e,auth:n,stsTokenManager:t,...i}){this.providerId="firebase",this.proactiveRefresh=new Xi(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=t,this.accessToken=t.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ye(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await ae(this,this.stsTokenManager.getToken(this.auth,e));if(l(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(t){ne(`Failed to persist refreshed token: ${t}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return Ji(this,e)}reload(){return Zi(this)}_assign(e){this!==e&&(l(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new v({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){l(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let t=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),t=!0),n&&await Ie(this),await this.auth._persistUserIfCurrent(this),t&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(I(this.auth.app))return Promise.reject(L(this.auth));const e=await this.getIdToken();return await ae(this,Ki(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const t=n.displayName??void 0,i=n.email??void 0,o=n.phoneNumber??void 0,a=n.photoURL??void 0,c=n.tenantId??void 0,s=n._redirectEventId??void 0,d=n.createdAt??void 0,p=n.lastLoginAt??void 0,{uid:h,emailVerified:f,isAnonymous:m,providerData:u,stsTokenManager:x}=n;l(h&&x,e,"internal-error");const k=V.fromJSON(this.name,x);l(typeof h=="string",e,"internal-error"),R(t,e.name),R(i,e.name),l(typeof f=="boolean",e,"internal-error"),l(typeof m=="boolean",e,"internal-error"),R(o,e.name),R(a,e.name),R(c,e.name),R(s,e.name),R(d,e.name),R(p,e.name);const w=new v({uid:h,auth:e,email:i,emailVerified:f,displayName:t,isAnonymous:m,photoURL:a,phoneNumber:o,tenantId:c,stsTokenManager:k,createdAt:d,lastLoginAt:p});return u&&Array.isArray(u)&&(w.providerData=u.map($e=>({...$e}))),s&&(w._redirectEventId=s),w}static async _fromIdTokenResponse(e,n,t=!1){const i=new V;i.updateFromServerResponse(n);const o=new v({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:t});return await Ie(o),o}static async _fromGetAccountInfoResponse(e,n,t){const i=n.users[0];l(i.localId!==void 0,"internal-error");const o=i.providerUserInfo!==void 0?lr(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!o?.length,c=new V;c.updateFromIdToken(t);const s=new v({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new Ye(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!o?.length};return Object.assign(s,d),s}}const Tn=new Map;function C(r){B(r instanceof Function,"Expected a class definition");let e=Tn.get(r);return e?(B(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,Tn.set(r,e),e)}class pr{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}pr.type="NONE";const An=pr;function xe(r,e,n){return`firebase:${r}:${e}:${n}`}class q{constructor(e,n,t,i=null){this.persistence=e,this.auth=n,this.userKey=t;const{config:o,name:a}=this.auth;this.fullUserKey=xe(this.userKey,o.apiKey,a),this.fullPersistenceKey=xe("persistence",o.apiKey,a),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const t=n.existingValue??null;if(!t||typeof t!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:v._fromJSON(this.auth,t)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await ke(this.auth,{idToken:e}).catch(()=>{});return n?v._fromGetAccountInfoResponse(this.auth,n,e):null}return v._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,t="authUser"){if(!n.length)return new q(C(An),e,t);const i=xe(t,e.config.apiKey,e.name);let o=null,a=null;const c=new Set;for(const u of n){let x=null;try{x=await u._get(i)}catch{c.add(u);continue}if(x)try{let k;if(typeof x=="string"){const w=await ke(e,{idToken:x}).catch(()=>{});if(!w)break;k=await v._fromGetAccountInfoResponse(e,w,x)}else k=v._fromJSON(e,x);o=k,a=u;break}catch{}}const s=new Set,d=(await Promise.all(n.map(async u=>{try{if(u._probeAvailability){const{available:x,timedOut:k}=await u._probeAvailability();if(x)return u;k&&(c.add(u),s.add(u));return}if(await u._isAvailable())return u}catch{return}}))).filter(u=>u);let p=d[0]||C(An),h=null;a&&o&&(a!==p&&(h=o),p=a);const f=s.has(p)?o:null,m=d.filter(u=>u._shouldAllowMigration);return!p._shouldAllowMigration||!m.length&&!s.has(p)?new q(p,e,t,f):(s.has(p)||(p=m[0],h&&await p._set(i,h.toJSON())),await Promise.all(n.map(async u=>{if(u!==p&&!c.has(u))try{await u._remove(i)}catch{}})),new q(p,e,t,f))}}function Cn(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(fr(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ur(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(xr(e))return"Blackberry";if(br(e))return"Webos";if(hr(e))return"Safari";if((e.includes("chrome/")||gr(e))&&!e.includes("edge/"))return"Chrome";if(mr(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,t=r.match(n);if(t?.length===2)return t[1]}return"Other"}function ur(r=b()){return/firefox\//i.test(r)}function hr(r=b()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function gr(r=b()){return/crios\//i.test(r)}function fr(r=b()){return/iemobile/i.test(r)}function mr(r=b()){return/android/i.test(r)}function xr(r=b()){return/blackberry/i.test(r)}function br(r=b()){return/webos/i.test(r)}function tn(r=b()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function ro(r=b()){return tn(r)&&!!window.navigator?.standalone}function to(){return ht()&&document.documentMode===10}function vr(r=b()){return tn(r)||mr(r)||br(r)||xr(r)||/windows phone/i.test(r)||fr(r)}function yr(r,e=[]){let n;switch(r){case"Browser":n=Cn(b());break;case"Worker":n=`${Cn(b())}-${r}`;break;default:n=r}const t=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${de}/${t}`}class io{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const t=o=>new Promise((a,c)=>{try{const s=e(o);a(s)}catch(s){c(s)}});t.onAbort=n,this.queue.push(t);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const t of this.queue)await t(e),t.onAbort&&n.push(t.onAbort)}catch(t){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:t?.message})}}}async function oo(r,e={}){return Q(r,"GET","/v2/passwordPolicy",en(r,e))}const ao=6;class so{constructor(e){const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??ao,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const t=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;t&&(n.meetsMinPasswordLength=e.length>=t),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let t;for(let i=0;i<e.length;i++)t=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,t>="a"&&t<="z",t>="A"&&t<="Z",t>="0"&&t<="9",this.allowedNonAlphanumericCharacters.includes(t))}updatePasswordCharacterOptionsStatuses(e,n,t,i,o){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=t)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=o))}}class co{constructor(e,n,t,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=t,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new $n(this),this.idTokenSubscription=new $n(this),this.beforeStateQueue=new io(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=or,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(o=>this._resolvePersistenceManagerAvailable=o)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=C(n)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await q.create(this,e)}catch(t){ne(`Failed to initialize persistence: ${t}`),this.persistenceManager=await q.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(t){ne(`Failed to initialize current user: ${t}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const t=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){t!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&l(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await ke(this,{idToken:e}),t=await v._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(t)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(I(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),t=n?JSON.stringify(n.toJSON()):null;let i=n,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=this.redirectUser?._redirectEventId,c=i?._redirectEventId,s=await this.tryRedirectSignIn(e);(!a||a===c)&&s?.user&&(i=s.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?t:null):this.directlySetCurrentUser(null)}return l(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?t:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await Ie(e)}catch(o){if(rn(o))return this.directlySetCurrentUser(null)}const t=n!==null,i=t&&JSON.stringify(e.toJSON())===n;return!t||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=ji()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(I(this.app))return Promise.reject(L(this));const n=e?Z(e):null;return n&&l(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&l(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return I(this.app)?Promise.reject(L(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return I(this.app)?Promise.reject(L(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(C(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await oo(this),n=new so(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new se("auth","Firebase",e())}onAuthStateChanged(e,n,t){return this.registerStateListener(this.authStateSubscription,e,n,t)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,t){return this.registerStateListener(this.idTokenSubscription,e,n,t)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const t=this.onAuthStateChanged(()=>{t(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),t={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(t.tenantId=this.tenantId),await no(this,t)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,n){const t=await this.getOrInitRedirectPersistenceManager(n);return e===null?t.removeCurrentUser():t.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&C(e)||this._popupRedirectResolver;l(n,this,"argument-error"),this.redirectPersistenceManager=await q.create(this,[C(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(t){const i=t?.message||String(t),o=oe(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw o.customData={originalError:t},o}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const t=n.storedUser??null;t&&l(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,t,i){if(this._deleted)return()=>{};const o=typeof n=="function"?n:n.next.bind(n);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(l(c,this,"internal-error"),c.then(()=>{a||o(this.currentUser)}).catch(s=>{if(!a)if(typeof n!="function"&&n.error)n.error(s);else if(t)t(s);else throw s}),typeof n=="function"){const s=e.addObserver(n,t,i);return()=>{a=!0,s()}}else{const s=e.addObserver(n);return()=>{a=!0,s()}}}async directlySetCurrentUser(e,n=!1,t=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||t)&&i(),this.persistenceManager&&!t)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(o){const a=o?.message||String(o),c=oe(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw c.customData={originalError:o},c}if(n&&!t){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return l(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=yr(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();n&&(e["X-Firebase-Client"]=n);const t=await this._getAppCheckToken();return t&&(e["X-Firebase-AppCheck"]=t),e}async _getAppCheckToken(){if(I(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ne(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Te(r){return Z(r)}class $n{constructor(e){this.auth=e,this.observer=null,this.addObserver=vt(n=>this.observer=n)}get next(){return l(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}let on={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function lo(r){on=r}function po(r){return on.loadJS(r)}function uo(){return on.gapiScript}function ho(r){return`__${r}${Math.floor(Math.random()*1e6)}`}function go(r,e){const n=Zn(r,"auth");if(n.isInitialized()){const i=n.getImmediate(),o=n.getOptions();if(Y(o,e??{}))return i;P(i,"already-initialized")}return n.initialize({options:e})}function fo(r,e){const n=e?.persistence||[],t=(Array.isArray(n)?n:[n]).map(C);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(t,e?.popupRedirectResolver)}function mo(r,e,n){const t=Te(r);l(/^https?:\/\//.test(e),t,"invalid-emulator-scheme");const i=!1,o=wr(e),{host:a,port:c}=xo(e),s=c===null?"":`:${c}`,d={url:`${o}//${a}${s}/`},p=Object.freeze({host:a,port:c,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!t._canInitEmulator){l(t.config.emulator&&t.emulatorConfig,t,"emulator-config-failed"),l(Y(d,t.config.emulator)&&Y(p,t.emulatorConfig),t,"emulator-config-failed");return}t.config.emulator=d,t.emulatorConfig=p,t.settings.appVerificationDisabledForTesting=!0,Je(a)?kt(`${o}//${a}${s}`):bo()}function wr(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function xo(r){const e=wr(r),n=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!n)return{host:"",port:null};const t=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(t);if(i){const o=i[1];return{host:o,port:Pn(t.substr(o.length+1))}}else{const[o,a]=t.split(":");return{host:o,port:Pn(a)}}}function Pn(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function bo(){function r(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}class kr{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return A("not implemented")}_getIdTokenResponse(e){return A("not implemented")}_linkToIdToken(e,n){return A("not implemented")}_getReauthenticationResolver(e){return A("not implemented")}}async function W(r,e){return Gi(r,"POST","/v1/accounts:signInWithIdp",en(r,e))}const vo="http://localhost";class j extends kr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new j(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):P("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:t,signInMethod:i,...o}=n;if(!t||!i)return null;const a=new j(t,i);return a.idToken=o.idToken||void 0,a.accessToken=o.accessToken||void 0,a.secret=o.secret,a.nonce=o.nonce,a.pendingToken=o.pendingToken||null,a}_getIdTokenResponse(e){const n=this.buildRequest();return W(e,n)}_linkToIdToken(e,n){const t=this.buildRequest();return t.idToken=n,W(e,t)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,W(e,n)}buildRequest(){const e={requestUri:vo,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ce(n)}return e}}class an{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}class pe extends an{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class U extends pe{constructor(){super("facebook.com")}static credential(e){return j._fromParams({providerId:U.PROVIDER_ID,signInMethod:U.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return U.credentialFromTaggedObject(e)}static credentialFromError(e){return U.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return U.credential(e.oauthAccessToken)}catch{return null}}}U.FACEBOOK_SIGN_IN_METHOD="facebook.com";U.PROVIDER_ID="facebook.com";class E extends pe{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return j._fromParams({providerId:E.PROVIDER_ID,signInMethod:E.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return E.credentialFromTaggedObject(e)}static credentialFromError(e){return E.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:t}=e;if(!n&&!t)return null;try{return E.credential(n,t)}catch{return null}}}E.GOOGLE_SIGN_IN_METHOD="google.com";E.PROVIDER_ID="google.com";class O extends pe{constructor(){super("github.com")}static credential(e){return j._fromParams({providerId:O.PROVIDER_ID,signInMethod:O.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return O.credentialFromTaggedObject(e)}static credentialFromError(e){return O.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return O.credential(e.oauthAccessToken)}catch{return null}}}O.GITHUB_SIGN_IN_METHOD="github.com";O.PROVIDER_ID="github.com";class z extends pe{constructor(){super("twitter.com")}static credential(e,n){return j._fromParams({providerId:z.PROVIDER_ID,signInMethod:z.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return z.credentialFromTaggedObject(e)}static credentialFromError(e){return z.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:t}=e;if(!n||!t)return null;try{return z.credential(n,t)}catch{return null}}}z.TWITTER_SIGN_IN_METHOD="twitter.com";z.PROVIDER_ID="twitter.com";class J{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,t,i=!1){const o=await v._fromIdTokenResponse(e,t,i),a=Rn(t);return new J({user:o,providerId:a,_tokenResponse:t,operationType:n})}static async _forOperation(e,n,t){await e._updateTokensIfNecessary(t,!0);const i=Rn(t);return new J({user:e,providerId:i,_tokenResponse:t,operationType:n})}}function Rn(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}class _e extends ${constructor(e,n,t,i){super(n.code,n.message),this.operationType=t,this.user=i,Object.setPrototypeOf(this,_e.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:t}}static _fromErrorAndOperation(e,n,t,i){return new _e(e,n,t,i)}}function Ir(r,e,n,t){return(e==="reauthenticate"?n._getReauthenticationResolver(r):n._getIdTokenResponse(r)).catch(o=>{throw o.code==="auth/multi-factor-auth-required"?_e._fromErrorAndOperation(r,o,e,t):o})}async function yo(r,e,n=!1){const t=await ae(r,e._linkToIdToken(r.auth,await r.getIdToken()),n);return J._forOperation(r,"link",t)}async function wo(r,e,n=!1){const{auth:t}=r;if(I(t.app))return Promise.reject(L(t));const i="reauthenticate";try{const o=await ae(r,Ir(t,i,e,r),n);l(o.idToken,t,"internal-error");const a=nn(o.idToken);l(a,t,"internal-error");const{sub:c}=a;return l(r.uid===c,t,"user-mismatch"),J._forOperation(r,i,o)}catch(o){throw o?.code==="auth/user-not-found"&&P(t,"user-mismatch"),o}}async function ko(r,e,n=!1){if(I(r.app))return Promise.reject(L(r));const t="signIn",i=await Ir(r,t,e),o=await J._fromIdTokenResponse(r,t,i);return n||await r._updateCurrentUser(o.user),o}function Io(r,e,n,t){return Z(r).onIdTokenChanged(e,n,t)}function _o(r,e,n){return Z(r).beforeAuthStateChanged(e,n)}const Se="__sak";class _r{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Se,"1"),this.storage.removeItem(Se),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}const So=1e3,Eo=10;class Sr extends _r{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=vr(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const t=this.storage.getItem(n),i=this.localCache[n];t!==i&&e(n,i,t)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((a,c,s)=>{this.notifyListeners(a,s)});return}const t=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(t);!n&&this.localCache[t]===a||this.notifyListeners(t,a)},o=this.storage.getItem(t);to()&&o!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Eo):i()}notifyListeners(e,n){this.localCache[e]=n;const t=this.listeners[e];if(t)for(const i of Array.from(t))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,t)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:t}),!0)})},So)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Sr.type="LOCAL";const To=Sr;class Er extends _r{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Er.type="SESSION";const Tr=Er;function Ao(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}class Ae{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const t=new Ae(e);return this.receivers.push(t),t}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:t,eventType:i,data:o}=n.data,a=this.handlersMap[i];if(!a?.size)return;n.ports[0].postMessage({status:"ack",eventId:t,eventType:i});const c=Array.from(a).map(async d=>d(n.origin,o)),s=await Ao(c);n.ports[0].postMessage({status:"done",eventId:t,eventType:i,response:s})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ae.receivers=[];function sn(r="",e=10){let n="";for(let t=0;t<e;t++)n+=Math.floor(Math.random()*10);return r+n}class Co{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,t=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let o,a;return new Promise((c,s)=>{const d=sn("",20);i.port1.start();const p=setTimeout(()=>{s(new Error("unsupported_event"))},t);a={messageChannel:i,onMessage(h){const f=h;if(f.data.eventId===d)switch(f.data.status){case"ack":clearTimeout(p),o=setTimeout(()=>{s(new Error("timeout"))},3e3);break;case"done":clearTimeout(o),c(f.data.response);break;default:clearTimeout(p),clearTimeout(o),s(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}function _(){return window}function $o(r){_().location.href=r}function Ar(){return typeof _().WorkerGlobalScope<"u"&&typeof _().importScripts=="function"}async function Po(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Ro(){return navigator?.serviceWorker?.controller||null}function Uo(){return Ar()?self:null}const Cr="firebaseLocalStorageDb",Oo=1,X="firebaseLocalStorage",Ee="fbase_key",Un="firebase:auth:idb",zo=800,Mo=3,On=800,ue=2500,G="DB_TIMEOUT";class he{constructor(e){this.request=e}toPromise(e=ue){return new Promise((n,t)=>{let i=!1;const o=setTimeout(()=>{if(!i){i=!0;try{this.request.transaction?.abort()}catch{}t(new Error(G))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(o),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(o),t(this.request.error))})})}}function Ce(r,e){return r.transaction([X],e?"readwrite":"readonly").objectStore(X)}function Do(){const r=indexedDB.deleteDatabase(Cr);return new he(r).toPromise()}function $r(){const r=indexedDB.open(Cr,Oo);return new Promise((e,n)=>{let t=!1;const i=setTimeout(()=>{t||(t=!0,n(new Error(G)))},ue);r.addEventListener("error",()=>{t||(t=!0,clearTimeout(i),n(r.error))}),r.addEventListener("upgradeneeded",()=>{const o=r.result;try{o.createObjectStore(X,{keyPath:Ee})}catch(a){t||(t=!0,clearTimeout(i),n(a))}}),r.addEventListener("success",async()=>{const o=r.result;if(t){o.close();return}if(clearTimeout(i),o.objectStoreNames.contains(X))t=!0,e(o);else{o.close();try{await Do();const a=await $r();t=!0,e(a)}catch(a){t||(t=!0,n(a))}}})})}async function No(r,e,n,t=ue){const i=Ce(r,!0).put({[Ee]:e,value:n});return new he(i).toPromise(t)}async function Lo(r,e){const n=Ce(r,!1).get(e),t=await new he(n).toPromise();return t===void 0?null:t.value}function qo(r,e,n=ue){const t=Ce(r,!0).delete(e);return new he(t).toPromise(n)}function Bo(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function zn(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Le(r,e,n,t=ue){const i=r.transaction([X],"readwrite"),o=i.objectStore(X);return new Promise((a,c)=>{let s=!1,d=!1,p={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!s){s=!0;try{i.abort()}catch{}c(new Error(G))}},t),f=u=>{s||(s=!0,clearTimeout(h),a(u))},m=u=>{s||(s=!0,clearTimeout(h),c(u))};try{i.addEventListener("complete",()=>{d&&f(p)}),i.addEventListener("error",()=>m(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>m(Bo(i)));const u=o.get(e);u.addEventListener("error",()=>m(u.error)),u.addEventListener("success",()=>{if(!s)try{const x=u.result,k=x?.value??null,{request:w,changed:$e}=n(o,x);if(!w){p={changed:!1,skipped:!0,existingValue:k},d=!0;return}p={changed:$e,skipped:!1,existingValue:k},w.addEventListener("error",()=>m(w.error)),w.addEventListener("success",()=>{d=!0})}catch(x){try{i.abort()}catch{}m(x)}})}catch(u){m(u)}})}class Pr{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=$r();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let t=0;for(;;){if(!n())return;let i,o=null;try{const a=this._openDb();return o=this.dbPromise,i=await a,n()?await e(i):void 0}catch(a){if(i)i.close(),o&&this.dbPromise===o&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===o){const s=this.dbPromise;this.dbPromise=null;try{(await s).close()}catch{}}if(a instanceof Error&&a.message===G||!n()||t++>Mo)throw a}}}async initializeServiceWorkerMessaging(){return Ar()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ae._getInstance(Uo()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Po(),!this.activeServiceWorker)return;this.sender=new Co(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Ro()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await No(e,Se,"1",On),await qo(e,Se,On)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===G}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(o=>Le(o,e,(a,c)=>({changed:zn(c,n),request:a.put({[Ee]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,t){const i=await this._withPendingWrite(async()=>{const o=await this._withRetries(a=>Le(a,e,(c,s)=>{const d=s?.value??null;return t(d)?{changed:zn(s,n),request:c.put({[Ee]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=o.skipped?o.existingValue:n,o});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(t=>Lo(t,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===G&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const t=await this._withRetries(i=>Le(i,e,(o,a)=>({changed:a!==void 0,request:o.delete(e)})));return delete this.localCache[e],t})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(o=>{const a=Ce(o,!1).getAll();return new he(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const t=[],i=new Set;if(n.length!==0)for(const{fbase_key:o,value:a}of n)i.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(a)&&(this.notifyListeners(o,a),t.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!i.has(o)&&(this.notifyListeners(o,null),t.push(o));return t}catch(n){return!this.isClosing&&e===this.pollGeneration&&ne(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const t=this.listeners[e];if(t)for(const i of Array.from(t))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(Un);return e.onmessage=n=>{const t=n.data?.key;typeof t=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,t)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(Un);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},zo)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}Pr.type="LOCAL";const jo=Pr;new le(3e4,6e4);function Rr(r,e){return e?C(e):(l(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}class cn extends kr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return W(e,this._buildIdpRequest())}_linkToIdToken(e,n){return W(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return W(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Fo(r){return ko(r.auth,new cn(r),r.bypassAuthState)}function Ho(r){const{auth:e,user:n}=r;return l(n,e,"internal-error"),wo(n,new cn(r),r.bypassAuthState)}async function Vo(r){const{auth:e,user:n}=r;return l(n,e,"internal-error"),yo(n,new cn(r),r.bypassAuthState)}class Ur{constructor(e,n,t,i,o=!1){this.auth=e,this.resolver=t,this.user=i,this.bypassAuthState=o,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(t){this.reject(t)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:t,postBody:i,tenantId:o,error:a,type:c}=e;if(a){this.reject(a);return}const s={auth:this.auth,requestUri:n,sessionId:t,tenantId:o||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let d;try{d=await this.getIdpTask(c)(s)}catch(p){this.reject(p);return}this.resolve(d)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Fo;case"linkViaPopup":case"linkViaRedirect":return Vo;case"reauthViaPopup":case"reauthViaRedirect":return Ho;default:P(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}const Wo=new le(2e3,1e4);async function Go(r,e,n){if(I(r.app))return Promise.reject(y(r,"operation-not-supported-in-this-environment"));const t=Te(r);Li(r,e,an);const i=Rr(t,n);return new M(t,"signInViaPopup",e,i).executeNotNull()}class M extends Ur{constructor(e,n,t,i,o){super(e,n,i,o),this.provider=t,this.authWindow=null,this.pollId=null,this.pollStopped=!1,M.currentPopupAction&&M.currentPopupAction.cancel(),M.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return l(e,this.auth,"internal-error"),e}async onExecution(){B(this.filter.length===1,"Popup operations only handle one event");const e=sn();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(y(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(y(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,M.currentPopupAction===this&&(M.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(y(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Wo.get())}};e()}}M.currentPopupAction=null;const Yo="pendingRedirect",be=new Map;class Ko extends Ur{constructor(e,n,t=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,t),this.eventId=null}async execute(){let e=be.get(this.auth._key());if(!e){try{const t=await Jo(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(n){e=()=>Promise.reject(n)}be.set(this.auth._key(),e)}return this.bypassAuthState||be.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Jo(r,e){const n=Qo(e),t=Zo(r);if(!await t._isAvailable())return!1;const i=await t._get(n)==="true";return await t._remove(n),i}function Xo(r,e){be.set(r._key(),e)}function Zo(r){return C(r._redirectPersistence)}function Qo(r){return xe(Yo,r.config.apiKey,r.name)}async function ea(r,e,n=!1){if(I(r.app))return Promise.reject(L(r));const t=Te(r),i=Rr(t,e),a=await new Ko(t,i,n).execute();return a&&!n&&(delete a.user._redirectEventId,await t._persistUserIfCurrent(a.user),await t._setRedirectUser(null,e)),a}const na=600*1e3;class ra{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(t=>{this.isEventForConsumer(e,t)&&(n=!0,this.sendToConsumer(e,t),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ta(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){if(e.error&&!Or(e)){const t=e.error.code?.split("auth/")[1]||"internal-error";n.onError(y(this.auth,t))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const t=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&t}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=na&&this.cachedEventUids.clear(),this.cachedEventUids.has(Mn(e))}saveEventToCache(e){this.cachedEventUids.add(Mn(e)),this.lastProcessedEventTime=Date.now()}}function Mn(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Or({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function ta(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Or(r);default:return!1}}async function ia(r,e={}){return Q(r,"GET","/v1/projects",e)}const oa=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,aa=/^https?/;async function sa(r){if(r.config.emulator)return;const{authorizedDomains:e}=await ia(r);for(const n of e)try{if(ca(n))return}catch{}P(r,"unauthorized-domain")}function ca(r){const e=Ge(),{protocol:n,hostname:t}=new URL(e);if(r.startsWith("chrome-extension://")){const a=new URL(r);return a.hostname===""&&t===""?n==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&a.hostname===t}if(!aa.test(n))return!1;if(oa.test(r))return t===r;const i=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(t)}const da=new le(3e4,6e4);function Dn(){const r=_().___jsl;if(r?.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let n=0;n<r.CP.length;n++)r.CP[n]=null}}function la(r){return new Promise((e,n)=>{function t(){Dn(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Dn(),n(y(r,"network-request-failed"))},timeout:da.get()})}if(_().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(_().gapi?.load)t();else{const i=ho("iframefcb");return _()[i]=()=>{gapi.load?t():n(y(r,"network-request-failed"))},po(`${uo()}?onload=${i}`).catch(o=>n(o))}}).catch(e=>{throw ve=null,e})}let ve=null;function pa(r){return ve=ve||la(r),ve}const ua=new le(5e3,15e3),ha="__/auth/iframe",ga="emulator/auth/iframe",fa={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},ma=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function xa(r){const e=r.config;l(e.authDomain,r,"auth-domain-config-required");const n=e.emulator?Qe(e,ga):`https://${r.config.authDomain}/${ha}`,t={apiKey:e.apiKey,appName:r.name,v:de},i=ma.get(r.config.apiHost);i&&(t.eid=i);const o=r._getFrameworks();return o.length&&(t.fw=o.join(",")),`${n}?${ce(t).slice(1)}`}async function ba(r){const e=await pa(r),n=_().gapi;return l(n,r,"internal-error"),e.open({where:document.body,url:xa(r),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:fa,dontclear:!0},t=>new Promise(async(i,o)=>{await t.restyle({setHideOnLeave:!1});const a=y(r,"network-request-failed"),c=_().setTimeout(()=>{o(a)},ua.get());function s(){_().clearTimeout(c),i(t)}t.ping(s).then(s,()=>{o(a)})}))}const va={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ya=500,wa=600,ka="_blank",Ia="http://localhost";class Nn{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function _a(r,e,n,t=ya,i=wa){const o=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-t)/2,0).toString();let c="";const s={...va,width:t.toString(),height:i.toString(),top:o,left:a},d=b().toLowerCase();n&&(c=gr(d)?ka:n),ur(d)&&(e=e||Ia,s.scrollbars="yes");const p=Object.entries(s).reduce((f,[m,u])=>`${f}${m}=${u},`,"");if(ro(d)&&c!=="_self")return Sa(e||"",c),new Nn(null);const h=window.open(e||"",c,p);l(h,r,"popup-blocked");try{h.focus()}catch{}return new Nn(h)}function Sa(r,e){const n=document.createElement("a");n.href=r,n.target=e;const t=document.createEvent("MouseEvent");t.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(t)}const Ea="__/auth/handler",Ta="emulator/auth/handler",Aa=encodeURIComponent("fac");async function Ln(r,e,n,t,i,o){l(r.config.authDomain,r,"auth-domain-config-required"),l(r.config.apiKey,r,"invalid-api-key");const a={apiKey:r.config.apiKey,appName:r.name,authType:n,redirectUrl:t,v:de,eventId:i};if(e instanceof an){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",bt(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,h]of Object.entries({}))a[p]=h}if(e instanceof pe){const p=e.getScopes().filter(h=>h!=="");p.length>0&&(a.scopes=p.join(","))}r.tenantId&&(a.tid=r.tenantId);const c=a;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const s=await r._getAppCheckToken(),d=s?`#${Aa}=${encodeURIComponent(s)}`:"";return`${Ca(r)}?${ce(c).slice(1)}${d}`}function Ca({config:r}){return r.emulator?Qe(r,Ta):`https://${r.authDomain}/${Ea}`}const qe="webStorageSupport";class $a{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Tr,this._completeRedirectFn=ea,this._overrideRedirectResult=Xo}async _openPopup(e,n,t,i){B(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const o=await Ln(e,n,t,Ge(),i);return _a(e,o,sn())}async _openRedirect(e,n,t,i){await this._originValidation(e);const o=await Ln(e,n,t,Ge(),i);return $o(o),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:o}=this.eventManagers[n];return i?Promise.resolve(i):(B(o,"If manager is not set, promise should be"),o)}const t=this.initAndGetManager(e);return this.eventManagers[n]={promise:t},t.catch(()=>{delete this.eventManagers[n]}),t}async initAndGetManager(e){const n=await ba(e),t=new ra(e);return n.register("authEvent",i=>(l(i?.authEvent,e,"invalid-auth-event"),{status:t.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:t},this.iframes[e._key()]=n,t}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(qe,{type:qe},i=>{const o=i?.[0]?.[qe];o!==void 0&&n(!!o),P(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=sa(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return vr()||hr()||tn()}}const Pa=$a;var qn="@firebase/auth",Bn="1.13.13";class Ra{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(t=>{e(t?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){l(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}function Ua(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Oa(r){te(new K("auth",(e,{options:n})=>{const t=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=t.options;l(a&&!a.includes(":"),"invalid-api-key",{appName:t.name});const s={apiKey:a,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:yr(r)},d=new co(t,i,o,s);return fo(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,t)=>{e.getProvider("auth-internal").initialize()})),te(new K("auth-internal",e=>{const n=Te(e.getProvider("auth").getImmediate());return(t=>new Ra(t))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),H(qn,Bn,Ua(r)),H(qn,Bn,"esm2020")}function za(){return document.getElementsByTagName("head")?.[0]??document}function Ma(r){return new Promise((e,n)=>{const t=document.createElement("script");try{zi(t,r)}catch(i){n(i);return}t.onload=e,t.onerror=i=>{const o=y("internal-error");o.customData=i,n(o)},t.type="text/javascript",t.charset="UTF-8",za().appendChild(t)})}const Da=300,Na=Yn("authIdTokenMaxAge")||Da;let jn=null;const La=r=>async e=>{const n=e&&await e.getIdTokenResult(),t=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(t&&t>Na)return;const i=n?.token;jn!==i&&(jn=i,await fetch(r,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function qa(r=ki()){const e=Zn(r,"auth");if(e.isInitialized())return e.getImmediate();const n=go(r,{popupRedirectResolver:Pa,persistence:[jo,To,Tr]}),t=Yn("authTokenSyncURL");if(t&&typeof isSecureContext=="boolean"&&isSecureContext){const o=new URL(t,location.origin);if(location.origin===o.origin){const a=La(o.toString());_o(n,a,()=>a(n.currentUser)),Io(n,c=>a(c))}}const i=st("auth");return i&&mo(n,`http://${i}`),n}lo({loadJS:Ma,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Oa("Browser");const Ba={apiKey:"AIzaSyACSY4YagZV-f8GD9rlNAaqwKsZmsOPcas",authDomain:"urban-app-25aa7.firebaseapp.com",projectId:"urban-app-25aa7",storageBucket:"urban-app-25aa7.firebasestorage.app",messagingSenderId:"242109162427",appId:"1:242109162427:web:8a0081c25734ede0939a9e",measurementId:"G-YE48EC0M0T"},ja=Qn(Ba),Fa=qa(ja),Ha=new E;async function Va(){return(await Go(Fa,Ha)).user.getIdToken()}window.urbanSignInWithGoogle=Va;window.urbanBackend="spring";function Wa(r){const e=new DOMParser().parseFromString(r,"text/html"),n=[...e.querySelectorAll("style")].map(i=>i.textContent).join(`
`),t=[...e.querySelectorAll("script")].map(i=>i.textContent).filter(Boolean);return e.querySelectorAll("style,script").forEach(i=>i.remove()),{styles:n,body:e.body.innerHTML,scripts:t}}function Ga(){const r=pn.useMemo(()=>Wa(qr),[]);return pn.useEffect(()=>{for(const e of r.scripts)new Function(e)();return()=>window.__urbanCleanup?.()},[r]),F.jsxs(F.Fragment,{children:[F.jsx("style",{dangerouslySetInnerHTML:{__html:[r.styles,Br,jr,Fr,Hr,Vr,Wr,Gr,Yr].join(`
`)}}),F.jsx("a",{className:"skip-link",href:"#main-content",children:"Skip to content"}),F.jsx("div",{className:"legacy-app",dangerouslySetInnerHTML:{__html:r.body}})]})}Lr.createRoot(document.getElementById("root")).render(F.jsx(Ga,{}));
