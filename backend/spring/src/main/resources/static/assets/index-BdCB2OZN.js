import{r as ti,a as ni}from"./react-CxOty8V2.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();var Qe={exports:{}},ue={};var Br;function ii(){if(Br)return ue;Br=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function t(n,i,o){var a=null;if(o!==void 0&&(a=""+o),i.key!==void 0&&(a=""+i.key),"key"in i){o={};for(var s in i)s!=="key"&&(o[s]=i[s])}else o=i;return i=o.ref,{$$typeof:r,type:n,key:a,ref:i!==void 0?i:null,props:o}}return ue.Fragment=e,ue.jsx=t,ue.jsxs=t,ue}var jr;function oi(){return jr||(jr=1,Qe.exports=ii()),Qe.exports}var ee=oi(),_e=ti(),ai=ni();const si=`\uFEFF<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\r
<title>Urban — Your neighbourhood, delivered</title>\r
<meta name="claude:viewport-fit-sides" content="cover">\r
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap">\r
<style>\r
/* Layout: one storefront for everyone. Partner panels (store, rider, admin) never appear in it; the login screen routes people there by their account. */\r
:root{\r
  --bg:#f6f5f1; --card:#ffffff; --fg:#1d1c19; --muted:#6c6a62; --line:#e4e2da;\r
  --accent:#d9480f; --accent-fg:#ffffff; --ok:#2b8a3e; --warn:#b8860b; --bad:#c92a2a; --soft:#fbeee6; --scrim:rgba(20,18,14,.55);\r
  --display:'Space Grotesk',system-ui,sans-serif; --body:'Inter',system-ui,sans-serif;\r
}\r
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){\r
  --bg:#161614; --card:#201f1c; --fg:#f0efe9; --muted:#a3a198; --line:#38362f; --accent:#ff8a4c; --accent-fg:#1a1100; --ok:#51cf66; --warn:#e0b341; --bad:#ff6b6b; --soft:#2d2219; --scrim:rgba(0,0,0,.65); color-scheme:dark}}\r
:root[data-theme="dark"]{\r
  --bg:#161614; --card:#201f1c; --fg:#f0efe9; --muted:#a3a198; --line:#38362f; --accent:#ff8a4c; --accent-fg:#1a1100; --ok:#51cf66; --warn:#e0b341; --bad:#ff6b6b; --soft:#2d2219; --scrim:rgba(0,0,0,.65); color-scheme:dark}\r
*{box-sizing:border-box}\r
body{background:var(--bg);color:var(--fg);font:15px/1.5 var(--body);padding-inline:max(16px,env(safe-area-inset-left,0px)) max(16px,env(safe-area-inset-right,0px));padding-block:0 56px}\r
.rider-request-popup{position:fixed;inset:0;z-index:1000;background:var(--scrim);display:flex;align-items:center;justify-content:center;padding:16px}\r
.rider-request-card{width:min(520px,100%);max-height:calc(100dvh - 32px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:24px;box-shadow:0 24px 80px rgba(0,0,0,.35)}\r
.wrap{max-width:1040px;margin:0 auto}\r
header{position:sticky;top:env(safe-area-inset-top,0px);background:var(--bg);z-index:5;padding-block:10px;border-bottom:1px solid var(--line)}\r
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:10}\r
.bar{display:flex;gap:12px;align-items:center;flex-wrap:wrap}\r
.profile-area{position:relative}\r
.profile-trigger{width:38px;height:38px;padding:8px;display:grid;place-items:center}\r
.profile-trigger svg{width:20px;height:20px}\r
.profile-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:20;width:min(280px,calc(100vw - 32px));padding:8px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.16)}\r
.profile-summary{display:grid;gap:2px;padding:8px 10px 12px;border-bottom:1px solid var(--line);margin-bottom:6px;overflow-wrap:anywhere}\r
.profile-menu button{display:block;width:100%;text-align:left;border:0;background:transparent}\r
.account-modal{width:min(460px,100%);max-height:92vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px;display:grid;gap:14px}\r
.logo{font:700 1.4rem var(--display);letter-spacing:.1em;color:var(--accent)}\r
.sp{flex:1}\r
button{font:inherit;color:var(--fg);background:var(--card);border:1px solid var(--line);border-radius:8px;padding:7px 13px;cursor:pointer;min-height:36px}\r
button:hover{border-color:var(--accent)}\r
button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\r
button.on{background:var(--fg);color:var(--bg);border-color:var(--fg)}\r
button.pri{background:var(--accent);color:var(--accent-fg);border-color:var(--accent);font-weight:600}\r
button.link{border:0;background:none;color:var(--accent);padding:0;min-height:0;text-decoration:underline}\r
button:disabled{opacity:.45;cursor:not-allowed}\r
input,select{font:inherit;color:var(--fg);background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-width:0;min-height:38px}\r
label.f{display:grid;gap:4px;font-size:.88rem;color:var(--muted)}\r
h1,h2,h3{font-family:var(--display);margin:0;text-wrap:balance}\r
h2{font-size:1.25rem;margin-bottom:10px} h3{font-size:1rem}\r
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}\r
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}\r
.panel{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-block:14px;min-width:0}\r
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}\r
.between{justify-content:space-between}\r
.muted{color:var(--muted);font-size:.88rem}\r
.price{font:700 1.1rem var(--display);font-variant-numeric:tabular-nums}\r
.pill{display:inline-block;border-radius:999px;padding:2px 10px;font-size:.78rem;border:1px solid var(--line);color:var(--muted);white-space:nowrap}\r
.pill.ok{color:var(--ok);border-color:var(--ok)} .pill.bad{color:var(--bad);border-color:var(--bad)} .pill.warn{color:var(--warn);border-color:var(--warn)}\r
.shot{aspect-ratio:4/3;border-radius:8px;background:var(--soft);overflow:hidden;max-width:100%}\r
.shot svg,.thumb svg,.tile svg{display:block;width:100%;height:100%}\r
.thumb{width:44px;height:33px;border-radius:6px;overflow:hidden;background:var(--soft);flex:none}\r
.item{display:flex;gap:10px;align-items:center;min-width:0}\r
.search{flex:1;min-width:180px;max-width:520px}\r
.search input{width:100%;padding-left:12px}\r
.hero{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:22px;margin-top:16px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}\r
.hero h1{font-size:1.6rem;max-width:20ch}\r
.hero .art{display:flex;gap:6px}\r
.hero .art div{width:84px;aspect-ratio:4/3}\r
.cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:12px;margin-bottom:6px}\r
.cat{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px;text-align:center;font-size:.85rem;display:grid;gap:4px;cursor:pointer;font-weight:500}\r
.cat.sel{border-color:var(--accent);outline:2px solid var(--accent)}\r
.tile{aspect-ratio:4/3;background:var(--soft);border-radius:8px;overflow:hidden}\r
.qty{display:flex;align-items:center;border:1px solid var(--accent);border-radius:8px;overflow:hidden}\r
.qty button{border:0;border-radius:0;background:var(--accent);color:var(--accent-fg);min-width:34px;font-weight:700}\r
.qty span{min-width:28px;text-align:center;font-weight:600}\r
.steps{list-style:none;margin:0;padding:0;display:grid;gap:7px}\r
.steps li{display:flex;gap:10px;align-items:center;color:var(--muted)}\r
.steps li::before{content:"";width:12px;height:12px;border-radius:50%;border:2px solid var(--line);flex:none}\r
.steps li.done{color:var(--fg)} .steps li.done::before{background:var(--ok);border-color:var(--ok)}\r
.steps li.now{color:var(--accent);font-weight:600} .steps li.now::before{background:var(--accent);border-color:var(--accent)}\r
.otp{font:700 1.8rem var(--display);letter-spacing:.3em;font-variant-numeric:tabular-nums}\r
.tbl{overflow-x:auto}\r
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}\r
th,td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);white-space:nowrap}\r
.kpi{font:700 1.7rem var(--display);font-variant-numeric:tabular-nums}\r
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));background:var(--fg);color:var(--bg);padding:10px 16px;border-radius:10px;max-width:92vw;z-index:40}\r
.scrim{position:fixed;inset:0;background:var(--scrim);z-index:30;display:grid;place-items:center;padding:16px}\r
.modal{background:var(--card);border-radius:16px;width:min(760px,100%);max-height:92vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line)}\r
.modal .side{background:var(--soft);padding:28px;display:grid;align-content:center;gap:14px}\r
.modal .side h2{font-size:1.5rem;margin:0}\r
.modal .body{padding:26px;display:grid;gap:12px;align-content:start}\r
@media(max-width:640px){.modal{grid-template-columns:1fr}.modal .side{display:none}}\r
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(400px,100%);background:var(--card);border-left:1px solid var(--line);z-index:31;padding:16px;padding-top:calc(16px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;gap:10px;overflow:auto}\r
.seg{display:flex;border:1px solid var(--line);border-radius:10px;overflow:hidden}\r
.seg button{flex:1;border:0;border-radius:0;background:none}\r
.seg button.on{background:var(--fg);color:var(--bg)}\r
.err{color:var(--bad);font-size:.88rem}\r
details summary{cursor:pointer;color:var(--muted);font-size:.85rem}\r
</style>\r
\r
<div id="app"></div>\r
<div id="overlay"></div>\r
<dialog id="product-preview" aria-labelledby="preview-title">\r
  <div class="preview-layout">\r
    <button type="button" class="icon-button preview-close" aria-label="Close product details" autofocus>×</button>\r
    <div class="preview-art"></div>\r
    <div class="preview-info"></div>\r
  </div>\r
</dialog>\r
<dialog id="logout-dialog" aria-labelledby="logout-title" aria-describedby="logout-message">\r
  <div class="logout-content">\r
    <span class="logout-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/></svg></span>\r
    <h2 id="logout-title">Log out of Urban?</h2>\r
    <p id="logout-message">You’ll need to sign in again to access your account on this device.</p>\r
    <p role="alert" hidden></p>\r
    <div class="logout-actions">\r
      <button type="button" autofocus>Cancel</button>\r
      <button type="button" class="pri">Log out</button>\r
    </div>\r
  </div>\r
</dialog>\r
<div class="toast" id="toast" hidden role="status"></div>\r
\r
<script>\r
'use strict';\r
window.__urbanCleanup?.();\r
const documentListeners=[];\r
const onDocument=(type,listener)=>{document.addEventListener(type,listener);documentListeners.push([type,listener])};\r
const ME={lat:14.91,lng:78.01,label:'Tadipatri'}, RADIUS=5, COMM=10;\r
const W={av:.40,di:.25,pr:.20,re:.15};\r
const STEPS=[['store_pending','Waiting for store'],['accepted','Store accepted'],['preparing','Preparing'],['ready_for_pickup','Ready for pickup'],['rider_assigned','Rider assigned'],['picked_up','Picked up'],['out_for_delivery','Out for delivery'],['delivered','Delivered']];\r
const hav=(a,b,c,d)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*6371.0088*Math.asin(Math.sqrt(h))};\r
const rs=n=>'₹'+Number(n).toLocaleString('en-IN');\r
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));\r
let S, UI={view:'shop',q:'',sort:'featured',pick:{},drawer:false,modal:false,mode:'login',su:'customer',err:'',profileMenu:false,accountView:'',authErrors:{},authBusy:false,showPassword:false,demoOpen:false};\r
let CART={}, USER=null, stateSnapshot='', renderedSnapshot='';\r
let themeMode='system';\r
try{themeMode=localStorage.getItem('urban-theme')||'system'}catch{}\r
let themeTimer;\r
function applyTheme(mode=themeMode,animate=true){\r
  const root=document.documentElement;\r
  const wasDark=isDarkTheme();\r
  themeMode=['system','light','dark'].includes(mode)?mode:'system';\r
  try{localStorage.setItem('urban-theme',themeMode)}catch{}\r
  const update=()=>{\r
    if(themeMode==='system')root.removeAttribute('data-theme');\r
    else root.setAttribute('data-theme',themeMode);\r
  };\r
  if(!animate||wasDark===isDarkTheme()||reducedMotion.matches)return update();\r
  if(document.startViewTransition){\r
    document.startViewTransition(update);\r
  }else{\r
    root.classList.add('theme-changing');\r
    clearTimeout(themeTimer);\r
    update();\r
    themeTimer=setTimeout(()=>root.classList.remove('theme-changing'),400);\r
  }\r
}\r
function isDarkTheme(){\r
  return themeMode==='dark'||(themeMode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);\r
}\r
applyTheme(themeMode,false);\r
\r
/* ---- only the current tab's shopping cart is local; shared app data comes from Neon ---- */\r
const ses=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};\r
async function authRequest(path,payload){\r
  let response;\r
  try{response=await fetch(path,{method:payload?'POST':'GET',credentials:'same-origin',headers:payload?{'Content-Type':'application/json'}:{},body:payload?JSON.stringify(payload):undefined,signal:AbortSignal.timeout(15000)})}\r
  catch(error){throw new Error(error.name==='TimeoutError'?'That took longer than expected. Please try again.':'Unable to connect. Check your connection and try again.')}\r
  let data;\r
  try{data=await response.json()}catch{throw new Error('The service is temporarily unavailable. Please try again.')}\r
  if(!response.ok)throw new Error(data.error||'The request could not be completed. Please try again.');\r
  return data;\r
}\r
async function mutate(action,payload){\r
  const result=await authRequest('/api/actions/'+action,payload);\r
  await refreshState(false);\r
  const messages={\r
    'accept-order':'Order accepted.', 'reject-order':'Order declined.',\r
    'start-preparing':'Preparation started.', 'mark-ready':'Order ready for pickup.',\r
    'cancel-order':'Order cancelled.', 'approve-store':'Store approved.',\r
    'approve-rider':'Rider approved.', 'suspend-store':'Store suspended.',\r
    'toggle-store':'Store availability updated.', 'update-stock':'Stock updated.',\r
    'update-price':'Price updated.', 'add-stock':'Inventory updated.',\r
    'confirm-pickup':'Pickup confirmed.', 'pick-up-order':'Pickup confirmed.',\r
    'start-delivery':'Order out for delivery.', 'complete-delivery':'Delivery complete.'\r
  };\r
  const message=result.message||messages[action];\r
  if(message)say(message,'success');\r
}\r
async function setCart(items){\r
  const previous=CART;\r
  CART=items;ses('cart',CART);\r
  if(me()&&me().role==='customer'){\r
    try{\r
      const result=await authRequest('/api/cart',{items:CART});\r
      CART=result.items;ses('cart',CART);\r
    }catch(error){CART=previous;ses('cart',CART);throw error}\r
  }\r
}\r
async function signInUser(user){\r
  const guestCart=cartItems();\r
  const resumeCheckout=UI.resumeCheckout;\r
  UI.resumeCheckout=false;\r
  enter(user);\r
  await refreshState(false);\r
  if(user.role==='customer'&&Object.keys(guestCart).length){\r
    const merged={...CART};\r
    Object.entries(guestCart).forEach(([variantId,quantity])=>{merged[variantId]=Math.min(50,(merged[variantId]||0)+quantity)});\r
    await setCart(merged);\r
    if(resumeCheckout){UI.drawer=true;UI.review=true}\r
  }\r
}\r
function rememberUser(u){\r
  USER=u.email;\r
  S.users=S.users.filter(x=>x.email!==u.email);\r
  S.users.push(u);\r
  if(u.store){const i=S.stores.findIndex(x=>x.id===u.store.id);if(i<0)S.stores.push(u.store);else S.stores[i]=u.store}\r
}\r
\r
/* ---- product pictures (inline SVG, no image hosting needed) ---- */\r
const ART={\r
 shirt:\`<g><path d="M70 30 100 40 130 30 165 50 150 82 135 74V130H65V74L50 82 35 50Z" fill="#3b6fb6"/><path d="M82 27 100 47 118 27 110 24 100 35 90 24Z" fill="#dbe6f5"/><path d="M100 47V130" stroke="#2a5593" stroke-width="2"/><circle cx="100" cy="64" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="84" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="104" r="2.6" fill="#dbe6f5"/><circle cx="100" cy="122" r="2.6" fill="#dbe6f5"/><rect x="112" y="68" width="16" height="14" rx="2" fill="none" stroke="#2a5593" stroke-width="1.6"/></g>\`,\r
 trouser:\`<g><path d="M62 22H138L143 136H108L100 64 92 136H57Z" fill="#5b6068"/><rect x="62" y="22" width="76" height="11" fill="#3f434a"/><rect x="95" y="22" width="10" height="11" fill="#caa24a"/><path d="M100 33V64M70 40Q76 58 84 62M130 40Q124 58 116 62" stroke="#3f434a" stroke-width="1.8" fill="none"/></g>\`,\r
 oil:\`<g><rect x="90" y="28" width="20" height="28" fill="#e8a317"/><rect x="85" y="17" width="30" height="14" rx="3" fill="#c0392b"/><rect x="70" y="48" width="60" height="88" rx="12" fill="#f2b01e"/><rect x="77" y="72" width="46" height="44" rx="4" fill="#fff8e6"/><circle cx="100" cy="90" r="9" fill="#f2b01e"/><path d="M100 76v-5M100 109v-5M86 90h-5M119 90h-5" stroke="#f2b01e" stroke-width="2"/><rect x="85" y="106" width="30" height="3" fill="#c9a24b"/><path d="M78 56V130" stroke="#fff" stroke-opacity=".5" stroke-width="3"/></g>\`,\r
 rice:\`<g><path d="M58 40Q100 22 142 40L148 132Q100 144 52 132Z" fill="#efe3c0"/><path d="M58 40Q100 52 142 40" stroke="#c9b27a" stroke-width="2.4" fill="none"/><rect x="72" y="66" width="56" height="46" rx="7" fill="#2f7d4f"/><ellipse cx="90" cy="82" rx="6" ry="2.6" fill="#fff" transform="rotate(-25 90 82)"/><ellipse cx="102" cy="78" rx="6" ry="2.6" fill="#fff" transform="rotate(15 102 78)"/><ellipse cx="113" cy="84" rx="6" ry="2.6" fill="#fff" transform="rotate(-10 113 84)"/><text x="100" y="105" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">5 KG</text></g>\`\r
};\r
const art=id=>\`<svg viewBox="0 0 200 150" role="img" aria-label="\${esc(id)}" xmlns="http://www.w3.org/2000/svg">\${ART[id]||''}</svg>\`;\r
const pidOf=v=>(S.products.find(p=>p.v.some(x=>x.id===v))||{}).id;\r
const store=id=>S.stores.find(s=>s.id===id);\r
const vname=v=>{for(const p of S.products)for(const x of p.v)if(x.id===v)return p.name+' ('+x.l+')';return v};\r
const avail=(s,v)=>{const i=S.inv[s+'|'+v];return i?i.stock-i.res:0};\r
const eligible=s=>s.status==='approved'&&s.open&&hav(s.lat,s.lng,ME.lat,ME.lng)<=RADIUS;\r
const ord=id=>S.orders.find(o=>o.id===Number(id));\r
const me=()=>USER&&S.users.find(u=>u.email===USER);\r
\r
/* ---- store selection engine (same rules as the real database functions) ---- */\r
function rank(items,exclude=[]){\r
  const out=[];\r
  for(const s of S.stores){\r
    if(!eligible(s)||exclude.includes(s.id))continue;\r
    let sub=0,head=Infinity,ok=true;\r
    for(const [v,q] of Object.entries(items)){const i=S.inv[s.id+'|'+v];if(!i||i.stock-i.res<q){ok=false;break}sub+=i.price*q;head=Math.min(head,(i.stock-i.res)/q)}\r
    if(!ok)continue;\r
    const d=hav(s.lat,s.lng,ME.lat,ME.lng);\r
    const sc={av:Math.min(1,Math.max(0,(head-1)/3)),di:Math.max(0,1-d/RADIUS),pr:Math.max(0,1-s.prep/60),re:s.rel};\r
    out.push({s,sub,d,score:W.av*sc.av+W.di*sc.di+W.pr*sc.pr+W.re*sc.re});\r
  }\r
  return out.sort((a,b)=>b.score-a.score||a.d-b.d);\r
}\r
const cartItems=()=>Object.fromEntries(Object.entries(CART).filter(([,q])=>q>0));\r
function say(message,tone='notice'){\r
  const toast=document.getElementById('toast');\r
  toast.dataset.tone=tone;\r
  toast.innerHTML=icon(tone==='success'?'check':'info');\r
  toast.append(document.createTextNode(message));\r
  toast.hidden=false;\r
  motion(toast,[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}]);\r
  clearTimeout(say.t);\r
  say.t=setTimeout(()=>toast.hidden=true,tone==='success'?3000:5000);\r
}\r
const val=id=>(document.getElementById(id)||{}).value||'';\r
const normalizePhone=value=>String(value||'').replace(/[\\s()-]/g,'');\r
const captureForm=id=>{const form=document.getElementById(id);return form?Array.from(form.elements).filter(x=>x.id).map(x=>[x.id,x.value]):[]};\r
const restoreForm=values=>values.forEach(([id,value])=>{const field=document.getElementById(id);if(field)field.value=value});\r
\r
/* ---- actions ---- */\r
const A={\r
  home:()=>{if(category){location.assign(location.pathname);return}UI.view='shop';UI.q='';window.scrollTo({top:0})},\r
  browse:()=>{UI.view='shop';requestAnimationFrame(()=>document.getElementById('products')?.scrollIntoView({block:'start'}))},\r
  clearsearch:()=>{UI.q='';},\r
  view:v=>{UI.view=v;UI.orderFilter='all';window.scrollTo({top:0,behavior:'instant'})},\r
  filterorders:filter=>{UI.orderFilter=filter},\r
  drawer:()=>{UI.drawer=!UI.drawer;UI.review=false;UI.cartError=''},\r
  closeall:()=>{UI.drawer=false;UI.modal=false;UI.resumeCheckout=false},\r
  review:()=>{\r
    if(!USER){A.openlogin();UI.drawer=false;UI.resumeCheckout=true;return}\r
    UI.review=true;\r
  },\r
  editbag:()=>{UI.review=false;UI.cartError=''},\r
  removeitem:v=>setCart(Object.fromEntries(Object.entries(cartItems()).filter(([id])=>id!==v))),\r
  openlogin:()=>{UI.modal=true;UI.mode='login';UI.err='';UI.authErrors={};UI.showPassword=false;UI.demoOpen=false},\r
  mode:m=>{UI.mode=m;UI.err='';UI.authErrors={};UI.showPassword=false},\r
  profilemenu:()=>{UI.profileMenu=!UI.profileMenu},\r
  account:page=>{UI.profileMenu=false;UI.accountView=page},\r
  accountorders:()=>{UI.accountView='';A.view('orders')},\r
  accountbag:()=>{UI.accountView='';A.drawer()},\r
  closeaccount:()=>{UI.accountView=''},\r
  async signup(){\r
    const name=val('su-name').trim(),email=val('su-email').trim().toLowerCase(),pw=val('su-pw'),role=UI.su;\r
    const phone=role==='customer'?normalizePhone(val('su-phone').trim()):'';\r
    const shopName=role==='store'?val('su-shop').trim():'',vehicle=role==='rider'?val('su-veh').trim():'';\r
    UI.authErrors={};UI.err='';\r
    if(name.length<2||name.length>100)UI.authErrors['su-name']='Enter your name (2–100 characters).';\r
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||email.length>254)UI.authErrors['su-email']='Enter a valid email address.';\r
    if(pw.length<8||new TextEncoder().encode(pw).length>72)UI.authErrors['su-pw']='Use at least 8 characters, up to 72 bytes.';\r
    if(phone&&!/^[6-9]\\d{9}$/.test(phone))UI.authErrors['su-phone']='Enter a 10-digit Indian mobile number, or leave this blank.';\r
    if(role==='store'&&(!shopName||shopName.length>150))UI.authErrors['su-shop']='Enter your shop name (up to 150 characters).';\r
    if(role==='rider'&&(!vehicle||vehicle.length>30))UI.authErrors['su-veh']='Enter your vehicle number (up to 30 characters).';\r
    if(Object.keys(UI.authErrors).length)return;\r
    const {user}=await authRequest('/api/auth/signup',{name,email,password:pw,role,shopName,phone,vehicle});\r
    await signInUser(user);say(role==='customer'?'You’re in! Welcome to Urban.':'Account created. Your partner dashboard is ready.','success');\r
  },\r
  add:async v=>{await setCart({...CART,[v]:(CART[v]||0)+1})},\r
  qty:async(v,d)=>{await setCart({...CART,[v]:Math.max(0,(CART[v]||0)+Number(d))})},\r
  async login(){\r
    UI.authErrors={};UI.err='';\r
    const email=val('lg-email').trim();\r
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)||email.length>254)UI.authErrors['lg-email']='Enter a valid email address.';\r
    if(!val('lg-pw'))UI.authErrors['lg-pw']='Enter your password.';\r
    if(Object.keys(UI.authErrors).length)return;\r
    const {user}=await authRequest('/api/auth/login',{email:val('lg-email').trim().toLowerCase(),password:val('lg-pw')});\r
    await signInUser(user);\r
  },\r
  async google(){\r
    if(typeof window.urbanSignInWithGoogle!== 'function')throw new Error('Google sign-in is not configured.');\r
    const idToken=await window.urbanSignInWithGoogle();\r
    const {user}=await authRequest('/api/auth/google',{idToken});\r
    await signInUser(user);\r
  },\r
  async logout(){\r
    await authRequest('/api/auth/logout',{});\r
    USER=null;CART={};ses('cart',null);UI.view='shop';UI.drawer=false;UI.modal=false;UI.profileMenu=false;UI.accountView='';\r
    try{await refreshState(false)}\r
    catch{S.users=[];S.orders=[];S.audit=[];S.cart={};say('Logged out. Refresh to reload the shop.')}\r
  },\r
  async place(){\r
    if(!USER||!UI.review)return;\r
    const items=cartItems();\r
    if(!Object.keys(items).length){say('Your cart is empty.');return}\r
    const result=await authRequest('/api/orders',{items});\r
    CART={};ses('cart',CART);UI.drawer=false;UI.review=false;A.view('orders');\r
    try{await refreshState(false);say('Order #'+result.id+' placed.','success')}\r
    catch{say('Order #'+result.id+' placed. Reload to see the latest status.')}\r
  },\r
  accept:id=>mutate('accept-order',{orderId:id}),\r
  reject:id=>mutate('reject-order',{orderId:id}),\r
  prep:id=>mutate('start-preparing',{orderId:id}),\r
  ready:id=>mutate('mark-ready',{orderId:id}),\r
  cancel:id=>mutate('cancel-order',{orderId:id}),\r
  assign:id=>{const riderEmail=val('rd-'+id);if(!riderEmail){say('Choose a rider first.');return}return mutate('assign-rider',{orderId:id,riderEmail})},\r
  pickup:id=>mutate(nodePartnerApi?'confirm-pickup':'pick-up-order',{orderId:id,code:val('otp-'+id)}),\r
  refreshjobs:()=>refreshState(false),\r
  acceptRider:async id=>{try{return await mutate('accept-rider-order',{orderId:id})}catch(error){say(error.message.includes('already')?'Order Already Assigned':error.message);throw error}},\r
  rejectRider:id=>mutate('reject-rider-order',{orderId:id}),\r
  async enablePush(){\r
    if(typeof window.urbanEnablePushNotifications!== 'function')throw new Error('Push notifications are unavailable.');\r
    const fcmToken=await window.urbanEnablePushNotifications();\r
    await authRequest('/api/actions/rider-presence',{lat:ME.lat,lng:ME.lng,fcmToken});\r
    say('Push notifications enabled.');\r
  },\r
  start:id=>mutate('start-delivery',{orderId:id}),\r
  deliver:id=>mutate('complete-delivery',{orderId:id,code:val('otp-'+id)}),\r
  approve:id=>mutate('approve-store',{storeId:id}),\r
  suspend:id=>mutate('suspend-store',{storeId:id}),\r
  open:id=>mutate('toggle-store',{storeId:id}),\r
  approverider:email=>mutate('approve-rider',{email}),\r
  stock(id){const [,variantId]=id.split('|');return mutate('update-stock',{variantId,stock:val('st-'+id.replace('|',''))})},\r
  price(id){const [,variantId]=id.split('|');return mutate('update-price',{variantId,price:val('pr-'+id.replace('|',''))})},\r
  addstock(sid){\r
    const variantId=val('ns-v'),price=Number(val('ns-p')),stock=Number(val('ns-s'));\r
    if(!variantId||!(price>0)||!(stock>=0)){say('Choose a product and enter price and stock.');return}\r
    return mutate('add-stock',{variantId,price,stock});\r
  },\r
};\r
function enter(u){rememberUser(u);UI.modal=false;UI.err='';UI.view=u.role==='customer'?'shop':'home';UI.profileMenu=false;UI.accountView=''}\r
\r
/* ---- shared pieces ---- */\r
const orderLines=o=>Object.entries(o.items).map(([v,q])=>\`\${q} × \${esc(vname(v))}\`).join(', ');\r
\r
\r
const icon=(name)=>{\r
  const paths={\r
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',\r
    truck:'<path d="M3 17V5h11v12H9m5-9h4l4 5v4h-2m-6 0h2M3 17h2"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>',\r
    bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',\r
    pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',\r
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',\r
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',\r
    shop:'<path d="m4 3-2 6a3 3 0 0 0 5 2 3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 5-2l-2-6H4Z"/><path d="M4 12v9h16v-9M9 21v-7h6v7"/>',\r
    check:'<path d="m5 12 4 4L19 6"/>',\r
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v1"/>',\r
    receipt:'<path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21Z M9 8h6m-6 4h4"/>',\r
    person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',\r
    help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3v.1"/>',\r
    logout:'<path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5"/>',\r
    settings:'<path d="M3 7h4m6 0h8M3 17h9m6 0h3"/><circle cx="10" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',\r
    moon:'<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>',\r
    close:'<path d="m6 6 12 12M6 18 18 6"/>',\r
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',\r
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'\r
  };\r
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.bag)+'</svg>';\r
};\r
const brand=()=>'<span class="brand-mark">u<span></span></span><span>urban<span class="brand-dot">.</span></span>';\r
\r
/* ---- customer storefront ---- */\r
function emptyBagArt(){\r
  return \`<svg class="empty-bag-art" viewBox="0 0 160 120" aria-hidden="true">\r
    <circle cx="80" cy="59" r="54" fill="var(--peach)"/>\r
    <ellipse cx="81" cy="105" rx="44" ry="5" fill="var(--fg)" opacity=".1"/>\r
    <g transform="rotate(-7 80 60)">\r
      <path d="M57 44h53l7 55-13 4H46Z" fill="var(--accent)"/>\r
      <path d="M102 44h8l7 55-13 4Z" opacity=".18"/>\r
      <path d="M64 52V36a14 14 0 0 1 28 0v16" fill="none" stroke="var(--fg)" stroke-width="4" stroke-linecap="round"/>\r
      <path d="M65 68v8a11 11 0 0 0 22 0v-8m0 5v13" fill="none" stroke="var(--accent-fg)" stroke-width="7" stroke-linecap="round"/>\r
    </g>\r
    <path d="M129 12l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM23 52l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="var(--ok)"/>\r
  </svg>\`;\r
}\r
function visibleProducts(){\r
  const q=UI.q.trim().toLowerCase();\r
  const list=S.products.filter(p=>(!category||category.name==='All'||p.cat===category.name)&&(!q||(p.name+' '+p.brand+' '+p.cat+' '+p.desc).toLowerCase().includes(q))).map(p=>{\r
    const vs=p.v.map(x=>{const st=S.stores.filter(eligible).filter(s=>avail(s.id,x.id)>0);return st.length?{...x,price:Math.min(...st.map(s=>S.inv[s.id+'|'+x.id].price)),max:Math.max(...st.map(s=>avail(s.id,x.id)))}:null}).filter(Boolean);\r
    return vs.length?{p,vs}:null}).filter(Boolean);\r
  const price=({p,vs})=>(vs.find(v=>v.id===UI.pick[p.id])||vs[0]).price;\r
  if(UI.sort==='price-low')list.sort((a,b)=>price(a)-price(b));\r
  if(UI.sort==='price-high')list.sort((a,b)=>price(b)-price(a));\r
  return list;\r
}\r
function filterSummary(){\r
  if(!UI.q.trim())return '';\r
  return \`<span>Searching for <b>“\${esc(UI.q.trim())}”</b></span><button class="link" data-a="clearsearch">Clear filters \${icon('close')}</button>\`;\r
}\r
function grid(){\r
  const list=visibleProducts();\r
  const count=document.getElementById('product-count');\r
  if(count)count.textContent=list.length+(list.length===1?' find':' finds')+' from your neighbourhood';\r
  const heading=document.getElementById('products-heading');\r
  if(heading&&!category)heading.textContent=UI.q.trim()?'Your search results.':'Your everyday, upgraded.';\r
  const filters=document.getElementById('active-filter');\r
  if(filters){filters.innerHTML=filterSummary();filters.hidden=!UI.q.trim()}\r
  if(!list.length&&category)return \`<div class="empty-state">\${icon('search')}<h3>No finds just yet</h3>\${UI.q.trim()?'<p>Try another search in this category.</p><button data-a="clearsearch" class="pri">Clear search</button>':'<p>There are no products available here right now.</p><a href="?category=all">Browse all products</a>'}</div>\`;\r
  if(!list.length)return '<div class="empty-state">'+icon('search')+'<h3>No finds just yet</h3><p>Try a different search or browse all local favourites.</p><button data-a="clearsearch" class="pri">Explore all products '+icon('arrow')+'</button></div>';\r
  return list.map(({p,vs},index)=>{\r
    const v=vs.find(x=>x.id===UI.pick[p.id])||vs[0],n=CART[v.id]||0;\r
    return \`<article class="card product-card" style="--card-order:\${index}">\r
      <button class="shot shot-\${esc(p.id)}" data-a="preview" data-x="\${esc(p.id)}" aria-haspopup="dialog" aria-label="View details for \${esc(p.name)}"><span class="product-tag">\${p.cat==="Men's Fashion"?'Everyday style':'Pantry essential'}</span>\${art(p.id)}<span class="preview-hint">\${icon('arrow')}</span></button>\r
      <div class="product-info"><span class="product-brand">\${esc(p.brand)}</span><h3><button class="product-name" data-a="preview" data-x="\${esc(p.id)}" aria-haspopup="dialog">\${esc(p.name)}</button></h3><p class="product-description">\${esc(p.desc)}</p>\r
      <div class="variant-row">\${vs.length>1?\`<select data-c="pick" data-x="\${p.id}" aria-label="Choose variant for \${esc(p.name)}">\${vs.map(x=>\`<option value="\${x.id}" \${x.id===v.id?'selected':''}>\${esc(x.l)}</option>\`).join('')}</select>\`:\`<span class="variant-label">\${esc(v.l)}</span>\`}<span class="stock-note \${v.max<=3?'low-stock':''}">\${v.max<=3?'Few left':'In stock'}</span></div>\r
      <div class="product-bottom"><span class="price">\${rs(v.price)}</span>\${n?\`<div class="qty"><button data-a="qty" data-x="\${v.id}" data-y="-1" aria-label="Remove one \${esc(p.name)}">&minus;</button><span aria-live="polite">\${n}</span><button data-a="qty" data-x="\${v.id}" data-y="1" aria-label="Add one \${esc(p.name)}">+</button></div>\`:\`<button class="add-button" data-a="add" data-x="\${v.id}" aria-label="Add \${esc(p.name)} \${esc(v.l)}">Add <span>+</span></button>\`}</div></div></article>\`;\r
  }).join('');\r
}\r
const preview=document.getElementById('product-preview');\r
const previewInfo=preview.querySelector('.preview-info');\r
let previewItem,previewBusy=false;\r
function updatePreview(v){\r
  const {p,vs}=previewItem;\r
  UI.pick[p.id]=v.id;\r
  const qty=CART[v.id]||0;\r
  previewInfo.innerHTML=\`\r
    <span class="eyebrow">\${esc(p.brand)} · \${esc(p.cat)}</span>\r
    <h2 id="preview-title">\${esc(p.name)}</h2>\r
    <p>\${esc(p.desc)}</p>\r
    <div class="preview-price" aria-live="polite"><strong>\${rs(v.price)}</strong>\r
      <span class="stock-note \${v.max<=3?'low-stock':''}">\${v.max<=3?'Few left':'In stock'}</span>\r
    </div>\r
    <div class="preview-options" role="group" aria-label="Available options">\r
      \${vs.map(x=>\`<button data-variant="\${esc(x.id)}" aria-pressed="\${x===v}">\${esc(x.l)}\${x===v?icon('check'):''}</button>\`).join('')}\r
    </div>\r
    <div class="preview-area">\${icon('pin')} Central \${esc(ME.label)} · Cash on delivery</div>\r
    <p role="alert" hidden></p>\r
    <div class="preview-actions">\r
      \${qty?\`<div class="qty"><button data-delta="-1" aria-label="Remove one">−</button><span aria-live="polite">\${qty}</span><button data-delta="1" aria-label="Add one" \${qty>=Math.min(v.max,50)?'disabled':''}>+</button></div>\r
      <button class="pri" data-viewbag>View bag \${icon('arrow')}</button>\`:\r
      \`<button class="pri" data-delta="1">\${icon('bag')} Add to bag</button>\`}\r
    </div>\`;\r
}\r
function openPreview(id){\r
  previewItem=visibleProducts().find(({p})=>p.id===id);\r
  if(!previewItem)return;\r
  const {p,vs}=previewItem;\r
  const picture=preview.querySelector('.preview-art');\r
  picture.className='preview-art shot-'+p.id;\r
  picture.innerHTML=ART[p.id]?art(p.id):icon('bag');\r
  updatePreview(vs.find(v=>v.id===UI.pick[id])||vs[0]);\r
  preview.showModal();\r
  preview.scrollTop=0;\r
}\r
preview.oncancel=e=>{if(previewBusy)e.preventDefault()};\r
preview.onclose=()=>{\r
  const trigger=document.activeElement;\r
  const id=previewItem.p.id;\r
  render();\r
  if(!UI.drawer){\r
    const selector=trigger.classList.contains('product-name')?'.product-name':'.shot';\r
    [...document.querySelectorAll(selector)].find(el=>el.dataset.x===id)?.focus({preventScroll:true});\r
  }\r
};\r
preview.onclick=async e=>{\r
  e.stopPropagation();\r
  if(previewBusy)return;\r
  const button=e.target.closest('button');\r
  if(e.target===preview||button?.matches('.preview-close')){preview.close();return}\r
  if(!button)return;\r
  const {p,vs}=previewItem;\r
  if(button.hasAttribute('data-viewbag')){A.drawer();preview.close();return}\r
  if(button.dataset.variant){\r
    updatePreview(vs.find(v=>v.id===button.dataset.variant));\r
    previewInfo.querySelector('[aria-pressed=true]').focus({preventScroll:true});\r
    motion(previewInfo.querySelector('.preview-price strong'),[{opacity:.4,translate:'0 5px'},{opacity:1,translate:'0 0'}]);\r
    return;\r
  }\r
  const v=vs.find(x=>x.id===UI.pick[p.id]);\r
  previewBusy=true;\r
  preview.setAttribute('aria-busy','true');\r
  try{\r
    await A.qty(v.id,button.dataset.delta);\r
    updatePreview(v);\r
    const next=previewInfo.querySelector('[data-delta="'+button.dataset.delta+'"]:enabled')||previewInfo.querySelector('[data-delta]');\r
    next.focus({preventScroll:true});\r
    motion(previewInfo.querySelector('.qty span'),[{scale:.75},{scale:1.15},{scale:1}]);\r
  }catch(error){\r
    const alert=previewInfo.querySelector('[role=alert]');\r
    alert.hidden=false;alert.textContent=error.message;\r
  }finally{previewBusy=false;preview.removeAttribute('aria-busy')}\r
};\r
const accountPages={profile:'Profile',settings:'Settings',help:'Help'};\r
const initials=u=>esc(u.name.trim().split(/\\s+/).slice(0,2).map(word=>Array.from(word)[0]).join('').toUpperCase());\r
function customerProfileMenu(u){\r
  return \`<div class="profile-area">\r
    <button class="profile-trigger" data-a="profilemenu" aria-label="Profile menu" aria-haspopup="menu" aria-expanded="\${UI.profileMenu}" title="Profile">\r
      \${initials(u)}\r
    </button>\r
    \${UI.profileMenu?\`<div class="profile-menu" role="menu">\r
      <div class="profile-summary"><b>\${esc(u.name)}</b><span class="muted">\${esc(u.email)}</span></div>\r
      \${Object.entries(accountPages).map(([key,label])=>\`<button role="menuitem" data-a="account" data-x="\${key}">\${icon(key==='profile'?'person':key)}\${label}</button>\`).join('')}\r
      <button role="menuitem" data-a="logout">\${icon('logout')}Log out</button>\r
    </div>\`:''}\r
  </div>\`;\r
}\r
const categories=[\r
  {slug:'all',name:'All',label:'Everything',desc:'A little of everything',artwork:'grid'},\r
  {slug:'mens-fashion',name:"Men's Fashion",label:'Everyday style',desc:'Good fits. Great finds.',artwork:'shirt'},\r
  {slug:'groceries',name:'Groceries',label:'Pantry essentials',desc:'Your daily must-haves',artwork:'rice'}\r
];\r
const categorySlug=new URLSearchParams(location.search).get('category');\r
const category=categories.find(c=>c.slug===categorySlug);\r
const categoryTitle=c=>c.name==='All'?'Everything':c.name;\r
if(category)document.title=categoryTitle(category)+' | Urban';\r
\r
function categoryHeader(){\r
  return \`<div class="category-page">\r
    <a class="category-home" href="\${esc(location.pathname)}">\${icon('arrow')} Back to home</a>\r
    <div class="category-intro cat-\${categories.indexOf(category)}">\r
      <div><span class="eyebrow">SHOP BY CATEGORY</span><h1 id="products-heading">\${esc(categoryTitle(category))}</h1></div>\r
      <div class="category-art" aria-hidden="true">\${category.name==='Groceries'?art('oil')+art('rice'):category.name==='All'?art('shirt')+art('rice'):art('shirt')+art('trouser')}</div>\r
    </div>\r
    <nav aria-label="Product categories">\${categories.map(c=>\`<a href="?category=\${c.slug}" \${c===category?'aria-current="page"':''}>\${esc(categoryTitle(c))}</a>\`).join('')}</nav>\r
  </div>\`;\r
}\r
function catalogue(){\r
  return \`\r
    <section class="products-section" id="products" aria-labelledby="products-heading">\${category?categoryHeader():\`<div class="section-heading"><div><span class="eyebrow">CURATED CLOSE TO HOME</span><h2 id="products-heading">\${UI.q.trim()?'Your search results.':'Your everyday, upgraded.'}</h2></div></div>\`}\r
    <div class="catalogue-toolbar"><span id="product-count" role="status" aria-live="polite">\${visibleProducts().length} \${visibleProducts().length===1?'find':'finds'} from your neighbourhood</span><label class="sort-control">Sort by<select id="product-sort" data-c="sort" aria-label="Sort products"><option value="featured" \${UI.sort==='featured'?'selected':''}>Featured</option><option value="price-low" \${UI.sort==='price-low'?'selected':''}>Price: low to high</option><option value="price-high" \${UI.sort==='price-high'?'selected':''}>Price: high to low</option></select></label></div><div id="active-filter" class="active-filter" \${!UI.q.trim()?'hidden':''}>\${filterSummary()}</div><div class="grid product-grid" id="grid">\${grid()}</div></section>\`;\r
}\r
function shop(u){\r
  const n=Object.values(cartItems()).reduce((a,b)=>a+b,0);\r
  return \`<div class="announcement"><span>A little more local. A lot more convenient.</span><span><b>15–25 min</b> delivery \${icon('truck')}</span></div>\r
  <header class="store-header"><div class="wrap bar"><button class="logo" data-a="home" aria-label="Urban home">\${brand()}</button>\r
    <details class="delivery-location"><summary>\${icon('pin')}<span><small>DELIVERING TO</small><b>\${ME.label} <span class="location-chevron">⌄</span></b></span></summary><div class="delivery-area-panel"><b>Fast delivery in \${ME.label}</b><p>Enter your delivery address at checkout. Availability is confirmed using your exact address.</p><span>Delivery estimates appear in your bag.</span></div></details>\r
    <div class="search">\${icon('search')}<input id="q" type="search" placeholder="What are you looking for?" value="\${esc(UI.q)}" aria-label="Search products"><span class="search-hint">Explore local</span></div>\r
    <div class="header-actions"><button class="icon-button theme-toggle" data-a="theme" aria-label="Toggle colour theme">\${icon('moon')}\${icon('sun')}</button>\${u?\`<button class="orders-button" data-a="view" data-x="orders" aria-label="My orders" title="My orders">\${icon('receipt')}<span>My orders</span></button>\${customerProfileMenu(u)}\`:'<button class="login-button" data-a="openlogin">Sign in</button>'}\r
    <button class="cart-button" data-a="drawer" aria-label="Open bag, \${n} items">\${icon('bag')}<span>My bag</span><b>\${n}</b></button></div></div></header>\r
  <main class="wrap storefront" id="main-content">\r
  \${UI.view==='orders'&&u?myOrders(u):category?catalogue():\`\r
    <section class="hero quick-hero">\r
      <div class="hero-copy"><span class="eyebrow"><span class="live-dot"></span> TADIPATRI'S EVERYDAY STORE</span><h1>Good things.<br><em>Closer than ever.</em></h1><p>Groceries, everyday style, and your favourite local shops. All in one place.</p><button class="pri hero-cta" data-a="browse">Explore the neighbourhood \${icon('arrow')}</button></div>\r
      <div class="quick-hero-art" aria-hidden="true"><div class="hero-art-circle"></div><span class="hero-sticker">FAST DELIVERY.<br>FRESH FINDS.</span><div class="hero-art-shirt">\${art('shirt')}</div><div class="hero-art-rice">\${art('rice')}</div><div class="hero-art-oil">\${art('oil')}</div><span class="hero-art-caption">Everyday essentials, delivered.</span></div>\r
    </section>\r
    <div class="benefit-strip"><div>\${icon('truck')}<span><b>Fast delivery</b> in your area</span></div><div>\${icon('bag')}<span><b>Pay on delivery</b></span></div><div>\${icon('check')}<span><b>Easy order tracking</b></span></div></div>\r
    <section class="quick-offers" aria-label="Offers"><a href="?category=groceries" class="quick-offer grocery-offer"><span class="eyebrow">DAILY ESSENTIALS</span><strong>Top up your pantry</strong><small>Groceries delivered to your door</small><b>Shop groceries \${icon('arrow')}</b></a><a href="?category=mens-fashion" class="quick-offer style-offer"><span class="eyebrow">EVERYDAY STYLE</span><strong>Fresh finds nearby</strong><small>Easy picks for every day</small><b>Explore fashion \${icon('arrow')}</b></a></section>\r
    <section class="category-section" aria-labelledby="category-heading"><div class="section-heading"><div><span class="eyebrow">A LITTLE OF WHAT YOU LOVE</span><h2 id="category-heading">Shop by category</h2></div><span class="section-aside">Local finds. Everyday favourites.</span></div>\r
    <div class="cats">\${categories.map(({slug,label,desc,artwork:a},i)=>\`<a class="cat cat-\${i}" href="?category=\${slug}"><span class="category-copy"><b>\${label}</b><small>\${desc}</small><span class="category-link">Shop now \${icon('arrow')}</span></span><span class="tile">\${a==='grid'?icon('grid'):art(a)}</span></a>\`).join('')}</div></section>\r
    <div class="shopping-edits"><a class="shopping-edit pantry-edit" href="?category=groceries"><span><small>THE DAILY TOP-UP</small><b>A happier pantry<br>starts here.</b><span class="edit-cta">Shop groceries \${icon('arrow')}</span></span><span class="edit-art">\${art('oil')}\${art('rice')}</span></a><a class="shopping-edit style-edit" href="?category=mens-fashion"><span><small>YOUR EVERYDAY WARDROBE</small><b>Fresh fits.<br>Found nearby.</b><span class="edit-cta">Explore fashion \${icon('arrow')}</span></span><span class="edit-art">\${art('shirt')}\${art('trouser')}</span></a></div>\r
    \${catalogue()}\r
    <section class="customer-promise" aria-labelledby="promise-heading"><div><span class="eyebrow">URBAN PROMISE</span><h2 id="promise-heading">Your everyday, sorted.</h2><p>Simple ordering, clear delivery updates and easy support.</p></div><div class="promise-list"><span>\${icon('truck')}Fast delivery</span><span>\${icon('receipt')}Clear order history</span><span>\${icon('check')}Delivery confirmation</span></div></section>\r
    <section class="local-banner"><span class="local-banner-icon">\${icon('shop')}</span><div><span class="eyebrow">SMALL SHOPS. BIG HEART.</span><h2>Good for you. Great for your neighbourhood.</h2><p>Every order keeps a local story going. Thanks for shopping close to home.</p></div><span class="local-stamp">LOVE<br>YOUR<br><b>LOCAL ↗</b></span></section>\r
  \`}\r
  </main><footer class="wrap footer"><span class="logo">\${brand()}</span><p>Your neighbourhood. A little closer.</p><span>Made for everyday life in \${ME.label}.</span><button class="link" data-a="openlogin">Partner with Urban \${icon('arrow')}</button></footer>\r
  <nav class="mobile-bottom-nav" aria-label="Customer navigation">\r
    <button data-a="home" class="\${UI.view==='shop'?'active':''}" aria-label="Home">\${icon('grid')}<span>Home</span></button>\r
    <button data-a="browse" aria-label="Browse products">\${icon('search')}<span>Search</span></button>\r
    <button data-a="view" data-x="orders" aria-label="My orders">\${icon('receipt')}<span>Orders</span></button>\r
    <button data-a="drawer" aria-label="Open bag">\${icon('bag')}<span>Bag\${n?\` (\${n})\`:''}</span></button>\r
  </nav>\${n&&!UI.drawer?\`<button class="mobile-bag" data-a="drawer">\${icon('bag')}<span>\${n} item\${n===1?'':'s'} in your bag</span><b>View bag →</b></button>\`:''}\`;\r
}\r
const orderDate=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});\r
const orderGroup=o=>['delivered','cancelled'].includes(o.status)?o.status:'active';\r
function orderTrack(status){\r
  const stage=STEPS.findIndex(([key])=>key===status);\r
  if(stage<0)return '';\r
  const progress=stage===0?0:stage<5?1:stage<7?2:3;\r
  const labels=['Placed',stage===1?'Accepted':stage===3?'Ready':stage===4?'Rider assigned':'Preparing','On the way','Delivered'];\r
  const icons=['bag','shop','truck','check'];\r
  return \`<ol class="order-track" aria-label="Delivery progress">\${labels.map((label,i)=>\`\r
    <li class="\${i<progress?'past':i===progress?'current':''}" \${i===progress?'aria-current="step"':''}>\r
      <span>\${icon(i<progress?'check':icons[i])}</span>\${label}\r
    </li>\`).join('')}</ol>\`;\r
}\r
function orderCard(o){\r
  const group=orderGroup(o),active=group==='active';\r
  const status=group==='cancelled'?'Cancelled':STEPS.find(([key])=>key===o.status)?.[1]||'Order received';\r
  const date=o.createdAt&&new Date(o.createdAt);\r
  const lines=Object.entries(o.items);\r
  const last=Array.isArray(o.hist)?o.hist.at(-1):null;\r
  const reason=last?.note||(Array.isArray(last)?last[1]:'');\r
  return \`<article class="order-card order-\${group}" data-status="\${esc(o.status)}" aria-labelledby="order-\${o.id}">\r
    <div class="order-top">\r
      <div class="order-status">\r
        <span class="order-symbol">\${icon(active?'clock':group==='delivered'?'check':'close')}</span>\r
        <div><h2 id="order-\${o.id}">\${status}</h2>\r
          <div class="order-meta">Order #\${o.id}\${date&&Number.isFinite(date.getTime())?\` · <time datetime="\${date.toISOString()}">\${orderDate.format(date)}</time>\`:''}</div>\r
        </div>\r
      </div>\r
      <div class="order-total"><strong>\${rs(o.total)}</strong><small>Cash on delivery</small></div>\r
    </div>\r
    \${active?orderTrack(o.status):''}\r
    \${group==='cancelled'&&reason?\`<p class="order-reason">\${esc(reason)}</p>\`:''}\r
    <div class="order-body">\r
      <div class="order-products">\r
        \${lines.map(([v,q])=>{\r
          const product=S.products.find(p=>p.v.some(x=>x.id===v));\r
          const variant=product?.v.find(x=>x.id===v);\r
          return \`<div class="order-item">\r
            <span class="order-art" aria-hidden="true">\${ART[product?.id]?art(product.id):icon('bag')}</span>\r
            <div><strong>\${esc(product?.name||v)}</strong><small>\${variant?esc(variant.l)+' · ':''}Qty \${esc(q)}</small></div>\r
          </div>\`;\r
        }).join('')}\r
      </div>\r
      \${active&&o.drop!=null?\`<div class="order-code">\r
        <div><strong>Delivery code</strong><small>Share with the rider only when your order arrives.</small></div>\r
        <b>\${esc(o.drop)}</b>\r
      </div>\`:''}\r
    </div>\r
    \${['store_pending','accepted'].includes(o.status)?\`<div class="order-actions">\r
      <button data-a="askcancel">Cancel order</button>\r
      <div class="order-confirm" hidden>\r
        <strong>Cancel order #\${o.id}?</strong>\r
        <button data-a="keeporder">Keep order</button>\r
        <button data-a="cancel" data-x="\${o.id}">Yes, cancel</button>\r
      </div>\r
    </div>\`:''}\r
  </article>\`;\r
}\r
function myOrders(u){\r
  const mine=S.orders.filter(o=>(o.cust||o.customerEmail)===u.email).sort((a,b)=>\r
    (Date.parse(b.createdAt)||0)-(Date.parse(a.createdAt)||0)||b.id-a.id);\r
  const filters={all:'All',active:'Active',delivered:'Delivered',cancelled:'Cancelled'};\r
  const filter=UI.orderFilter||'all';\r
  const shown=filter==='all'?mine:mine.filter(o=>orderGroup(o)===filter);\r
  return \`<section class="order-page" data-filter="\${filter}">\r
    <div class="order-heading"><div><span class="eyebrow">YOUR ACCOUNT</span><h1>My orders</h1></div>\r
      <button data-a="view" data-x="shop">\${icon('arrow')} Continue shopping</button>\r
    </div>\r
    \${mine.length?\`<div class="order-tabs" role="group" aria-label="Filter orders">\r
      \${Object.entries(filters).map(([key,label])=>\`<button data-a="filterorders" data-x="\${key}" aria-pressed="\${filter===key}">\${label}<span>\${key==='all'?mine.length:mine.filter(o=>orderGroup(o)===key).length}</span>\${filter===key?'<i aria-hidden="true"></i>':''}</button>\`).join('')}\r
    </div>\`:''}\r
    \${shown.length?shown.map(orderCard).join(''):\`<div class="order-empty">\r
      \${mine.length?icon('receipt'):emptyBagArt()}<h2>\${mine.length?'No '+filters[filter].toLowerCase()+' orders.':'Your first local find is waiting.'}</h2>\r
      \${mine.length?\`<button class="pri" data-a="filterorders" data-x="all">View all orders</button>\`:\`\r
        <p>When you place an order, you can follow it here.</p><button class="pri" data-a="view" data-x="shop">Start exploring \${icon('arrow')}</button>\`}\r
    </div>\`}\r
  </section>\`;\r
}\r
function bagLine(v,q,offer,review){\r
  const product=S.products.find(p=>p.v.some(x=>x.id===v));\r
  const variant=product?.v.find(x=>x.id===v);\r
  const price=offer?S.inv[offer.s.id+'|'+v].price:null;\r
  const id=esc(v);\r
  const name=esc(product?.name||v);\r
  return \`<li class="bag-line">\r
    <div class="bag-art" aria-hidden="true">\${product?art(product.id):icon('bag')}</div>\r
    <div class="bag-description"><strong>\${name}</strong><small>\${esc(variant?.l||'Unavailable')}\${price!=null?' · '+rs(price)+' each':''}</small></div>\r
    <strong class="bag-price">\${price!=null?rs(price*q):'—'}</strong>\r
    \${review?\`<span class="bag-units">Qty \${q}</span>\`:\`\r
      <button class="bag-remove" data-a="removeitem" data-x="\${id}" aria-label="Remove \${name}">Remove</button>\r
      <div class="qty" role="group" aria-label="Quantity for \${name}">\r
        <button data-a="qty" data-x="\${id}" data-y="-1" aria-label="Fewer">−</button><span>\${q}</span>\r
        <button data-a="qty" data-x="\${id}" data-y="1" aria-label="More" \${q>=50?'disabled':''}>+</button>\r
      </div>\`}\r
  </li>\`;\r
}\r
function drawer(u){\r
  const items=cartItems(),keys=Object.keys(items);\r
  const count=Object.values(items).reduce((sum,q)=>sum+q,0);\r
  const offer=count?rank(items)[0]:null;\r
  const review=!!(UI.review&&offer&&u);\r
  const title=review?'Review order':'Your cart';\r
  const action=review?'Place order':u?'Review order':'Login to place order';\r
  return \`<div class="scrim" data-a="closeall"></div>\r
    <aside class="drawer bag-panel" role="dialog" aria-labelledby="bag-title" aria-modal="true">\r
      <header class="bag-header">\r
        <div><span class="eyebrow">\${review?'02 / CHECKOUT':'01 / YOUR BAG'}</span><h2 id="bag-title">\${title}</h2></div>\r
        <button class="icon-button" data-a="drawer" aria-label="Close cart">\${icon('close')}</button>\r
      </header>\r
      <div class="bag-scroll">\r
      \${count?\`\r
        <div class="bag-delivery">\${icon('pin')}<div><strong>Central \${esc(ME.label)}</strong>\r
          <small>Fixed demo delivery area</small></div>\r
          \${offer?\`<span>\${icon('clock')} \${offer.s.prep+Math.ceil(offer.d*4)+5} min est.</span>\`:''}\r
        </div>\r
        <div class="bag-section"><h3>\${count} \${count===1?'item':'items'}</h3>\r
          <button class="link" data-a="\${review?'editbag':'drawer'}">\${review?'Edit bag':'+ Add items'}</button>\r
        </div>\r
        <ul class="bag-items">\${keys.map(v=>bagLine(v,items[v],offer,review)).join('')}</ul>\r
        \${offer?\`\r
          <div class="bag-payment">\${icon('check')}<div><strong>Cash on delivery</strong>\r
          <small>\${review?'Pay the delivery partner when your order arrives.':'You can review your order before placing it.'}</small></div></div>\r
          <p class="bag-note">Prices and availability are confirmed when a nearby store is assigned.</p>\r
        \`:\`<p class="bag-warning" role="alert">No nearby store can fill this bag. Reduce quantities or remove an item to continue.</p>\`}\r
      \`:\`<div class="empty-state cart-empty">\${emptyBagArt()}<h3>Room for something good.</h3><p>Your bag is empty.</p><button class="pri" data-a="drawer">Keep exploring \${icon('arrow')}</button></div>\`}\r
      </div>\r
      \${UI.cartError?\`<p class="bag-warning" role="alert">\${esc(UI.cartError)}</p>\`:''}\r
      \${offer?\`<div class="bag-footer">\r
        <div role="status"><span>Estimated total</span><strong>\${rs(offer.sub)}</strong></div>\r
        <button class="pri" data-a="\${review?'place':'review'}">\${action} \${icon('arrow')}</button>\r
      </div>\`:''}\r
    </aside>\`;\r
}\r
const demoAccounts=[['Customer','customer@urban.app','Customer@2026'],['Store','store@urban.app','Store@2026'],['Rider','rider@urban.app','Rider@2026'],['Admin','admin@urban.app','UrbanAdmin@2026']];\r
function authField(id,label,type='text',autocomplete='',placeholder='',optional=false){\r
  const error=UI.authErrors[id];\r
  const password=type==='password';\r
  const hint=password&&UI.mode==='signup'?'Use 8 or more characters. You can include spaces.':id==='su-phone'?'Used as a contact number. Phone verification is not enabled.':'';\r
  return \`<div class="auth-field"><label for="\${id}">\${label}\${optional?'<span class="optional-label">Optional</span>':''}</label><div class="auth-input-wrap"><input id="\${id}" type="\${password&&UI.showPassword?'text':type}" autocomplete="\${autocomplete}" placeholder="\${placeholder}" \${optional?'':'required'} \${id==='su-phone'?'inputmode="tel" maxlength="20"':''} \${type==='email'?'maxlength="254" autocapitalize="none" spellcheck="false"':''} \${id==='su-name'?'maxlength="100"':''} \${id==='su-shop'?'maxlength="150"':''} \${id==='su-veh'?'maxlength="30"':''} aria-invalid="\${!!error}" \${error||hint?\`aria-describedby="\${id}-\${error?'error':'hint'}"\`:''}>\${password?\`<button type="button" class="password-toggle" data-a="togglepassword" aria-controls="\${id}" aria-label="\${UI.showPassword?'Hide':'Show'} password" aria-pressed="\${UI.showPassword}">\${UI.showPassword?'Hide':'Show'}</button>\`:''}</div>\${error?\`<span class="field-error" id="\${id}-error">\${esc(error)}</span>\`:hint?\`<span class="field-hint" id="\${id}-hint">\${hint}</span>\`:''}</div>\`;\r
}\r
function loginModal(){\r
  const su=UI.mode==='signup';\r
  return \`<div class="scrim" data-a="closeall"><section class="modal auth-modal" role="dialog" aria-modal="true" aria-label="\${su?'Create account':'Login'}">\r
    <aside class="side auth-side"><span class="logo">\${brand()}</span><div><span class="eyebrow">YOUR NEIGHBOURHOOD. YOUR PEOPLE.</span><h2>Good things<br>start with<br><em>hello.</em></h2><p>A full pantry. A fresh fit. A familiar shop.<br>Your everyday, a little easier.</p></div><div class="auth-illustration">\${art('shirt')}\${art('rice')}</div><div class="auth-perks"><span>\${icon('shop')}Your local stores, together</span><span>\${icon('bag')}A bag that follows your account</span><span>\${icon('pin')}Made for Tadipatri</span></div></aside>\r
    <form class="body auth-body" id="authform" novalidate aria-busy="\${UI.authBusy}">\r
      <div class="auth-heading"><div><span class="eyebrow">\${su?'MAKE YOURSELF AT HOME':'HELLO AGAIN, NEIGHBOUR'}</span><h2 id="auth-title">\${su?'Join your neighbourhood.':'Welcome back.'}</h2><p>\${su?'Create an account and find your place at Urban.':'Sign in to pick up where you left off.'}</p></div><button class="icon-button" type="button" data-a="closeall" aria-label="Close login">\${icon('close')}</button></div>\r
      <div class="seg auth-tabs" aria-label="Account access"><button type="button" class="\${!su?'on':''}" data-a="mode" data-x="login" aria-pressed="\${!su}">Login</button><button type="button" class="\${su?'on':''}" data-a="mode" data-x="signup" aria-pressed="\${su}">Create account</button></div>\r
      \${su?\`<fieldset class="role-picker"><legend>I’m here to</legend><div>\${[['customer','Shop','bag'],['store','Sell','shop'],['rider','Deliver','pin']].map(([value,label,glyph])=>\`<label class="role-option"><input type="radio" name="account-role" value="\${value}" data-c="surole" \${UI.su===value?'checked':''}><span>\${icon(glyph)}\${label}</span></label>\`).join('')}</div></fieldset>\`:''}\r
      \${UI.err?\`<div class="auth-error" role="alert" tabindex="-1">\${esc(UI.err)}</div>\`:''}\r
      \${su?authField('su-name','Your name','text','name','e.g. Priya Reddy'):''}\r
      \${authField(su?'su-email':'lg-email','Email','email','email','you@example.com')}\r
      \${authField(su?'su-pw':'lg-pw','Password','password',su?'new-password':'current-password',su?'Create a password':'Enter your password')}\r
      \${su&&UI.su==='customer'?authField('su-phone','Mobile number','tel','tel-national','10-digit mobile number',true):''}\r
      \${su&&UI.su==='store'?authField('su-shop','Shop name','text','organization','Your local shop name'):''}\r
      \${su&&UI.su==='rider'?authField('su-veh','Vehicle number','text','','e.g. AP 02 AB 1234'):''}\r
      \${su&&UI.su!=='customer'?\`<div class="partner-notice">\${icon('clock')}<span>\${UI.su==='store'?'Your store will be reviewed before it can receive orders.':'Your rider account will be reviewed before you can take deliveries.'}</span></div>\`:''}\r
      <button class="pri auth-submit" type="submit" data-a="\${su?'signup':'login'}">\${su?'Create account':'Continue'} \${icon('arrow')}</button>\r
      \${!su?'<button type="button" data-a="google">Continue with Google</button>':''}\r
      <p class="auth-footnote">\${su?'Already a neighbour?':'New around here?'} <button type="button" class="link" data-a="mode" data-x="\${su?'login':'signup'}">\${su?'Log in':'Create your account'}</button></p>\r
      <details class="demo-credentials" \${UI.demoOpen?'open':''}><summary>Explore with a demo account <span>4 roles</span></summary><p>Try the experience without creating an account.</p><div class="demo-credentials-grid">\${demoAccounts.map(([label,email],i)=>\`<button type="button" class="demo-account" data-a="demologin" data-x="\${i}"><strong>\${label}</strong><small>\${email}</small></button>\`).join('')}</div></details>\r
    </form></section></div>\`;\r
}\r
function markAuthBusy(busy){\r
  UI.authBusy=busy;\r
  const form=document.getElementById('authform');\r
  if(!form)return;\r
  form.setAttribute('aria-busy',String(busy));\r
  form.querySelectorAll('button,input').forEach(el=>el.disabled=busy);\r
  if(busy){const submit=form.querySelector('[type="submit"]');submit.innerHTML='<span class="auth-spinner" aria-hidden="true"></span> One moment…'}\r
}\r
function focusAuthError(){\r
  const invalid=document.querySelector('#authform [aria-invalid="true"]')||document.querySelector('.auth-error');\r
  invalid?.focus();invalid?.scrollIntoView({block:'nearest'});\r
}\r
function accountContent(u){\r
  if(UI.accountView==='settings')return \`\r
    <fieldset class="appearance"><legend>Appearance</legend>\r
      <div class="theme-options">\${[['system','Device','settings'],['light','Light','sun'],['dark','Dark','moon']].map(([key,label,glyph])=>\`\r
        <label><input type="radio" name="appearance" value="\${key}" \${themeMode===key?'checked':''}>\r
          <span class="theme-sample sample-\${key}">\${icon(glyph)}</span>\r
          <strong>\${label}</strong>\r
        </label>\`).join('')}</div>\r
    </fieldset>\r
    <p class="account-note">Choose Device to follow your system theme. Your choice is saved in this browser.</p>\`;\r
  if(UI.accountView==='help')return \`\r
    <h3>Shopping help</h3>\r
    <div class="account-faq">\r
      <details><summary>Where is my order?</summary><p>Open My orders to see the latest store and rider updates. Share your delivery code only when your order arrives.</p></details>\r
      <details><summary>Can I cancel an order?</summary><p>Choose Cancel order in My orders before the store starts preparing it. Confirm the cancellation when prompted.</p></details>\r
      <details><summary>How do delivery and payment work?</summary><p>Delivery is currently fixed to central \${esc(ME.label)}. Pay the rider in cash when the order arrives.</p></details>\r
    </div>\r
    <button class="account-link" data-a="accountorders">View my orders \${icon('arrow')}</button>\`;\r
  const orders=S.orders.filter(o=>(o.cust||o.customerEmail)===u.email);\r
  const count=Object.values(cartItems()).reduce((sum,q)=>sum+q,0);\r
  return \`<div class="account-shortcuts">\r
    <button data-a="accountorders">\${icon('truck')}<span>My orders<small>\${orders.length} total</small></span>\${icon('arrow')}</button>\r
    <button data-a="accountbag">\${icon('bag')}<span>My bag<small>\${count} \${count===1?'item':'items'}</small></span>\${icon('arrow')}</button>\r
  </div>\r
  <dl class="account-info">\r
    <div><dt>Email</dt><dd>\${esc(u.email)}</dd></div>\r
    <div><dt>Mobile</dt><dd>\${u.phone?esc(u.phone):'Not added'}</dd></div>\r
  </dl>\r
  <div class="account-area">\${icon('pin')}<div><strong>Central \${esc(ME.label)}</strong><small>Fixed demo delivery area</small></div></div>\`;\r
}\r
function accountDialog(u){\r
  return \`<div class="scrim" data-a="closeaccount"><section class="account-modal" role="dialog" aria-modal="true" aria-label="\${accountPages[UI.accountView]}">\r
    <header class="account-header"><span class="account-avatar">\${initials(u)}</span>\r
      <div><span class="eyebrow">MY ACCOUNT</span><h2>\${esc(u.name)}</h2></div>\r
      <button class="icon-button" data-a="closeaccount" aria-label="Close account">\${icon('close')}</button>\r
    </header>\r
    <div class="account-tabs" role="group" aria-label="Account sections">\r
      \${Object.entries(accountPages).map(([key,label])=>\`<button data-a="account" data-x="\${key}" aria-pressed="\${key===UI.accountView}">\${label}</button>\`).join('')}\r
    </div>\r
    <div class="account-content">\${accountContent(u)}</div>\r
  </section></div>\`;\r
}\r
\r
/* ---- Partner dashboards ---- */\r
const nodePartnerApi=window.urbanBackend==='node'||!document.querySelector('.legacy-app');\r
const workspace={tab:'',query:'',busy:false,filter:'all'};\r
const statusName=status=>STEPS.find(([key])=>key===status)?.[1]||String(status).replaceAll('_',' ');\r
const statusBadge=status=>\`<span class="work-badge" data-status="\${esc(status)}">\${esc(statusName(status))}</span>\`;\r
const workButton=(action,id,label,primary=false)=>\`<button class="\${primary?'pri':''}" data-a="\${action}" data-x="\${esc(id)}">\${label}</button>\`;\r
const workOrder=(o,body='')=>\`<article class="work-card">\r
  <div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}<b class="work-price">\${rs(o.total)}</b></div>\r
  <p>\${orderLines(o)}</p>\${body}</article>\`;\r
function partnerDashboard(u,title,glyph,subtitle,metrics,sections,notice=''){\r
  const tab=sections.find(section=>section[0]===workspace.tab)||sections[0];\r
  return \`<header class="partner-header"><div class="wrap bar">\r
    <span class="logo">\${brand()}</span><span class="pill">\${title}</span>\r
    <button class="icon-button" data-a="theme" aria-label="Toggle colour theme">\${icon('moon')}\${icon('sun')}</button>\r
    <button data-a="logout">Log out</button>\r
  </div></header>\r
  <main id="main-content" class="wrap workspace" data-role="\${u.role}">\r
    \${u.role==='admin'?notice:\`<section class="work-hero partner-welcome">\r
      <div><span class="eyebrow">\${esc(ME.label)} / \${title}</span>\r
      <h1>Hello, \${esc(u.name.trim().split(/\\s+/)[0])}<span>.</span></h1>\r
      <p>\${esc(subtitle)}</p></div>\${u.role==='rider'?riderArt():\`<div class="work-emblem" aria-hidden="true">\${icon(glyph)}</div>\`}\r
    </section>\r
    \${notice}\r
    <div class="work-metrics">\${metrics.map(([label,value,symbol])=>\`<div>\${icon(symbol)}<span>\${label}</span><strong>\${value}</strong></div>\`).join('')}</div>\`}\r
    \${tab?\`<div class="work-tabs" role="group" aria-label="Dashboard sections">\r
      \${sections.map(section=>\`<button data-a="worktab" data-x="\${section[0]}" aria-pressed="\${section===tab}">\${section[0]} <span>\${section[1].length}</span></button>\`).join('')}\r
    </div>\r
    <section class="work-section">\r
      <div class="work-tools"><h2>\${tab[0]}</h2>\r
      \${tab[1].length?\`<label>\${icon('search')}<input type="search" id="work-search" aria-label="Search \${tab[0]}" placeholder="Search \${tab[0].toLowerCase()}" value="\${esc(workspace.query)}"></label>\`:''}\r
      \${u.role==='rider'?'<button class="rider-refresh" data-a="refreshjobs"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6"/></svg>Refresh</button>':''}</div>\r
      \${tab[3]||''}\r
      <div class="work-list">\${tab[1].join('')}</div>\r
      <div class="work-empty" \${tab[1].length?'hidden':''}>\${icon(glyph)}<p>\${tab[1].length?'No matches. Try another search.':tab[2]}</p></div>\r
    </section>\`:''}\r
  </main>\`;\r
}\r
function searchWorkspace(){\r
  const list=document.querySelector('.work-list');\r
  if(!list||!list.children.length)return;\r
  const query=workspace.query.trim().toLowerCase();\r
  for(const card of list.children){\r
    const matches=workspace.filter==='all'||card.dataset.group===workspace.filter;\r
    card.hidden=!matches||!(card.dataset.search??card.textContent).toLowerCase().includes(query);\r
  }\r
  document.querySelector('.work-empty').hidden=!!list.querySelector(':scope > :not([hidden])');\r
}\r
function storePanel(u){\r
  const s=store(u.storeId);\r
  const page=(...args)=>partnerDashboard(u,'Store partner','shop',...args);\r
  if(!s)return page('No shop is linked to this account.',[],[],'<p class="work-note">Contact an administrator to link your shop.</p>');\r
  const orders=S.orders.filter(o=>o.store===s.id);\r
  const active=orders.filter(o=>orderGroup(o)==='active');\r
  const stock=Object.keys(S.inv).filter(k=>k.startsWith(s.id+'|'));\r
  const notice=\`<div class="work-note">\${statusBadge(s.status)}<strong>\${s.open?'Open':'Closed'}</strong>\r
    \${nodePartnerApi?workButton('open',s.id,s.open?'Close shop':'Open shop'):'<span>Availability is managed by an admin.</span>'}</div>\`;\r
  const cards=active.map(o=>{\r
    const controls={\r
      store_pending:workButton('accept',o.id,'Accept',true)+workButton('reject',o.id,'Reject'),\r
      accepted:workButton('prep',o.id,'Start preparing',true),\r
      preparing:workButton('ready',o.id,'Mark ready for pickup',true)\r
    };\r
    const pickup=['ready_for_pickup','rider_assigned'].includes(o.status)&&o.pick!=null;\r
    return workOrder(o,\`<div class="work-line">\${controls[o.status]||''}\${pickup?\`<span>Pickup code</span><b class="work-code">\${esc(o.pick)}</b>\`:''}</div>\`);\r
  });\r
  const inventory=stock.map(k=>{\r
    const [sid,v]=k.split('|'),i=S.inv[k];\r
    return \`<article class="work-card">\r
      <div class="work-line"><span class="work-art">\${art(pidOf(v))}</span><strong>\${esc(vname(v))}</strong><b class="work-price">\${rs(i.price)}</b></div>\r
      <p>\${i.stock-i.res} available · \${i.res} reserved · \${i.stock} in stock</p>\r
      \${nodePartnerApi?\`<div class="work-line">\r
        <label>Price ₹ <input id="pr-\${esc(sid+v)}" type="number" min="1" value="\${i.price}"></label>\${workButton('price',k,'Save price')}\r
        <label>Stock <input id="st-\${esc(sid+v)}" type="number" min="\${i.res}" value="\${i.stock}"></label>\${workButton('stock',k,'Save stock')}</div>\`:''}\r
    </article>\`;\r
  });\r
  const free=S.products.flatMap(p=>p.v.filter(v=>!S.inv[s.id+'|'+v.id]));\r
  const add=nodePartnerApi?\`<div class="work-line work-note"><select id="ns-v" aria-label="Product"><option value="">Choose product</option>\${free.map(v=>\`<option value="\${esc(v.id)}">\${esc(vname(v.id))}</option>\`).join('')}</select>\r
    <input id="ns-p" type="number" min="1" aria-label="Price" placeholder="Price ₹"><input id="ns-s" type="number" min="0" aria-label="Stock" placeholder="Stock">\${workButton('addstock',s.id,'Add',true)}</div>\`:'<p class="work-note">Inventory is read-only on this server.</p>';\r
  return page(s.name,[['New orders',active.filter(o=>o.status==='store_pending').length,'bag'],['In progress',active.filter(o=>o.status!=='store_pending').length,'clock'],['Products',stock.length,'grid']],[\r
    ['Orders',cards,'No active orders. New orders will appear here.'],\r
    ['Inventory',inventory,'No products listed.',add],\r
    ['History',orders.filter(o=>orderGroup(o)!=='active').map(o=>workOrder(o)),'No past orders yet.']\r
  ],notice);\r
}\r
function riderArt(){\r
  return \`<svg class="rider-art" viewBox="0 0 340 176" aria-hidden="true">\r
    <circle cx="196" cy="107" r="99" fill="#ffffff0c"/>\r
    <path d="M0 152h340M12 125h23V76h34v49h18V50h39v75h97V63h35v62h11V94h42v31h25" fill="none" stroke="#98b89f" stroke-width="2" opacity=".36"/>\r
    <path d="M54 88h40m-58 13h42m-14 14h40" stroke="#c5e3b4" stroke-width="3" stroke-linecap="round"/>\r
    <g class="scooter">\r
      <g fill="#1b2522" stroke="#fff3dd" stroke-width="7"><circle cx="128" cy="132" r="20"/><circle cx="245" cy="132" r="20"/></g>\r
      <path d="M97 127q1-37 36-37h47v23h25l17-49h10l19 42q-24-4-33 25H98Z" fill="#ff895b"/>\r
      <path d="M121 90h59m54-24-9-19h-17m33 77-12-32" stroke="#19251f" stroke-width="8" stroke-linecap="round" fill="none"/>\r
      <path d="M220 48h19v17h-17Z" fill="#fff3dd"/>\r
      <rect x="92" y="43" width="61" height="46" rx="8" fill="#c5e3b4"/>\r
      <path d="M112 57v10a10 10 0 0 0 20 0V57" stroke="#243c32" stroke-width="6" fill="none"/>\r
      <circle cx="195" cy="30" r="14" fill="#f6b589"/>\r
      <path d="M177 34a18 18 0 0 1 34-12h-17l-5 13Z" fill="#ff895b"/>\r
      <path d="M164 78h30l-2 30h13" stroke="#829abf" stroke-width="13" stroke-linejoin="round" fill="none"/>\r
      <path d="M153 76q1-32 29-38l15 9-16 30Z" fill="#fff3dd"/>\r
      <path d="M182 48l12 14 20-11" fill="none" stroke="#f6b589" stroke-width="8" stroke-linecap="round"/>\r
    </g>\r
  </svg>\`;\r
}\r
function riderCard(o){\r
  const pickup=o.status==='rider_assigned',delivery=o.status==='out_for_delivery',done=o.status==='delivered';\r
  const shop=store(o.store),name=esc(shop?.name||'Store unavailable');\r
  const total=rs(o.total);\r
  const header=\`<div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}</div>\`;\r
  if(done)return \`<article class="work-card rider-history">\${header}\r
    <div class="work-line">\${icon('shop')}\${name}<b class="work-price">\${total}</b></div>\r
    <p>\${orderLines(o)}</p>\${Number.isFinite(Date.parse(o.createdAt))?\`<small>Ordered \${esc(orderDate.format(new Date(o.createdAt)))}</small>\`:''}</article>\`;\r
  const target=pickup?shop:ME;\r
  const canNavigate=target&&Number.isFinite(target.lat)&&Number.isFinite(target.lng);\r
  const label=pickup?'Pickup':'Delivery';\r
  const instructions=pickup?'Ask the store for the four-digit pickup code.':delivery?\r
    'Collect '+total+' in cash and ask for the delivery code.':'Start delivery when you leave the store.';\r
  return \`<article class="work-card rider-job" data-order="\${o.id}">\r
    <div class="rider-summary">\${header}<div class="rider-cash"><small>Cash due</small><b>\${total}</b></div></div>\r
    <div class="rider-stops">\r
      <div class="\${pickup?'next-stop':'past-stop'}"><span>\${icon(pickup?'shop':'check')}</span>\r
        <div><small>\${pickup?'Pick up from':'Picked up from'}</small><strong>\${name}</strong></div></div>\r
      <div class="\${pickup?'':'next-stop'}"><span>\${icon('pin')}</span>\r
        <div><small>Drop-off · Demo location</small><strong>Central \${esc(ME.label)}</strong></div></div>\r
    </div>\r
    \${canNavigate?\`<a class="rider-directions" target="_blank" rel="noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=\${target.lat},\${target.lng}">\${icon('pin')} Directions to \${pickup?'store':'demo drop-off'} \${icon('arrow')}</a>\`:''}\r
    <div class="rider-package">\${icon('bag')}<span>\${orderLines(o)}</span></div>\r
    <div class="rider-task">\r
      <p id="hint-\${o.id}">\${instructions}</p>\r
      \${pickup||delivery?\`<div class="work-line work-verify"><input id="otp-\${o.id}" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\${label} code" aria-label="\${label} code" aria-describedby="hint-\${o.id}">\r
        \${workButton(pickup?'pickup':'deliver',o.id,pickup?'Confirm pickup':'Complete delivery',true)}</div>\`:\r
        workButton('start',o.id,'Start delivery',true)}\r
    </div>\r
  </article>\`;\r
}\r
function waitingPickupCard(o){\r
  return \`<article class="work-card rider-waiting">\r
    <div class="work-line"><strong>Order #\${esc(o.id)}</strong>\${statusBadge(o.status)}</div>\r
    <div class="work-line">\${icon('shop')}<strong>\${esc(store(o.store)?.name||'Local store')}</strong></div>\r
    <p>Awaiting assignment. Pickup controls will appear here if an admin assigns this order to you.</p>\r
  </article>\`;\r
}\r
function riderPanel(u){\r
  const page=(...args)=>partnerDashboard(u,'Rider','truck',...args);\r
  if(u.status!=='approved')return page('Your delivery workspace',[],[],\`<p class="work-note">\${statusBadge(u.status)} Deliveries are available only to approved riders.</p>\`);\r
  const assigned=S.orders.filter(o=>o.rider===u.email);\r
  const waiting=S.orders.filter(o=>o.status==='ready_for_pickup'&&!o.rider);\r
  const priority=['out_for_delivery','picked_up','rider_assigned'];\r
  const active=assigned.filter(o=>priority.includes(o.status)).sort((a,b)=>priority.indexOf(a.status)-priority.indexOf(b.status));\r
  const done=assigned.filter(o=>o.status==='delivered');\r
  const pickups=active.filter(o=>o.status==='rider_assigned').length;\r
  const request=S.orders.find(o=>o.status==='ready_for_pickup'&&!o.rider&&!o.rejectedByMe\r
    &&o.pickupLat!=null&&o.pickupLng!=null&&hav(u.lat,u.lng,o.pickupLat,o.pickupLng)<=o.searchRadiusKm);\r
  const popup=request?\`<div class="rider-request-popup" role="dialog" aria-modal="true" aria-label="New delivery request">\r
    <div class="rider-request-card">\r
      <div class="work-line"><span class="pill ok">New delivery request</span><b data-countdown="\${request.id}">\${request.assignmentDeadline?Math.max(0,Math.ceil((new Date(request.assignmentDeadline)-Date.now())/1000)):15}s</b></div>\r
      <h1>Earn \${rs(request.payout||25)}</h1>\r
      <p class="muted">Accept before the countdown expires</p>\r
      <div class="work-line">\r
        <button class="pri" data-a="acceptRider" data-x="\${request.id}">Accept</button>\r
        <button data-a="rejectRider" data-x="\${request.id}">Reject</button>\r
      </div>\r
    </div>\r
  </div>\`:'';\r
  const summary=active.length?active.length+' active '+(active.length===1?'delivery':'deliveries')+' in '+ME.label:\r
    waiting.length?waiting.length+' '+(waiting.length===1?'order':'orders')+' awaiting assignment.':'Your delivery queue is clear.';\r
  return popup+page(summary,[\r
    ['Pickups',pickups,'shop'],['In transit',active.length-pickups,'truck'],['Delivered',done.length,'check']\r
  ],[['Deliveries',[...active.map(riderCard),...waiting.map(waitingPickupCard)],'No deliveries assigned right now. New assignments will appear here automatically.'],\r
    ['Completed',done.map(riderCard),'Completed deliveries will appear here.']]);\r
}\r
function adminOverview(u,counts,approvals){\r
  const total=S.orders.length;\r
  const active=total-counts.delivered-counts.cancelled;\r
  const percent=count=>total?100*count/total:0;\r
  const delivered=S.orders.filter(o=>o.status==='delivered');\r
  const sum=key=>{\r
    const value=delivered.reduce((n,o)=>n+Number(o[key]||0),0);\r
    return '₹'+value.toLocaleString('en-IN',{minimumFractionDigits:Number.isInteger(value)?0:2,maximumFractionDigits:2});\r
  };\r
  const jump=(section,filter,symbol,label,count)=>\`<button data-a="adminjump" data-x="\${section}" data-filter="\${filter}">\r
    \${icon(symbol)}<span>\${label}</span><b>\${count}</b>\${icon('arrow')}</button>\`;\r
  return \`<section class="admin-head partner-welcome">\r
    <div><span class="eyebrow">\${esc(ME.label)} / ADMIN</span><h1>Operations overview</h1></div>\r
    <span class="admin-identity">\${icon('person')}\${esc(u.name)}</span>\r
  </section>\r
  <div class="admin-overview">\r
    <section class="admin-sales">\r
      <span>Delivered sales</span><strong>\${sum('total')}</strong>\r
      <div>Commission <b>\${sum('comm')}</b></div>\r
    </section>\r
    <section class="admin-mix" aria-label="Order breakdown">\r
      <div class="admin-ring" style="--delivered:\${percent(counts.delivered)}%;--ongoing:\${percent(counts.delivered+active)}%">\r
        <div><b>\${total}</b>Orders</div>\r
      </div>\r
      <dl><div><dt>Active</dt><dd>\${active}</dd></div><div><dt>Delivered</dt><dd>\${counts.delivered}</dd></div><div><dt>Cancelled</dt><dd>\${counts.cancelled}</dd></div></dl>\r
    </section>\r
    <div class="admin-jumps">\r
      \${jump('Orders','ready','truck','Awaiting rider',counts.ready)}\r
      \${jump('Approvals','all','clock','Pending approvals',approvals)}\r
    </div>\r
  </div>\`;\r
}\r
function adminPanel(u){\r
  const riders=S.users.filter(x=>x.role==='rider');\r
  const owned=new Set(S.users.filter(x=>x.role==='store'&&x.storeId).map(x=>x.storeId));\r
  const workload=new Map();\r
  for(const o of S.orders){\r
    if(o.rider&&orderGroup(o)==='active')workload.set(o.rider,(workload.get(o.rider)||0)+1);\r
  }\r
  const load=r=>workload.get(r.email)||0;\r
  const approved=riders.filter(r=>r.status==='approved').sort((a,b)=>load(a)-load(b));\r
  const counts={ready:0,active:0,delivered:0,cancelled:0};\r
  const groups={ready:'Ready',active:'Ongoing',delivered:'Delivered',cancelled:'Cancelled'};\r
  const group=o=>o.status==='ready_for_pickup'&&!o.rider?'ready':orderGroup(o);\r
  const sorted=[...S.orders].sort((a,b)=>Number(group(b)==='ready')-Number(group(a)==='ready'));\r
  const orders=sorted.map(o=>{\r
    const key=group(o);\r
    counts[key]++;\r
    const shop=store(o.store)?.name||'Store unavailable';\r
    const rider=riders.find(r=>r.email===o.rider)?.name||o.rider;\r
    const lines=orderLines(o);\r
    const date=Number.isFinite(Date.parse(o.createdAt))?orderDate.format(new Date(o.createdAt)):'';\r
    const search=esc('#'+o.id+' '+shop+' '+(rider||'')+' '+statusName(o.status)+' '+date);\r
    return \`<article class="work-card admin-order" data-group="\${key}" data-search="\${search} \${lines}">\r
      <div class="work-line"><strong>Order #\${o.id}</strong>\${statusBadge(o.status)}<b class="work-price">\${rs(o.total)}</b></div>\r
      \${date?\`<small>\${date}</small>\`:''}\r
      <div class="admin-source">\${icon('shop')}\${esc(shop)}</div>\r
      <p>\${lines}</p>\r
      \${rider?\`<div class="admin-source">\${icon('truck')}\${esc(rider)}</div>\`:''}\r
      \${key==='ready'?\`<div class="admin-assign">\r
        \${approved.length?\`<label>Assign an approved rider<select id="rd-\${o.id}" aria-label="Rider"><option value="">Choose rider</option>\r
        \${approved.map(r=>\`<option value="\${esc(r.email)}">\${esc(r.name)} · \${load(r)} active\${r.vehicle?' · '+esc(r.vehicle):''}</option>\`).join('')}</select></label>\r
        \${workButton('assign',o.id,'Assign rider',true)}\`:\r
        \`<span>No approved riders yet.</span>\${workButton('adminjump','Riders','Review riders')}\`}\r
      </div>\`:''}\r
    </article>\`;\r
  });\r
  const filters=\`<div class="admin-filters" role="group" aria-label="Filter orders">\r
    \${Object.entries({all:'All',...groups}).map(([key,label])=>\`<button data-a="adminfilter" data-x="\${key}" aria-pressed="\${workspace.filter===key}">\${label} <span>\${key==='all'?orders.length:counts[key]}</span></button>\`).join('')}\r
  </div>\`;\r
  const approvals=[];\r
  const shops=S.stores.map(s=>{\r
    const card=\`<article class="work-card admin-partner"><div class="work-line">\${icon('shop')}<strong>\${esc(s.name)}</strong>\${statusBadge(s.status)}</div>\r
      <p>\${hav(s.lat,s.lng,ME.lat,ME.lng).toFixed(1)} km · Reliability \${Number(s.rel).toFixed(2)} · \${s.prep} min prep</p>\r
      <div class="work-line">\${s.status==='approved'?\`<b>\${s.open?'Open':'Closed'}</b>\${workButton('open',s.id,s.open?'Close shop':'Open shop')}\${workButton('suspend',s.id,'Suspend')}\`:owned.has(s.id)?workButton('approve',s.id,s.status==='suspended'?'Reactivate store':'Approve store',true):'Waiting for owner signup'}</div></article>\`;\r
    if(s.status==='pending'&&owned.has(s.id))approvals.push(card);\r
    return card;\r
  });\r
  const people=riders.map(r=>{\r
    const card=\`<article class="work-card admin-partner"><div class="work-line">\${icon('truck')}<strong>\${esc(r.name)}</strong>\${statusBadge(r.status)}</div>\r
      <p>\${esc(r.vehicle||'No vehicle listed')} · \${esc(r.email)}</p>\r
      \${r.status==='approved'?\`<b>\${load(r)} active deliveries</b>\`:workButton('approverider',r.email,'Approve rider',true)}</article>\`;\r
    if(r.status==='pending')approvals.push(card);\r
    return card;\r
  });\r
  const events=(S.audit||[]).map(e=>\`<details class="work-card"><summary>\${esc(e.actor_name||e.actor_email||'System')} · \${esc(e.action)}</summary>\r
    <p>\${esc(e.entity_type)} #\${esc(e.entity_id)} · \${esc(e.actor_role||'system')} · \${new Date(e.created_at).toLocaleString()}</p>\r
    <pre>\${esc(JSON.stringify({before:e.before_state,after:e.after_state,details:e.details},null,2))}</pre></details>\`);\r
  return partnerDashboard(u,'Admin','grid','',[],[\r
    ['Orders',orders,'No orders yet.',filters],['Approvals',approvals,'No store or rider applications awaiting approval.'],\r
    ['Stores',shops,'No stores yet.'],['Riders',people,'No riders yet.'],['Activity',events,'No activity recorded yet.']\r
  ],adminOverview(u,counts,approvals.length));\r
}\r
\r
/* ---- render ---- */\r
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');\r
function motion(node,frames,duration=240){\r
  if(!node?.animate||reducedMotion.matches)return;\r
  return node.animate(frames,{duration,easing:'cubic-bezier(.22,.75,.25,1)'});\r
}\r
let resizeAnimation;\r
function updateAuth(mode,role){\r
  const modal=document.querySelector('.auth-modal');\r
  const form=modal.querySelector('form');\r
  const tabs=form.querySelector('.auth-tabs');\r
  const switching=mode!==UI.mode;\r
  if(!switching&&role===UI.su)return;\r
  const height=modal.getBoundingClientRect().height;\r
  resizeAnimation?.cancel();\r
  const preserved=captureForm('authform');\r
  const email=val(UI.mode==='login'?'lg-email':'su-email');\r
  UI.demoOpen=form.querySelector('details').open;\r
  if(switching)A.mode(mode);\r
  else {UI.su=role;UI.err='';UI.authErrors={}}\r
  const template=document.createElement('template');\r
  template.innerHTML=loginModal();\r
  const next=template.content.querySelector('form');\r
  modal.setAttribute('aria-label',next.closest('.auth-modal').getAttribute('aria-label'));\r
  form.querySelector('.auth-heading').replaceWith(next.querySelector('.auth-heading'));\r
  while(tabs.nextSibling)tabs.nextSibling.remove();\r
  const nextTabs=next.querySelector('.auth-tabs');\r
  while(nextTabs.nextSibling)form.append(nextTabs.nextSibling);\r
  for(const button of tabs.querySelectorAll('button')){\r
    const active=button.dataset.x===mode;\r
    button.classList.toggle('on',active);\r
    button.setAttribute('aria-pressed',String(active));\r
  }\r
  restoreForm(preserved);\r
  form.querySelector('[type=email]').value=email;\r
  if(switching)form.scrollTop=0;\r
  const target=modal.offsetHeight;\r
  resizeAnimation=motion(modal,[{height:height+'px'},{height:target+'px'}],300);\r
  const direction=mode==='signup'?1:-1;\r
  const selector=switching?'.auth-heading>div,.auth-tabs~*:not(.demo-credentials)':'.auth-field:last-of-type,.partner-notice';\r
  for(const field of form.querySelectorAll(selector)){\r
    motion(field,[{opacity:0,translate:switching?direction*14+'px 0':'0 6px'},{opacity:1,translate:'0 0'}]);\r
  }\r
  form.querySelector(switching?'.auth-tabs .on':'.role-option input:checked')?.focus({preventScroll:true});\r
}\r
function updateOrderEffects(page,previous,oldTab,focused){\r
  if(!page)return;\r
  const changed=page.dataset.filter!==previous?.dataset.filter;\r
  const marker=page.querySelector('.order-tabs i');\r
  if(changed&&marker&&oldTab){\r
    const rect=marker.getBoundingClientRect();\r
    motion(marker,[{transform:'translateX('+(oldTab.left-rect.left)+'px) scaleX('+oldTab.width/rect.width+')'},{transform:'none'}],300);\r
  }\r
  if(changed&&!reducedMotion.matches){\r
    page.querySelectorAll('.order-card,.order-empty').forEach((card,i)=>{\r
      card.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],\r
        {duration:320,delay:Math.min(i,4)*45,fill:'backwards',easing:'cubic-bezier(.2,.75,.25,1)'});\r
    });\r
  }\r
  if(!changed){\r
    const prior=new Map([...previous.querySelectorAll('.order-card')].map(card=>[card.getAttribute('aria-labelledby'),card]));\r
    for(const card of page.querySelectorAll('.order-card')){\r
      const old=prior.get(card.getAttribute('aria-labelledby'));\r
      if(old?.dataset.status!==card.dataset.status){\r
        motion(card.querySelector('.order-symbol'),[{scale:.75},{scale:1.12},{scale:1}],420);\r
        motion(card.querySelector('.order-track .current'),[{opacity:.25},{opacity:1}],400);\r
      }\r
      const confirm=card.querySelector('.order-confirm');\r
      if(confirm&&old?.querySelector('.order-confirm:not([hidden])')){\r
        confirm.hidden=false;\r
        card.querySelector('[data-a=askcancel]').hidden=true;\r
        if(old.contains(focused))confirm.querySelector('button').focus({preventScroll:true});\r
      }\r
    }\r
  }\r
}\r
let dialogReturnAction='openlogin';\r
function render(){\r
  const previousWorkspace=document.querySelector('.workspace');\r
  const drafts=previousWorkspace?Array.from(previousWorkspace.querySelectorAll('.work-list input,.work-list select,.work-note input,.work-note select'))\r
    .filter(el=>el.value!==el.defaultValue&&el.id)\r
    .map(el=>[el.id,el.value,el.closest('.work-card')?.querySelector('.work-badge')?.dataset.status]):[];\r
  const previousTab=previousWorkspace?.querySelector('[aria-pressed=true]')?.dataset.x;\r
  if(!previousWorkspace){workspace.tab='';workspace.query='';workspace.filter='all'}\r
  const oldBag=document.querySelector('.bag-panel');\r
  const scroll=oldBag?.querySelector('.bag-scroll').scrollTop;\r
  const active=oldBag?.contains(document.activeElement)?document.activeElement.dataset:null;\r
  const hadDialog=!!document.querySelector('#overlay [role="dialog"]');\r
  if(!hadDialog)dialogReturnAction=document.activeElement?.closest('[data-a]')?.dataset.a||'openlogin';\r
  const u=me(),app=document.getElementById('app'),ov=document.getElementById('overlay');\r
  const keep=document.activeElement&&document.activeElement.id==='q'?document.activeElement.selectionStart:null;\r
  const previousCount=app.querySelector('.cart-button b')?.textContent;\r
  const firstLoad=!app.firstElementChild;\r
  const previousOrders=app.querySelector('.order-page');\r
  const oldTab=previousOrders?.querySelector('.order-tabs i')?.getBoundingClientRect();\r
  const focused=document.activeElement;\r
  app.innerHTML=!u||u.role==='customer'?shop(u):({store:storePanel,rider:riderPanel,admin:adminPanel}[u.role])(u);\r
  updateOrderEffects(app.querySelector('.order-page'),previousOrders,oldTab,focused);\r
  const dashboard=app.querySelector('.workspace');\r
  if(dashboard){\r
    if(!previousWorkspace&&dashboard.dataset.role==='admin'){\r
      motion(dashboard.querySelector('.admin-overview'),[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],360);\r
      motion(dashboard.querySelector('.admin-ring'),[{scale:.8,opacity:.4},{scale:1,opacity:1}],480);\r
    }\r
    for(const [id,value,status] of drafts){\r
      const field=document.getElementById(id);\r
      if(field&&field.closest('.work-card')?.querySelector('.work-badge')?.dataset.status===status)field.value=value;\r
    }\r
    searchWorkspace();\r
    const tab=dashboard.querySelector('[aria-pressed=true]');\r
    if(!previousWorkspace)motion(dashboard.querySelector('.work-hero'),[{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],320);\r
    if(previousTab!==tab?.dataset.x){\r
      if(previousWorkspace)tab?.focus({preventScroll:true});\r
      motion(dashboard.querySelector('.work-section'),[{opacity:.2,translate:'0 9px'},{opacity:1,translate:'0 0'}],280);\r
    }\r
  }\r
  ov.innerHTML=(UI.drawer&&(!u||u.role==='customer')?drawer(u):'')+(UI.modal&&!u?loginModal():'')+(UI.accountView&&u&&u.role==='customer'?accountDialog(u):'');\r
  const dialog=ov.querySelector('[role="dialog"]');\r
  if(dialog?.matches('.account-modal')){\r
    dialogReturnAction='profilemenu';\r
    if(!hadDialog)motion(dialog,[{opacity:0,translate:'0 16px',scale:.97},{opacity:1,translate:'0 0',scale:1}],300);\r
  }\r
  const bag=ov.querySelector('.bag-panel');\r
  if(bag){\r
    if(!oldBag)motion(bag,[{translate:'100% 0'},{translate:'0 0'}],270);\r
    const sameStep=oldBag?.querySelector('h2').textContent===bag.querySelector('h2').textContent;\r
    if(oldBag&&!sameStep)motion(bag.querySelector('.bag-scroll'),[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);\r
    if(sameStep)bag.querySelector('.bag-scroll').scrollTop=scroll;\r
    const next=active&&Array.from(bag.querySelectorAll('button:enabled')).find(({dataset:d})=>\r
      d.a===active.a&&d.x===active.x&&d.y===active.y);\r
    (next||bag.querySelector('button')).focus({preventScroll:true});\r
  }\r
  if(firstLoad)motion(app.querySelector('.quick-hero'),[{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],360);\r
  const count=app.querySelector('.cart-button b');\r
  if(previousCount!=null&&count&&count.textContent!==previousCount)\r
    motion(count,[{scale:1},{scale:1.26},{scale:1}],300);\r
  if(dialog&&!hadDialog){\r
    motion(ov.querySelector('.scrim'),[{opacity:0},{opacity:1}],180);\r
    motion(ov.querySelector('.auth-modal'),[{translate:'0 14px',scale:.98},{translate:'0 0',scale:1}],280);\r
  }\r
  app.inert=!!dialog;\r
  if(dialog&&!bag&&(!hadDialog||oldBag))requestAnimationFrame(()=>dialog.querySelector('input,button,select')?.focus());\r
  if(!dialog&&hadDialog)document.querySelector(\`[data-a="\${dialogReturnAction}"]\`)?.focus({preventScroll:true});\r
  if(keep!==null){const q=document.getElementById('q');q.focus();q.setSelectionRange(keep,keep)}\r
  renderedSnapshot=stateSnapshot;\r
}\r
onDocument('keydown',e=>{\r
  if(e.key==='Enter'&&e.target.closest('.rider-task input')){\r
    e.preventDefault();\r
    e.target.closest('.rider-task').querySelector('button').click();\r
    return;\r
  }\r
  if(e.target.closest('.profile-area')){\r
    if(!UI.profileMenu&&['ArrowDown','ArrowUp'].includes(e.key)){\r
      e.preventDefault();\r
      e.target.click();\r
      return;\r
    }\r
    if(UI.profileMenu){\r
      const items=Array.from(document.querySelectorAll('.profile-menu button'));\r
      const index=items.indexOf(e.target);\r
      const keys={ArrowDown:(index+1)%items.length,ArrowUp:(index-1+items.length)%items.length,Home:0,End:items.length-1};\r
      if(Object.hasOwn(keys,e.key)){e.preventDefault();items[keys[e.key]].focus();return}\r
      if(e.key==='Tab'){\r
        e.preventDefault();UI.profileMenu=false;render();\r
        document.querySelector(e.shiftKey?'.profile-trigger':'.cart-button')?.focus();\r
        return;\r
      }\r
      if(e.key==='Escape'){\r
        UI.profileMenu=false;render();document.querySelector('.profile-trigger').focus();return;\r
      }\r
    }\r
  }\r
  if(e.key==='Escape'&&e.target.closest('.order-confirm')){\r
    e.target.closest('.order-confirm').querySelector('[data-a=keeporder]').click();\r
    return;\r
  }\r
  if(e.key==='Enter'&&e.target.id==='q'){e.preventDefault();document.getElementById('products')?.scrollIntoView({block:'start'})}\r
  if(e.key==='Escape'&&!UI.authBusy&&!UI.cartBusy&&(UI.modal||UI.drawer||UI.accountView||UI.profileMenu)){A.closeall();UI.accountView='';UI.profileMenu=false;render()}\r
  if(e.key==='Tab'){\r
    const dialog=document.querySelector('#overlay [role="dialog"]');\r
    if(!dialog)return;\r
    const fields=[...dialog.querySelectorAll('button,input,select,summary,a[href]')].filter(el=>!el.disabled&&el.getClientRects().length&&!el.matches('input[type=radio]:not(:checked)'));\r
    const first=fields[0],last=fields.at(-1);\r
    if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last?.focus()}\r
    else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first?.focus()}\r
  }\r
});\r
const logoutDialog=document.getElementById('logout-dialog');\r
const logoutError=logoutDialog.querySelector('[role=alert]');\r
const logoutConfirm=logoutDialog.querySelector('.pri');\r
logoutDialog.oncancel=e=>{if(logoutConfirm.disabled)e.preventDefault()};\r
logoutDialog.onclick=async e=>{\r
  e.stopPropagation();\r
  if(logoutConfirm.disabled)return;\r
  if(e.target===logoutDialog||e.target.closest('button[autofocus]')){logoutDialog.close();return}\r
  if(!e.target.closest('.pri'))return;\r
  logoutError.hidden=true;\r
  logoutDialog.querySelectorAll('button').forEach(button=>button.disabled=true);\r
  logoutConfirm.textContent='Logging out…';\r
  try{\r
    await A.logout();\r
    logoutDialog.close();\r
    render();\r
    document.querySelector('.login-button')?.focus({preventScroll:true});\r
  }catch(error){\r
    logoutError.textContent=error.message;\r
    logoutError.hidden=false;\r
  }finally{\r
    logoutConfirm.textContent='Log out';\r
    logoutDialog.querySelectorAll('button').forEach(button=>button.disabled=false);\r
  }\r
};\r
onDocument('click',async e=>{\r
  if(UI.cartBusy)return;\r
  const summary=e.target.closest('.demo-credentials summary');\r
  if(summary){\r
    const form=summary.closest('form');\r
    // Wait for the native disclosure to expand before measuring the form.\r
    requestAnimationFrame(()=>{\r
      if(summary.isConnected&&summary.parentElement.open){\r
        form.scrollTo({top:form.scrollHeight,behavior:reducedMotion.matches?'instant':'smooth'});\r
      }\r
    });\r
    return;\r
  }\r
  const closeProfile=UI.profileMenu&&!e.target.closest('.profile-area');\r
  const b=e.target.closest('[data-a]');\r
  if(!b){if(closeProfile){UI.profileMenu=false;render()}return}\r
  if(b.getAttribute('type')==='submit')return;\r
  if(workspace.busy)return;\r
  if(b.dataset.a==='preview'){\r
    if(closeProfile)UI.profileMenu=false;\r
    openPreview(b.dataset.x);\r
    return;\r
  }\r
  if(b.dataset.a==='logout'){\r
    if(UI.profileMenu){\r
      UI.profileMenu=false;\r
      render();\r
      document.querySelector('.profile-trigger')?.focus({preventScroll:true});\r
    }\r
    logoutError.hidden=true;\r
    logoutDialog.showModal();\r
    return;\r
  }\r
  if(b.dataset.a==='adminfilter'){\r
    workspace.filter=b.dataset.x;\r
    for(const chip of b.parentElement.children)chip.setAttribute('aria-pressed',String(chip===b));\r
    searchWorkspace();\r
    motion(document.querySelector('.work-list'),[{opacity:.35,translate:'0 5px'},{opacity:1,translate:'0 0'}]);\r
    return;\r
  }\r
  if(b.dataset.a==='worktab'||b.dataset.a==='adminjump'){\r
    if(b.getAttribute('aria-pressed')==='true')return;\r
    workspace.tab=b.dataset.x;workspace.query='';workspace.filter=b.dataset.filter||'all';render();\r
    if(b.dataset.a==='adminjump'){\r
      const tabs=document.querySelector('.work-tabs');\r
      tabs.querySelector('[aria-pressed=true]').focus({preventScroll:true});\r
      tabs.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'});\r
    }\r
    return;\r
  }\r
  if(b.closest('.workspace')){\r
    const action=b.dataset.a,id=b.dataset.x;\r
    if(['pickup','deliver'].includes(action)){\r
      const field=document.getElementById('otp-'+id);\r
      const expected=action==='pickup'?ord(id)?.pick:ord(id)?.drop;\r
      field.setCustomValidity(!/^\\d{4}$/.test(field.value)?'Enter a four-digit code.':\r
        expected!=null&&String(expected)!==field.value?'Check the code and try again.':'');\r
      if(!field.reportValidity())return;\r
    }\r
    if(action==='assign'){\r
      const rider=val('rd-'+id);\r
      if(!rider){say('Choose a rider first.');return}\r
      if(ord(id)?.status!=='ready_for_pickup'||ord(id).rider||!S.users.some(r=>r.email===rider&&r.role==='rider'&&r.status==='approved')){\r
        render();say('Availability changed. Check the order and rider again.');return;\r
      }\r
    }\r
    if(['reject','suspend'].includes(action)&&!window.confirm(action==='reject'?'Reject order #'+id+'?':'Suspend this store?'))return;\r
    workspace.busy=true;b.disabled=true;b.setAttribute('aria-busy','true');\r
    try{\r
      await A[action](id);\r
      if(action==='assign')say('Rider assigned to order #'+id+'.','success');\r
      if(['pickup','start','deliver'].includes(action))workspace.query='';\r
      if(['price','stock'].includes(action)){\r
        const input=document.getElementById((action==='price'?'pr-':'st-')+id.replace('|',''));\r
        input.defaultValue=input.value;\r
      }\r
      if(action==='addstock'&&S.inv[id+'|'+val('ns-v')]){\r
        for(const field of b.closest('.work-note').querySelectorAll('input,select'))field.value='';\r
      }\r
      render();\r
      if(action==='refreshjobs'){\r
        const refresh=document.querySelector('.rider-refresh');\r
        if(refresh){\r
          refresh.focus({preventScroll:true});\r
          const original=refresh.innerHTML;\r
          refresh.innerHTML=icon('check')+'Updated';\r
          setTimeout(()=>{refresh.innerHTML=original},1600);\r
        }\r
      }\r
      if(['pickup','start','deliver'].includes(action)){\r
        const job=document.querySelector(\`.rider-job[data-order="\${id}"]\`);\r
        motion(job,[{opacity:.6,translate:'0 8px'},{opacity:1,translate:'0 0'}],260);\r
        (job?.querySelector('.rider-task button')||document.querySelector('.rider-refresh'))?.focus();\r
      }\r
    }\r
    catch(error){say(error.message)}\r
    finally{workspace.busy=false;b.disabled=false;b.removeAttribute('aria-busy')}\r
    return;\r
  }\r
  if(UI.authBusy&&UI.modal)return;\r
  if(b.dataset.a==='theme'){\r
    if(closeProfile){UI.profileMenu=false;render()}\r
    applyTheme(isDarkTheme()?'light':'dark');\r
    return;\r
  }\r
  if(b.dataset.a==='mode'){updateAuth(b.dataset.x,UI.su);return}\r
  if(b.dataset.a==='account'&&b.closest('.account-modal')){\r
    const page=b.dataset.x;\r
    if(page===UI.accountView)return;\r
    const panel=b.closest('.account-modal');\r
    const content=panel.querySelector('.account-content');\r
    const height=panel.offsetHeight;\r
    const direction=Object.keys(accountPages).indexOf(page)>Object.keys(accountPages).indexOf(UI.accountView)?1:-1;\r
    UI.accountView=page;\r
    panel.setAttribute('aria-label',accountPages[page]);\r
    panel.querySelectorAll('.account-tabs button').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===b)));\r
    content.innerHTML=accountContent(me());\r
    content.scrollTop=0;\r
    motion(panel,[{height:height+'px'},{height:panel.offsetHeight+'px'}],280);\r
    motion(content,[{opacity:0,translate:(direction*12)+'px 0'},{opacity:1,translate:'0 0'}],270);\r
    return;\r
  }\r
  if(['askcancel','keeporder'].includes(b.dataset.a)){\r
    const actions=b.closest('.order-actions');\r
    const ask=actions.querySelector('[data-a=askcancel]');\r
    const confirm=actions.querySelector('.order-confirm');\r
    ask.hidden=b===ask;\r
    confirm.hidden=!ask.hidden;\r
    motion(ask.hidden?confirm:ask,[{opacity:.2,translate:'0 5px'},{opacity:1,translate:'0 0'}]);\r
    (ask.hidden?confirm.querySelector('button'):ask).focus();\r
    return;\r
  }\r
  if(b.dataset.a==='cancel')b.disabled=true;\r
  if(b.dataset.a==='togglepassword'){\r
    UI.showPassword=!UI.showPassword;\r
    const input=document.getElementById(b.getAttribute('aria-controls'));\r
    input.type=UI.showPassword?'text':'password';b.textContent=UI.showPassword?'Hide':'Show';b.setAttribute('aria-label',(UI.showPassword?'Hide':'Show')+' password');b.setAttribute('aria-pressed',String(UI.showPassword));return;\r
  }\r
  if(b.dataset.a==='demologin'){\r
    const account=demoAccounts[Number(b.dataset.x)];UI.demoOpen=true;UI.err='';UI.authErrors={};\r
    markAuthBusy(true);\r
    try{const {user}=await authRequest('/api/auth/login',{email:account[1],password:account[2]});await signInUser(user)}catch(error){UI.err=error.message}\r
    finally{markAuthBusy(false);render();focusAuthError()}\r
    return;\r
  }\r
  if(b.classList.contains('scrim')&&e.target!==b)return;\r
  const preserved=UI.modal?captureForm('authform'):[];\r
  if(closeProfile)UI.profileMenu=false;\r
  const pending=UI.drawer&&['qty','removeitem','place'].includes(b.dataset.a);\r
  if(pending){\r
    UI.cartBusy=true;UI.cartError='';\r
    if(b.dataset.a!=='place')UI.review=false;\r
    b.closest('.bag-panel').setAttribute('aria-busy','true');\r
    if(b.dataset.a==='place')b.textContent='Placing order…';\r
  }\r
  try{await A[b.dataset.a](b.dataset.x,b.dataset.y)}\r
  catch(error){if(pending)UI.cartError=error.message;else say(error.message)}\r
  finally{UI.cartBusy=false}\r
  render();\r
  if(b.dataset.a==='filterorders')document.querySelector('.order-tabs [aria-pressed="true"]')?.focus({preventScroll:true});\r
  if(b.dataset.a==='profilemenu')document.querySelector(UI.profileMenu?'.profile-menu button':'.profile-trigger')?.focus({preventScroll:true});\r
  if(b.dataset.a==='clearsearch'){\r
    motion(document.getElementById('grid'),[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);\r
  }\r
  restoreForm(preserved);\r
});\r
onDocument('submit',async e=>{\r
  if(e.target.id!=='authform')return;\r
  e.preventDefault();const b=e.target.querySelector('[type=submit]'),preserved=captureForm('authform');\r
  if(!b||UI.authBusy)return;\r
  markAuthBusy(true);\r
  try{await A[b.dataset.a]()}catch(error){UI.err=error.message}\r
  finally{markAuthBusy(false);render();restoreForm(preserved);focusAuthError()}\r
});\r
onDocument('change',e=>{\r
  if(e.target.dataset.c==='sort'){\r
    UI.sort=e.target.value;\r
    const list=document.getElementById('grid');\r
    list.innerHTML=grid();\r
    motion(list,[{opacity:.5,translate:'0 6px'},{opacity:1,translate:'0 0'}]);\r
    return;\r
  }\r
  const t=e.target;if(t.dataset.c==='pick'){UI.pick[t.dataset.x]=t.value;render()}\r
  if(t.dataset.c==='surole')updateAuth(UI.mode,t.value);\r
  if(t.name==='appearance')applyTheme(t.value);\r
});\r
onDocument('input',e=>{\r
  if(e.target.id==='work-search'){workspace.query=e.target.value;searchWorkspace()}\r
  if(e.target.id.startsWith('otp-'))e.target.setCustomValidity('');\r
  if(e.target.id==='q'){UI.q=e.target.value;if(UI.view==='orders'){UI.view='shop';render()}else document.getElementById('grid').innerHTML=grid()}\r
});\r
S={users:[],stores:[],products:[],inv:{},orders:[],seq:1001,audit:[]};CART=ses('cart')||{};UI.modal=false;\r
async function refreshState(shouldRender=true){\r
  const result=await authRequest('/api/state');\r
  const previousUser=USER;\r
  USER=result.user?result.user.email:null;\r
  S=result.state;\r
  if(result.user&&result.user.role==='customer'){CART=S.cart||{};ses('cart',CART)}\r
  if(USER&&!S.users.some(u=>u.email===USER))S.users.unshift(result.user);\r
  if(result.user&&result.user.role==='rider'&&navigator.geolocation){\r
    navigator.geolocation.getCurrentPosition(\r
      position=>authRequest('/api/actions/rider-presence',{\r
        lat:position.coords.latitude,lng:position.coords.longitude\r
      }).catch(()=>{}),\r
      ()=>{},\r
      {enableHighAccuracy:true,maximumAge:15000,timeout:8000}\r
    );\r
  }\r
  if(previousUser&&!USER){UI.modal=true;UI.view='shop'}\r
  stateSnapshot=JSON.stringify(S);\r
  if(shouldRender)render();\r
  return {state:S,pendingRender:stateSnapshot!==renderedSnapshot};\r
}\r
refreshState().then(()=>{\r
  // Let visitors browse before asking them to sign in.\r
  render();\r
}).catch(()=>{\r
  UI.modal=true;\r
  UI.err='We could not reach the shop. Please try again shortly.';\r
  render();\r
});\r
let syncWarning=false;\r
const syncTimer=setInterval(async()=>{\r
  if(document.hidden||UI.cartBusy||workspace.busy||logoutDialog.open||preview.open)return;\r
  try{\r
    const result=await refreshState(false);\r
    syncWarning=false;\r
    const active=document.activeElement;\r
    if(result.pendingRender&&(!UI.accountView||!USER)&&!document.querySelector('#authform')&&(!active||!['INPUT','SELECT','TEXTAREA'].includes(active.tagName)))render();\r
  }catch(error){\r
    if(!syncWarning){say('Live sync paused: '+error.message);syncWarning=true}\r
  }\r
},4000);\r
setInterval(()=>{\r
  document.querySelectorAll('[data-countdown]').forEach(element=>{\r
    const order=S.orders.find(o=>String(o.id)===element.dataset.countdown);\r
    const deadline=order?.assignmentDeadline?new Date(order.assignmentDeadline).getTime():Date.now();\r
    element.textContent=\`\${Math.max(0,Math.ceil((deadline-Date.now())/1000))}s\`;\r
  });\r
},250);\r
window.__urbanCleanup=()=>{clearInterval(syncTimer);clearTimeout(say.t);documentListeners.forEach(([type,listener])=>document.removeEventListener(type,listener));delete window.__urbanCleanup};\r
<\/script>\r
\r
</body></html>\r
`,ci=`/* Urban: a warm, neighbourhood-first storefront. */\r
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
`,di=`/* Shopping-first home: compact promotion, categories and local availability. */\r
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
.quick-offers { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 18px 0 8px; }\r
.quick-offer { min-height: 155px; display: grid; align-content: center; gap: 7px; padding: 22px; border-radius: 18px; color: var(--fg); text-decoration: none; overflow: hidden; }\r
.quick-offer strong { font: 700 clamp(20px,3vw,28px)/1.05 var(--display); letter-spacing: -.03em; }\r
.quick-offer small { color: var(--muted); }\r
.quick-offer b { display: inline-flex; align-items: center; gap: 6px; margin-top: 4px; font-size: 12px; }\r
.grocery-offer { background: var(--mint); }\r
.style-offer { background: var(--peach); }\r
.customer-promise { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 28px 0; padding: 24px; border: 1px solid var(--line); border-radius: 18px; background: var(--card); }\r
.customer-promise h2 { margin: 7px 0 5px; font-size: 24px; }\r
.customer-promise p { margin: 0; color: var(--muted); }\r
.promise-list { display: flex; flex-wrap: wrap; gap: 10px 16px; justify-content: flex-end; }\r
.promise-list span { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 600; }\r
.promise-list .icon { width: 18px; color: var(--ok); }\r
.mobile-bottom-nav { display: none; }\r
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
  .quick-offers { grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }\r
  .quick-offer { min-height: 126px; padding: 14px; border-radius: 14px; }\r
  .quick-offer strong { font-size: 17px; }\r
  .quick-offer small { font-size: 10px; }\r
  .quick-offer b { font-size: 10px; }\r
  .customer-promise { align-items: flex-start; flex-direction: column; gap: 15px; padding: 18px; }\r
  .customer-promise h2 { font-size: 21px; }\r
  .promise-list { justify-content: flex-start; gap: 8px 12px; }\r
  .mobile-bottom-nav { position: fixed; inset: auto 0 0; z-index: 30; display: grid; grid-template-columns: repeat(4,1fr); min-height: 66px; padding: 7px max(8px,env(safe-area-inset-left,0px)) calc(7px + env(safe-area-inset-bottom,0px)); background: color-mix(in srgb,var(--card) 94%,transparent); border-top: 1px solid var(--line); backdrop-filter: blur(18px); box-shadow: 0 -8px 24px rgba(20,18,14,.08); }\r
  .mobile-bottom-nav button { display: grid; justify-items: center; gap: 3px; min-height: 48px; padding: 4px; border: 0; background: transparent; color: var(--muted); font-size: 10px; font-weight: 600; }\r
  .mobile-bottom-nav button.active { color: var(--accent); }\r
  .mobile-bottom-nav .icon { width: 21px; height: 21px; }\r
  body { padding-bottom: 82px; }\r
  .mobile-bag { bottom: 76px; }\r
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
`,li=`.auth-modal { width: min(900px, 100%); grid-template-columns: .9fr 1.1fr; max-height: min(860px, calc(100dvh - 48px)); overflow: hidden; }\r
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
`,pi=`body:has(.bag-panel) { overflow: hidden; }\r
.drawer.bag-panel {\r
  --gutter: clamp(16px, 5vw, 26px);\r
  width: min(464px, 100%);\r
  gap: 0;\r
  padding: 0;\r
  animation: none;\r
  background: var(--bg);\r
  overflow: hidden;\r
  font-size: 14px;\r
  box-shadow: -16px 0 60px #0002;\r
}\r
.bag-header, .bag-section, .bag-footer > div {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
}\r
.bag-header, .bag-footer {\r
  flex: none;\r
  background: var(--card);\r
  padding: 18px var(--gutter);\r
}\r
.bag-header { padding-top: max(18px, env(safe-area-inset-top)); border-bottom: 1px solid var(--line); }\r
.bag-header h2 { margin: 4px 0 0; }\r
.bag-header .icon-button { border-radius: 50%; background: var(--soft); width: 44px; height: 44px; }\r
.bag-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 20px var(--gutter); }\r
.bag-delivery, .bag-payment {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 16px;\r
  background: var(--mint);\r
  border-radius: 16px;\r
}\r
.bag-delivery > .icon, .bag-payment > .icon { width: 20px; height: 20px; color: var(--ok); flex: none; }\r
.bag-delivery > span { margin-left: auto; white-space: nowrap; font-weight: 600; font-size: 12px; }\r
.bag-delivery span .icon { width: 15px; height: 15px; vertical-align: middle; }\r
.bag-panel small, .bag-note, .bag-units { display: block; color: var(--muted); font-size: 12px; line-height: 1.5; margin-top: 4px; }\r
.bag-section { margin: 14px 0 6px; }\r
.bag-section h3 { margin: 0; font-size: 16px; }\r
.bag-section .link, .bag-line .bag-remove { min-height: 44px; font-size: 13px; font-weight: 600; }\r
.bag-items { list-style: none; margin: 0; padding: 0 14px; background: var(--card); border: 1px solid var(--line); border-radius: 18px; }\r
.bag-line {\r
  display: grid;\r
  grid-template-columns: 60px minmax(0, 1fr) auto;\r
  align-items: center;\r
  gap: 8px 12px;\r
  padding: 16px 0;\r
}\r
.bag-line + .bag-line { border-top: 1px solid var(--line); }\r
.bag-art { display: grid; place-items: center; height: 64px; background: var(--soft); border-radius: 12px; }\r
.bag-art svg { width: 100%; }\r
.bag-description { overflow-wrap: anywhere; }\r
.bag-price { justify-self: end; font-variant-numeric: tabular-nums; }\r
.bag-line .bag-remove { grid-column: 1; justify-self: start; background: none; border: none; color: var(--muted); padding: 0; }\r
.bag-line .bag-remove:hover { color: var(--fg); text-decoration: underline; }\r
.bag-line .qty { grid-column: 2 / -1; justify-self: end; background: var(--accent); color: var(--accent-fg); border-radius: 12px; }\r
.bag-line .qty button { min-width: 44px; min-height: 44px; font-size: 18px; }\r
.bag-line .qty button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }\r
.bag-units { grid-column: 2 / -1; margin: 0; }\r
.bag-payment { margin-top: 16px; background: var(--card); border: 1px solid var(--line); }\r
.bag-note { margin: 14px 4px; }\r
.bag-warning { padding: 12px 16px; margin: 12px 0; border-radius: 12px; background: var(--peach); line-height: 1.5; }\r
.bag-footer { border-top: 1px solid var(--line); padding-bottom: max(16px, env(safe-area-inset-bottom)); }\r
.bag-footer strong { font-size: 23px; letter-spacing: -.5px; }\r
.bag-footer .pri { margin-top: 14px; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%; min-height: 52px; border-radius: 14px; }\r
.bag-panel[aria-busy=true] button { cursor: progress; opacity: .7; }\r
@media (max-width: 380px) {\r
  .bag-line { grid-template-columns: 48px minmax(0, 1fr) auto; gap: 8px; }\r
  .bag-delivery { flex-wrap: wrap; padding: 12px; }\r
}\r
@media (max-height: 480px) {\r
  .bag-header, .bag-footer { padding-block: 8px; }\r
  .bag-header .eyebrow { display: none; }\r
  .bag-footer .pri { margin-top: 5px; min-height: 44px; }\r
}\r
`,ui=`.order-page {\r
  --inset: clamp(18px, 3vw, 32px);\r
  width: min(100%, 1000px);\r
  margin: 12px auto 72px;\r
  font-size: 14px;\r
}\r
.order-heading, .order-top, .order-body, .order-code {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 20px;\r
}\r
.order-heading h1 { margin: 6px 0 0; font-size: clamp(30px, 4vw, 44px); letter-spacing: -.055em; line-height: 1.1; }\r
.order-heading button, .order-shop, .order-tabs, .order-tabs button, .order-status, .order-item {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.order-heading button { font-weight: 600; font-size: 13px; padding-inline: 16px; }\r
.order-heading button .icon { width: 17px; transform: rotate(180deg); }\r
.order-tabs { margin: 22px 0; gap: 20px; border-bottom: 1px solid var(--line); }\r
.order-tabs button {\r
  position: relative;\r
  padding: 0 4px 10px;\r
  border: 0;\r
  border-bottom: 3px solid transparent;\r
  background: transparent;\r
  border-radius: 0;\r
  font-weight: 600;\r
  color: var(--muted);\r
}\r
.order-tabs button:hover, .order-tabs [aria-pressed=true] { color: var(--fg); }\r
.order-tabs i { position: absolute; inset: auto 0 -3px; height: 3px; background: var(--accent); border-radius: 4px; transform-origin: left; }\r
.order-tabs span { background: var(--soft); padding: 3px 7px; border-radius: 12px; font-size: 11px; }\r
.order-tabs [aria-pressed=true] span { background: var(--fg); color: var(--bg); }\r
.order-card, .order-empty {\r
  border: 1px solid var(--line);\r
  border-radius: 22px;\r
  background: var(--card);\r
  box-shadow: var(--shadow);\r
  margin: 0 0 22px;\r
  overflow: hidden;\r
}\r
.order-top { padding: 24px var(--inset); }\r
.order-active { background: linear-gradient(115deg, color-mix(in srgb, var(--peach) 48%, transparent), transparent 48%) var(--card); }\r
.order-active .order-symbol { background: var(--accent); color: var(--accent-fg); }\r
.order-status { gap: 15px; }\r
.order-symbol {\r
  display: grid;\r
  place-items: center;\r
  width: 48px;\r
  height: 48px;\r
  flex: none;\r
  border-radius: 16px;\r
  background: var(--peach);\r
  color: var(--accent);\r
}\r
.order-symbol .icon { width: 25px; height: 25px; }\r
.order-delivered .order-symbol { background: var(--mint); color: var(--ok); }\r
.order-cancelled .order-symbol { background: var(--soft); color: var(--muted); }\r
.order-card h2 { font-size: 21px; letter-spacing: -.035em; line-height: 1.15; margin: 0; }\r
.order-meta, .order-card small, .order-reason { display: block; font-size: 13px; margin-top: 5px; color: var(--muted); line-height: 1.45; }\r
.order-reason { margin: 0 var(--inset) 18px; }\r
.order-total { text-align: right; flex: none; }\r
.order-total strong { font-size: 24px; letter-spacing: -.045em; }\r
.order-track {\r
  list-style: none;\r
  display: grid;\r
  grid-template-columns: repeat(4, 1fr);\r
  margin: 0 var(--inset) 24px;\r
  background: var(--bg);\r
  border-radius: 16px;\r
  padding: 22px 0 18px;\r
}\r
.order-track li { position: relative; text-align: center; font-size: 13px; color: color-mix(in srgb,var(--muted) 78%,var(--fg)); }\r
.order-track li:not(:first-child)::before {\r
  content: '';\r
  position: absolute;\r
  width: 100%;\r
  height: 3px;\r
  top: 18px;\r
  right: 50%;\r
  background: var(--line);\r
}\r
.order-track span {\r
  position: relative;\r
  z-index: 1;\r
  display: grid;\r
  place-items: center;\r
  width: 38px;\r
  height: 38px;\r
  margin: 0 auto 10px;\r
  background: var(--bg);\r
  border: 2px solid var(--line);\r
  border-radius: 50%;\r
}\r
.order-track .current, .order-track .past { color: var(--fg); font-weight: 650; }\r
.order-track li:is(.current,.past)::before, .order-track :is(.current,.past) span { background: var(--accent); border-color: var(--accent); }\r
.order-track .past .icon { width: 15px; height: 15px; color: var(--accent-fg); stroke-width: 3; }\r
.order-track span .icon { width: 18px; height: 18px; }\r
.order-track .current span { color: var(--accent-fg); border: 3px solid var(--bg); box-shadow: 0 0 0 2px var(--accent); }\r
.order-track .current span::after { content: ''; position: absolute; inset: -5px; border-radius: 50%; border: 2px solid var(--accent); }\r
.order-body { border-top: 1px solid var(--line); padding: 22px var(--inset); }\r
.order-products { min-width: 0; display: grid; gap: 14px; overflow-wrap: anywhere; }\r
.order-shop { font-size: 13px; font-weight: 600; gap: 7px; }\r
.order-shop .icon { width: 17px; height: 17px; color: var(--muted); }\r
.order-item { gap: 14px; font-size: 15px; }\r
.order-art { display: grid; place-items: center; width: 68px; height: 64px; flex: none; background: var(--soft); border-radius: 14px; }\r
.order-art svg { max-width: 100%; }\r
.order-code { position: relative; }\r
.order-code::before { content: ''; position: absolute; inset: 20% auto 20% 0; width: 3px; background: var(--ok); border-radius: 0 4px 4px 0; }\r
.order-code { background: var(--mint); border-radius: 16px; padding: 18px; width: min(46%, 378px); flex: none; }\r
.order-code small { color: var(--fg); opacity: .82; font-size: 12px; }\r
.order-code b { border: 1px dashed var(--ok); background: var(--card); font-size: 22px; letter-spacing: .16em; padding: 10px 9px 10px 13px; border-radius: 10px; font-variant-numeric: tabular-nums; }\r
.order-actions { padding: 0 var(--inset) 18px; text-align: right; }\r
.order-actions button { font-size: 13px; color: var(--fg); }\r
.order-actions button:hover { background: var(--peach); }\r
.order-confirm:not([hidden]) { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }\r
.order-confirm [data-a=cancel] { background: var(--peach); border-color: transparent; }\r
.order-empty { margin-top: 26px; text-align: center; padding: 52px 20px; }\r
.order-empty > .icon { width: 58px; height: 58px; padding: 13px; background: var(--peach); color: var(--accent); border-radius: 18px; }\r
.order-empty p { color: var(--muted); margin-bottom: 24px; }\r
@keyframes order-signal {\r
  from { transform: scale(1); opacity: .55; }\r
  75%, to { transform: scale(1.42); opacity: 0; }\r
}\r
@media (prefers-reduced-motion: no-preference) {\r
  .order-track .current span::after { animation: order-signal 2.6s ease-out infinite; }\r
  .order-art svg, .order-heading .icon { transition: transform .3s ease; }\r
  .order-card { transition: box-shadow .3s, border-color .3s; }\r
  @media (hover: hover) {\r
    .order-card:hover { border-color: color-mix(in srgb,var(--accent) 32%,var(--line)); box-shadow: 0 12px 30px #15170910; }\r
    .order-item:hover .order-art svg { transform: rotate(-6deg) scale(1.09); }\r
    .order-heading button:hover .icon { transform: translateX(-3px) rotate(180deg); }\r
  }\r
}\r
@media (max-width: 740px) {\r
  .order-body { flex-direction: column; align-items: stretch; }\r
  .order-code { width: 100%; padding: 14px; gap: 12px; }\r
  .order-actions button { width: 100%; }\r
  .order-confirm strong { width: 100%; text-align: center; }\r
  .order-confirm button { flex: 1; }\r
  .order-tabs { justify-content: space-between; gap: 4px; font-size: 12px; }\r
  .order-tabs button { padding-inline: 0; gap: 4px; }\r
  .order-tabs span { padding: 2px 5px; }\r
}\r
@media (max-width: 540px) {\r
  .store-header:has(+ main .order-page) .orders-button { display: none; }\r
  .order-page { --inset: 14px; }\r
  .order-heading { gap: 6px; flex-wrap: wrap; }\r
  .order-heading button { font-size: 12px; padding: 6px 9px; gap: 5px; }\r
  .order-heading h1 { font-size: 27px; }\r
  .order-top { padding-block: 18px; align-items: flex-start; gap: 8px; }\r
  .order-card h2 { font-size: 16px; }\r
  .order-status { gap: 8px; }\r
  .order-symbol { width: 32px; height: 32px; border-radius: 10px; }\r
  .order-symbol .icon { width: 18px; }\r
  .order-total strong { font-size: 18px; }\r
  .order-meta, .order-total small { font-size: 11px; }\r
  .order-track { margin: 0 8px 16px; }\r
  .order-track li { font-size: 11px; }\r
  .order-body { padding-block: 16px; }\r
  .order-code b { font-size: 18px; }\r
  .order-code small { font-size: 11px; }\r
}\r
@media (max-width: 380px) {\r
  .order-tabs { display: grid; grid-template-columns: repeat(4,1fr); }\r
  .order-tabs button { flex-direction: column-reverse; gap: 5px; font-size: 11px; }\r
  .order-symbol { display: none; }\r
  .order-track li { font-size: 10px; }\r
}\r
`,hi=`.profile-area .profile-trigger, .account-avatar {\r
  display: grid;\r
  place-items: center;\r
  border-radius: 50%;\r
  background: var(--peach);\r
  color: var(--fg);\r
  font-weight: 750;\r
  letter-spacing: -.04em;\r
}\r
.profile-area .profile-trigger { padding: 0; font-size: 13px; }\r
.profile-trigger[aria-expanded=true] { box-shadow: 0 0 0 2px var(--card), 0 0 0 4px var(--accent); }\r
.profile-area .profile-menu {\r
  top: calc(100% + 12px);\r
  width: min(260px, calc(100vw - 120px));\r
  border-radius: 18px;\r
  box-shadow: 0 18px 48px #0002;\r
  padding: 8px;\r
}\r
.profile-menu .profile-summary { padding: 12px; white-space: normal; text-align: left; }\r
.profile-menu button[role=menuitem] { display: flex; gap: 12px; align-items: center; padding-inline: 12px; font-size: 14px; }\r
.profile-menu button[role=menuitem]:is(:hover,:focus-visible) { background: var(--soft); outline-offset: -2px; }\r
.profile-menu .icon { width: 18px; }\r
.profile-menu [data-a=logout] { color: var(--muted); }\r
.scrim .account-modal {\r
  --pad: clamp(16px, 4vw, 26px);\r
  width: min(492px, 100%);\r
  max-height: calc(100dvh - 48px);\r
  padding: 0;\r
  border-radius: 24px;\r
  box-shadow: 0 24px 100px #0003;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 0;\r
  overflow: hidden;\r
  font-size: 14px;\r
}\r
.account-header {\r
  display: grid;\r
  grid-template-columns: auto minmax(0,1fr) auto;\r
  align-items: center;\r
  gap: 15px;\r
  padding: var(--pad);\r
  background: radial-gradient(circle at 90% 145%, transparent 68px, #ffffff24 69px 70px, transparent 71px 95px, #ffffff24 96px 97px, transparent 98px), var(--mint);\r
}\r
.account-header h2 { font-size: clamp(20px, 5vw, 26px); letter-spacing: -.045em; margin: 4px 0 0; line-height: 1.15; overflow-wrap: anywhere; }\r
.account-avatar { width: 56px; height: 56px; font-size: 21px; background: var(--accent); color: var(--accent-fg); }\r
.account-header .icon-button { width: 44px; height: 44px; background: var(--card); border-radius: 50%; }\r
.account-tabs, .theme-options, .account-shortcuts { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; }\r
.account-tabs { margin: 20px var(--pad) 0; border-radius: 14px; background: var(--soft); padding: 4px; gap: 2px; }\r
.account-tabs button { background: transparent; border: none; font-size: 13px; font-weight: 600; color: var(--muted); padding-inline: 0; }\r
.account-tabs button[aria-pressed=true] { background: var(--card); color: var(--fg); box-shadow: 0 2px 6px #0001; }\r
.account-content { overflow: auto; overscroll-behavior: contain; padding: var(--pad); }\r
.account-shortcuts { grid-template-columns: repeat(2,minmax(0,1fr)); }\r
.account-shortcuts button, .account-area, .account-link { display: flex; gap: 10px; align-items: center; padding: 16px 12px; text-align: left; font-size: 13px; font-weight: 650; }\r
.account-shortcuts button { border: none; background: var(--peach); }\r
.account-shortcuts button + button { background: var(--lavender); }\r
.account-shortcuts .icon:last-child, .account-link .icon { width: 16px; margin-left: auto; }\r
.account-content small { display: block; margin-top: 4px; font-size: 12px; font-weight: 400; }\r
.account-info { margin: 12px 0 16px; }\r
.account-info div { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; padding: 14px 0; border-bottom: 1px solid var(--line); }\r
.account-info dt, .account-note, .account-faq p { color: color-mix(in srgb,var(--muted) 75%,var(--fg)); }\r
.account-info dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }\r
.account-area { background: var(--bg); border-radius: 14px; }\r
.account-area .icon { color: var(--ok); }\r
.appearance { padding: 0; border: none; margin: 0; min-width: 0; }\r
.appearance legend, .account-content h3 { margin: 0 0 15px; padding: 0; font-size: 18px; font-weight: 700; letter-spacing: -.03em; }\r
.theme-options label { position: relative; border: 2px solid var(--line); padding: 5px; border-radius: 14px; text-align: center; cursor: pointer; font-size: 13px; }\r
.theme-options input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }\r
.theme-options label:has(:checked) { border-color: var(--accent); }\r
.theme-options label:has(:focus-visible) { outline: 2px solid var(--fg); outline-offset: 3px; }\r
.theme-options strong { display: block; padding: 10px 0 6px; }\r
.theme-sample { display: grid; place-items: center; height: 72px; border-radius: 9px; background: #f3eee4; color: #262721; }\r
.sample-dark { background: #232722; color: #ff9b71; }\r
.sample-system { background: linear-gradient(120deg,#f3eee4 50%,#232722 50%); color: #f27341; }\r
.theme-sample .icon { width: 27px; height: 27px; }\r
.account-note, .account-faq p { margin: 15px 0 0; font-size: 13px; line-height: 1.6; }\r
.account-faq details { border-bottom: 1px solid var(--line); }\r
.account-faq summary { display: flex; justify-content: space-between; gap: 12px; align-items: center; min-height: 48px; cursor: pointer; font-weight: 600; }\r
.account-faq summary::after { content: '+'; color: var(--accent); font-size: 20px; }\r
.account-faq details[open] summary::after { content: '−'; }\r
.account-faq p { margin: 0 0 14px; }\r
.account-content .account-link { width: 100%; margin-top: 20px; background: var(--soft); border: 0; }\r
@media (prefers-reduced-motion:no-preference) {\r
  .account-header .icon, .account-content .icon, .theme-options label { transition: transform .24s ease, border-color .2s; }\r
  .account-faq details[open] p { animation: arrive .22s ease-out; }\r
  @media (hover:hover) {\r
    .account-header button:hover .icon { transform: rotate(90deg); }\r
    .account-content button:hover .icon:last-child { transform: translateX(3px); }\r
    .theme-options label:hover { transform: translateY(-3px); }\r
    .theme-options label:hover .icon { transform: scale(1.12) rotate(-10deg); }\r
  }\r
}\r
@media (max-width: 480px) {\r
  .scrim .account-modal { max-height: calc(100dvh - 24px); border-radius: 20px; }\r
  .account-avatar { width: 44px; height: 44px; font-size: 17px; }\r
  .account-header { gap: 10px; }\r
  .account-shortcuts button { gap: 7px; padding: 14px 10px; }\r
  .account-shortcuts .icon:last-child { display: none; }\r
}\r
@media (max-height: 480px) {\r
  .scrim .account-modal { overflow: auto; }\r
  .account-content { overflow: visible; }\r
}\r
body:has(#logout-dialog[open]) { overflow: hidden; }\r
#logout-dialog {\r
  width: min(400px, calc(100% - 32px));\r
  max-height: calc(100dvh - 32px);\r
  margin: auto;\r
  padding: 0;\r
  color: var(--fg);\r
  background: var(--card);\r
  border: 1px solid var(--line);\r
  border-radius: 24px;\r
  box-shadow: 0 24px 80px #0003;\r
}\r
#logout-dialog::backdrop { background: #151b1780; backdrop-filter: blur(6px); }\r
.logout-content { padding: clamp(20px, 5vw, 30px); text-align: center; }\r
.logout-icon {\r
  display: grid;\r
  place-items: center;\r
  width: 54px;\r
  height: 54px;\r
  margin: 0 auto;\r
  background: var(--peach);\r
  color: var(--accent);\r
  border-radius: 18px;\r
}\r
.logout-icon .icon { width: 26px; height: 26px; }\r
.logout-content h2 { margin: 16px 0 8px; font-size: 24px; letter-spacing: -.04em; }\r
.logout-content p { margin: 0; font-size: 14px; line-height: 1.55; color: color-mix(in srgb,var(--muted) 75%,var(--fg)); }\r
.logout-content [role=alert] { margin-top: 12px; color: var(--fg); background: var(--peach); padding: 10px; border-radius: 10px; }\r
.logout-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px; }\r
.logout-actions button { padding: 12px 6px; font-size: 14px; font-weight: 600; }\r
.logout-actions button:disabled { opacity: .65; cursor: wait; }\r
@media (prefers-reduced-motion:no-preference) {\r
  #logout-dialog[open] { animation: arrive .22s ease-out; }\r
}\r
`,fi=`.partner-header .bar, .workspace.wrap { max-width: 1180px; }\r
.partner-header .bar { gap: 12px; }\r
.partner-header .bar button { font-size: 13px; font-weight: 600; }\r
.partner-header .pill { background: var(--soft); color: var(--fg); }\r
.workspace { --tint: var(--mint); font-size: 14px; padding-top: 24px; overflow-wrap: anywhere; }\r
.workspace[data-role=rider] { --tint: var(--peach); }\r
.workspace[data-role=admin] { --tint: var(--lavender); }\r
.workspace .work-hero {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 14px;\r
  background: var(--tint);\r
  padding: clamp(22px, 4vw, 42px);\r
  border-radius: 24px;\r
  overflow: hidden;\r
  isolation: isolate;\r
}\r
.work-hero h1 { font-size: clamp(30px, 4vw, 48px); letter-spacing: -.055em; line-height: 1.08; }\r
.work-hero p { margin: 8px 0 0; font-size: 15px; color: var(--fg); }\r
.work-emblem {\r
  flex: none;\r
  display: grid;\r
  place-items: center;\r
  width: clamp(66px, 11vw, 116px);\r
  aspect-ratio: 1;\r
  background: var(--fg);\r
  color: var(--bg);\r
  border-radius: 30%;\r
  transform: rotate(-9deg);\r
  margin-right: 6%;\r
  box-shadow: 0 0 0 20px #ffffff24, 0 0 0 54px #ffffff1c, 0 0 0 98px #ffffff13;\r
}\r
.work-emblem .icon { width: 55%; height: 55%; stroke-width: 1.45; }\r
.work-metrics, .work-list { display: grid; gap: 14px; grid-template-columns: repeat(3,minmax(0,1fr)); }\r
.work-metrics { margin: 18px 0 26px; }\r
.work-metrics > div, .work-card, .work-empty {\r
  background: var(--card);\r
  border: 1px solid var(--line);\r
  border-radius: 18px;\r
  padding: clamp(16px, 2vw, 24px);\r
}\r
.work-metrics > div { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 6px; }\r
.work-metrics .icon { grid-area: 1 / 2 / 3; padding: 11px; width: 44px; height: 44px; border-radius: 14px; background: var(--tint); }\r
.work-metrics span { color: var(--muted); font-size: 13px; font-weight: 600; }\r
.work-metrics strong { letter-spacing: -.045em; font-size: clamp(24px, 3vw, 34px); line-height: 1; }\r
.work-tabs, .work-tools, .work-line, .work-note, .work-tools label, .work-line a {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.work-tabs { padding-bottom: 16px; border-bottom: 1px solid var(--line); }\r
.work-tabs button { font-weight: 600; font-size: 13px; border-radius: 26px; }\r
.work-tabs span { font-size: 11px; margin-left: 5px; opacity: .78; }\r
.work-tabs [aria-pressed=true] { background: var(--fg); color: var(--bg); }\r
.work-tools { justify-content: space-between; margin: 22px 0 16px; }\r
.work-tools h2 { margin: 0; font-size: 25px; letter-spacing: -.04em; }\r
.work-tools label { background: var(--card); padding: 0 14px; border-radius: 14px; border: 1px solid var(--line); flex-wrap: nowrap; }\r
.work-tools label:focus-within { border-color: var(--accent); }\r
.work-tools input { border: 0; padding: 0; outline: none; min-height: 44px; width: 100%; }\r
.work-tools .icon { color: var(--muted); }\r
.work-list { grid-template-columns: repeat(2,minmax(0,1fr)); align-items: start; }\r
.work-list > :only-child { grid-column: 1 / -1; }\r
.work-card p, .work-note, .work-empty { color: color-mix(in srgb,var(--muted) 75%,var(--fg)); line-height: 1.6; }\r
.work-line strong { font-size: 16px; letter-spacing: -.025em; }\r
.work-price { margin-left: auto; font-size: 19px; letter-spacing: -.04em; }\r
.work-line a { color: var(--fg); margin-left: auto; text-underline-offset: 4px; }\r
.work-line a .icon { color: var(--accent); }\r
.work-card button, .work-note button { font-size: 13px; font-weight: 600; }\r
.work-card button[aria-busy] { opacity: .6; }\r
.work-line input, .work-line select { min-height: 44px; max-width: 100%; }\r
.work-line input[type=number] { width: 90px; }\r
.work-line input[inputmode=numeric] { width: 138px; }\r
.work-verify { border-top: 1px solid var(--line); padding-top: 16px; margin-top: 16px; }\r
.work-verify > * { flex: 1 1 140px; }\r
.work-art { width: 58px; background: var(--soft); border-radius: 12px; }\r
.work-art svg { display: block; width: 100%; }\r
.work-code { background: var(--mint); border-radius: 10px; padding: 10px 14px; font-size: 20px; letter-spacing: .16em; }\r
.work-note { background: var(--soft); padding: 14px 18px; border-radius: 14px; margin: 14px 0; font-size: 13px; }\r
.work-note > button { margin-left: auto; }\r
.work-badge { border-radius: 20px; font-size: 12px; background: var(--peach); color: var(--fg); font-weight: 600; padding: 5px 10px; text-transform: capitalize; }\r
.work-badge:is([data-status=approved],[data-status=delivered],[data-status=ready_for_pickup]) { background: var(--mint); }\r
.work-badge:is([data-status=cancelled],[data-status=suspended]) { background: var(--soft); }\r
.work-empty { text-align: center; padding: 44px 18px; }\r
.work-empty .icon { width: 52px; height: 52px; padding: 12px; border-radius: 16px; background: var(--tint); color: var(--fg); }\r
.work-empty p { margin: 8px 0 0; }\r
.work-card summary { cursor: pointer; font-weight: 600; }\r
.work-card pre { white-space: pre-wrap; overflow-wrap: anywhere; }\r
@media (prefers-reduced-motion:no-preference) {\r
  .work-card, .work-metrics > div, .work-emblem, .work-tabs button { transition: transform .24s, box-shadow .24s, border-color .24s; }\r
  .work-card[open] pre { animation: arrive .22s ease-out; }\r
  @media (hover:hover) {\r
    .work-hero:hover .work-emblem { transform: rotate(0) scale(1.05); }\r
    .work-card:hover, .work-metrics > div:hover { transform: translateY(-2px); box-shadow: var(--shadow); }\r
    .workspace button:hover { border-color: var(--accent); }\r
  }\r
}\r
@media (max-width: 800px) {\r
  .work-list { grid-template-columns: minmax(0,1fr); }\r
  .work-metrics .icon { display: none; }\r
  .work-metrics > div { grid-template-columns: 1fr; gap: 8px; }\r
}\r
@media (max-width: 540px) {\r
  .workspace { padding-top: 12px; }\r
  .work-hero p { font-size: 13px; }\r
  .work-emblem { margin-right: 0; }\r
  .work-metrics { gap: 7px; margin: 12px 0 18px; }\r
  .work-metrics > div { padding: 12px 9px; border-radius: 12px; align-content: space-between; }\r
  .work-metrics span { font-size: 11px; }\r
  .work-metrics strong { font-size: 21px; }\r
  .work-tabs { gap: 6px; }\r
  .work-tabs button { flex: auto; font-size: 12px; padding-inline: 8px; }\r
  .work-tools label { width: 100%; }\r
  .workspace :is(input,select) { font-size: 16px; }\r
  .work-line a { margin-left: 0; min-height: 44px; }\r
  .work-line .work-price { font-size: 16px; }\r
}\r
\r
/* Rider dashboard */\r
.workspace[data-role=rider] { max-width: 1040px; --tint: var(--mint); }\r
[data-role=rider] .work-hero {\r
  background: linear-gradient(110deg,#19352b,#315444);\r
  color: #fff9ed;\r
  padding-block: 26px;\r
}\r
[data-role=rider] .work-hero .eyebrow { color: #c5e3b4; text-transform: uppercase; }\r
[data-role=rider] .work-hero h1 span { color: #ff956a; }\r
[data-role=rider] .work-hero p { color: #e3ebde; }\r
.rider-art { width: min(42%, 330px); flex: none; margin-block: -22px; }\r
[data-role=rider] .work-metrics > :nth-child(2) .icon { background: var(--peach); }\r
[data-role=rider] .work-metrics > :last-child .icon { background: var(--lavender); }\r
[data-role=rider] .work-tools h2 { margin-right: auto; }\r
.rider-refresh, .rider-summary, .rider-stops > div, .rider-package, .rider-directions {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.rider-refresh { font-size: 13px; font-weight: 600; min-width: 110px; justify-content: center; }\r
.rider-refresh .icon, .rider-directions .icon, .rider-package .icon { flex: none; width: 17px; height: 17px; }\r
.rider-summary { justify-content: space-between; padding-bottom: 16px; border-bottom: 1px solid var(--line); }\r
.rider-summary strong { font-size: 19px; letter-spacing: -.04em; }\r
.rider-cash { display: grid; text-align: right; gap: 3px; flex: none; }\r
.rider-cash b { font-size: 22px; letter-spacing: -.04em; }\r
.rider-stops { display: grid; gap: 22px; margin: 20px 0; }\r
.rider-stops > div { position: relative; gap: 14px; }\r
.rider-stops > div:first-child::after {\r
  content: ''; position: absolute; top: calc(50% + 20px); left: 19px;\r
  height: 22px; border-left: 2px dashed var(--muted);\r
}\r
.rider-stops > div > span { display: grid; place-items: center; flex: none; width: 40px; height: 40px; border-radius: 50%; background: var(--soft); }\r
.rider-stops .next-stop > span { background: var(--peach); color: var(--accent); }\r
.rider-stops .past-stop > span { background: var(--mint); color: var(--ok); }\r
.rider-stops small, .rider-cash small, .rider-history small { display: block; color: color-mix(in srgb,var(--muted) 75%,var(--fg)); font-size: 12px; }\r
.rider-stops strong { display: block; margin-top: 3px; font-size: 16px; }\r
.rider-directions { min-height: 46px; background: var(--mint); color: var(--fg); border-radius: 12px; padding: 10px 14px; font-weight: 600; text-decoration: none; }\r
.rider-directions .icon:last-child { margin-left: auto; transform: rotate(-45deg); }\r
.rider-package { margin: 18px 0; font-size: 13px; line-height: 1.5; }\r
.rider-task { border-top: 1px solid var(--line); }\r
.rider-task p { font-size: 13px; margin: 14px 0 10px; }\r
.rider-task .work-verify { margin: 0; padding: 0; border: 0; }\r
.rider-task button.pri { width: 100%; min-height: 50px; font-size: 14px; }\r
.rider-task input[inputmode=numeric] { font-size: 20px; text-align: center; letter-spacing: .3em; min-height: 50px; background: var(--bg); border-radius: 12px; }\r
.rider-task input::placeholder { font-size: 14px; letter-spacing: normal; }\r
.rider-history .work-line + .work-line { margin-top: 20px; }\r
.rider-waiting .work-line + .work-line { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--line); }\r
.rider-waiting .icon { color: var(--ok); }\r
.rider-waiting p { margin: 14px 0 0; padding: 12px 14px; background: var(--soft); border-radius: 12px; font-size: 13px; }\r
@media (min-width: 801px) {\r
  .rider-job:only-child {\r
    display: grid;\r
    grid-template-columns: 1fr 1fr;\r
    column-gap: 36px;\r
    align-items: center;\r
  }\r
  .rider-job:only-child[hidden] { display: none; }\r
  .rider-job:only-child .rider-summary { grid-column: 1 / -1; }\r
  .rider-job:only-child .rider-stops { grid-row: 2 / 4; }\r
  .rider-job:only-child .rider-directions { grid-column: 1; grid-row: 4; }\r
  .rider-job:only-child .rider-task { grid-column: 2; grid-row: 3 / 5; }\r
}\r
@media (max-width: 540px) {\r
  [data-role=rider] .work-hero { padding: 18px 14px; gap: 0; border-radius: 17px; }\r
  [data-role=rider] .work-hero h1 { font-size: 25px; }\r
  [data-role=rider] .work-hero .eyebrow { font-size: 8px; }\r
  [data-role=rider] .work-hero p { font-size: 12px; }\r
  [data-role=rider] .work-tools { margin: 12px 0; }\r
  [data-role=rider] .work-tools:has(label) h2 { display: none; }\r
  [data-role=rider] .work-tools label { flex: 1; min-width: 0; }\r
  .rider-art { width: 38%; }\r
  .rider-stops { gap: 18px; margin-block: 14px; }\r
}\r
@media (prefers-reduced-motion:no-preference) {\r
  .rider-refresh[aria-busy=true] .icon { animation: rider-spin .9s linear infinite; }\r
  .rider-directions .icon:last-child, .scooter { transition: transform .3s ease; }\r
  .rider-directions:hover .icon:last-child { transform: translate(2px,-2px) rotate(-45deg); }\r
  .work-hero:hover .scooter { transform: translateX(14px); }\r
}\r
@keyframes rider-spin { to { transform: rotate(360deg); } }\r
`,gi=`.admin-head, .admin-identity, .admin-mix, .admin-mix dl div, .admin-source, .admin-assign, .admin-filters {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.workspace .admin-head { justify-content: space-between; padding: 6px 0 24px; }\r
.admin-head .eyebrow { text-transform: uppercase; }\r
.admin-head h1 { font-size: clamp(27px, 4vw, 40px); margin: 6px 0 0; letter-spacing: -.05em; }\r
.admin-identity { font-weight: 600; }\r
.admin-identity .icon { padding: 9px; width: 38px; height: 38px; background: var(--lavender); border-radius: 50%; }\r
.admin-overview { display: grid; grid-template-columns: 1fr 1.15fr 1fr; gap: 16px; margin-bottom: 26px; }\r
.admin-sales, .admin-mix, .admin-jumps button { border-radius: 20px; padding: clamp(16px, 2vw, 26px); }\r
.admin-sales {\r
  background: repeating-radial-gradient(circle at 100% 0, transparent 0 20px, #ffffff14 21px 22px, transparent 23px 35px) right top / 50% 100% no-repeat,\r
              linear-gradient(125deg, #272338, #514672);\r
  color: #fffaf1;\r
  display: grid;\r
  align-content: center;\r
  gap: 8px;\r
}\r
.admin-sales strong { font-size: clamp(30px, 3vw, 42px); letter-spacing: -.04em; }\r
.admin-sales div { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; color: #eee9ff; border-top: 1px solid #fff3; margin-top: 8px; padding-top: 14px; }\r
.admin-mix { background: var(--card); border: 1px solid var(--line); gap: clamp(14px, 2vw, 24px); }\r
.admin-ring {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: min(42%, 120px);\r
  aspect-ratio: 1;\r
  border-radius: 50%;\r
  background: conic-gradient(#57a580 var(--delivered), #f18a58 0 var(--ongoing), #a6a1b5 0);\r
}\r
.admin-ring div { display: grid; place-content: center; width: 80%; height: 80%; background: var(--card); border-radius: 50%; font-size: 12px; text-align: center; }\r
.admin-ring b { font-size: 25px; }\r
.admin-mix dl { flex: 1; font-size: 13px; display: grid; gap: 13px; }\r
.admin-mix dt::before { content: ''; display: inline-block; width: 9px; height: 9px; margin-right: 7px; border-radius: 50%; background: #f18a58; }\r
.admin-mix div:nth-child(2) dt::before { background: #57a580; }\r
.admin-mix div:last-child dt::before { background: #a6a1b5; }\r
.admin-mix dd { margin-left: auto; font-weight: 700; }\r
.admin-jumps { display: grid; gap: 12px; }\r
.admin-jumps button {\r
  display: grid;\r
  grid-template-columns: auto 1fr auto auto;\r
  gap: 12px;\r
  align-items: center;\r
  text-align: left;\r
  background: var(--peach);\r
  font-weight: 600;\r
  border: 0;\r
}\r
.admin-jumps button + button { background: var(--mint); }\r
.admin-jumps b { font-size: 23px; }\r
.admin-jumps .icon:last-child { width: 17px; }\r
[data-role=admin] .work-tabs { scroll-margin-top: 110px; }\r
.admin-filters { flex-wrap: wrap; margin-bottom: 16px; gap: 6px; }\r
.admin-filters button { font-size: 13px; border-color: transparent; background: none; min-height: 40px; padding: 8px 11px; font-weight: 600; }\r
.admin-filters button[aria-pressed=true] { background: var(--lavender); }\r
.admin-filters span { margin-left: 4px; }\r
.admin-order[data-group=ready] { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); }\r
.admin-order small { display: block; color: var(--muted); margin-top: 6px; }\r
.admin-source { font-weight: 600; margin-top: 14px; font-size: 14px; }\r
.admin-source .icon { width: 18px; height: 18px; }\r
.admin-assign { padding-top: 15px; border-top: 1px solid var(--line); align-items: end; flex-wrap: wrap; }\r
.admin-assign label { display: grid; gap: 7px; flex: 1 1 185px; min-width: 0; font-size: 13px; }\r
.admin-assign select { min-height: 46px; width: 100%; }\r
.admin-assign button { min-height: 46px; }\r
.admin-partner .work-line:last-child > b { margin-right: auto; }\r
.admin-partner .work-badge { margin-left: auto; }\r
.admin-partner .work-line > .icon { padding: 9px; width: 38px; height: 38px; border-radius: 12px; background: var(--tint); }\r
@media (prefers-reduced-motion:no-preference) {\r
  .admin-jumps .icon:last-child { transition: transform .22s; }\r
  .admin-jumps button:hover .icon:last-child { transform: translateX(4px); }\r
}\r
@media (max-width: 960px) {\r
  .admin-overview { grid-template-columns: .9fr 1.1fr; }\r
  .admin-jumps { grid-column: 1 / -1; grid-template-columns: repeat(2,minmax(0,1fr)); }\r
  .admin-jumps button { padding: 14px; }\r
}\r
@media (max-width: 640px) {\r
  .admin-identity { display: none; }\r
  .workspace .admin-head { padding-bottom: 16px; }\r
  .admin-overview { grid-template-columns: minmax(0,1fr); gap: 10px; margin-bottom: 18px; }\r
  .admin-sales { grid-template-columns: 1fr 1fr; gap: 4px; }\r
  .admin-sales strong { grid-column: 1; font-size: 25px; }\r
  .admin-sales div { grid-area: 1 / 2 / 3 / 3; border-top: 0; border-left: 1px solid #fff3; margin: 0; padding: 0 0 0 14px; flex-direction: column; }\r
  .admin-sales div b { font-size: 20px; }\r
  .admin-mix { padding: 12px 20px; gap: 24px; }\r
  .admin-mix dl { margin: 0; gap: 8px; }\r
  .admin-ring { width: 88px; }\r
  .admin-jumps { gap: 8px; }\r
  .admin-jumps button { grid-template-columns: 1fr auto; padding: 12px; font-size: 12px; gap: 5px; border-radius: 14px; }\r
  .admin-jumps span { grid-row: 2; grid-column: 1 / -1; }\r
  .admin-jumps .icon:last-child { display: none; }\r
  .admin-filters button { font-size: 12px; padding-inline: 4px; min-height: 44px; }\r
  .admin-assign button { flex: auto; }\r
  [data-role=admin] .work-tabs, .admin-filters { gap: 3px; flex-wrap: nowrap; }\r
  [data-role=admin] .work-tabs button, .admin-filters button {\r
    flex: auto;\r
    border-radius: 12px;\r
    font-size: clamp(10px, 2.9vw, 13px);\r
    padding: 7px 2px;\r
  }\r
  [data-role=admin] .work-tabs span, .admin-filters span { display: block; margin: 3px 0 0; }\r
  [data-role=admin] .work-tools { margin-block: 14px; flex-wrap: nowrap; }\r
  [data-role=admin] .work-tools h2 { font-size: 19px; }\r
  [data-role=admin] .work-tools label { min-width: 0; max-width: 60%; padding-inline: 8px; gap: 4px; }\r
  [data-role=admin] .work-tools input::placeholder { font-size: 13px; }\r
}\r
@media (max-width: 375px) {\r
  .partner-header:has(+ [data-role=admin]) .pill { display: none; }\r
  .partner-header:has(+ [data-role=admin]) .bar > button:last-child { margin-left: 0; }\r
}\r
`,mi=()=>{};var Fr={};const Mt=function(r){const e=[];let t=0;for(let n=0;n<r.length;n++){let i=r.charCodeAt(n);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},bi=function(r){const e=[];let t=0,n=0;for(;t<r.length;){const i=r[t++];if(i<128)e[n++]=String.fromCharCode(i);else if(i>191&&i<224){const o=r[t++];e[n++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=r[t++],a=r[t++],s=r[t++],c=((i&7)<<18|(o&63)<<12|(a&63)<<6|s&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{const o=r[t++],a=r[t++];e[n++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return e.join("")},Ut={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<r.length;i+=3){const o=r[i],a=i+1<r.length,s=a?r[i+1]:0,c=i+2<r.length,d=c?r[i+2]:0,l=o>>2,h=(o&3)<<4|s>>4;let m=(s&15)<<2|d>>6,b=d&63;c||(b=64,a||(m=64)),n.push(t[l],t[h],t[m],t[b])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Mt(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):bi(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let i=0;i<r.length;){const o=t[r.charAt(i++)],s=i<r.length?t[r.charAt(i)]:0;++i;const d=i<r.length?t[r.charAt(i)]:64;++i;const h=i<r.length?t[r.charAt(i)]:64;if(++i,o==null||s==null||d==null||h==null)throw new xi;const m=o<<2|s>>4;if(n.push(m),d!==64){const b=s<<4&240|d>>2;if(n.push(b),h!==64){const u=d<<6&192|h;n.push(u)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class xi extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const vi=function(r){const e=Mt(r);return Ut.encodeByteArray(e,!0)},Dt=function(r){return vi(r).replace(/\./g,"")},Nt=function(r){try{return Ut.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function wi(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}const yi=()=>wi().__FIREBASE_DEFAULTS__,ki=()=>{if(typeof process>"u"||typeof Fr>"u")return;const r=Fr.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Ii=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Si=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Hr=new Set;function Ze(r){Hr.has(r)||(Hr.add(r),console.warn(`[@firebase/util] ${r}`))}function _i(r){if(typeof r!="string")return!1;const e=Si.exec(r);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function Ei(r){if(!r||typeof r!="object"||Array.isArray(r))return;const e=r;if("forceEnvironment"in e&&(Ze("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!Ii.test(t))Ze(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const n of Object.keys(e.emulatorHosts)){const i=e.emulatorHosts[n];_i(i)||(Ze(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const Ti=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&Nt(r[1]);return e?Ei(JSON.parse(e)):void 0},kr=()=>{try{return mi()||yi()||ki()||Ti()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Ai=r=>kr()?.emulatorHosts?.[r],zt=()=>kr()?.config,Lt=r=>kr()?.[`_${r}`];class Ci{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}function v(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function $i(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(v())}function Pi(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ri(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Oi(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Mi(){const r=v();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function qt(){try{return typeof indexedDB=="object"}catch{return!1}}function Bt(){return new Promise((r,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}function Ui(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}const Di="FirebaseError";class $ extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Di,Object.setPrototypeOf(this,$.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Z.prototype.create)}}class Z{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},i=`${this.service}/${e}`,o=this.errors[e],a=o?Ni(o,n):"Error",s=`${this.serviceName}: ${a} (${i}).`;return new $(i,s,n)}}function Ni(r,e){try{let t=0,n="";for(;t<r.length;){const i=r.indexOf("{$",t);if(i===-1){n+=r.substring(t);break}const o=r.indexOf("}",i+2);if(o===-1){n+=r.substring(t);break}const a=r.substring(i+2,o),s=e[a];n+=r.substring(t,i)+(s!=null?String(s):`<${a}?>`),t=o+1}return n}catch{return r}}function zi(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function ie(r,e){if(r===e)return!0;const t=Object.keys(r),n=Object.keys(e);for(const i of t){if(!n.includes(i))return!1;const o=r[i],a=e[i];if(Vr(o)&&Vr(a)){if(!ie(o,a))return!1}else if(o!==a)return!1}for(const i of n)if(!t.includes(i))return!1;return!0}function Vr(r){return r!==null&&typeof r=="object"}function ve(r){const e=[];for(const[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Li(r,e){const t=new qi(r,e);return t.subscribe.bind(t)}class qi{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let i;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Bi(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:n},i.next===void 0&&(i.next=er),i.error===void 0&&(i.error=er),i.complete===void 0&&(i.complete=er);const o=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),o}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Bi(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function er(){}function de(r){return r&&r._delegate?r._delegate:r}function Ir(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ji(r){return(await fetch(r,{credentials:"include"})).ok}class A{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}const H="[DEFAULT]";class Fi{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new Ci;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&n.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(n)return null;throw i}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Vi(e))try{this.getOrInitializeService({instanceIdentifier:H})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const o=this.getOrInitializeService({instanceIdentifier:i});n.resolve(o)}catch{}}}}clearInstance(e=H){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=H){return this.instances.has(e)}getOptions(e=H){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[o,a]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(o);n===s&&a.resolve(i)}return i}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(n)??new Set;i.add(e),this.onInitCallbacks.set(n,i);const o=this.instances.get(n);return o&&e(o,n),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Hi(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=H){return this.component?this.component.multipleInstances?e:H:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Hi(r){return r===H?void 0:r}function Vi(r){return r.instantiationMode==="EAGER"}class Wi{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Fi(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}var Wr;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(Wr||(Wr={}));var Gr;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Gr||(Gr={}));var f;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(f||(f={}));const Gi={debug:f.DEBUG,verbose:f.VERBOSE,info:f.INFO,warn:f.WARN,error:f.ERROR,silent:f.SILENT},Ki=f.INFO,Yi={[f.DEBUG]:"log",[f.VERBOSE]:"log",[f.INFO]:"info",[f.WARN]:"warn",[f.ERROR]:"error"},Ji=(r,e,...t)=>{if(e<r.logLevel)return;const n=new Date().toISOString(),i=Yi[e];if(i)console[i](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class jt{constructor(e){this.name=e,this._logLevel=Ki,this._logHandler=Ji,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in f))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Gi[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,f.DEBUG,...e),this._logHandler(this,f.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,f.VERBOSE,...e),this._logHandler(this,f.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,f.INFO,...e),this._logHandler(this,f.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,f.WARN,...e),this._logHandler(this,f.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,f.ERROR,...e),this._logHandler(this,f.ERROR,...e)}}const Xi=(r,e)=>e.some(t=>r instanceof t);let Kr,Yr;function Qi(){return Kr||(Kr=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Zi(){return Yr||(Yr=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Ft=new WeakMap,ur=new WeakMap,Ht=new WeakMap,rr=new WeakMap,Sr=new WeakMap;function eo(r){const e=new Promise((t,n)=>{const i=()=>{r.removeEventListener("success",o),r.removeEventListener("error",a)},o=()=>{t(U(r.result)),i()},a=()=>{n(r.error),i()};r.addEventListener("success",o),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Ft.set(t,r)}).catch(()=>{}),Sr.set(e,r),e}function ro(r){if(ur.has(r))return;const e=new Promise((t,n)=>{const i=()=>{r.removeEventListener("complete",o),r.removeEventListener("error",a),r.removeEventListener("abort",a)},o=()=>{t(),i()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",o),r.addEventListener("error",a),r.addEventListener("abort",a)});ur.set(r,e)}let hr={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return ur.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Ht.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return U(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function to(r){hr=r(hr)}function no(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=r.call(tr(this),e,...t);return Ht.set(n,e.sort?e.sort():[e]),U(n)}:Zi().includes(r)?function(...e){return r.apply(tr(this),e),U(Ft.get(this))}:function(...e){return U(r.apply(tr(this),e))}}function io(r){return typeof r=="function"?no(r):(r instanceof IDBTransaction&&ro(r),Xi(r,Qi())?new Proxy(r,hr):r)}function U(r){if(r instanceof IDBRequest)return eo(r);if(rr.has(r))return rr.get(r);const e=io(r);return e!==r&&(rr.set(r,e),Sr.set(e,r)),e}const tr=r=>Sr.get(r);function Be(r,e,{blocked:t,upgrade:n,blocking:i,terminated:o}={}){const a=indexedDB.open(r,e),s=U(a);return n&&a.addEventListener("upgradeneeded",c=>{n(U(a.result),c.oldVersion,c.newVersion,U(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),s.then(c=>{o&&c.addEventListener("close",()=>o()),i&&c.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),s}function Ae(r,{blocked:e}={}){const t=indexedDB.deleteDatabase(r);return e&&t.addEventListener("blocked",n=>e(n.oldVersion,n)),U(t).then(()=>{})}const oo=["get","getKey","getAll","getAllKeys","count"],ao=["put","add","delete","clear"],nr=new Map;function Jr(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(nr.get(e))return nr.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,i=ao.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(i||oo.includes(t)))return;const o=async function(a,...s){const c=this.transaction(a,i?"readwrite":"readonly");let d=c.store;return n&&(d=d.index(s.shift())),(await Promise.all([d[t](...s),i&&c.done]))[0]};return nr.set(e,o),o}to(r=>({...r,get:(e,t,n)=>Jr(e,t)||r.get(e,t,n),has:(e,t)=>!!Jr(e,t)||r.has(e,t)}));class so{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(co(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function co(r){return r.getComponent()?.type==="VERSION"}const fr="@firebase/app",Xr="0.16.8";const C=new jt("@firebase/app"),lo="@firebase/app-compat",po="@firebase/analytics-compat",uo="@firebase/analytics",ho="@firebase/app-check-compat",fo="@firebase/app-check",go="@firebase/auth",mo="@firebase/auth-compat",bo="@firebase/crashlytics",xo="@firebase/database",vo="@firebase/data-connect",wo="@firebase/database-compat",yo="@firebase/functions",ko="@firebase/functions-compat",Io="@firebase/installations",So="@firebase/installations-compat",_o="@firebase/messaging",Eo="@firebase/messaging-compat",To="@firebase/performance",Ao="@firebase/performance-compat",Co="@firebase/remote-config",$o="@firebase/remote-config-compat",Po="@firebase/storage",Ro="@firebase/storage-compat",Oo="@firebase/firestore",Mo="@firebase/ai",Uo="@firebase/firestore-compat",Do="firebase",No="13.5.0";const gr="[DEFAULT]",zo={[fr]:"fire-core",[lo]:"fire-core-compat",[uo]:"fire-analytics",[po]:"fire-analytics-compat",[fo]:"fire-app-check",[ho]:"fire-app-check-compat",[go]:"fire-auth",[mo]:"fire-auth-compat",[bo]:"fire-cls",[xo]:"fire-rtdb",[vo]:"fire-data-connect",[wo]:"fire-rtdb-compat",[yo]:"fire-fn",[ko]:"fire-fn-compat",[Io]:"fire-iid",[So]:"fire-iid-compat",[_o]:"fire-fcm",[Eo]:"fire-fcm-compat",[To]:"fire-perf",[Ao]:"fire-perf-compat",[Co]:"fire-rc",[$o]:"fire-rc-compat",[Po]:"fire-gcs",[Ro]:"fire-gcs-compat",[Oo]:"fire-fst",[Uo]:"fire-fst-compat",[Mo]:"fire-vertex","fire-js":"fire-js",[Do]:"fire-js-all"};const Oe=new Map,Lo=new Map,mr=new Map;function Qr(r,e){try{r.container.addComponent(e)}catch(t){C.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function N(r){const e=r.name;if(mr.has(e))return C.debug(`There were multiple attempts to register component ${e}.`),!1;mr.set(e,r);for(const t of Oe.values())Qr(t,r);for(const t of Lo.values())Qr(t,r);return!0}function je(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function _(r){return r==null?!1:r.settings!==void 0}const qo={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},R=new Z("app","Firebase",qo);class Bo{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new A("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw R.create("app-deleted",{appName:this._name})}}const we=No;function Vt(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const n={name:gr,automaticDataCollectionEnabled:!0,...e},i=n.name;if(typeof i!="string"||!i)throw R.create("bad-app-name",{appName:String(i)});if(t||(t=zt()),!t)throw R.create("no-options");const o=Oe.get(i);if(o)if(ie(t,o.options)){if(ie(n,o.config))return o;throw R.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(n)})}else throw R.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(t)});const a=new Wi(i);for(const c of mr.values())a.addComponent(c);const s=new Bo(t,n,a);return Oe.set(i,s),s}function jo(r=gr){const e=Oe.get(r);if(!e&&r===gr&&zt())return Vt();if(!e)throw R.create("no-app",{appName:r});return e}function E(r,e,t){let n=zo[r]??r;t&&(n+=`-${t}`);const i=n.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${n}" with version "${e}":`];i&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),C.warn(a.join(" "));return}N(new A(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}const Fo="firebase-heartbeat-database",Ho=1,me="firebase-heartbeat-store";let ir=null;function Wt(){return ir||(ir=Be(Fo,Ho,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(me)}catch(t){console.warn(t)}}}}).catch(r=>{throw R.create("idb-open",{originalErrorMessage:r.message})})),ir}async function Vo(r){try{const t=(await Wt()).transaction(me),n=await t.objectStore(me).get(Gt(r));return await t.done,n}catch(e){if(e instanceof $)C.warn(e.message);else{const t=R.create("idb-get",{originalErrorMessage:e?.message});C.warn(t.message)}}}async function Zr(r,e){try{const n=(await Wt()).transaction(me,"readwrite");await n.objectStore(me).put(e,Gt(r)),await n.done}catch(t){if(t instanceof $)C.warn(t.message);else{const n=R.create("idb-set",{originalErrorMessage:t?.message});C.warn(n.message)}}}function Gt(r){return`${r.name}!${r.options.appId}`}const Wo=1024,Go=30;class Ko{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Jo(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=et();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(i=>i.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>Go){const i=Xo(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){C.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=et(),{heartbeatsToSend:t,unsentEntries:n}=Yo(this._heartbeatsCache.heartbeats),i=Dt(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return C.warn(e),""}}}function et(){return new Date().toISOString().substring(0,10)}function Yo(r,e=Wo){const t=[];let n=r.slice();for(const i of r){const o=t.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),rt(t)>e){o.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),rt(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class Jo{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return qt()?Bt().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Vo(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Zr(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Zr(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function rt(r){return Dt(JSON.stringify({version:2,heartbeats:r})).length}function Xo(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}function Qo(r){N(new A("platform-logger",e=>new so(e),"PRIVATE")),N(new A("heartbeat",e=>new Ko(e),"PRIVATE")),E(fr,Xr,r),E(fr,Xr,"esm2020"),E("fire-js","")}const br="firebase-js-sdk-policy",Zo=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Ee,Kt=!1;function Yt(r){if(!Zo.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function ea(){if(Ee===void 0){Ee=null;const r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Ee=r.createPolicy(br,{createScriptURL:Yt})}catch{Kt=!0}}return Ee}function ra(r,e){Yt(e);const t=ea();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw Kt&&C.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${br}" Trusted Types policy. To fix this, add "${br}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}Qo("");var ta="firebase",na="13.5.1";E(ta,na,"app");function Jt(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const ia=Jt,Xt=new Z("auth","Firebase",Jt());const Me=new jt("@firebase/auth");function he(r,...e){Me.logLevel<=f.WARN&&Me.warn(`Auth (${we}): ${r}`,...e)}function Ce(r,...e){Me.logLevel<=f.ERROR&&Me.error(`Auth (${we}): ${r}`,...e)}function z(r,...e){throw _r(r,...e)}function y(r,...e){return _r(r,...e)}function be(r,e,t){const n={...ia(),[e]:t};return new Z("auth","Firebase",n).create(e,{appName:r.name})}function W(r){return be(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function oa(r,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&z(r,"argument-error"),be(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function _r(r,...e){if(typeof r!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Xt.create(r,...e)}function p(r,e,...t){if(!r)throw _r(e,...t)}function O(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Ce(e),new Error(e)}function K(r,e){r||O(e)}function xr(){return typeof self<"u"&&self.location?.href||""}function aa(){return tt()==="http:"||tt()==="https:"}function tt(){return typeof self<"u"&&self.location?.protocol||null}function sa(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(aa()||Ri()||"connection"in navigator)?navigator.onLine:!0}function ca(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}class ye{constructor(e,t){this.shortDelay=e,this.longDelay=t,K(t>e,"Short delay should be less than long delay!"),this.isMobile=$i()||Oi()}get(){return sa()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}function Er(r,e){K(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}class Qt{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;O("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;O("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;O("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}const da={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};const la=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],pa=new ye(3e4,6e4),Zt=new WeakMap;function ua(r){return r instanceof $?Zt.get(r):void 0}function Tr(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function le(r,e,t,n,i={}){return en(r,i,async()=>{let o={},a={};n&&(e==="GET"?a=n:o={body:JSON.stringify(n)});const s=ve({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);const d={method:e,headers:c,...o};return Pi()||(d.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Ir(r.emulatorConfig.host)&&(d.credentials="include"),Qt.fetch()(await rn(r,r.config.apiHost,t,s),d)})}async function en(r,e,t){r._canInitEmulator=!1;const n={...da,...e};try{const i=new fa(r),o=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const a=await o.json();if("needConfirmation"in a)throw Te(r,"account-exists-with-different-credential",a);if(o.ok&&!("errorMessage"in a))return a;{const s=o.ok?a.errorMessage:a.error.message,[c,d]=s.split(" : ");let l;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")l=Te(r,"credential-already-in-use",a);else if(c==="EMAIL_EXISTS")l=Te(r,"email-already-in-use",a);else if(c==="USER_DISABLED")l=Te(r,"user-disabled",a);else{const h=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");l=d?be(r,h,d):y(r,h)}throw o.ok||Zt.set(l,o.status),l}}catch(i){if(i instanceof $)throw i;z(r,"network-request-failed",{message:String(i)})}}async function ha(r,e,t,n,i={}){const o=await le(r,e,t,n,i);return"mfaPendingCredential"in o&&z(r,"multi-factor-auth-required",{_serverResponse:o}),o}async function rn(r,e,t,n){const i=`${e}${t}?${n}`,o=r,a=o.config.emulator?Er(r.config,i):`${r.config.apiScheme}://${i}`;return la.includes(t)&&(await o._persistenceManagerAvailable,o._getPersistenceType()==="COOKIE")?o._getPersistence()._getFinalTarget(a).toString():a}class fa{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(y(this.auth,"network-request-failed")),pa.get())})}}function Te(r,e,t){const n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const i=y(r,e,n);return i.customData._tokenResponse=t,i}async function ga(r,e){return le(r,"POST","/v1/accounts:delete",e)}async function Ue(r,e){return le(r,"POST","/v1/accounts:lookup",e)}function fe(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ma(r,e=!1){const t=de(r),n=await t.getIdToken(e),i=Ar(n);p(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const o=typeof i.firebase=="object"?i.firebase:void 0,a=o?.sign_in_provider;return{claims:i,token:n,authTime:fe(or(i.auth_time)),issuedAtTime:fe(or(i.iat)),expirationTime:fe(or(i.exp)),signInProvider:a||null,signInSecondFactor:o?.sign_in_second_factor||null}}function or(r){return Number(r)*1e3}function Ar(r){const[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Ce("JWT malformed, contained fewer than 3 sections"),null;try{const i=Nt(t);return i?JSON.parse(i):(Ce("Failed to decode base64 JWT payload"),null)}catch(i){return Ce("Caught error parsing JWT payload as JSON",i?.toString()),null}}function nt(r){const e=Ar(r);return p(e,"internal-error"),p(typeof e.exp<"u","internal-error"),p(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function xe(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Cr(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Cr(r){return r instanceof $?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}class ba{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Cr(e))return!1;const t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;const n=ua(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}class vr{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=fe(this.lastLoginAt),this.creationTime=fe(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}async function De(r){const e=r.auth,t=await r.getIdToken(),n=await xe(r,Ue(e,{idToken:t}));p(n?.users.length,e,"internal-error");const i=n.users[0];r._notifyReloadListener(i);const o=i.providerUserInfo?.length?tn(i.providerUserInfo):[],a=va(r.providerData,o),s=r.isAnonymous,c=!(r.email&&i.passwordHash)&&!a?.length,d=s?c:!1,l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new vr(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(r,l)}async function xa(r){const e=de(r);await De(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function va(r,e){return[...r.filter(n=>!e.some(i=>i.providerId===n.providerId)),...e]}function tn(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function wa(r,e){const t=await en(r,{},async()=>{const n=ve({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:o}=r.config,a=await rn(r,i,"/v1/token",`key=${o}`),s=await r._getAdditionalHeaders();s["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:s,body:n};return r.emulatorConfig&&Ir(r.emulatorConfig.host)&&(c.credentials="include"),Qt.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function ya(r,e){return le(r,"POST","/v2/accounts:revokeToken",Tr(r,e))}class re{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){p(e.idToken,"internal-error"),p(typeof e.idToken<"u","internal-error"),p(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):nt(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){p(e.length!==0,"internal-error");const t=nt(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(p(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:i,expiresIn:o}=await wa(e,t);this.updateTokensAndExpiration(n,i,Number(o))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:i,expirationTime:o}=t,a=new re;return n&&(p(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),i&&(p(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),o&&(p(typeof o=="number","internal-error",{appName:e}),a.expirationTime=o),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new re,this.toJSON())}_performRefresh(){return O("not implemented")}}function L(r,e){p(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class w{constructor({uid:e,auth:t,stsTokenManager:n,...i}){this.providerId="firebase",this.proactiveRefresh=new ba(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new vr(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await xe(this,this.stsTokenManager.getToken(this.auth,e));if(p(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){he(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return ma(this,e)}reload(){return xa(this)}_assign(e){this!==e&&(p(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new w({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){p(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await De(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(_(this.auth.app))return Promise.reject(W(this.auth));const e=await this.getIdToken();return await xe(this,ga(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,i=t.email??void 0,o=t.phoneNumber??void 0,a=t.photoURL??void 0,s=t.tenantId??void 0,c=t._redirectEventId??void 0,d=t.createdAt??void 0,l=t.lastLoginAt??void 0,{uid:h,emailVerified:m,isAnonymous:b,providerData:u,stsTokenManager:x}=t;p(h&&x,e,"internal-error");const S=re.fromJSON(this.name,x);p(typeof h=="string",e,"internal-error"),L(n,e.name),L(i,e.name),p(typeof m=="boolean",e,"internal-error"),p(typeof b=="boolean",e,"internal-error"),L(o,e.name),L(a,e.name),L(s,e.name),L(c,e.name),L(d,e.name),L(l,e.name);const k=new w({uid:h,auth:e,email:i,emailVerified:m,displayName:n,isAnonymous:b,photoURL:a,phoneNumber:o,tenantId:s,stsTokenManager:S,createdAt:d,lastLoginAt:l});return u&&Array.isArray(u)&&(k.providerData=u.map(Xe=>({...Xe}))),c&&(k._redirectEventId=c),k}static async _fromIdTokenResponse(e,t,n=!1){const i=new re;i.updateFromServerResponse(t);const o=new w({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:n});return await De(o),o}static async _fromGetAccountInfoResponse(e,t,n){const i=t.users[0];p(i.localId!==void 0,"internal-error");const o=i.providerUserInfo!==void 0?tn(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!o?.length,s=new re;s.updateFromIdToken(n);const c=new w({uid:i.localId,auth:e,stsTokenManager:s,isAnonymous:a}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new vr(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!o?.length};return Object.assign(c,d),c}}const it=new Map;function M(r){K(r instanceof Function,"Expected a class definition");let e=it.get(r);return e?(K(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,it.set(r,e),e)}class nn{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}nn.type="NONE";const ot=nn;function $e(r,e,t){return`firebase:${r}:${e}:${t}`}class G{constructor(e,t,n,i=null){this.persistence=e,this.auth=t,this.userKey=n;const{config:o,name:a}=this.auth;this.fullUserKey=$e(this.userKey,o.apiKey,a),this.fullPersistenceKey=$e("persistence",o.apiKey,a),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(t.persisted)return{persisted:!0};const n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:w._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ue(this.auth,{idToken:e}).catch(()=>{});return t?w._fromGetAccountInfoResponse(this.auth,t,e):null}return w._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new G(M(ot),e,n);const i=$e(n,e.config.apiKey,e.name);let o=null,a=null;const s=new Set;for(const u of t){let x=null;try{x=await u._get(i)}catch{s.add(u);continue}if(x)try{let S;if(typeof x=="string"){const k=await Ue(e,{idToken:x}).catch(()=>{});if(!k)break;S=await w._fromGetAccountInfoResponse(e,k,x)}else S=w._fromJSON(e,x);o=S,a=u;break}catch{}}const c=new Set,d=(await Promise.all(t.map(async u=>{try{if(u._probeAvailability){const{available:x,timedOut:S}=await u._probeAvailability();if(x)return u;S&&(s.add(u),c.add(u));return}if(await u._isAvailable())return u}catch{return}}))).filter(u=>u);let l=d[0]||M(ot),h=null;a&&o&&(a!==l&&(h=o),l=a);const m=c.has(l)?o:null,b=d.filter(u=>u._shouldAllowMigration);return!l._shouldAllowMigration||!b.length&&!c.has(l)?new G(l,e,n,m):(c.has(l)||(l=b[0],h&&await l._set(i,h.toJSON())),await Promise.all(t.map(async u=>{if(u!==l&&!s.has(u))try{await u._remove(i)}catch{}})),new G(l,e,n,m))}}function at(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(cn(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(on(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ln(e))return"Blackberry";if(pn(e))return"Webos";if(an(e))return"Safari";if((e.includes("chrome/")||sn(e))&&!e.includes("edge/"))return"Chrome";if(dn(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function on(r=v()){return/firefox\//i.test(r)}function an(r=v()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function sn(r=v()){return/crios\//i.test(r)}function cn(r=v()){return/iemobile/i.test(r)}function dn(r=v()){return/android/i.test(r)}function ln(r=v()){return/blackberry/i.test(r)}function pn(r=v()){return/webos/i.test(r)}function $r(r=v()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function ka(r=v()){return $r(r)&&!!window.navigator?.standalone}function Ia(){return Mi()&&document.documentMode===10}function un(r=v()){return $r(r)||dn(r)||pn(r)||ln(r)||/windows phone/i.test(r)||cn(r)}function hn(r,e=[]){let t;switch(r){case"Browser":t=at(v());break;case"Worker":t=`${at(v())}-${r}`;break;default:t=r}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${we}/${n}`}class Sa{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=o=>new Promise((a,s)=>{try{const c=e(o);a(c)}catch(c){s(c)}});n.onAbort=t,this.queue.push(n);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}}async function _a(r,e={}){return le(r,"GET","/v2/passwordPolicy",Tr(r,e))}const Ea=6;class Ta{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Ea,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let i=0;i<e.length;i++)n=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,i,o){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=o))}}class Aa{constructor(e,t,n,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new st(this),this.idTokenSubscription=new st(this),this.beforeStateQueue=new Sa(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Xt,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(o=>this._resolvePersistenceManagerAvailable=o)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=M(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await G.create(this,e)}catch(n){he(`Failed to initialize persistence: ${n}`),this.persistenceManager=await G.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){he(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&p(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await Ue(this,{idToken:e}),n=await w._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(_(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(s=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(s,s))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null;let i=t,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=this.redirectUser?._redirectEventId,s=i?._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===s)&&c?.user&&(i=c.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===t?n:null):this.directlySetCurrentUser(null)}return p(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===t):this.reloadAndSetCurrentUserOrClear(i,i===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await De(e)}catch(o){if(Cr(o))return this.directlySetCurrentUser(null)}const n=t!==null,i=n&&JSON.stringify(e.toJSON())===t;return!n||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=ca()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(_(this.app))return Promise.reject(W(this));const t=e?de(e):null;return t&&p(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&p(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return _(this.app)?Promise.reject(W(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return _(this.app)?Promise.reject(W(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(M(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await _a(this),t=new Ta(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Z("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await ya(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&M(e)||this._popupRedirectResolver;p(t,this,"argument-error"),this.redirectPersistenceManager=await G.create(this,[M(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){const i=n?.message||String(n),o=be(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw o.customData={originalError:n},o}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){const n=t.storedUser??null;n&&p(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,i){if(this._deleted)return()=>{};const o=typeof t=="function"?t:t.next.bind(t);let a=!1;const s=this._isInitialized?Promise.resolve():this._initializationPromise;if(p(s,this,"internal-error"),s.then(()=>{a||o(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){const c=e.addObserver(t,n,i);return()=>{a=!0,c()}}else{const c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&i(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(o){const a=o?.message||String(o),s=be(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw s.customData={originalError:o},s}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return p(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=hn(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(_(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&he(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Fe(r){return de(r)}class st{constructor(e){this.auth=e,this.observer=null,this.addObserver=Li(t=>this.observer=t)}get next(){return p(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}let Pr={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Ca(r){Pr=r}function $a(r){return Pr.loadJS(r)}function Pa(){return Pr.gapiScript}function Ra(r){return`__${r}${Math.floor(Math.random()*1e6)}`}function Oa(r,e){const t=je(r,"auth");if(t.isInitialized()){const i=t.getImmediate(),o=t.getOptions();if(ie(o,e??{}))return i;z(i,"already-initialized")}return t.initialize({options:e})}function Ma(r,e){const t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(M);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function Ua(r,e,t){const n=Fe(r);p(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const i=!1,o=fn(e),{host:a,port:s}=Da(e),c=s===null?"":`:${s}`,d={url:`${o}//${a}${c}/`},l=Object.freeze({host:a,port:s,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!n._canInitEmulator){p(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),p(ie(d,n.config.emulator)&&ie(l,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=d,n.emulatorConfig=l,n.settings.appVerificationDisabledForTesting=!0,Ir(a)?ji(`${o}//${a}${c}`):Na()}function fn(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function Da(r){const e=fn(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){const o=i[1];return{host:o,port:ct(n.substr(o.length+1))}}else{const[o,a]=n.split(":");return{host:o,port:ct(a)}}}function ct(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function Na(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}class gn{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return O("not implemented")}_getIdTokenResponse(e){return O("not implemented")}_linkToIdToken(e,t){return O("not implemented")}_getReauthenticationResolver(e){return O("not implemented")}}async function te(r,e){return ha(r,"POST","/v1/accounts:signInWithIdp",Tr(r,e))}const za="http://localhost";class Y extends gn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Y(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):z("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:i,...o}=t;if(!n||!i)return null;const a=new Y(n,i);return a.idToken=o.idToken||void 0,a.accessToken=o.accessToken||void 0,a.secret=o.secret,a.nonce=o.nonce,a.pendingToken=o.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return te(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,te(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,te(e,t)}buildRequest(){const e={requestUri:za,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ve(t)}return e}}class Rr{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}class ke extends Rr{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class q extends ke{constructor(){super("facebook.com")}static credential(e){return Y._fromParams({providerId:q.PROVIDER_ID,signInMethod:q.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return q.credentialFromTaggedObject(e)}static credentialFromError(e){return q.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return q.credential(e.oauthAccessToken)}catch{return null}}}q.FACEBOOK_SIGN_IN_METHOD="facebook.com";q.PROVIDER_ID="facebook.com";class P extends ke{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Y._fromParams({providerId:P.PROVIDER_ID,signInMethod:P.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return P.credentialFromTaggedObject(e)}static credentialFromError(e){return P.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return P.credential(t,n)}catch{return null}}}P.GOOGLE_SIGN_IN_METHOD="google.com";P.PROVIDER_ID="google.com";class B extends ke{constructor(){super("github.com")}static credential(e){return Y._fromParams({providerId:B.PROVIDER_ID,signInMethod:B.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return B.credentialFromTaggedObject(e)}static credentialFromError(e){return B.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return B.credential(e.oauthAccessToken)}catch{return null}}}B.GITHUB_SIGN_IN_METHOD="github.com";B.PROVIDER_ID="github.com";class j extends ke{constructor(){super("twitter.com")}static credential(e,t){return Y._fromParams({providerId:j.PROVIDER_ID,signInMethod:j.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return j.credentialFromTaggedObject(e)}static credentialFromError(e){return j.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return j.credential(t,n)}catch{return null}}}j.TWITTER_SIGN_IN_METHOD="twitter.com";j.PROVIDER_ID="twitter.com";class oe{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,i=!1){const o=await w._fromIdTokenResponse(e,n,i),a=dt(n);return new oe({user:o,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const i=dt(n);return new oe({user:e,providerId:i,_tokenResponse:n,operationType:t})}}function dt(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}class Ne extends ${constructor(e,t,n,i){super(t.code,t.message),this.operationType=n,this.user=i,Object.setPrototypeOf(this,Ne.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,i){return new Ne(e,t,n,i)}}function mn(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(o=>{throw o.code==="auth/multi-factor-auth-required"?Ne._fromErrorAndOperation(r,o,e,n):o})}async function La(r,e,t=!1){const n=await xe(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return oe._forOperation(r,"link",n)}async function qa(r,e,t=!1){const{auth:n}=r;if(_(n.app))return Promise.reject(W(n));const i="reauthenticate";try{const o=await xe(r,mn(n,i,e,r),t);p(o.idToken,n,"internal-error");const a=Ar(o.idToken);p(a,n,"internal-error");const{sub:s}=a;return p(r.uid===s,n,"user-mismatch"),oe._forOperation(r,i,o)}catch(o){throw o?.code==="auth/user-not-found"&&z(n,"user-mismatch"),o}}async function Ba(r,e,t=!1){if(_(r.app))return Promise.reject(W(r));const n="signIn",i=await mn(r,n,e),o=await oe._fromIdTokenResponse(r,n,i);return t||await r._updateCurrentUser(o.user),o}function ja(r,e,t,n){return de(r).onIdTokenChanged(e,t,n)}function Fa(r,e,t){return de(r).beforeAuthStateChanged(e,t)}const ze="__sak";class bn{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ze,"1"),this.storage.removeItem(ze),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}const Ha=1e3,Va=10;class xn extends bn{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=un(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),i=this.localCache[t];n!==i&&e(t,i,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,s,c)=>{this.notifyListeners(a,c)});return}const n=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},o=this.storage.getItem(n);Ia()&&o!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Va):i()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const i of Array.from(n))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},Ha)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}xn.type="LOCAL";const Wa=xn;class vn extends bn{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}vn.type="SESSION";const wn=vn;function Ga(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}class He{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const n=new He(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:i,data:o}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:i});const s=Array.from(a).map(async d=>d(t.origin,o)),c=await Ga(s);t.ports[0].postMessage({status:"done",eventId:n,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}He.receivers=[];function Or(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}class Ka{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let o,a;return new Promise((s,c)=>{const d=Or("",20);i.port1.start();const l=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:i,onMessage(h){const m=h;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(l),o=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(o),s(m.data.response);break;default:clearTimeout(l),clearTimeout(o),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}function T(){return window}function Ya(r){T().location.href=r}function yn(){return typeof T().WorkerGlobalScope<"u"&&typeof T().importScripts=="function"}async function Ja(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Xa(){return navigator?.serviceWorker?.controller||null}function Qa(){return yn()?self:null}const kn="firebaseLocalStorageDb",Za=1,ae="firebaseLocalStorage",Le="fbase_key",lt="firebase:auth:idb",es=800,rs=3,pt=800,Ie=2500,ne="DB_TIMEOUT";class Se{constructor(e){this.request=e}toPromise(e=Ie){return new Promise((t,n)=>{let i=!1;const o=setTimeout(()=>{if(!i){i=!0;try{this.request.transaction?.abort()}catch{}n(new Error(ne))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(o),t(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(o),n(this.request.error))})})}}function Ve(r,e){return r.transaction([ae],e?"readwrite":"readonly").objectStore(ae)}function ts(){const r=indexedDB.deleteDatabase(kn);return new Se(r).toPromise()}function In(){const r=indexedDB.open(kn,Za);return new Promise((e,t)=>{let n=!1;const i=setTimeout(()=>{n||(n=!0,t(new Error(ne)))},Ie);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(i),t(r.error))}),r.addEventListener("upgradeneeded",()=>{const o=r.result;try{o.createObjectStore(ae,{keyPath:Le})}catch(a){n||(n=!0,clearTimeout(i),t(a))}}),r.addEventListener("success",async()=>{const o=r.result;if(n){o.close();return}if(clearTimeout(i),o.objectStoreNames.contains(ae))n=!0,e(o);else{o.close();try{await ts();const a=await In();n=!0,e(a)}catch(a){n||(n=!0,t(a))}}})})}async function ns(r,e,t,n=Ie){const i=Ve(r,!0).put({[Le]:e,value:t});return new Se(i).toPromise(n)}async function is(r,e){const t=Ve(r,!1).get(e),n=await new Se(t).toPromise();return n===void 0?null:n.value}function os(r,e,t=Ie){const n=Ve(r,!0).delete(e);return new Se(n).toPromise(t)}function as(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function ut(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function ar(r,e,t,n=Ie){const i=r.transaction([ae],"readwrite"),o=i.objectStore(ae);return new Promise((a,s)=>{let c=!1,d=!1,l={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!c){c=!0;try{i.abort()}catch{}s(new Error(ne))}},n),m=u=>{c||(c=!0,clearTimeout(h),a(u))},b=u=>{c||(c=!0,clearTimeout(h),s(u))};try{i.addEventListener("complete",()=>{d&&m(l)}),i.addEventListener("error",()=>b(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>b(as(i)));const u=o.get(e);u.addEventListener("error",()=>b(u.error)),u.addEventListener("success",()=>{if(!c)try{const x=u.result,S=x?.value??null,{request:k,changed:Xe}=t(o,x);if(!k){l={changed:!1,skipped:!0,existingValue:S},d=!0;return}l={changed:Xe,skipped:!1,existingValue:S},k.addEventListener("error",()=>b(k.error)),k.addEventListener("success",()=>{d=!0})}catch(x){try{i.abort()}catch{}b(x)}})}catch(u){b(u)}})}class Sn{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=In();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let i,o=null;try{const a=this._openDb();return o=this.dbPromise,i=await a,t()?await e(i):void 0}catch(a){if(i)i.close(),o&&this.dbPromise===o&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===o){const c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(a instanceof Error&&a.message===ne||!t()||n++>rs)throw a}}}async initializeServiceWorkerMessaging(){return yn()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=He._getInstance(Qa()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Ja(),!this.activeServiceWorker)return;this.sender=new Ka(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Xa()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await ns(e,ze,"1",pt),await os(e,ze,pt)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===ne}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(o=>ar(o,e,(a,s)=>({changed:ut(s,t),request:a.put({[Le]:e,value:t})})));return this.localCache[e]=t,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){const i=await this._withPendingWrite(async()=>{const o=await this._withRetries(a=>ar(a,e,(s,c)=>{const d=c?.value??null;return n(d)?{changed:ut(c,t),request:s.put({[Le]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=o.skipped?o.existingValue:t,o});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(n=>is(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===ne&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const n=await this._withRetries(i=>ar(i,e,(o,a)=>({changed:a!==void 0,request:o.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(o=>{const a=Ve(o,!1).getAll();return new Se(a).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const n=[],i=new Set;if(t.length!==0)for(const{fbase_key:o,value:a}of t)i.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(a)&&(this.notifyListeners(o,a),n.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!i.has(o)&&(this.notifyListeners(o,null),n.push(o));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&he(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const i of Array.from(n))i(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(lt);return e.onmessage=t=>{const n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(lt);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},es)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}Sn.type="LOCAL";const ss=Sn;new ye(3e4,6e4);function _n(r,e){return e?M(e):(p(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}class Mr extends gn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return te(e,this._buildIdpRequest())}_linkToIdToken(e,t){return te(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return te(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function cs(r){return Ba(r.auth,new Mr(r),r.bypassAuthState)}function ds(r){const{auth:e,user:t}=r;return p(t,e,"internal-error"),qa(t,new Mr(r),r.bypassAuthState)}async function ls(r){const{auth:e,user:t}=r;return p(t,e,"internal-error"),La(t,new Mr(r),r.bypassAuthState)}class En{constructor(e,t,n,i,o=!1){this.auth=e,this.resolver=n,this.user=i,this.bypassAuthState=o,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:t,sessionId:n,postBody:i,tenantId:o,error:a,type:s}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:t,sessionId:n,tenantId:o||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let d;try{d=await this.getIdpTask(s)(c)}catch(l){this.reject(l);return}this.resolve(d)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return cs;case"linkViaPopup":case"linkViaRedirect":return ls;case"reauthViaPopup":case"reauthViaRedirect":return ds;default:z(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}const ps=new ye(2e3,1e4);async function us(r,e,t){if(_(r.app))return Promise.reject(y(r,"operation-not-supported-in-this-environment"));const n=Fe(r);oa(r,e,Rr);const i=_n(n,t);return new F(n,"signInViaPopup",e,i).executeNotNull()}class F extends En{constructor(e,t,n,i,o){super(e,t,i,o),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,F.currentPopupAction&&F.currentPopupAction.cancel(),F.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return p(e,this.auth,"internal-error"),e}async onExecution(){K(this.filter.length===1,"Popup operations only handle one event");const e=Or();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(y(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(y(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,F.currentPopupAction===this&&(F.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(y(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,ps.get())}};e()}}F.currentPopupAction=null;const hs="pendingRedirect",Pe=new Map;class fs extends En{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Pe.get(this.auth._key());if(!e){try{const n=await gs(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}Pe.set(this.auth._key(),e)}return this.bypassAuthState||Pe.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function gs(r,e){const t=xs(e),n=bs(r);if(!await n._isAvailable())return!1;const i=await n._get(t)==="true";return await n._remove(t),i}function ms(r,e){Pe.set(r._key(),e)}function bs(r){return M(r._redirectPersistence)}function xs(r){return $e(hs,r.config.apiKey,r.name)}async function vs(r,e,t=!1){if(_(r.app))return Promise.reject(W(r));const n=Fe(r),i=_n(n,e),a=await new fs(n,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}const ws=600*1e3;class ys{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ks(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Tn(e)){const n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(y(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ws&&this.cachedEventUids.clear(),this.cachedEventUids.has(ht(e))}saveEventToCache(e){this.cachedEventUids.add(ht(e)),this.lastProcessedEventTime=Date.now()}}function ht(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Tn({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function ks(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Tn(r);default:return!1}}async function Is(r,e={}){return le(r,"GET","/v1/projects",e)}const Ss=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,_s=/^https?/;async function Es(r){if(r.config.emulator)return;const{authorizedDomains:e}=await Is(r);for(const t of e)try{if(Ts(t))return}catch{}z(r,"unauthorized-domain")}function Ts(r){const e=xr(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){const a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!_s.test(t))return!1;if(Ss.test(r))return n===r;const i=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(n)}const As=new ye(3e4,6e4);function ft(){const r=T().___jsl;if(r?.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function Cs(r){return new Promise((e,t)=>{function n(){ft(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ft(),t(y(r,"network-request-failed"))},timeout:As.get()})}if(T().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(T().gapi?.load)n();else{const i=Ra("iframefcb");return T()[i]=()=>{gapi.load?n():t(y(r,"network-request-failed"))},$a(`${Pa()}?onload=${i}`).catch(o=>t(o))}}).catch(e=>{throw Re=null,e})}let Re=null;function $s(r){return Re=Re||Cs(r),Re}const Ps=new ye(5e3,15e3),Rs="__/auth/iframe",Os="emulator/auth/iframe",Ms={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Us=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Ds(r){const e=r.config;p(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Er(e,Os):`https://${r.config.authDomain}/${Rs}`,n={apiKey:e.apiKey,appName:r.name,v:we},i=Us.get(r.config.apiHost);i&&(n.eid=i);const o=r._getFrameworks();return o.length&&(n.fw=o.join(",")),`${t}?${ve(n).slice(1)}`}async function Ns(r){const e=await $s(r),t=T().gapi;return p(t,r,"internal-error"),e.open({where:document.body,url:Ds(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ms,dontclear:!0},n=>new Promise(async(i,o)=>{await n.restyle({setHideOnLeave:!1});const a=y(r,"network-request-failed"),s=T().setTimeout(()=>{o(a)},Ps.get());function c(){T().clearTimeout(s),i(n)}n.ping(c).then(c,()=>{o(a)})}))}const zs={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Ls=500,qs=600,Bs="_blank",js="http://localhost";class gt{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Fs(r,e,t,n=Ls,i=qs){const o=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString();let s="";const c={...zs,width:n.toString(),height:i.toString(),top:o,left:a},d=v().toLowerCase();t&&(s=sn(d)?Bs:t),on(d)&&(e=e||js,c.scrollbars="yes");const l=Object.entries(c).reduce((m,[b,u])=>`${m}${b}=${u},`,"");if(ka(d)&&s!=="_self")return Hs(e||"",s),new gt(null);const h=window.open(e||"",s,l);p(h,r,"popup-blocked");try{h.focus()}catch{}return new gt(h)}function Hs(r,e){const t=document.createElement("a");t.href=r,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}const Vs="__/auth/handler",Ws="emulator/auth/handler",Gs=encodeURIComponent("fac");async function mt(r,e,t,n,i,o){p(r.config.authDomain,r,"auth-domain-config-required"),p(r.config.apiKey,r,"invalid-api-key");const a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:we,eventId:i};if(e instanceof Rr){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",zi(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[l,h]of Object.entries({}))a[l]=h}if(e instanceof ke){const l=e.getScopes().filter(h=>h!=="");l.length>0&&(a.scopes=l.join(","))}r.tenantId&&(a.tid=r.tenantId);const s=a;for(const l of Object.keys(s))s[l]===void 0&&delete s[l];const c=await r._getAppCheckToken(),d=c?`#${Gs}=${encodeURIComponent(c)}`:"";return`${Ks(r)}?${ve(s).slice(1)}${d}`}function Ks({config:r}){return r.emulator?Er(r,Ws):`https://${r.authDomain}/${Vs}`}const sr="webStorageSupport";class Ys{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wn,this._completeRedirectFn=vs,this._overrideRedirectResult=ms}async _openPopup(e,t,n,i){K(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const o=await mt(e,t,n,xr(),i);return Fs(e,o,Or())}async _openRedirect(e,t,n,i){await this._originValidation(e);const o=await mt(e,t,n,xr(),i);return Ya(o),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:o}=this.eventManagers[t];return i?Promise.resolve(i):(K(o,"If manager is not set, promise should be"),o)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await Ns(e),n=new ys(e);return t.register("authEvent",i=>(p(i?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(sr,{type:sr},i=>{const o=i?.[0]?.[sr];o!==void 0&&t(!!o),z(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Es(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return un()||an()||$r()}}const Js=Ys;var bt="@firebase/auth",xt="1.13.13";class Xs{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){p(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}function Qs(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Zs(r){N(new A("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:a,authDomain:s}=n.options;p(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});const c={apiKey:a,authDomain:s,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:hn(r)},d=new Aa(n,i,o,c);return Ma(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),N(new A("auth-internal",e=>{const t=Fe(e.getProvider("auth").getImmediate());return(n=>new Xs(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),E(bt,xt,Qs(r)),E(bt,xt,"esm2020")}function ec(){return document.getElementsByTagName("head")?.[0]??document}function rc(r){return new Promise((e,t)=>{const n=document.createElement("script");try{ra(n,r)}catch(i){t(i);return}n.onload=e,n.onerror=i=>{const o=y("internal-error");o.customData=i,t(o)},n.type="text/javascript",n.charset="UTF-8",ec().appendChild(n)})}const tc=300,nc=Lt("authIdTokenMaxAge")||tc;let vt=null;const ic=r=>async e=>{const t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>nc)return;const i=t?.token;vt!==i&&(vt=i,await fetch(r,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function oc(r=jo()){const e=je(r,"auth");if(e.isInitialized())return e.getImmediate();const t=Oa(r,{popupRedirectResolver:Js,persistence:[ss,Wa,wn]}),n=Lt("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){const o=new URL(n,location.origin);if(location.origin===o.origin){const a=ic(o.toString());Fa(t,a,()=>a(t.currentUser)),ja(t,s=>a(s))}}const i=Ai("auth");return i&&Ua(t,`http://${i}`),t}Ca({loadJS:rc,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Zs("Browser");const An="@firebase/installations",Ur="0.6.25";const Cn=1e4,$n=`w:${Ur}`,Pn="FIS_v2",ac="https://firebaseinstallations.googleapis.com/v1",sc=3600*1e3,cc="installations",dc="Installations";const lc={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},J=new Z(cc,dc,lc);function Rn(r){return r instanceof $&&r.code.includes("request-failed")}function On({projectId:r}){return`${ac}/projects/${r}/installations`}function Mn(r){return{token:r.token,requestStatus:2,expiresIn:uc(r.expiresIn),creationTime:Date.now()}}async function Un(r,e){const n=(await e.json()).error;return J.create("request-failed",{requestName:r,serverCode:n.code,serverMessage:n.message,serverStatus:n.status})}function Dn({apiKey:r}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":r})}function pc(r,{refreshToken:e}){const t=Dn(r);return t.append("Authorization",hc(e)),t}async function Nn(r){const e=await r();return e.status>=500&&e.status<600?r():e}function uc(r){return Number(r.replace("s","000"))}function hc(r){return`${Pn} ${r}`}async function fc({appConfig:r,heartbeatServiceProvider:e},{fid:t}){const n=On(r),i=Dn(r),o=e.getImmediate({optional:!0});if(o){const d=await o.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const a={fid:t,authVersion:Pn,appId:r.appId,sdkVersion:$n},s={method:"POST",headers:i,body:JSON.stringify(a)},c=await Nn(()=>fetch(n,s));if(c.ok){const d=await c.json();return{fid:d.fid||t,registrationStatus:2,refreshToken:d.refreshToken,authToken:Mn(d.authToken)}}else throw await Un("Create Installation",c)}function zn(r){return new Promise(e=>{setTimeout(e,r)})}function gc(r){return btoa(String.fromCharCode(...r)).replace(/\+/g,"-").replace(/\//g,"_")}const mc=/^[cdef][\w-]{21}$/,wr="";function bc(){try{const r=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(r),r[0]=112+r[0]%16;const t=xc(r);return mc.test(t)?t:wr}catch{return wr}}function xc(r){return gc(r).substr(0,22)}function pe(r){return`${r.appName}!${r.appId}`}const se=new Map;function Ln(r,e){const t=pe(r);qn(t,e),yc(t,e)}function vc(r,e){Bn();const t=pe(r);let n=se.get(t);n||(n=new Set,se.set(t,n)),n.add(e)}function wc(r,e){const t=pe(r),n=se.get(t);n&&(n.delete(e),n.size===0&&se.delete(t),jn())}function qn(r,e){const t=se.get(r);if(t)for(const n of t)n(e)}function yc(r,e){const t=Bn();t&&t.postMessage({key:r,fid:e}),jn()}let V=null;function Bn(){return!V&&"BroadcastChannel"in self&&(V=new BroadcastChannel("[Firebase] FID Change"),V.onmessage=r=>{qn(r.data.key,r.data.fid)}),V}function jn(){se.size===0&&V&&(V.close(),V=null)}const kc="firebase-installations-database",Ic=1,X="firebase-installations-store";let cr=null;function Dr(){return cr||(cr=Be(kc,Ic,{upgrade:(r,e)=>{e===0&&r.createObjectStore(X)}})),cr}async function qe(r,e){const t=pe(r),i=(await Dr()).transaction(X,"readwrite"),o=i.objectStore(X),a=await o.get(t);return await o.put(e,t),await i.done,(!a||a.fid!==e.fid)&&Ln(r,e.fid),e}async function Fn(r){const e=pe(r),n=(await Dr()).transaction(X,"readwrite");await n.objectStore(X).delete(e),await n.done}async function We(r,e){const t=pe(r),i=(await Dr()).transaction(X,"readwrite"),o=i.objectStore(X),a=await o.get(t),s=e(a);return s===void 0?await o.delete(t):await o.put(s,t),await i.done,s&&(!a||a.fid!==s.fid)&&Ln(r,s.fid),s}async function Nr(r){let e;const t=await We(r.appConfig,n=>{const i=Sc(n),o=_c(r,i);return e=o.registrationPromise,o.installationEntry});return t.fid===wr?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function Sc(r){const e=r||{fid:bc(),registrationStatus:0};return Hn(e)}function _c(r,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(J.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},n=Ec(r,t);return{installationEntry:t,registrationPromise:n}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:Tc(r)}:{installationEntry:e}}async function Ec(r,e){try{const t=await fc(r,e);return qe(r.appConfig,t)}catch(t){throw Rn(t)&&t.customData.serverCode===409?await Fn(r.appConfig):await qe(r.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function Tc(r){let e=await wt(r.appConfig);for(;e.registrationStatus===1;)await zn(100),e=await wt(r.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:n}=await Nr(r);return n||t}return e}function wt(r){return We(r,e=>{if(!e)throw J.create("installation-not-found");return Hn(e)})}function Hn(r){return Ac(r)?{fid:r.fid,registrationStatus:0}:r}function Ac(r){return r.registrationStatus===1&&r.registrationTime+Cn<Date.now()}async function Cc({appConfig:r,heartbeatServiceProvider:e},t){const n=$c(r,t),i=pc(r,t),o=e.getImmediate({optional:!0});if(o){const d=await o.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const a={installation:{sdkVersion:$n,appId:r.appId}},s={method:"POST",headers:i,body:JSON.stringify(a)},c=await Nn(()=>fetch(n,s));if(c.ok){const d=await c.json();return Mn(d)}else throw await Un("Generate Auth Token",c)}function $c(r,{fid:e}){return`${On(r)}/${e}/authTokens:generate`}async function zr(r,e=!1){let t;const n=await We(r.appConfig,o=>{if(!Vn(o))throw J.create("not-registered");const a=o.authToken;if(!e&&Oc(a))return o;if(a.requestStatus===1)return t=Pc(r,e),o;{if(!navigator.onLine)throw J.create("app-offline");const s=Uc(o);return t=Rc(r,s),s}});return t?await t:n.authToken}async function Pc(r,e){let t=await yt(r.appConfig);for(;t.authToken.requestStatus===1;)await zn(100),t=await yt(r.appConfig);const n=t.authToken;return n.requestStatus===0?zr(r,e):n}function yt(r){return We(r,e=>{if(!Vn(e))throw J.create("not-registered");const t=e.authToken;return Dc(t)?{...e,authToken:{requestStatus:0}}:e})}async function Rc(r,e){try{const t=await Cc(r,e),n={...e,authToken:t};return await qe(r.appConfig,n),t}catch(t){if(Rn(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await Fn(r.appConfig);else{const n={...e,authToken:{requestStatus:0}};await qe(r.appConfig,n)}throw t}}function Vn(r){return r!==void 0&&r.registrationStatus===2}function Oc(r){return r.requestStatus===2&&!Mc(r)}function Mc(r){const e=Date.now();return e<r.creationTime||r.creationTime+r.expiresIn<e+sc}function Uc(r){const e={requestStatus:1,requestTime:Date.now()};return{...r,authToken:e}}function Dc(r){return r.requestStatus===1&&r.requestTime+Cn<Date.now()}async function Nc(r){const e=r,{installationEntry:t,registrationPromise:n}=await Nr(e);return n?n.catch(console.error):zr(e).catch(console.error),t.fid}async function zc(r,e=!1){const t=r;return await Lc(t),(await zr(t,e)).token}async function Lc(r){const{registrationPromise:e}=await Nr(r);e&&await e}function qc(r,e){const{appConfig:t}=r;return vc(t,e),()=>{wc(t,e)}}function Bc(r){if(!r||!r.options)throw dr("App Configuration");if(!r.name)throw dr("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!r.options[t])throw dr(t);return{appName:r.name,projectId:r.options.projectId,apiKey:r.options.apiKey,appId:r.options.appId}}function dr(r){return J.create("missing-app-config-values",{valueName:r})}const Wn="installations",jc="installations-internal",Fc=r=>{const e=r.getProvider("app").getImmediate(),t=Bc(e),n=je(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:n,_delete:()=>Promise.resolve()}},Hc=r=>{const e=r.getProvider("app").getImmediate(),t=je(e,Wn).getImmediate();return{getId:()=>Nc(t),getToken:i=>zc(t,i)}};function Vc(){N(new A(Wn,Fc,"PUBLIC")),N(new A(jc,Hc,"PRIVATE"))}Vc();E(An,Ur);E(An,Ur,"esm2020");const Wc="/firebase-messaging-sw.js",Gc="/firebase-cloud-messaging-push-scope",Gn="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",Kc="https://fcmregistrations.googleapis.com/v1",Kn="google.c.a.c_id",Yc="google.c.a.c_l",Jc="google.c.a.ts",Xc="google.c.a.e",kt=1e4;var It;(function(r){r[r.DATA_MESSAGE=1]="DATA_MESSAGE",r[r.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(It||(It={}));var ce;(function(r){r.PUSH_RECEIVED="push-received",r.NOTIFICATION_CLICKED="notification-clicked",r.FID_REGISTERED="fid-registered"})(ce||(ce={}));function I(r){const e=new Uint8Array(r);return btoa(String.fromCharCode(...e)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function Yn(r){const e="=".repeat((4-r.length%4)%4),t=(r+e).replace(/\-/g,"+").replace(/_/g,"/"),n=atob(t),i=new Uint8Array(n.length);for(let o=0;o<n.length;++o)i[o]=n.charCodeAt(o);return i}const lr="fcm_token_details_db",Qc=5,St="fcm_token_object_Store";async function Zc(r){if("databases"in indexedDB&&!(await indexedDB.databases()).map(o=>o.name).includes(lr))return null;let e=null;return(await Be(lr,Qc,{upgrade:async(n,i,o,a)=>{if(i<2||!n.objectStoreNames.contains(St))return;const s=a.objectStore(St),c=await s.index("fcmSenderId").get(r);if(await s.clear(),!!c){if(i===2){const d=c;if(!d.auth||!d.p256dh||!d.endpoint)return;e={token:d.fcmToken,createTime:d.createTime??Date.now(),subscriptionOptions:{auth:d.auth,p256dh:d.p256dh,endpoint:d.endpoint,swScope:d.swScope,vapidKey:typeof d.vapidKey=="string"?d.vapidKey:I(d.vapidKey)}}}else if(i===3){const d=c;e={token:d.fcmToken,createTime:d.createTime,subscriptionOptions:{auth:I(d.auth),p256dh:I(d.p256dh),endpoint:d.endpoint,swScope:d.swScope,vapidKey:I(d.vapidKey)}}}else if(i===4){const d=c;e={token:d.fcmToken,createTime:d.createTime,subscriptionOptions:{auth:I(d.auth),p256dh:I(d.p256dh),endpoint:d.endpoint,swScope:d.swScope,vapidKey:I(d.vapidKey)}}}}}})).close(),await Ae(lr),await Ae("fcm_vapid_details_db"),await Ae("undefined"),ed(e)?e:null}function ed(r){if(!r||!r.subscriptionOptions)return!1;const{subscriptionOptions:e}=r;return typeof r.createTime=="number"&&r.createTime>0&&typeof r.token=="string"&&r.token.length>0&&typeof e.auth=="string"&&e.auth.length>0&&typeof e.p256dh=="string"&&e.p256dh.length>0&&typeof e.endpoint=="string"&&e.endpoint.length>0&&typeof e.swScope=="string"&&e.swScope.length>0&&typeof e.vapidKey=="string"&&e.vapidKey.length>0}const rd={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","fid-registration-failed":"A problem occurred while creating an FCM registration via FID: {$errorInfo}","fid-unregister-failed":"A problem occurred while unregistering the FCM registration via FID: {$errorInfo}","fid-registration-idb-schema-unavailable":"Unable to read or persist FID registration metadata because the messaging IndexedDB schema is unavailable (for example, the database could not be upgraded to the latest version).","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used.","invalid-on-registered-handler":"No onRegistered callback handler was provided or registered. Implement onRegistered() before register()."},g=new Z("messaging","Messaging",rd);const _t="firebase-messaging-database",Et=2,Q="firebase-messaging-store",D="firebase-messaging-fid-registration-store",td={openDB:Be,deleteDB:Ae};let Tt=td,ge=null;function nd(r,e,t){switch(e){case 0:if(r.createObjectStore(Q),t===1)break;case 1:t===2&&r.createObjectStore(D)}}function At(r){return{upgrade:(e,t)=>{nd(e,t,r)},blocked:()=>{},blocking:(e,t,n)=>{ge=null,n.target?.close()},terminated:()=>{ge=null}}}function Ge(){return ge||(ge=Tt.openDB(_t,Et,At(2)).catch(()=>Tt.openDB(_t,Et-1,At(1)))),ge}function Jn(r,e){return r.objectStoreNames.contains(e)}function Xn(r){if(!Jn(r,D))throw g.create("fid-registration-idb-schema-unavailable")}async function id(r){const e=Ke(r),n=await(await Ge()).transaction(Q).objectStore(Q).get(e);if(n)return n;{const i=await Zc(r.appConfig.senderId);if(i)return await Lr(r,i),i}}async function Lr(r,e){const t=Ke(r),n=await Ge(),i=[Q],o=Jn(n,D);o&&i.push(D);const a=n.transaction(i,"readwrite");return await a.objectStore(Q).put(e,t),o&&await a.objectStore(D).delete(t),await a.done,e}async function Qn(r){const e=Ke(r),t=await Ge();return Xn(t),await t.transaction(D).objectStore(D).get(e)}async function od(r,e){const t=Ke(r),n=await Ge();Xn(n);const i=n.transaction([Q,D],"readwrite");return await i.objectStore(D).put(e,t),await i.objectStore(Q).delete(t),await i.done,e}function Ke({appConfig:r}){return r.appId}const Ct="@firebase/messaging",yr="0.13.4";const ad=3,sd=1e3;async function cd(r,e){const t=await Je(r),n=qr(e,r.appConfig.appName,!1),i={method:"POST",headers:t,body:JSON.stringify(n)};let o;try{o=await(await fetch(Ye(r.appConfig),i)).json()}catch(a){throw g.create("token-subscribe-failed",{errorInfo:a?.toString()})}if(o.error){const a=o.error.message;throw g.create("token-subscribe-failed",{errorInfo:a})}if(!o.token)throw g.create("token-subscribe-no-token");return o.token}async function dd(r,e){const t=await Je(r),n=qr(e,r.appConfig.appName,!0),i={method:"POST",headers:t,body:JSON.stringify(n)};let o;try{o=await fd(()=>fetch(Ye(r.appConfig),i),ad,sd)}catch(c){throw g.create("fid-registration-failed",{errorInfo:c?.toString()})}if(o.ok)return{responseFid:await ld(o)};let a;try{a=await o.json()}catch{throw g.create("fid-registration-failed",{errorInfo:o.statusText})}const s=a.error?.message??o.statusText;throw g.create("fid-registration-failed",{errorInfo:s})}async function ld(r){const e=await r.text();if(!e.trim())throw g.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is empty"});let t;try{t=JSON.parse(e)}catch{throw g.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is not valid JSON"})}const n=t.name;if(typeof n!="string"||n.length===0)throw g.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response did not include a non-empty name"});return pd(n)}const $t="/registrations/";function pd(r){const e=r.indexOf($t);if(e!==-1){const t=r.slice(e+$t.length);if(t.length>0)return t}throw g.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response name is not a valid registration resource name"})}async function ud(r,e){const t=await Je(r),n=qr(e.subscriptionOptions,r.appConfig.appName,!1),i={method:"PATCH",headers:t,body:JSON.stringify(n)};let o;try{o=await(await fetch(`${Ye(r.appConfig)}/${e.token}`,i)).json()}catch(a){throw g.create("token-update-failed",{errorInfo:a?.toString()})}if(o.error){const a=o.error.message;throw g.create("token-update-failed",{errorInfo:a})}if(!o.token)throw g.create("token-update-no-token");return o.token}async function hd(r,e){const n={method:"DELETE",headers:await Je(r)};try{const o=await(await fetch(`${Ye(r.appConfig)}/${e}`,n)).json();if(o.error){const a=o.error.message;throw g.create("token-unsubscribe-failed",{errorInfo:a})}}catch(i){throw g.create("token-unsubscribe-failed",{errorInfo:i?.toString()})}}async function fd(r,e,t){let n;for(let i=0;i<e;i++)try{return await r()}catch(o){if(n=o,i<e-1){const a=t*Math.pow(2,i);await new Promise(s=>setTimeout(s,a))}}throw n}function Ye({projectId:r}){return`${Kc}/projects/${r}/registrations`}async function Je({appConfig:r,installations:e}){const t=await e.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":r.apiKey,"x-goog-firebase-installations-auth":`FIS ${t}`})}function gd(r,e){try{if(/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(r))return new URL(r).host}catch{}try{if(typeof self<"u"&&self.location?.href)return new URL(r,self.location.origin).host}catch{}return typeof self<"u"&&self.location?.host?self.location.host:e}function qr({p256dh:r,auth:e,endpoint:t,vapidKey:n,swScope:i},o,a){const s={web:{origin:gd(i,o),endpoint:t,auth:e,p256dh:r}};return a&&(s.fcm_sdk_version=yr),n!==Gn&&(s.web.applicationPubKey=n),s}const md=10080*60*1e3;async function bd(r){const e=await vd(r.swRegistration,r.vapidKey),t={vapidKey:r.vapidKey,swScope:r.swRegistration.scope,endpoint:e.endpoint,auth:I(e.getKey("auth")),p256dh:I(e.getKey("p256dh"))},n=await id(r.firebaseDependencies);if(n){if(wd(n.subscriptionOptions,t))return Date.now()>=n.createTime+md?xd(r,{token:n.token,createTime:Date.now(),subscriptionOptions:t}):n.token;try{await hd(r.firebaseDependencies,n.token)}catch(i){console.warn(i)}return Pt(r.firebaseDependencies,t)}else return Pt(r.firebaseDependencies,t)}async function xd(r,e){try{const t=await ud(r.firebaseDependencies,e),n={...e,token:t,createTime:Date.now()};return await Lr(r.firebaseDependencies,n),t}catch(t){throw t}}async function Pt(r,e){const n={token:await cd(r,e),createTime:Date.now(),subscriptionOptions:e};return await Lr(r,n),n.token}async function vd(r,e){const t=await r.pushManager.getSubscription();return t||r.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Yn(e)})}function wd(r,e){const t=e.vapidKey===r.vapidKey,n=e.endpoint===r.endpoint,i=e.auth===r.auth,o=e.p256dh===r.p256dh;return t&&n&&i&&o}function yd(r,e){const t=r.onRegisteredHandler;t&&(typeof t=="function"?t(e):t.next(e))}async function kd(r){try{r.swRegistration=await navigator.serviceWorker.register(Wc,{scope:Gc}),r.swRegistration.update().catch(()=>{}),await Id(r.swRegistration)}catch(e){throw g.create("failed-service-worker-registration",{browserErrorMessage:e?.message})}}async function Id(r){return new Promise((e,t)=>{const n=setTimeout(()=>t(new Error(`Service worker not registered after ${kt} ms`)),kt),i=r.installing||r.waiting;r.active?(clearTimeout(n),e()):i?i.onstatechange=o=>{o.target?.state==="activated"&&(i.onstatechange=null,clearTimeout(n),e())}:(clearTimeout(n),t(new Error("No incoming service worker found.")))})}async function Zn(r,e){if(!e&&!r.swRegistration&&await kd(r),!(!e&&r.swRegistration)){if(!(e instanceof ServiceWorkerRegistration))throw g.create("invalid-sw-registration");r.swRegistration=e}}async function ei(r,e){e?r.vapidKey=e:r.vapidKey||(r.vapidKey=Gn)}const Rt=3;async function Sd(r,e){const t=await _d(r.swRegistration,r.vapidKey),n={vapidKey:r.vapidKey,swScope:r.swRegistration.scope,endpoint:t.endpoint,auth:I(t.getKey("auth")),p256dh:I(t.getKey("p256dh"))},i=r.firebaseDependencies.installations;for(let o=0;o<Rt;o++){const{responseFid:a}=await dd(r.firebaseDependencies,n);if(a===e)return;o<Rt-1&&await i.getToken(!0)}throw g.create("fid-registration-failed",{errorInfo:"CreateRegistration response FID does not match Firebase Installation ID"})}async function _d(r,e){const t=await r.pushManager.getSubscription();return t||r.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Yn(e)})}const Ed=10080*60*1e3;async function ri(r,e){if(!navigator)throw g.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw g.create("permission-blocked");if(!r.onRegisteredHandler)throw g.create("invalid-on-registered-handler");await ei(r,e?.vapidKey),await Zn(r,e?.serviceWorkerRegistration);const t=r._registerNotifyChain.catch(()=>{});return r._registerNotifyChain=t.then(async()=>{const n=await r.firebaseDependencies.installations.getId(),i=await Qn(r.firebaseDependencies),o=Date.now();if((!i||i.fid!==n||o>=i.lastRegisterTime+Ed)&&(await Sd(r,n),await od(r.firebaseDependencies,{fid:n,lastRegisterTime:o,vapidKey:r.vapidKey})),!r.onRegisteredHandler)throw g.create("invalid-on-registered-handler");yd(r,n)}),r._registerNotifyChain}function Td(r,e){return qc(e,()=>{(async()=>!r.onRegisteredHandler||!await Qn(r.firebaseDependencies)||await ri(r).catch(()=>{}))()})}function Ot(r){const e={from:r.from,collapseKey:r.collapse_key,messageId:r.fcmMessageId};return Ad(e,r),Cd(e,r),$d(e,r),e}function Ad(r,e){if(!e.notification)return;r.notification={};const t=e.notification.title;t&&(r.notification.title=t);const n=e.notification.body;n&&(r.notification.body=n);const i=e.notification.image;i&&(r.notification.image=i);const o=e.notification.icon;o&&(r.notification.icon=o)}function Cd(r,e){e.data&&(r.data=e.data)}function $d(r,e){if(!e.fcmOptions&&!e.notification?.click_action)return;r.fcmOptions={};const t=e.fcmOptions?.link??e.notification?.click_action;t&&(r.fcmOptions.link=t);const n=e.fcmOptions?.analytics_label;n&&(r.fcmOptions.analyticsLabel=n)}function Pd(r){return typeof r=="object"&&!!r&&Kn in r}function Rd(r){if(!r||!r.options)throw pr("App Configuration Object");if(!r.name)throw pr("App Name");const e=["projectId","apiKey","appId","messagingSenderId"],{options:t}=r;for(const n of e)if(!t[n])throw pr(n);return{appName:r.name,projectId:t.projectId,apiKey:t.apiKey,appId:t.appId,senderId:t.messagingSenderId}}function pr(r){return g.create("missing-app-config-values",{valueName:r})}class Od{constructor(e,t,n){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.onRegisteredHandler=null,this.onUnregisteredHandler=null,this._registerNotifyChain=Promise.resolve(),this._fidChangeUnsubscribe=null,this.logEvents=[],this.logQueue={state:"stopped"};const i=Rd(e);this.firebaseDependencies={app:e,appConfig:i,installations:t,analyticsProvider:n}}_delete(){return this._fidChangeUnsubscribe&&(this._fidChangeUnsubscribe(),this._fidChangeUnsubscribe=null),this.logQueue.state==="scheduled"&&clearTimeout(this.logQueue.timerId),this.logQueue={state:"stopped"},Promise.resolve()}}async function Md(r,e){if(!navigator)throw g.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw g.create("permission-blocked");return await ei(r,e?.vapidKey),await Zn(r,e?.serviceWorkerRegistration),bd(r)}async function Ud(r,e,t){const n=Dd(e);(await r.firebaseDependencies.analyticsProvider.get()).logEvent(n,{message_id:t[Kn],message_name:t[Yc],message_time:t[Jc],message_device_time:Math.floor(Date.now()/1e3)})}function Dd(r){switch(r){case ce.NOTIFICATION_CLICKED:return"notification_open";case ce.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}async function Nd(r,e){const t=e.data;if(!t.isFirebaseMessaging)return;if(r.onMessageHandler&&t.messageType===ce.PUSH_RECEIVED&&(typeof r.onMessageHandler=="function"?r.onMessageHandler(Ot(t)):r.onMessageHandler.next(Ot(t))),r.onRegisteredHandler&&t.messageType===ce.FID_REGISTERED){const i=t.fid;typeof r.onRegisteredHandler=="function"?r.onRegisteredHandler(i):r.onRegisteredHandler.next(i)}const n=t.data;Pd(n)&&n[Xc]==="1"&&await Ud(r,t.messageType,n)}const zd=r=>{const e=new Od(r.getProvider("app").getImmediate(),r.getProvider("installations-internal").getImmediate(),r.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",t=>Nd(e,t)),e._fidChangeUnsubscribe=Td(e,r.getProvider("installations").getImmediate()),e},Ld=r=>{const e=r.getProvider("messaging").getImmediate();return{getToken:n=>Md(e,n),register:n=>ri(e,n)}};function qd(){N(new A("messaging",zd,"PUBLIC")),N(new A("messaging-internal",Ld,"PRIVATE")),E(Ct,yr),E(Ct,yr,"esm2020")}async function Bd(){try{await Bt()}catch{return!1}return typeof window<"u"&&qt()&&Ui()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}qd();const jd={apiKey:"AIzaSyACSY4YagZV-f8GD9rlNAaqwKsZmsOPcas",authDomain:"urban-app-25aa7.firebaseapp.com",projectId:"urban-app-25aa7",storageBucket:"urban-app-25aa7.firebasestorage.app",messagingSenderId:"242109162427",appId:"1:242109162427:web:8a0081c25734ede0939a9e",measurementId:"G-YE48EC0M0T"},Fd=Vt(jd),Hd=oc(Fd),Vd=new P;async function Wd(){try{return(await us(Hd,Vd)).user.getIdToken()}catch(r){const e={"auth/unauthorized-domain":"This website domain is not authorized in Firebase Authentication.","auth/popup-blocked":"Google sign-in popup was blocked. Allow popups and try again.","auth/popup-closed-by-user":"Google sign-in was cancelled.","auth/cancelled-popup-request":"Another sign-in popup is already open.","auth/operation-not-supported-in-this-environment":"Google sign-in is not supported in this browser."};throw new Error(e[r?.code]||r?.message||"Google sign-in failed.")}}async function Gd(){throw await Bd()?await Notification.requestPermission()!=="granted"?new Error("Notification permission is required."):(await navigator.serviceWorker.register("/firebase-messaging-sw.js"),new Error("Firebase VAPID key is not configured.")):new Error("Push notifications are not supported in this browser.")}window.urbanSignInWithGoogle=Wd;window.urbanEnablePushNotifications=Gd;window.urbanGoogleMapsApiKey="AIzaSyBFeQFnfbOqnQ1Hd_Ifxif3grvMt16Wg3o";window.urbanBackend="spring";function Kd(r){const e=new DOMParser().parseFromString(r,"text/html"),t=[...e.querySelectorAll("style")].map(i=>i.textContent).join(`
`),n=[...e.querySelectorAll("script")].map(i=>i.textContent).filter(Boolean);return e.querySelectorAll("style,script").forEach(i=>i.remove()),{styles:t,body:e.body.innerHTML,scripts:n}}function Yd(){const r=_e.useMemo(()=>Kd(si),[]);return _e.useEffect(()=>{for(const e of r.scripts)new Function(e)();return()=>window.__urbanCleanup?.()},[r]),_e.useEffect(()=>{if(!window.urbanGoogleMapsApiKey||document.getElementById("urban-google-maps"))return;const e=document.createElement("script");e.id="urban-google-maps",e.async=!0,e.defer=!0,e.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(window.urbanGoogleMapsApiKey)}&libraries=places&callback=urbanGoogleMapsReady`,window.urbanGoogleMapsReady=()=>window.dispatchEvent(new Event("urban-google-maps-ready")),document.head.appendChild(e)},[]),_e.useEffect(()=>{const e=document.createElement("style");e.textContent=`
      .demo-credentials{margin-top:4px;border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px}
      .demo-credentials h3{font-size:.9rem}
      .demo-credentials-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
      .demo-account{min-height:58px;text-align:left;padding:8px 10px;display:grid;gap:2px;line-height:1.25}
      .demo-account strong{font-size:.82rem}
      .demo-account small{color:var(--muted);font-size:.68rem;overflow-wrap:anywhere}
      @media(max-width:640px){.demo-credentials-grid{grid-template-columns:1fr}}
    `,document.head.appendChild(e);const t=(o,a)=>{[...document.querySelectorAll(".seg button")].find(c=>c.textContent.trim()==="Login")?.click(),window.setTimeout(()=>{const c=document.getElementById("lg-email"),d=document.getElementById("lg-pw");c&&(c.value=o),d&&(d.value=a),c?.dispatchEvent(new Event("input",{bubbles:!0})),d?.dispatchEvent(new Event("input",{bubbles:!0})),window.setTimeout(()=>{document.getElementById("authform")?.requestSubmit()},30)},20)},n=()=>{const o=document.querySelector(".modal .body");if(!o||o.querySelector(".demo-credentials"))return;const a=document.createElement("div");a.className="demo-credentials",a.innerHTML=`
        <h3>Demo accounts</h3>
        <div class="demo-credentials-grid">
          ${DEMO_ACCOUNTS.map(([s,c,d])=>`
            <button type="button" class="demo-account" data-email="${c}" data-password="${d}">
              <strong>${s}</strong>
              <small>${c}</small>
            </button>
          `).join("")}
        </div>
      `,a.querySelectorAll(".demo-account").forEach(s=>{s.title=`Fill ${s.querySelector("strong").textContent} credentials`,s.addEventListener("click",()=>t(s.dataset.email,s.dataset.password))}),o.appendChild(a)};n();const i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0}),()=>{i.disconnect(),e.remove()}},[]),ee.jsxs(ee.Fragment,{children:[ee.jsx("style",{dangerouslySetInnerHTML:{__html:[r.styles,ci,di,li,pi,ui,hi,fi,gi].join(`
`)}}),ee.jsx("a",{className:"skip-link",href:"#main-content",children:"Skip to content"}),ee.jsx("div",{className:"legacy-app",dangerouslySetInnerHTML:{__html:r.body}})]})}ai.createRoot(document.getElementById("root")).render(ee.jsx(Yd,{}));
