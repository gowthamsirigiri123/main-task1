/* ==============================================
   SHOPNOVA — COMPLETE APPLICATION
   ============================================== */

// ========== IMAGE DATA ==========
const IMG={
    general:[
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1531865956959-f3280dc08d3e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1582791694770-cbdc9dda338f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1612902456551-404b5704e4c0?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1565839412428-c3dd1cd53546?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=500&h=500&fit=crop'
    ],
    electronics:[
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1531492746076-161ca9bcad09?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1585565804112-f201f68c48b4?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1588423771073-b8903fde1c68?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500&h=500&fit=crop',
        'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=500&h=500&fit=crop'
    ],
    cats:[
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&h=400&fit=crop',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=400&fit=crop',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&h=400&fit=crop'
    ],
    avatars:[
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    ],
    hero:[
        'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=500&fit=crop'
    ]
};

const NAMES_G=['Premium Cotton Tee','Slim Fit Jeans','Floral Midi Dress','Running Sneakers','Leather Cap','Crossbody Bag','Aviator Sunglasses','Chrono Watch','Sterling Ring','Cashmere Scarf','Leather Gloves','Oxford Shirt','Stiletto Pumps','Canvas Backpack','Gold Necklace','Wool Jacket','Summer Hat','Athletic Socks','Satin Clutch','Silk Bow Set','Pearl Earrings','Leather Wallet','Travel Suitcase','Gift Hamper','Graphic Hoodie','Italian Loafers','Slide Sandals','Ankle Strap Heels','Suede Boots','Swim Set'];
const NAMES_E=['MacBook Pro 16"','iPhone 15 Pro','Curved Monitor 32"','Mech Keyboard RGB','Wireless Mouse','Sony WH-1000XM5','Canon EOS R5','PS5 Console','USB-C Hub Pro','Smart LED Strip','OLED TV 55"','Power Bank 26K','Bluetooth Radio','Studio Mic Pro','WiFi 6E Router','Laser Printer','SSD 2TB','Blu-Ray Player','JBL Speaker','Instax Camera','DJI Air 3 Drone','Smart Clock','LED Flashlight','VoIP Phone','Smart Hub','Telescope Pro','USB Microscope','CD Player','Wireless Trackpad','DJ Mixer'];

function buildProducts(){
    const arr=[];let id=1;
    for(let i=0;i<30;i++){
        const p=Math.floor(Math.random()*150)+20,d=Math.floor(Math.random()*40)+10;
        arr.push({id:id++,name:NAMES_G[i],image:IMG.general[i],price:p,originalPrice:Math.floor(p/(1-d/100)),discount:d,category:'general',catLabel:'Fashion',rating:+(Math.random()*2+3).toFixed(1),reviews:Math.floor(Math.random()*500)+10,isNew:Math.random()>.7});
    }
    for(let i=0;i<30;i++){
        const p=Math.floor(Math.random()*800)+50,d=Math.floor(Math.random()*35)+5;
        arr.push({id:id++,name:NAMES_E[i],image:IMG.electronics[i],price:p,originalPrice:Math.floor(p/(1-d/100)),discount:d,category:'electronics',catLabel:'Electronics',rating:+(Math.random()*1.5+3.5).toFixed(1),reviews:Math.floor(Math.random()*1000)+20,isNew:Math.random()>.7});
    }
    return arr;
}

// ========== STATE ==========
const S={
    products:buildProducts(),
    cart:JSON.parse(localStorage.getItem('sn_cart'))||[],
    user:JSON.parse(localStorage.getItem('sn_user'))||null,
    users:JSON.parse(localStorage.getItem('sn_users'))||[],
    orders:JSON.parse(localStorage.getItem('sn_orders'))||[],
    isAdmin:JSON.parse(localStorage.getItem('sn_admin'))||false,
    page:'home',otp:null,pending:null,coupon:null,
    search:'',filter:'all',cat:'general',
    theme:localStorage.getItem('sn_theme')||'light'
};
const COUPONS={SAVE10:10,SAVE20:20,SAVE30:30,WELCOME:15,FLAT50:50};
const ADMIN={email:'sirigirigowtham@gmail.com',pass:'admin123'};

// ========== INIT ==========
document.addEventListener('DOMContentLoaded',()=>{
    document.documentElement.setAttribute('data-theme',S.theme);
    syncThemeIcons();
    setTimeout(()=>document.getElementById('preloader').classList.add('done'),1800);
    updateBadge();updateUserArea();
    navigateTo('home');
    initCursor();initScroll();initOTPInputs();buildSidebarNav();
});

// ========== CURSOR ==========
function initCursor(){
    const dot=document.getElementById('cursor-dot'),ring=document.getElementById('cursor-ring');
    if(!dot||!ring||matchMedia('(pointer:coarse)').matches) return;
    document.addEventListener('mousemove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px'});
    document.addEventListener('mousedown',()=>{ring.style.width='28px';ring.style.height='28px'});
    document.addEventListener('mouseup',()=>{ring.style.width='36px';ring.style.height='36px'});
}

// ========== SCROLL ==========
function initScroll(){
    window.addEventListener('scroll',()=>{document.getElementById('topbar').classList.toggle('scrolled',scrollY>30)});
}

// ========== OTP INPUTS ==========
function initOTPInputs(){
    document.querySelectorAll('.otp-cell').forEach((c,i,a)=>{
        c.addEventListener('input',e=>{if(e.target.value&&i<5){const nx=i<2?i+1:i+2;if(a[nx>=3?nx-1:nx]) a[nx>=3?nx-1:nx].focus();else if(a[i+1]) a[i+1].focus()}});
        c.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!e.target.value&&i>0){const pv=i>3?i-2:i-1;if(a[pv>=3?pv+1:pv]) a[pv>=3?pv+1:pv].focus();else if(a[i-1]) a[i-1].focus()}});
    });
}

// ========== SIDEBAR NAV ==========
function buildSidebarNav(){
    const nav=document.getElementById('sidebar-nav');
    const items=[
        {icon:'fa-home',label:'Home',page:'home'},
        {icon:'fa-shopping-bag',label:'Products',page:'products'},
        {icon:'fa-laptop',label:'Electronics',page:'electronics'},
        {icon:'fa-envelope',label:'Contact',page:'contact'},
        {icon:'fa-shopping-cart',label:'Cart',page:'cart'},
        {icon:'fa-user',label:'Account',page:'login'},
    ];
    nav.innerHTML=items.map(i=>`<a href="#" data-page="${i.page}" onclick="navigateTo('${i.page}');closeSidebar()"><i class="fas ${i.icon}"></i>${i.label}</a>`).join('');
}

function openSidebar(){document.getElementById('sidebar').classList.remove('hide');document.getElementById('sidebar-overlay').classList.remove('hide')}
function closeSidebar(){document.getElementById('sidebar').classList.add('hide');document.getElementById('sidebar-overlay').classList.add('hide')}

// ========== THEME ==========
function toggleTheme(){
    S.theme=S.theme==='light'?'dark':'light';
    document.documentElement.setAttribute('data-theme',S.theme);
    localStorage.setItem('sn_theme',S.theme);
    syncThemeIcons();
}
function syncThemeIcons(){
    const ic=S.theme==='light'?'fa-moon':'fa-sun',tx=S.theme==='light'?'Dark Mode':'Light Mode';
    const d=document.getElementById('desktop-theme-icon');if(d)d.className='fas '+ic;
    const s=document.getElementById('sidebar-theme-icon');if(s)s.className='fas '+ic;
    const st=document.getElementById('sidebar-theme-text');if(st)st.textContent=tx;
}

// ========== TOAST ==========
function toast(type,title,msg){
    const c=document.getElementById('toast-container');
    const icons={success:'fa-check',error:'fa-times',info:'fa-info'};
    const t=document.createElement('div');
    t.className='toast '+type;
    t.innerHTML=`<div class="toast-ico"><i class="fas ${icons[type]}"></i></div><div class="toast-body"><strong>${title}</strong><span>${msg}</span></div><button class="toast-dismiss" onclick="this.parentElement.classList.add('removing');setTimeout(()=>this.parentElement.remove(),350)">&times;</button>`;
    c.appendChild(t);
    setTimeout(()=>{if(t.parentElement){t.classList.add('removing');setTimeout(()=>t.remove(),350)}},4200);
}

// ========== MODAL HELPERS ==========
function openModal(id){document.getElementById(id).classList.remove('hide')}
function closeModal(id){document.getElementById(id).classList.add('hide')}

// ========== NAV ==========
function navigateTo(page){
    S.page=page;S.search='';S.filter='all';
    document.querySelectorAll('.tb-link').forEach(l=>{l.classList.remove('active');if(l.dataset.page===page)l.classList.add('active')});
    document.querySelectorAll('#sidebar-nav a').forEach(l=>{l.classList.remove('active');if(l.dataset.page===page)l.classList.add('active')});
    const app=document.getElementById('app');app.innerHTML='';
    switch(page){
        case'home':renderHome();break;
        case'products':renderProducts('general');break;
        case'electronics':renderProducts('electronics');break;
        case'cart':renderCart();break;
        case'contact':renderContact();break;
        case'login':renderAuth('login');break;
        case'signup':renderAuth('signup');break;
        case'admin':renderAdmin();break;
        default:renderHome();
    }
    window.scrollTo({top:0,behavior:'smooth'});
}

// ========== AUTH ==========
function updateUserArea(){
    const ua=document.getElementById('user-area');
    if(S.user){
        ua.innerHTML=`<button class="icon-btn" onclick="toggleUserDD()" style="font-size:13px;font-weight:700;width:auto;padding:0 14px;gap:6px;border-radius:var(--radius-full)"><i class="fas fa-user-circle"></i>${S.user.name.split(' ')[0]}</button><div class="user-dd hide" id="user-dd" style="position:absolute;top:calc(100% + 8px);right:0;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-md);padding:8px;min-width:160px;box-shadow:var(--shadow-lg);z-index:50"><a href="#" onclick="logout()" style="display:block;padding:10px 14px;border-radius:var(--radius-sm);font-size:14px;font-weight:600;color:#ef4444"><i class="fas fa-sign-out-alt"></i> Logout</a></div>`;
    }else{
        ua.innerHTML=`<button class="icon-btn" onclick="navigateTo('login')"><i class="fas fa-user"></i></button>`;
    }
    // admin link
    const adminExists=document.getElementById('admin-sidebar-link');
    if(S.isAdmin&&!adminExists){
        const nav=document.getElementById('sidebar-nav');
        nav.innerHTML+=`<a href="#" id="admin-sidebar-link" data-page="admin" onclick="navigateTo('admin');closeSidebar()"><i class="fas fa-tachometer-alt"></i>Admin</a>`;
    }
}
function toggleUserDD(){const d=document.getElementById('user-dd');if(d)d.classList.toggle('hide')}
function logout(){S.user=null;localStorage.removeItem('sn_user');updateUserArea();toast('info','Logged Out','See you next time!');navigateTo('home')}

function doSignup(e){
    e.preventDefault();
    const n=document.getElementById('s-name').value.trim(),em=document.getElementById('s-email').value.trim(),ph=document.getElementById('s-phone').value.trim(),pw=document.getElementById('s-pass').value;
    if(!n||!em||!ph||!pw)return toast('error','Error','Fill all fields.');
    if(pw.length<6)return toast('error','Error','Password min 6 chars.');
    if(!/^\d{10}$/.test(ph))return toast('error','Error','Enter 10 digit mobile.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return toast('error','Error','Invalid email.');
    if(S.users.find(u=>u.email===em))return toast('error','Error','Account exists.');
    S.otp=String(Math.floor(100000+Math.random()*900000));
    S.pending={name:n,email:em,mobile:ph,password:pw};
    document.getElementById('otp-demo').innerHTML=`<i class="fas fa-info-circle"></i> Demo OTP: <strong>${S.otp}</strong><br><small>Sent to ${em} & +91${ph}</small>`;
    openModal('otp-modal');
    document.querySelectorAll('.otp-cell').forEach(c=>c.value='');
    document.querySelector('.otp-cell').focus();
    toast('info','OTP Sent','Check your email & phone.');
}
function verifyOTP(){
    const cells=document.querySelectorAll('.otp-cell');
    const entered=[...cells].map(c=>c.value).join('');
    if(entered===S.otp){
        const u={id:Date.now(),...S.pending,createdAt:new Date().toISOString()};
        S.users.push(u);localStorage.setItem('sn_users',JSON.stringify(S.users));
        S.user=u;localStorage.setItem('sn_user',JSON.stringify(u));
        closeModal('otp-modal');updateUserArea();
        toast('success','Welcome!',`Account created, ${u.name}!`);navigateTo('home');
    }else toast('error','Wrong OTP','Try again.');
}
function resendOTP(){
    S.otp=String(Math.floor(100000+Math.random()*900000));
    document.getElementById('otp-demo').innerHTML=`<i class="fas fa-info-circle"></i> New OTP: <strong>${S.otp}</strong>`;
    document.querySelectorAll('.otp-cell').forEach(c=>c.value='');
    document.querySelector('.otp-cell').focus();
    toast('info','Resent','New code generated.');
}
function doLogin(e){
    e.preventDefault();
    const em=document.getElementById('l-email').value.trim(),pw=document.getElementById('l-pass').value;
    if(!em||!pw)return toast('error','Error','Fill all fields.');
    const u=S.users.find(x=>x.email===em&&x.password===pw);
    if(u){S.user=u;localStorage.setItem('sn_user',JSON.stringify(u));updateUserArea();toast('success','Welcome Back!',`Hi, ${u.name}!`);navigateTo('home')}
    else toast('error','Failed','Invalid credentials.');
}
function doAdminLogin(e){
    e.preventDefault();
    const em=document.getElementById('a-email').value.trim(),pw=document.getElementById('a-pass').value;
    if(em===ADMIN.email&&pw===ADMIN.pass){S.isAdmin=true;localStorage.setItem('sn_admin','true');updateUserArea();toast('success','Admin','Welcome to dashboard!');renderAdminDash()}
    else toast('error','Denied','Invalid admin credentials.');
}
function adminLogout(){S.isAdmin=false;localStorage.removeItem('sn_admin');updateUserArea();toast('info','Admin Out','Logged out.');navigateTo('home')}

function togglePW(id,btn){const i=document.getElementById(id),ic=btn.querySelector('i');if(i.type==='password'){i.type='text';ic.className='fas fa-eye-slash'}else{i.type='password';ic.className='fas fa-eye'}}

// ========== CART ==========
function addCart(pid){
    const p=S.products.find(x=>x.id===pid);if(!p)return;
    const ex=S.cart.find(x=>x.id===pid);
    if(ex){ex.qty++;toast('success','Updated',`${p.name} qty +1`)}
    else{S.cart.push({id:p.id,name:p.name,image:p.image,price:p.price,orig:p.originalPrice,cat:p.catLabel,qty:1});toast('success','Added',`${p.name} in cart`)}
    saveCart();updateBadge();if(S.page==='cart')renderCart();
}
function removeCart(pid){const it=S.cart.find(x=>x.id===pid);S.cart=S.cart.filter(x=>x.id!==pid);saveCart();updateBadge();if(it)toast('info','Removed',it.name);if(S.page==='cart')renderCart()}
function changeQty(pid,d){const it=S.cart.find(x=>x.id===pid);if(!it)return;it.qty+=d;if(it.qty<=0){removeCart(pid);return}saveCart();updateBadge();if(S.page==='cart')renderCart()}
function saveCart(){localStorage.setItem('sn_cart',JSON.stringify(S.cart))}
function updateBadge(){const b=document.getElementById('cart-count'),t=S.cart.reduce((s,i)=>s+i.qty,0);b.textContent=t;b.style.display=t>0?'flex':'none'}
function cartTotal(){return S.cart.reduce((s,i)=>s+i.price*i.qty,0)}
function cartOrigTotal(){return S.cart.reduce((s,i)=>s+i.orig*i.qty,0)}

// ========== COUPON ==========
function openCouponModal(){openModal('coupon-modal');document.getElementById('coupon-field').value='';document.getElementById('coupon-field').focus()}
function applyCoupon(){
    const c=document.getElementById('coupon-field').value.trim().toUpperCase();
    if(COUPONS[c]){S.coupon={code:c,pct:COUPONS[c]};closeModal('coupon-modal');toast('success','Applied!',`${c} — ${COUPONS[c]}% off`);if(S.page==='cart')renderCart()}
    else toast('error','Invalid','Coupon not found.');
}
function removeCoupon(){S.coupon=null;toast('info','Removed','Coupon cleared.');if(S.page==='cart')renderCart()}

// ========== ORDER ==========
function placeOrder(){
    if(!S.cart.length)return toast('error','Empty','Add items first.');
    if(!S.user){toast('info','Login','Please login.');navigateTo('login');return}
    const sub=cartTotal(),cd=S.coupon?sub*S.coupon.pct/100:0,fin=sub-cd;
    const ord={id:'ORD'+Date.now(),userId:S.user.id,userName:S.user.name,userEmail:S.user.email,items:[...S.cart],subtotal:sub,coupon:S.coupon?S.coupon.code:null,couponDisc:cd,total:fin,count:S.cart.reduce((s,i)=>s+i.qty,0),date:new Date().toISOString(),status:'completed'};
    S.orders.push(ord);localStorage.setItem('sn_orders',JSON.stringify(S.orders));
    document.getElementById('order-receipt').innerHTML=`<div class="receipt"><div class="receipt-row"><span>Order ID</span><span>${ord.id}</span></div><div class="receipt-row"><span>Items</span><span>${ord.count}</span></div><div class="receipt-row"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div>${cd>0?`<div class="receipt-row"><span>Coupon (${S.coupon.code})</span><span style="color:#10b981">-$${cd.toFixed(2)}</span></div>`:''}<div class="receipt-row"><span>Total</span><span>$${fin.toFixed(2)}</span></div></div>`;
    openModal('order-modal');S.cart=[];S.coupon=null;saveCart();updateBadge();
}

// ========== SEARCH & FILTER ==========
function handleSearch(v){S.search=v.toLowerCase();if(S.page==='products'||S.page==='electronics')renderGrid()}
function setFilter(f,e){S.filter=f;document.querySelectorAll('.pill').forEach(p=>p.classList.remove('on'));if(e)e.classList.add('on');renderGrid()}
function filtered(cat){
    let p=S.products.filter(x=>x.category===cat);
    if(S.search)p=p.filter(x=>x.name.toLowerCase().includes(S.search));
    switch(S.filter){case'low':p.sort((a,b)=>a.price-b.price);break;case'high':p.sort((a,b)=>b.price-a.price);break;case'rate':p.sort((a,b)=>b.rating-a.rating);break;case'disc':p.sort((a,b)=>b.discount-a.discount);break}
    return p;
}

// ========== STARS ==========
function stars(r){let s='';const f=Math.floor(r),h=r%1>=.5;for(let i=0;i<f;i++)s+='<i class="fas fa-star"></i>';if(h)s+='<i class="fas fa-star-half-alt"></i>';for(let i=0;i<5-f-(h?1:0);i++)s+='<i class="far fa-star"></i>';return s}

// ========== PRODUCT CARD ==========
function pCard(p,i){
    return`<div class="pcard" style="animation-delay:${i*.04}s"><div class="pcard-img"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/500x500/f0f2f8/9096ad?text=${encodeURIComponent(p.name.split(' ')[0])}'">
    ${p.isNew?'<span class="pcard-badge new">NEW</span>':`<span class="pcard-badge sale">-${p.discount}%</span>`}
    <button class="pcard-wish" onclick="event.stopPropagation();toast('info','Wishlist','Saved!')"><i class="far fa-heart"></i></button>
    <div class="pcard-quick"><button class="quick-btn" onclick="addCart(${p.id})"><i class="fas fa-cart-plus"></i> Quick Add</button></div>
    </div><div class="pcard-body"><div class="pcard-cat">${p.catLabel}</div><h3 class="pcard-name">${p.name}</h3><div class="pcard-stars">${stars(p.rating)}<span>${p.rating} (${p.reviews})</span></div><div class="pcard-price"><span class="pcard-now">$${p.price}</span><span class="pcard-was">$${p.originalPrice}</span><span class="pcard-off">${p.discount}% off</span></div><div class="pcard-action"><button class="btn-nova btn-nova-primary w-full btn-sm" onclick="addCart(${p.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button></div></div></div>`;
}

// ========== RENDER HOME ==========
function renderHome(){
    const fg=S.products.filter(p=>p.category==='general').slice(0,8);
    const fe=S.products.filter(p=>p.category==='electronics').slice(0,8);
    document.getElementById('app').innerHTML=`<div class="page-in">

    <!-- HERO -->
    <section class="hero-nova">
        <div class="hero-mesh"><div class="blob blob-1"></div><div class="blob blob-2"></div><div class="blob blob-3"></div></div>
        <div class="hero-inner">
            <div class="hero-text">
                <h1>The Future of<br><span class="grad">Shopping Is Here</span></h1>
                <p>Curated collections, unbeatable deals, and a seamless experience. Welcome to ShopNova — where every click sparks joy.</p>
                <div class="hero-btns">
                    <button class="btn-nova btn-nova-primary btn-lg" onclick="navigateTo('products')"><i class="fas fa-sparkles"></i> Explore Now</button>
                    <button class="btn-nova btn-nova-secondary btn-lg" onclick="navigateTo('electronics')"><i class="fas fa-bolt"></i> Electronics</button>
                </div>
                <div class="hero-stats">
                    <div class="hero-stat"><div class="hero-stat-icon"><i class="fas fa-box-open"></i></div><div><strong>500+</strong><span>Products</span></div></div>
                    <div class="hero-stat"><div class="hero-stat-icon"><i class="fas fa-users"></i></div><div><strong>10K+</strong><span>Customers</span></div></div>
                    <div class="hero-stat"><div class="hero-stat-icon"><i class="fas fa-star"></i></div><div><strong>4.9</strong><span>Rating</span></div></div>
                </div>
            </div>
            <div class="hero-visual">
                <div class="hero-card-stack">
                    <div class="hc hc-1"><img src="${IMG.hero[0]}" alt="Fashion" loading="lazy"></div>
                    <div class="hc hc-2"><img src="${IMG.hero[1]}" alt="Shopping" loading="lazy"></div>
                    <div class="hc hc-3"><img src="${IMG.hero[2]}" alt="Style" loading="lazy"></div>
                </div>
                <div class="hero-float-badge b1"><div class="hfb-dot"></div> <span>2.4K orders today</span></div>
                <div class="hero-float-badge b2"><i class="fas fa-shield-alt" style="color:var(--accent-1)"></i> <span>Secure Checkout</span></div>
            </div>
        </div>
    </section>

    <!-- MARQUEE -->
    <div class="marquee-strip"><div class="marquee-track">${'<span class="marquee-item"><i class="fas fa-check-circle"></i>Free Shipping</span><span class="marquee-item"><i class="fas fa-undo"></i>Easy Returns</span><span class="marquee-item"><i class="fas fa-shield-alt"></i>Secure Payment</span><span class="marquee-item"><i class="fas fa-headset"></i>24/7 Support</span><span class="marquee-item"><i class="fas fa-gift"></i>Gift Wrapping</span><span class="marquee-item"><i class="fas fa-truck"></i>Same Day Delivery</span>'.repeat(3)}</div></div>

    <!-- FEATURES -->
    <section class="section">
        <div class="section-head"><span class="section-tag"><i class="fas fa-gem"></i> Why ShopNova</span><h2>Premium Shopping Experience</h2><p>Every detail is crafted with care for your delight</p></div>
        <div class="features-row">
            <div class="feat-card"><div class="feat-ico"><i class="fas fa-shipping-fast"></i></div><h3>Express Delivery</h3><p>Free same-day on orders over $50</p></div>
            <div class="feat-card"><div class="feat-ico"><i class="fas fa-lock"></i></div><h3>Bank-Grade Security</h3><p>256-bit encrypted checkout</p></div>
            <div class="feat-card"><div class="feat-ico"><i class="fas fa-sync-alt"></i></div><h3>Hassle-Free Returns</h3><p>30-day no-questions-asked</p></div>
            <div class="feat-card"><div class="feat-ico"><i class="fas fa-comments"></i></div><h3>Live Support</h3><p>Chat with real humans 24/7</p></div>
        </div>
    </section>

    <!-- CATEGORIES -->
    <section class="section" style="padding-top:0">
        <div class="section-head"><span class="section-tag"><i class="fas fa-th-large"></i> Categories</span><h2>Shop by Category</h2></div>
        <div class="cats-grid">
            <div class="cat-card" onclick="navigateTo('products')"><img src="${IMG.cats[0]}" alt="Fashion" loading="lazy"><div class="cat-over"><h3>Fashion & Lifestyle</h3><span>30 Products →</span></div></div>
            <div class="cat-card" onclick="navigateTo('electronics')"><img src="${IMG.cats[1]}" alt="Electronics" loading="lazy"><div class="cat-over"><h3>Electronics & Gadgets</h3><span>30 Products →</span></div></div>
            <div class="cat-card" onclick="navigateTo('products')"><img src="${IMG.cats[2]}" alt="Accessories" loading="lazy"><div class="cat-over"><h3>Accessories</h3><span>Premium Picks →</span></div></div>
        </div>
    </section>

    <!-- TRENDING -->
    <section class="section" style="padding-top:0">
        <div class="section-head"><span class="section-tag"><i class="fas fa-fire"></i> Trending</span><h2>Hot Right Now</h2><p>Our most popular products this week</p></div>
        <div class="pgrid">${fg.map((p,i)=>pCard(p,i)).join('')}</div>
        <div style="text-align:center;margin-top:36px"><button class="btn-nova btn-nova-primary btn-lg" onclick="navigateTo('products')">View All Products <i class="fas fa-arrow-right"></i></button></div>
    </section>

    <!-- ELECTRONICS -->
    <section class="section" style="padding-top:0">
        <div class="section-head"><span class="section-tag"><i class="fas fa-microchip"></i> Tech</span><h2>Popular Electronics</h2><p>Latest gadgets at best prices</p></div>
        <div class="pgrid">${fe.map((p,i)=>pCard(p,i)).join('')}</div>
        <div style="text-align:center;margin-top:36px"><button class="btn-nova btn-nova-primary btn-lg" onclick="navigateTo('electronics')">View All Electronics <i class="fas fa-arrow-right"></i></button></div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section" style="padding-top:0">
        <div class="section-head"><span class="section-tag"><i class="fas fa-quote-left"></i> Reviews</span><h2>Loved by Thousands</h2></div>
        <div class="testi-grid">
            <div class="testi-card"><div class="testi-stars">${'<i class="fas fa-star"></i>'.repeat(5)}</div><p class="testi-text">"Absolutely love the quality. Delivery was lightning fast and packaging was premium. 10/10 would buy again!"</p><div class="testi-author"><div class="testi-avatar"><img src="${IMG.avatars[0]}" alt="User"></div><div class="testi-info"><h4>Alex Turner</h4><span>Verified Buyer</span></div></div></div>
            <div class="testi-card"><div class="testi-stars">${'<i class="fas fa-star"></i>'.repeat(4)}<i class="fas fa-star-half-alt"></i></div><p class="testi-text">"The electronics section is incredible. Got my headphones at 30% off with SAVE30 coupon. Amazing deals!"</p><div class="testi-author"><div class="testi-avatar"><img src="${IMG.avatars[1]}" alt="User"></div><div class="testi-info"><h4>Emma Watson</h4><span>Verified Buyer</span></div></div></div>
            <div class="testi-card"><div class="testi-stars">${'<i class="fas fa-star"></i>'.repeat(5)}</div><p class="testi-text">"Customer support resolved my issue in minutes. The dark mode on the website is gorgeous too!"</p><div class="testi-author"><div class="testi-avatar"><img src="${IMG.avatars[2]}" alt="User"></div><div class="testi-info"><h4>James Lee</h4><span>Verified Buyer</span></div></div></div>
        </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="section" style="padding-top:0">
        <div class="nl-banner"><h2>Stay in the Loop</h2><p>Subscribe for exclusive deals, early access & more</p><div class="nl-form"><input type="email" placeholder="Your email address" id="nl-email"><button onclick="subscribeNL()">Subscribe</button></div></div>
    </section>

    </div>`;
}

function subscribeNL(){
    const el=document.getElementById('nl-email')||document.getElementById('footer-email');
    if(el&&el.value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)){toast('success','Subscribed!','Welcome aboard!');el.value=''}
    else toast('error','Error','Enter valid email.');
}

// ========== RENDER PRODUCTS ==========
function renderProducts(cat){
    S.cat=cat;
    const nm=cat==='electronics'?'Electronics':'Fashion & Lifestyle';
    document.getElementById('app').innerHTML=`<div class="page-in"><section class="section">
        <div class="section-head"><span class="section-tag"><i class="fas fa-${cat==='electronics'?'laptop':'shopping-bag'}"></i> ${nm}</span><h2>${nm}</h2><p>Browse our complete ${nm.toLowerCase()} collection</p></div>
        <div class="toolbar"><div class="filters">
            <button class="pill on" onclick="setFilter('all',this)">All</button>
            <button class="pill" onclick="setFilter('low',this)">Price ↑</button>
            <button class="pill" onclick="setFilter('high',this)">Price ↓</button>
            <button class="pill" onclick="setFilter('rate',this)">Top Rated</button>
            <button class="pill" onclick="setFilter('disc',this)">Best Deal</button>
        </div><span class="result-count" id="rcount"></span></div>
        <div class="pgrid" id="pgrid"></div>
    </section></div>`;
    renderGrid();
}
function renderGrid(){
    const g=document.getElementById('pgrid'),c=document.getElementById('rcount');if(!g)return;
    const prods=filtered(S.cat);
    g.innerHTML=prods.length?prods.map((p,i)=>pCard(p,i)).join(''):`<div style="grid-column:1/-1;text-align:center;padding:60px"><div class="empty-state"><div class="es-icon"><i class="fas fa-search"></i></div><h2>No results</h2><p>Try different search or filter.</p></div></div>`;
    if(c)c.textContent=prods.length+' products';
}

// ========== RENDER CART ==========
function renderCart(){
    const app=document.getElementById('app');
    if(!S.cart.length){app.innerHTML=`<div class="page-in"><div class="empty-state" style="padding-top:100px"><div class="es-icon"><i class="fas fa-shopping-bag"></i></div><h2>Cart is Empty</h2><p>Discover amazing products and add them here!</p><button class="btn-nova btn-nova-primary btn-lg" onclick="navigateTo('products')"><i class="fas fa-sparkles"></i> Start Shopping</button></div></div>`;return}
    const sub=cartTotal(),orig=cartOrigTotal(),pd=orig-sub,cd=S.coupon?sub*S.coupon.pct/100:0,fin=sub-cd,cnt=S.cart.reduce((s,i)=>s+i.qty,0);
    app.innerHTML=`<div class="page-in"><div class="cart-wrap">
        <h1><i class="fas fa-shopping-bag"></i> Your Cart <span style="font-size:.9rem;font-weight:400;color:var(--text-3)">(${cnt} items)</span></h1>
        <div class="cart-grid">
            <div class="cart-list">${S.cart.map((it,i)=>`<div class="cart-row" style="animation-delay:${i*.08}s">
                <div class="cart-thumb"><img src="${it.image}" alt="${it.name}" loading="lazy"></div>
                <div class="cart-detail">
                    <span class="cd-cat">${it.cat}</span>
                    <h3>${it.name}</h3>
                    <div class="cd-price">$${it.price} <span style="text-decoration:line-through;color:var(--text-3);font-size:.85rem;font-weight:400;margin-left:8px">$${it.orig}</span></div>
                    <div class="cart-controls">
                        <div class="qty-box"><button class="qty-btn" onclick="changeQty(${it.id},-1)">−</button><span class="qty-num">${it.qty}</span><button class="qty-btn" onclick="changeQty(${it.id},1)">+</button></div>
                        <span class="cart-line-total">$${(it.price*it.qty).toFixed(2)}</span>
                        <button class="cart-remove" onclick="removeCart(${it.id})"><i class="fas fa-trash-alt"></i> Remove</button>
                    </div>
                </div>
            </div>`).join('')}</div>
            <div class="cart-summary">
                <h2>Order Summary</h2>
                <div class="sum-row"><span>Subtotal (${cnt})</span><span>$${orig.toFixed(2)}</span></div>
                <div class="sum-row green"><span>Discount</span><span>-$${pd.toFixed(2)}</span></div>
                <div class="sum-row"><span>Shipping</span><span style="color:#10b981">FREE</span></div>
                <div class="coupon-area"><p><i class="fas fa-tag"></i> Promo code?</p>
                ${S.coupon?`<div class="coupon-active"><span><i class="fas fa-check-circle"></i> ${S.coupon.code} (−${S.coupon.pct}%)</span><button onclick="removeCoupon()"><i class="fas fa-times"></i></button></div>`:`<button class="btn-nova btn-nova-secondary w-full btn-sm" onclick="openCouponModal()"><i class="fas fa-ticket-alt"></i> Apply Coupon</button>`}</div>
                ${cd>0?`<div class="sum-row green"><span>Coupon</span><span>-$${cd.toFixed(2)}</span></div>`:''}
                <div class="sum-row total"><span>Total</span><span>$${fin.toFixed(2)}</span></div>
                ${(pd+cd)>0?`<div class="save-line"><i class="fas fa-piggy-bank"></i> You save $${(pd+cd).toFixed(2)}!</div>`:''}
                <button class="btn-nova btn-nova-success w-full btn-lg" onclick="placeOrder()" style="margin-top:18px"><i class="fas fa-lock"></i> Checkout — $${fin.toFixed(2)}</button>
                <button class="btn-nova btn-nova-ghost w-full" onclick="navigateTo('products')" style="margin-top:6px"><i class="fas fa-arrow-left"></i> Continue Shopping</button>
            </div>
        </div>
    </div></div>`;
}

// ========== RENDER AUTH ==========
function renderAuth(type){
    const isL=type==='login';
    document.getElementById('app').innerHTML=`<div class="page-in"><div class="auth-wrap">
        <div class="auth-bg"><div class="blob" style="width:400px;height:400px;background:#635bff;top:-20%;left:-10%;filter:blur(120px)"></div><div class="blob" style="width:300px;height:300px;background:#c084fc;bottom:-10%;right:-5%;filter:blur(100px)"></div></div>
        <div class="auth-glass">
            <div class="auth-top"><div class="auth-icon-circle"><i class="fas fa-${isL?'sign-in-alt':'user-plus'}"></i></div><h2>${isL?'Welcome Back':'Create Account'}</h2><p>${isL?'Sign in to continue':'Join ShopNova today'}</p></div>
            <div class="auth-tabs"><button class="${isL?'on':''}" onclick="navigateTo('login')">Login</button><button class="${!isL?'on':''}" onclick="navigateTo('signup')">Sign Up</button></div>
            ${isL?`<form onsubmit="doLogin(event)">
                <div class="input-group"><label class="input-label">Email</label><div class="input-wrap"><i class="fas fa-envelope"></i><input type="email" id="l-email" class="nova-input" placeholder="you@email.com" required></div></div>
                <div class="input-group"><label class="input-label">Password</label><div class="input-wrap"><i class="fas fa-lock"></i><input type="password" id="l-pass" class="nova-input" placeholder="••••••••" required><button type="button" class="eye-toggle" onclick="togglePW('l-pass',this)"><i class="fas fa-eye"></i></button></div></div>
                <button type="submit" class="btn-nova btn-nova-primary w-full btn-lg"><i class="fas fa-arrow-right"></i> Sign In</button>
            </form>
            <div class="auth-footer"><p>No account? <a onclick="navigateTo('signup')">Sign Up</a></p></div>
            <div class="admin-hint"><p><strong>Admin:</strong> admin@shopnova.com / admin123</p><button class="btn-nova btn-nova-ghost w-full btn-sm" onclick="navigateTo('admin')" style="margin-top:8px"><i class="fas fa-tachometer-alt"></i> Admin Panel</button></div>
            `:`<form onsubmit="doSignup(event)">
                <div class="input-group"><label class="input-label">Full Name</label><div class="input-wrap"><i class="fas fa-user"></i><input type="text" id="s-name" class="nova-input" placeholder="John Doe" required></div></div>
                <div class="input-group"><label class="input-label">Email</label><div class="input-wrap"><i class="fas fa-envelope"></i><input type="email" id="s-email" class="nova-input" placeholder="you@email.com" required></div></div>
                <div class="input-group"><label class="input-label">Mobile</label><div class="input-wrap"><i class="fas fa-phone"></i><input type="tel" id="s-phone" class="nova-input" placeholder="10-digit number" maxlength="10" required></div></div>
                <div class="input-group"><label class="input-label">Password</label><div class="input-wrap"><i class="fas fa-lock"></i><input type="password" id="s-pass" class="nova-input" placeholder="Min 6 characters" required><button type="button" class="eye-toggle" onclick="togglePW('s-pass',this)"><i class="fas fa-eye"></i></button></div></div>
                <button type="submit" class="btn-nova btn-nova-primary w-full btn-lg"><i class="fas fa-user-plus"></i> Create Account</button>
            </form>
            <div class="auth-footer"><p>Have an account? <a onclick="navigateTo('login')">Login</a></p></div>`}
        </div>
    </div></div>`;
}

// ========== RENDER CONTACT ==========
function renderContact(){
    document.getElementById('app').innerHTML=`<div class="page-in"><div class="contact-wrap">
        <div class="section-head"><span class="section-tag"><i class="fas fa-paper-plane"></i> Contact</span><h2>Get in Touch</h2><p>We'd love to hear from you</p></div>
        <div class="contact-duo">
            <div>
                <div class="contact-cards">
                    <div class="c-card"><div class="c-card-ico"><i class="fas fa-map-marker-alt"></i></div><div><h3>Office</h3><p>123 Commerce St, New York, NY 10001</p></div></div>
                    <div class="c-card"><div class="c-card-ico"><i class="fas fa-phone-alt"></i></div><div><h3>Phone</h3><p>+1 (555) 123-4567</p></div></div>
                    <div class="c-card"><div class="c-card-ico"><i class="fas fa-envelope"></i></div><div><h3>Email</h3><p>hello@shopnova.com</p></div></div>
                    <div class="c-card"><div class="c-card-ico"><i class="fas fa-clock"></i></div><div><h3>Hours</h3><p>Mon–Fri: 9 AM – 6 PM</p></div></div>
                </div>
                <div class="contact-map"><img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&h=300&fit=crop" alt="Map" loading="lazy"></div>
            </div>
            <div class="contact-form">
                <h2><i class="fas fa-edit"></i> Send a Message</h2>
                <form onsubmit="event.preventDefault();toast('success','Sent!','We\\'ll reply within 24h.');this.reset()">
                    <div class="input-group"><label class="input-label">Name</label><div class="input-wrap"><i class="fas fa-user"></i><input class="nova-input" placeholder="Your name" required></div></div>
                    <div class="input-group"><label class="input-label">Email</label><div class="input-wrap"><i class="fas fa-envelope"></i><input type="email" class="nova-input" placeholder="you@email.com" required></div></div>
                    <div class="input-group"><label class="input-label">Message</label><textarea class="nova-input" placeholder="How can we help?" required></textarea></div>
                    <button type="submit" class="btn-nova btn-nova-primary w-full btn-lg"><i class="fas fa-paper-plane"></i> Send Message</button>
                </form>
            </div>
        </div>
    </div></div>`;
}

// ========== RENDER ADMIN ==========
function renderAdmin(){
    if(!S.isAdmin){
        document.getElementById('app').innerHTML=`<div class="page-in"><div class="auth-wrap">
            <div class="auth-glass">
                <div class="auth-top"><div class="auth-icon-circle" style="background:var(--grad-warm)"><i class="fas fa-shield-alt"></i></div><h2>Admin Access</h2><p>Enter admin credentials</p></div>
                <form onsubmit="doAdminLogin(event)">
                    <div class="input-group"><label class="input-label">Email</label><div class="input-wrap"><i class="fas fa-envelope"></i><input type="email" id="a-email" class="nova-input" value="admin@shopnova.com" required></div></div>
                    <div class="input-group"><label class="input-label">Password</label><div class="input-wrap"><i class="fas fa-lock"></i><input type="password" id="a-pass" class="nova-input" value="admin123" required></div></div>
                    <button type="submit" class="btn-nova btn-nova-danger w-full btn-lg"><i class="fas fa-key"></i> Access Dashboard</button>
                </form>
                <p style="margin-top:12px;font-size:12px;color:var(--text-3);text-align:center">admin@shopnova.com / admin123</p>
            </div>
        </div></div>`;
        return;
    }
    renderAdminDash();
}

function renderAdminDash(){
    const today=new Date().toDateString(),all=S.orders,todayO=all.filter(o=>new Date(o.date).toDateString()===today);
    const rev=all.reduce((s,o)=>s+o.total,0),tRev=todayO.reduce((s,o)=>s+o.total,0),items=all.reduce((s,o)=>s+o.count,0),custs=[...new Set(all.map(o=>o.userId))].length;
    const recent=[...all].reverse().slice(0,10);
    const cd=[],cl=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);cd.push(all.filter(o=>new Date(o.date).toDateString()===d.toDateString()).reduce((s,o)=>s+o.total,0));cl.push(d.toLocaleDateString('en',{weekday:'short'}))}
    const mx=Math.max(...cd,1);
    const ps={};all.forEach(o=>o.items.forEach(it=>{if(!ps[it.name])ps[it.name]={name:it.name,qty:0,rev:0,img:it.image};ps[it.name].qty+=it.qty;ps[it.name].rev+=it.price*it.qty}));
    const tp=Object.values(ps).sort((a,b)=>b.qty-a.qty).slice(0,8);

    document.getElementById('app').innerHTML=`<div class="page-in"><div class="admin-wrap">
        <div class="admin-top"><h1><i class="fas fa-tachometer-alt"></i> Dashboard</h1><div style="display:flex;gap:10px;align-items:center"><span style="font-size:13px;color:var(--text-3)"><i class="fas fa-calendar-alt"></i> ${new Date().toLocaleDateString('en',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span><button class="btn-nova btn-nova-danger btn-sm" onclick="adminLogout()"><i class="fas fa-sign-out-alt"></i> Logout</button></div></div>
        <div class="stats-row">
            <div class="stat-box"><div class="stat-head"><span>Revenue</span><div class="stat-icon"><i class="fas fa-dollar-sign"></i></div></div><h3>$${rev.toFixed(2)}</h3><p>All time</p></div>
            <div class="stat-box"><div class="stat-head"><span>Today</span><div class="stat-icon"><i class="fas fa-chart-line"></i></div></div><h3>$${tRev.toFixed(2)}</h3><p>${todayO.length} orders</p></div>
            <div class="stat-box"><div class="stat-head"><span>Orders</span><div class="stat-icon"><i class="fas fa-shopping-bag"></i></div></div><h3>${all.length}</h3><p>${items} items sold</p></div>
            <div class="stat-box"><div class="stat-head"><span>Customers</span><div class="stat-icon"><i class="fas fa-users"></i></div></div><h3>${custs}</h3><p>${S.users.length} registered</p></div>
        </div>
        <div class="admin-grid">
            <div class="admin-card"><h2><i class="fas fa-chart-bar"></i> Weekly Sales</h2><div class="chart-area">${cd.map(v=>`<div class="chart-col" style="height:${Math.max(v/mx*100,5)}%" data-v="$${v.toFixed(0)}"></div>`).join('')}</div><div class="chart-labs">${cl.map(l=>`<span>${l}</span>`).join('')}</div></div>
            <div class="admin-card"><h2><i class="fas fa-trophy"></i> Top Products</h2>${tp.length?`<table class="nova-table"><thead><tr><th>Product</th><th>Sold</th><th>Revenue</th></tr></thead><tbody>${tp.map(p=>`<tr><td style="display:flex;align-items:center;gap:8px"><img src="${p.img}" style="width:30px;height:30px;border-radius:6px;object-fit:cover">${p.name.substring(0,16)}…</td><td>${p.qty}</td><td>$${p.rev.toFixed(2)}</td></tr>`).join('')}</tbody></table>`:'<p style="text-align:center;padding:40px;color:var(--text-3)">No data</p>'}</div>
            <div class="admin-card span-2"><h2><i class="fas fa-list"></i> Recent Orders</h2>${recent.length?`<div style="overflow-x:auto"><table class="nova-table"><thead><tr><th>ID</th><th>Customer</th><th>Items</th><th>Coupon</th><th>Total</th><th>Date</th><th>Status</th></tr></thead><tbody>${recent.map(o=>`<tr><td style="font-weight:700;font-size:12px">${o.id}</td><td>${o.userName}</td><td>${o.count}</td><td>${o.coupon?`<span class="chip">${o.coupon}</span>`:'—'}</td><td style="font-weight:700">$${o.total.toFixed(2)}</td><td style="font-size:12px">${new Date(o.date).toLocaleDateString()} ${new Date(o.date).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</td><td><span class="status done">Done</span></td></tr>`).join('')}</tbody></table></div>`:'<div style="text-align:center;padding:50px;color:var(--text-3)"><i class="fas fa-inbox" style="font-size:40px;display:block;margin-bottom:12px"></i><h3>No Orders</h3></div>'}
            </div>
            <div class="admin-card span-2"><h2><i class="fas fa-calendar-day"></i> Today's Orders</h2>${todayO.length?`<table class="nova-table"><thead><tr><th>ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Time</th></tr></thead><tbody>${todayO.map(o=>`<tr><td style="font-weight:700">${o.id}</td><td>${o.userName}</td><td>${o.count}</td><td style="font-weight:700">$${o.total.toFixed(2)}</td><td>${new Date(o.date).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</td></tr>`).join('')}</tbody></table>`:'<p style="text-align:center;padding:30px;color:var(--text-3)">No orders today.</p>'}</div>
            <div class="admin-card span-2"><h2><i class="fas fa-users"></i> Users</h2>${S.users.length?`<table class="nova-table"><thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Joined</th></tr></thead><tbody>${S.users.map(u=>`<tr><td style="font-weight:700">${u.name}</td><td>${u.email}</td><td>${u.mobile}</td><td>${new Date(u.createdAt).toLocaleDateString()}</td></tr>`).join('')}</tbody></table>`:'<p style="text-align:center;padding:30px;color:var(--text-3)">No users yet.</p>'}</div>
        </div>
    </div></div>`;
}

console.log('🚀 ShopNova loaded!',S.products.length,'products');  