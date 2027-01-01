
'use strict';
const ME={lat:14.91,lng:78.01,label:'Tadipatri'}, RADIUS=5, COMM=10;
const W={av:.40,di:.25,pr:.20,re:.15};
const STEPS=[['store_pending','Waiting for store'],['accepted','Store accepted'],['preparing','Preparing'],['ready_for_pickup','Ready for pickup'],['rider_assigned','Rider assigned'],['picked_up','Picked up'],['out_for_delivery','Out for delivery'],['delivered','Delivered']];
const hav=(a,b,c,d)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*6371.0088*Math.asin(Math.sqrt(h))};
const rs=n=>'â‚¹'+Number(n).toLocaleString('en-IN');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S, UI={view:'shop',cat:'All',q:'',pick:{},drawer:false,modal:false,mode:'login',su:'customer',err:'',profileMenu:false,accountView:'',demoOtpSent:false,demoOtpPhone:''};
let CART={}, USER=null, stateSnapshot='', renderedSnapshot='';
let themeMode='system';
try{themeMode=localStorage.getItem('urban-theme')||'system'}catch{}
function applyTheme(mode=themeMode){
  themeMode=['system','light','dark'].includes(mode)?mode:'system';
  try{localStorage.setItem('urban-theme',themeMode)}catch{}
  if(themeMode==='system')document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme',themeMode);
}
applyTheme(themeMode);

/* ---- only the current tab's shopping cart is local; shared app data comes from Neon ---- */
const ses=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k));v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
async function authRequest(path,payload){
  const response=await fetch(path,{method:payload?'POST':'GET',credentials:'same-origin',headers:payload?{'Content-Type':'application/json'}:{},body:payload?JSON.stringify(payload):undefined});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'Account request failed.');
  return data;
}
async function mutate(action,payload){
  const result=await authRequest('/api/actions/'+action,payload);
  await refreshState(false);
  if(result.message)say(result.message);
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
  const guestCart={...CART};
  enter(user);
  await refreshState(false);
  if(user.role==='customer'&&Object.keys(guestCart).length){
    const merged={...CART};
    Object.entries(guestCart).forEach(([variantId,quantity])=>{merged[variantId]=Math.min(50,(merged[variantId]||0)+quantity)});
    await setCart(merged);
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
const say=m=>{const t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>t.hidden=true,3400)};
const val=id=>(document.getElementById(id)||{}).value||'';
const normalizePhone=value=>String(value||'').replace(/\\D/g,'');
const captureForm=id=>{const form=document.getElementById(id);return form?Array.from(form.elements).filter(x=>x.id).map(x=>[x.id,x.value]):[]};
const restoreForm=values=>values.forEach(([id,value])=>{const field=document.getElementById(id);if(field)field.value=value});

/* ---- actions ---- */
const A={
  cat:c=>{UI.cat=c;UI.view='shop'},
  view:v=>{UI.view=v},
  drawer:()=>{UI.drawer=!UI.drawer},
  closeall:()=>{UI.drawer=false;UI.modal=false},
  openlogin:()=>{UI.modal=true;UI.mode='login';UI.err=''},
  mode:m=>{UI.mode=m;UI.err=''},
  senddemo(){
    const phone=normalizePhone(val('su-phone'));
    if(!/^[6-9]\\d{9}$/.test(phone)){UI.err='Enter a valid 10-digit mobile number first.';return}
    UI.demoOtpSent=true;UI.demoOtpPhone=phone;UI.err='';
    say('Demo OTP 123456 sent. No SMS was sent.');
  },
  profilemenu:()=>{UI.profileMenu=!UI.profileMenu},
  profile:()=>{UI.profileMenu=false;UI.accountView='profile'},
  settings:()=>{UI.profileMenu=false;UI.accountView='settings'},
  closeaccount:()=>{UI.accountView=''},
  async signup(){
    const name=val('su-name').trim(),email=val('su-email').trim().toLowerCase(),pw=val('su-pw'),role=val('su-role');
    const rawPhone=val('su-phone').trim(),phone=role==='customer'?normalizePhone(rawPhone):'';
    if(!name||!/^\\S+@\\S+\\.\\S+$/.test(email)){UI.err='Enter your name and a valid email.';return}
    if(pw.length<8){UI.err='Password needs at least 8 characters.';return}
    if(role==='customer'&&rawPhone&&!/^[6-9]\\d{9}$/.test(phone)){UI.err='Enter a valid 10-digit Indian mobile number.';return}
    if(phone&&(!UI.demoOtpSent||UI.demoOtpPhone!==phone)){UI.err='Send the demo OTP to this mobile number first.';return}
    if(phone&&val('su-otp').trim()!=='123456'){UI.err='Enter the demo OTP shown above.';return}
    const shopName=role==='store'?val('su-shop').trim():'';
    if(role==='store'&&!shopName){UI.err='Enter your shop name.';return}
    const {user}=await authRequest('/api/auth/signup',{name,email,password:pw,role,shopName,phone,vehicle:val('su-veh').trim()});
    UI.demoOtpSent=false;UI.demoOtpPhone='';
    await signInUser(user);say('Account created.');
  },
  add:async v=>{await setCart({...CART,[v]:(CART[v]||0)+1})},
  qty:async(v,d)=>{await setCart({...CART,[v]:Math.max(0,(CART[v]||0)+Number(d))})},
  async login(){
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
    await refreshState(false);
  },
  place(){
    if(!USER){UI.drawer=false;UI.modal=true;UI.mode='login';UI.err='';return}
    const items=cartItems();
    if(!Object.keys(items).length){say('Your cart is empty.');return}
    return authRequest('/api/orders',{items}).then(async result=>{
      CART={};ses('cart',CART);UI.drawer=false;UI.view='orders';
      await refreshState(false);say('Order #'+result.id+' placed.');
    });
  },
  accept:id=>mutate('accept-order',{orderId:id}),
  reject:id=>mutate('reject-order',{orderId:id}),
  prep:id=>mutate('start-preparing',{orderId:id}),
  ready:id=>mutate('mark-ready',{orderId:id}),
  cancel:id=>mutate('cancel-order',{orderId:id}),
  assign:id=>{const riderEmail=val('rd-'+id);if(!riderEmail){say('Choose a rider first.');return}return mutate('assign-rider',{orderId:id,riderEmail})},
  pickup:id=>mutate('confirm-pickup',{orderId:id,code:val('otp-'+id)}),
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
function stepper(o){
  if(o.status==='cancelled')return \`<p><span class="pill bad">Cancelled</span> \${esc(o.hist.at(-1)[1])}</p>\`;
  const idx=STEPS.findIndex(x=>x[0]===o.status);
  return \`<ol class="steps">\${STEPS.map((x,i)=>\`<li class="\${o.status==='delivered'||i<idx?'done':i===idx?'now':''}">\${x[1]}</li>\`).join('')}</ol>\`;
}
const orderLines=o=>Object.entries(o.items).map(([v,q])=>\`\${q} Ã— \${esc(vname(v))}\`).join(', ');
const panelHead=(title,u)=>\`<header><div class="wrap bar"><span class="logo">URBAN</span><span class="pill">\${title}</span><span class="pill ok">Live sync Â· 4 sec</span><span class="sp"></span><span class="muted">\${esc(u.name)}</span><button data-a="logout">Log out</button></div></header>\`;

/* ---- customer storefront ---- */
function visibleProducts(){
  const q=UI.q.trim().toLowerCase();
  return S.products.filter(p=>(UI.cat==='All'||p.cat===UI.cat)&&(!q||(p.name+' '+p.brand).toLowerCase().includes(q))).map(p=>{
    const vs=p.v.map(x=>{const st=S.stores.filter(eligible).filter(s=>avail(s.id,x.id)>0);return st.length?{...x,price:Math.min(...st.map(s=>S.inv[s.id+'|'+x.id].price)),max:Math.max(...st.map(s=>avail(s.id,x.id)))}:null}).filter(Boolean);
    return vs.length?{p,vs}:null}).filter(Boolean);
}
function grid(){
  const list=visibleProducts();
  if(!list.length)return UI.q.trim()||UI.cat!=='All'
    ?'<p class="muted">Nothing matches. Try another category or search.</p>'
    :'<p class="muted">No stores are taking orders yet. Store partners must register, get admin approval, and add inventory before products appear.</p>';
  return list.map(({p,vs})=>{
    const v=vs.find(x=>x.id===UI.pick[p.id])||vs[0],n=CART[v.id]||0;
    return \`<article class="card"><div class="shot" role="img" aria-label="\${esc(p.name)}">\${art(p.id)}</div>
    <span class="price">\${rs(v.price)}</span><b>\${esc(p.name)}</b><span class="muted">\${esc(p.brand)} Â· \${esc(p.desc)}</span>
    \${vs.length>1?\`<select data-c="pick" data-x="\${p.id}" aria-label="Choose variant">\${vs.map(x=>\`<option value="\${x.id}" \${x.id===v.id?'selected':''}>\${esc(x.l)}</option>\`).join('')}</select>\`:\`<span class="muted">\${esc(v.l)}</span>\`}
    \${v.max<=3?'<span class="pill warn" style="align-self:start">Only a few left</span>':''}
    \${n?\`<div class="qty" style="align-self:stretch;justify-content:space-between"><button data-a="qty" data-x="\${v.id}" data-y="-1" aria-label="Fewer">âˆ’</button><span>\${n}</span><button data-a="qty" data-x="\${v.id}" data-y="1" aria-label="More">+</button></div>\`
        :\`<button class="pri" data-a="add" data-x="\${v.id}" aria-label="Add \${esc(p.name)} \${esc(v.l)}">ADD</button>\`}</article>\`}).join('');
}
function customerProfileMenu(u){
  return \`<div class="profile-area">
    <button class="profile-trigger" data-a="profilemenu" aria-label="Profile menu" aria-haspopup="menu" aria-expanded="\${UI.profileMenu}" title="Profile">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>
    </button>
    \${UI.profileMenu?\`<div class="profile-menu" role="menu">
      <div class="profile-summary"><b>\${esc(u.name)}</b><span class="muted">\${esc(u.email)}</span></div>
      <button role="menuitem" data-a="profile">Profile</button>
      <button role="menuitem" data-a="settings">Settings</button>
      <button role="menuitem" data-a="logout">Log out</button>
    </div>\`:''}
  </div>\`;
}
function shop(u){
  const n=Object.values(cartItems()).reduce((a,b)=>a+b,0);
  const cats=[["All",'shirt'],["Men's Fashion",'shirt'],['Groceries','rice']];
  return \`<header><div class="wrap bar"><span class="logo">URBAN</span><span class="pill ok">Live sync Â· 4 sec</span>
    <span class="muted" style="line-height:1.2"><b style="color:var(--fg)">Delivery in 15â€“25 min</b><br>ðŸ“ \${ME.label}</span>
    <div class="search"><input id="q" type="search" placeholder="Search for shirts, rice, oilâ€¦" value="\${esc(UI.q)}" aria-label="Search products"></div>
    <span class="sp"></span>
    \${u?\`<button data-a="view" data-x="orders">My orders</button>\${customerProfileMenu(u)}\`:\`<button class="pri" data-a="openlogin">Login</button>\`}
    <button data-a="drawer">ðŸ›’ Cart\${n?\` (\${n})\`:''}</button></div></header>
  <main class="wrap">
  \${UI.view==='orders'&&u?myOrders(u):\`
  <section class="hero"><div><h1>Everything from stores near you, delivered fast</h1><p class="muted">Fashion and groceries from local shops within 5 km of \${ME.label}.</p><button class="pri" data-a="cat" data-x="All">Order now</button></div>
    <div class="art" aria-hidden="true"><div>\${art('shirt')}</div><div>\${art('oil')}</div><div>\${art('rice')}</div></div></section>
  <h2 style="margin-top:22px">Shop by category</h2>
  <div class="cats">\${cats.map(([c,a])=>\`<button class="cat \${UI.cat===c?'sel':''}" data-a="cat" data-x="\${esc(c)}"><div class="tile">\${art(a)}</div>\${esc(c)}</button>\`).join('')}</div>
  <h2 style="margin-top:20px">\${UI.cat==='All'?'All products':esc(UI.cat)}</h2><div class="grid" id="grid">\${grid()}</div>\`}
  </main>\`;
}
function myOrders(u){
  const mine=S.orders.filter(o=>o.cust===u.email).sort((a,b)=>{
    return (b.createdAt ? new Date(b.createdAt).getTime() : b.id)-(a.createdAt ? new Date(a.createdAt).getTime() : a.id);
  });
  return \`<h2 style="margin-top:20px">My orders</h2><button class="link" data-a="view" data-x="shop">â† Continue shopping</button>
  \${mine.length?mine.map(o=>\`<div class="panel"><div class="row between"><h3>Order #\${o.id}</h3><span class="price">\${rs(o.total)}</span></div>
    \${o.createdAt?\`<p class="muted" style="margin:0 0 10px">Placed ${esc(new Date(o.createdAt).toLocaleString())}</p>\`:''}
    \${stepper(o)}<p class="muted">\${orderLines(o)} Â· Cash on Delivery</p>
    \${!['cancelled','delivered'].includes(o.status)?\`<p class="muted" style="margin-bottom:0">Delivery code â€” give it to the rider only when your order arrives</p><div class="otp">\${o.drop}</div>\`:''}
    \${['store_pending','accepted'].includes(o.status)?\`<button data-a="cancel" data-x="\${o.id}">Cancel order</button>\`:''}</div>\`).join(''):'<p class="muted">No orders yet.</p>'}\`;
}
function drawer(u){
  const items=cartItems(),keys=Object.keys(items),r=keys.length?rank(items):null;
  return \`<div class="scrim" data-a="closeall" style="place-items:stretch end;padding:0"></div><aside class="drawer" role="dialog" aria-label="Your cart"><div class="row between"><h2 style="margin:0">Your cart</h2><button data-a="drawer" aria-label="Close cart">âœ•</button></div>
  \${keys.length?keys.map(v=>\`<div class="row between"><span class="item"><span class="thumb">\${art(pidOf(v))}</span><span>\${esc(vname(v))}</span></span><span class="qty"><button data-a="qty" data-x="\${v}" data-y="-1" aria-label="Fewer">âˆ’</button><span>\${items[v]}</span><button data-a="qty" data-x="\${v}" data-y="1" aria-label="More">+</button></span></div>\`).join('')+
   (r.length?\`<hr style="width:100%;border:0;border-top:1px solid var(--line)"><div class="row between"><b>Total Â· Cash on Delivery</b><span class="price">\${rs(r[0].sub)}</span></div><span class="muted">Ready in about \${r[0].s.prep+Math.ceil(r[0].d*4)+5} min</span>
     <button class="pri" data-a="place">\${u?'Place order':'Login to place order'}</button>\`
    :\`<p class="err">No single nearby store has everything in your cart. Reduce quantities or order the items separately; orders can't be split across stores yet.</p>\`)
   :'<p class="muted">Your cart is empty.</p>'}</aside>\`;
}
function loginModal(){
  const su=UI.mode==='signup';
  const demoReady=UI.demoOtpSent&&UI.demoOtpPhone===normalizePhone(val('su-phone'));
  return \`<div class="scrim" data-a="closeall"><div class="modal" role="dialog" aria-label="Login">
   <div class="side"><span class="logo">URBAN</span><h2>Everything from stores near you, in minutes</h2><span class="muted">One login for customers, store partners and riders.</span></div>
   <form class="body" id="authform">
    <div class="seg"><button type="button" class="\${!su?'on':''}" data-a="mode" data-x="login">Login</button><button type="button" class="\${su?'on':''}" data-a="mode" data-x="signup">Create account</button></div>
    \${su?\`<label class="f">Your name<input id="su-name" autocomplete="name"></label>\`:''}
    <label class="f">Email<input id="\${su?'su-email':'lg-email'}" type="email" autocomplete="email"></label>
    <label class="f">Password<input id="\${su?'su-pw':'lg-pw'}" type="password" minlength="\${su?8:1}" autocomplete="\${su?'new-password':'current-password'}"></label>
    \${su?\`<label class="f">I want to<select id="su-role" data-c="surole"><option value="customer">Shop on URBAN</option><option value="store" \${UI.su==='store'?'selected':''}>Sell as a store partner</option><option value="rider" \${UI.su==='rider'?'selected':''}>Deliver as a rider</option></select></label>
      \${UI.su==='customer'?\`<label class="f">Mobile number <span class="muted">Optional Â· 10-digit Indian number</span><input id="su-phone" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="9876543210"></label>
      <div class="row"><button type="button" data-a="senddemo">Send demo OTP</button>\${demoReady?'<span class="pill warn">Demo code: 123456</span>':''}</div>
      \${demoReady?\`<label class="f">Demo OTP<input id="su-otp" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label><span class="muted">Demo only â€” no SMS is sent or phone verification performed.</span>\`:''}\`:''}
      \${UI.su==='store'?'<label class="f">Shop name<input id="su-shop"></label>':''}\${UI.su==='rider'?'<label class="f">Vehicle number<input id="su-veh"></label>':''}\`:''}
    \${UI.err?\`<span class="err" role="alert">\${esc(UI.err)}</span>\`:''}
    <button class="pri" type="submit" data-a="\${su?'signup':'login'}">\${su?'Create account':'Continue'}</button>
    \${!su?\`
      <button type="button" data-a="google" style="width:100%">Continue with Google</button>
      <span class="muted">Your account is securely stored in the Urban database.</span>
    \`:''}
   </form></div></div>\`;
}
function accountDialog(u){
  const settings=UI.accountView==='settings';
  return \`<div class="scrim" data-a="closeaccount"><section class="account-modal" role="dialog" aria-modal="true" aria-label="\${settings?'Settings':'Profile'}">
    <div class="row between"><h2 style="margin:0">\${settings?'Settings':'Profile'}</h2><button data-a="closeaccount" aria-label="Close">âœ•</button></div>
    \${settings?\`<label class="f">Appearance<select id="setting-theme"><option value="system" \${themeMode==='system'?'selected':''}>Use device setting</option><option value="light" \${themeMode==='light'?'selected':''}>Light</option><option value="dark" \${themeMode==='dark'?'selected':''}>Dark</option></select></label><p class="muted">This preference is saved in this browser.</p>\`:
      \`<div class="panel"><h3>\${esc(u.name)}</h3><p><b>Email:</b> \${esc(u.email)}</p><p><b>Mobile:</b> \${u.phone?esc(u.phone):'Not added'}</p></div>\`}
  </section></div>\`;
}

/* ---- partner panels (only reachable by logging in with that kind of account) ---- */
function storePanel(u){
  const s=store(u.storeId),orders=S.orders.filter(o=>o.store===s.id),mine=Object.keys(S.inv).filter(k=>k.startsWith(s.id+'|'));
  const free=S.products.flatMap(p=>p.v.filter(x=>!S.inv[s.id+'|'+x.id]).map(x=>({id:x.id,l:p.name+' ('+x.l+')'})));
  return panelHead('Store partner',u)+\`<main class="wrap">
  <div class="panel row between"><span><b>\${esc(s.name)}</b> <span class="pill \${s.status==='approved'?'ok':'warn'}">\${s.status}</span></span><button data-a="open" data-x="\${s.id}">\${s.open?'Open for orders â€” tap to close':'Closed â€” tap to open'}</button></div>
  \${s.status!=='approved'?'<div class="panel"><b>Waiting for approval.</b><p class="muted" style="margin:4px 0 0">URBAN reviews every new store. You can add your products now; customers see them once you are approved.</p></div>':''}
  <h2>Orders</h2>\${orders.length?orders.map(o=>\`<div class="panel"><div class="row between"><b>#\${o.id} Â· \${o.status.replaceAll('_',' ')}</b><span>\${rs(o.total)}</span></div><p class="muted">\${orderLines(o)}</p>
    <div class="row">\${o.status==='store_pending'?\`<button class="pri" data-a="accept" data-x="\${o.id}">Accept</button><button data-a="reject" data-x="\${o.id}">Reject</button>\`:''}
    \${o.status==='accepted'?\`<button class="pri" data-a="prep" data-x="\${o.id}">Start preparing</button>\`:''}
    \${o.status==='preparing'?\`<button class="pri" data-a="ready" data-x="\${o.id}">Mark ready for pickup</button>\`:''}</div>
    \${['ready_for_pickup','rider_assigned'].includes(o.status)?\`<p class="muted" style="margin-bottom:0">Pickup code â€” give it to the rider</p><div class="otp">\${o.pick}</div>\`:''}</div>\`).join(''):'<p class="muted">No orders yet.</p>'}
  <h2>Add a product to your shop</h2><div class="panel row"><select id="ns-v" aria-label="Product"><option value="">Choose productâ€¦</option>\${free.map(f=>\`<option value="\${f.id}">\${esc(f.l)}</option>\`).join('')}</select>
    <input id="ns-p" type="number" min="1" placeholder="Price â‚¹" style="width:110px"><input id="ns-s" type="number" min="0" placeholder="Stock" style="width:90px"><button class="pri" data-a="addstock" data-x="\${s.id}">Add</button></div>
  <h2>Products &amp; stock</h2><div class="panel tbl"><table><thead><tr><th>Product</th><th>Price â‚¹</th><th>Stock</th><th>Reserved</th></tr></thead><tbody>
  \${mine.length?mine.map(k=>{const [sid,v]=k.split('|'),i=S.inv[k];return \`<tr><td>\${esc(vname(v))}</td>
    <td><input id="pr-\${sid}\${v}" type="number" min="1" value="\${i.price}" style="width:90px" aria-label="Price"> <button data-a="price" data-x="\${k}">Save</button></td>
    <td><input id="st-\${sid}\${v}" type="number" min="\${i.res}" value="\${i.stock}" style="width:75px" aria-label="Stock"> <button data-a="stock" data-x="\${k}">Save</button></td><td>\${i.res}</td></tr>\`}).join(''):'<tr><td colspan="4" class="muted">No products yet. Add one above.</td></tr>'}</tbody></table></div></main>\`;
}
function riderPanel(u){
  if(u.status!=='approved')return panelHead('Rider',u)+\`<main class="wrap"><div class="panel"><b>Waiting for approval.</b><p class="muted" style="margin:4px 0 0">An URBAN admin will approve your account. You can take deliveries after that.</p></div></main>\`;
  const mine=S.orders.filter(o=>o.rider===u.email&&!['delivered','cancelled'].includes(o.status)),done=S.orders.filter(o=>o.rider===u.email&&o.status==='delivered');
  return panelHead('Rider',u)+\`<main class="wrap"><h2 style="margin-top:18px">My deliveries <span class="pill ok">online</span></h2>
  \${mine.length?mine.map(o=>{const s=store(o.store);return \`<div class="panel"><div class="row between"><b>#\${o.id} Â· \${o.status.replaceAll('_',' ')}</b><span class="pill">Collect \${rs(o.total)} cash</span></div>
  \${o.status==='rider_assigned'?\`<p><b>Pick up from:</b> \${esc(s.name)}<br><a href="https://www.google.com/maps/dir/?api=1&destination=\${s.lat},\${s.lng}" target="_blank" rel="noreferrer">ðŸ§­ Navigate to store (Google Maps)</a></p>
    <div class="row"><input id="otp-\${o.id}" inputmode="numeric" maxlength="4" placeholder="Store pickup code" aria-label="Pickup code"><button class="pri" data-a="pickup" data-x="\${o.id}">Confirm pickup</button></div>\`:''}
  \${o.status==='picked_up'?\`<button class="pri" data-a="start" data-x="\${o.id}">Start delivery</button>\`:''}
  \${o.status==='out_for_delivery'?\`<p><b>Deliver to:</b> Customer, \${ME.label}<br><a href="https://www.google.com/maps/dir/?api=1&destination=\${ME.lat},\${ME.lng}" target="_blank" rel="noreferrer">ðŸ§­ Navigate to customer</a></p>
    <div class="row"><input id="otp-\${o.id}" inputmode="numeric" maxlength="4" placeholder="Customer delivery code" aria-label="Delivery code"><button class="pri" data-a="deliver" data-x="\${o.id}">Complete delivery</button></div>\`:''}</div>\`}).join(''):'<p class="muted">No deliveries assigned right now.</p>'}
  <h2>Completed</h2><p class="muted">\${done.length?done.map(o=>'#'+o.id).join(', '):'None yet.'}</p></main>\`;
}
function adminPanel(u){
  const d=S.orders.filter(o=>o.status==='delivered'),c=S.orders.filter(o=>o.status==='cancelled');
  const gmv=d.reduce((a,o)=>a+o.total,0),com=d.reduce((a,o)=>a+o.comm,0),riders=S.users.filter(x=>x.role==='rider'),ok=riders.filter(r=>r.status==='approved');
  const ownedStores=new Set(S.users.filter(x=>x.role==='store'&&x.storeId).map(x=>x.storeId));
  const k=(l,v)=>\`<div class="card"><span class="muted">\${l}</span><span class="kpi">\${v}</span></div>\`;
  return panelHead('Admin',u)+\`<main class="wrap"><h2 style="margin-top:18px">Pilot scorecard</h2><div class="grid">\${k('Orders',S.orders.length)}\${k('Delivered',d.length)}\${k('Cancelled',c.length)}\${k('Delivered sales',rs(gmv))}\${k('Commission ('+COMM+'%)',rs(com))}\${k('Waiting for approval',S.stores.filter(s=>s.status==='pending'&&ownedStores.has(s.id)).length+riders.filter(r=>r.status==='pending').length)}</div>
  <h2 style="margin-top:22px">Stores</h2>\${S.stores.map(s=>\`<div class="panel row between"><span><b>\${esc(s.name)}</b> <span class="muted">\${hav(s.lat,s.lng,ME.lat,ME.lng).toFixed(1)} km Â· reliability \${s.rel.toFixed(2)} Â· prep \${s.prep} min</span></span>
    <span class="row"><span class="pill \${s.status==='approved'?'ok':'warn'}">\${s.status}</span>\${s.status!=='approved'?(ownedStores.has(s.id)?\`<button class="pri" data-a="approve" data-x="\${s.id}">Approve</button>\`:'<span class="muted">Waiting for owner signup</span>'):\`<button data-a="suspend" data-x="\${s.id}">Suspend</button>\`}</span></div>\`).join('')}
  <h2 style="margin-top:22px">Riders</h2>\${riders.map(r=>\`<div class="panel row between"><span><b>\${esc(r.name)}</b> <span class="muted">\${esc(r.vehicle)}</span></span><span class="row"><span class="pill \${r.status==='approved'?'ok':'warn'}">\${r.status}</span>\${r.status!=='approved'?\`<button class="pri" data-a="approverider" data-x="\${esc(r.email)}">Approve</button>\`:''}</span></div>\`).join('')||'<p class="muted">No riders yet.</p>'}
  <h2 style="margin-top:22px">Orders</h2>\${S.orders.length?S.orders.map(o=>\`<div class="panel"><div class="row between"><span><b>#\${o.id}</b> \${esc(store(o.store).name)} Â· \${orderLines(o)} Â· \${rs(o.total)}</span><span class="pill">\${o.status.replaceAll('_',' ')}</span></div>
    \${o.status==='ready_for_pickup'?\`<div class="row" style="margin-top:8px"><select id="rd-\${o.id}" aria-label="Rider"><option value="">Choose riderâ€¦</option>\${ok.map(r=>\`<option value="\${esc(r.email)}">\${esc(r.name)}</option>\`).join('')}</select><button class="pri" data-a="assign" data-x="\${o.id}">Assign rider</button></div>\`:''}\${o.rider?\`<div class="muted">Rider: \${esc(S.users.find(x=>x.email===o.rider)?.name||'')}</div>\`:''}</div>\`).join(''):'<p class="muted">No orders yet.</p>'}
  <h2 style="margin-top:22px">Recent activity</h2>
  \${S.audit&&S.audit.length?S.audit.map(e=>\`<div class="panel"><div class="row between"><b>\${esc(e.actor_name||e.actor_email||'System')} Â· \${esc(e.action)}</b><span class="muted">\${new Date(e.created_at).toLocaleString()}</span></div>
    <p class="muted">\${esc(e.entity_type)} #\${esc(e.entity_id)} Â· \${esc(e.actor_role||'system')}</p>
    <details><summary>Before / after details</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">\${esc(JSON.stringify({before:e.before_state,after:e.after_state,details:e.details},null,2))}</pre></details></div>\`).join(''):'<p class="muted">No activity recorded yet.</p>'}
  </main>\`;
}

/* ---- render ---- */
function render(){
  const u=me(),app=document.getElementById('app'),ov=document.getElementById('overlay');
  const keep=document.activeElement&&document.activeElement.id==='q'?document.activeElement.selectionStart:null;
  app.innerHTML=!u||u.role==='customer'?shop(u):({store:storePanel,rider:riderPanel,admin:adminPanel}[u.role])(u);
  ov.innerHTML=(UI.drawer&&(!u||u.role==='customer')?drawer(u):'')+(UI.modal&&!u?loginModal():'')+(UI.accountView&&u&&u.role==='customer'?accountDialog(u):'');
  if(keep!==null){const q=document.getElementById('q');q.focus();q.setSelectionRange(keep,keep)}
  renderedSnapshot=stateSnapshot;
}
document.addEventListener('click',async e=>{
  const closeProfile=UI.profileMenu&&!e.target.closest('.profile-area');
  const b=e.target.closest('[data-a]');
  if(!b){if(closeProfile){UI.profileMenu=false;render()}return}
  if(b.getAttribute('type')==='submit')return;
  if((b.dataset.a==='closeall'||b.dataset.a==='closeaccount')&&e.target!==b)return;
  const preserved=UI.modal?captureForm('authform'):[];
  if(closeProfile)UI.profileMenu=false;
  try{await A[b.dataset.a](b.dataset.x,b.dataset.y)}catch(error){say(error.message)}
  render();
  restoreForm(preserved);
});
document.addEventListener('submit',async e=>{
  e.preventDefault();const b=e.target.querySelector('[type=submit]'),preserved=captureForm('authform');
  try{await A[b.dataset.a]()}catch(error){UI.err=error.message}
  render();
  restoreForm(preserved);
});
document.addEventListener('change',e=>{
  const t=e.target;if(t.dataset.c==='pick'){UI.pick[t.dataset.x]=t.value;render()}
  if(t.dataset.c==='surole'){UI.su=t.value;const keep=captureForm('authform');render();restoreForm(keep)}
  if(t.id==='setting-theme')applyTheme(t.value);
});
document.addEventListener('input',e=>{if(e.target.id==='q'){UI.q=e.target.value;document.getElementById('grid').innerHTML=grid()}});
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
  if(!USER)UI.modal=true;
  render();
}).catch(()=>{
  UI.modal=true;
  UI.err='Could not connect to Neon. Check the server and try again.';
  render();
});
let syncWarning=false;
setInterval(async()=>{
  if(document.hidden)return;
  try{
    const result=await refreshState(false);
    syncWarning=false;
    const active=document.activeElement;
    if(result.pendingRender&&!document.querySelector('#authform')&&(!active||!['INPUT','SELECT','TEXTAREA'].includes(active.tagName)))render();
  }catch(error){
    if(!syncWarning){say('Live sync paused: '+error.message);syncWarning=true}
  }
},4000);
