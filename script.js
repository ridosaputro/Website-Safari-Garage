const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rp=n=>'Rp '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
// Isi "img" dengan path foto (mis. 'img/americano.jpg') kalau sudah ada fotonya
const ITEMS=[
{id:1,cat:'coffee',name:'Americano',price:21000,old:25000,tag:'Classic · Low Cal',kcal:15,rate:'4,8',sub:'SIGNATURE ESPRESSO',e:'🧊',g:'linear-gradient(135deg,#5a3a24,#1d120c)',img:'',d:'Espresso blended with fresh water, creating a smooth yet bold coffee with a clean finish. Simple, timeless, and always a classic.'},
{id:2,cat:'coffee',name:'Caffé Latte',price:24000,tag:'Customer Favorite',kcal:120,rate:'4,7',sub:'ESPRESSO & MILK',e:'🥛',g:'linear-gradient(135deg,#8a6a50,#222)',img:'',d:'A smooth combination of rich espresso and velvety steamed milk, creating a perfectly balanced taste with a creamy texture and a gentle finish.'},
{id:3,cat:'coffee',name:'Palm Sugar Latte',price:25000,tag:'Best Seller',kcal:150,rate:'4,9',sub:'SIGNATURE LATTE',e:'🧋',g:'linear-gradient(135deg,#c9a27c,#7a5a45)',img:'',d:'Rich espresso meets creamy milk and the natural sweetness of palm sugar, creating a smooth and delightful coffee.'},
{id:4,cat:'coffee',name:'Cold Brew',price:23000,tag:'Must Try',kcal:10,rate:'4,8',sub:'SLOW BREWED',e:'☕',g:'linear-gradient(135deg,#a8651e,#2a160a)',img:'',d:'Slow-brewed for a smoother taste, with rich coffee notes, gentle acidity, and a refreshing character in every sip.'},
{id:5,cat:'coffee',name:'Mont Blanc',price:27000,tag:'Signature',kcal:180,rate:'4,9',sub:'CREAM TOPPED',e:'🍨',g:'linear-gradient(135deg,#d8d2cc,#3b2a20)',img:'',d:'Rich espresso meets creamy milk, finished with a luscious layer of smooth cream for a perfectly balanced indulgence.'},
{id:6,cat:'coffee',name:'Iced Cappucino',price:22000,tag:'Most Popular',kcal:90,rate:'4,7',sub:'ESPRESSO & FOAM',e:'🥤',g:'linear-gradient(135deg,#b88a63,#e9dccd)',img:'',d:'Rich espresso meets chilled milk and velvety foam, creating a refreshing twist on a timeless coffee classic.'},
{id:7,cat:'bakery',name:'Beff Curry Cheese...',price:21000,tag:'Classic · Low Cal',kcal:320,rate:'4,6',sub:'SAVORY PASTRY',e:'🥐',g:'linear-gradient(135deg,#f3e7d3,#e6b04a)',img:'',d:'A golden, flaky croissant filled with savory beef curry and melted cheese. Bringing together rich spices, tender beef, and creamy cheese in every bite.'},
{id:8,cat:'bakery',name:'Apple Pie',price:24000,tag:'Customer Favorite',kcal:290,rate:'4,8',sub:'SWEET PASTRY',e:'🥧',g:'linear-gradient(135deg,#f4eadb,#d9a96a)',img:'',d:'A golden, buttery pastry filled with tender apples and a hint of warm cinnamon. Perfectly baked to create a delightful balance of sweet and flaky.'},
{id:9,cat:'bakery',name:'Croissant Butter',price:25000,tag:'Best Seller',kcal:270,rate:'4,9',sub:'CLASSIC PASTRY',e:'🥐',g:'linear-gradient(135deg,#f6efe4,#d98a3a)',img:'',d:'A classic French pastry made with layers of buttery dough, baked to golden perfection. Crispy on the outside, light and airy on the inside.'},
{id:10,cat:'bakery',name:'Cinnamon Rolls',price:23000,tag:'Must Try',kcal:340,rate:'4,7',sub:'SWEET ROLL',e:'🌀',g:'linear-gradient(135deg,#f3e9dc,#8a4a2a)',img:'',d:'A soft and fluffy rolled pastry filled with aromatic cinnamon sugar, baked to golden perfection and finished with a smooth, sweet glaze.'},
{id:11,cat:'bakery',name:'Pain Au Chocolate',price:27000,tag:'Signature',kcal:310,rate:'4,8',sub:'CHOCOLATE PASTRY',e:'🍫',g:'linear-gradient(135deg,#f6efe4,#c8782e)',img:'',d:'A classic French pastry made with delicate, buttery layers and filled with rich, melted chocolate. Golden and flaky on the outside.'}];
const TOPS=[['Extra Espresso Shot',6000],['Switch To Oat Milk',8000],['Brown Sugar Caramel Drizzle',5000]];
const TEMPS=['Hot','Warm','Iced'],SIZES=[['Regular','12 oz (355 ml)'],['Large','16 oz (473 ml)']],BEANS=['House Blend (Nutty)','Full Arabica (Fruity)'],SWEET=['No Sugar','Less Sugar','Normal'];
const S={name:'',table:'',tab:'coffee',cart:[],cur:null,pay:null,cash:'exact',rm:-1,order:0};
const bg=i=>i.img?`background:url(${i.img}) center/cover`:`background:${i.g}`;
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)};
const go=id=>{$$('.screen').forEach(e=>e.classList.toggle('active',e.id===id));const s=$('#'+id+' .scroll');if(s)s.scrollTop=0};
const cnt=()=>S.cart.reduce((a,l)=>a+l.qty,0),tot=()=>S.cart.reduce((a,l)=>a+l.qty*l.unit,0);

/* SPLASH */
(()=>{const l=$('#lockup');let n=1;const st=[[900,2],[2100,3],[3600,4],[4500,5]];
st.forEach(([t,s])=>setTimeout(()=>{l.className='lockup s'+s},t));setTimeout(()=>go('signup'),5900)})();
$('#splash').onclick=()=>go('signup');

/* SIGNUP */
$('#btnConfirm').onclick=()=>{const n=$('#inName').value.trim(),t=parseInt($('#inTable').value);
 if(!n||!t||t<1){$('#suErr').textContent='Isi nama dan nomor meja dulu ya';return}
 S.name=n;S.table=t;$('#cTable').textContent='table '+t;go('menu');renderMenu()};
$$('#signup input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter')$('#btnConfirm').click()});

/* MENU */
function renderMenu(){
 const l=ITEMS.filter(i=>i.cat===S.tab);$('#count').textContent=l.length+' Items';
 $$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===S.tab));
 $('#list').innerHTML=l.map(i=>`<div class="card" data-id="${i.id}"><div class="thumb" style="${bg(i)}">${i.img?'':i.e}</div><div class="info"><div class="row"><h3>${i.name}</h3><b>${rp(i.price)}</b></div><p>${i.d}</p><div class="foot"><span class="tag">${i.tag}</span><span class="det">Detail ›</span></div></div></div>`).join('');
 $$('.card').forEach(c=>c.onclick=()=>openDetail(+c.dataset.id));cartBar()}
function cartBar(){$('#cNum').textContent=cnt();$('#cTot').textContent=rp(tot())}
$$('.tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;renderMenu()});
$('#cartbar').onclick=()=>{if(!cnt())return toast('Keranjang masih kosong');renderCheckout();go('checkout')};

/* DETAIL */
function openDetail(id){
 const i=ITEMS.find(x=>x.id===id),c=i.cat==='coffee';
 const d=S.cur={i,qty:1,temp:c?0:1,size:0,bean:0,sweet:2,top:[0,0,0],note:''};
 const opt=(arr,k,f)=>`<div class="opts" data-k="${k}">${arr.map((a,x)=>`<button data-v="${x}" class="${d[k]===x?'on':''}">${f(a)}</button>`).join('')}</div>`;
 $('#dBody').innerHTML=`<div class="dimg" style="${bg(i)}">${i.img?'':i.e}</div>
 <div class="dt"><h1>${i.name}</h1><span>${i.tag.split(' · ')[0].toLowerCase()}</span></div>
 <div class="dm"><div class="dp"><div><small>${i.sub}</small><b>${rp(i.price)}</b>${i.old?`<s>${i.old/1000}.000</s>`:''}</div><div><span>⭐ ${i.rate}</span><span>${i.kcal} kcal</span></div></div>
 <p class="ddesc">${i.d}</p>
 <div class="tempbox"><h4>Serve Temperature<i>*Slide to adjust</i></h4><div class="tl"><span>Hot</span><span>Warm</span><span>Iced</span></div><input type="range" id="rg" min="0" max="2" step="1" value="${d.temp}"></div>
 ${c?`<h4>Cup Size<i>*tap to select</i></h4>${opt(SIZES,'size',a=>`${a[0]}<small>${a[1]}</small>`)}
 <h4>Coffe Beans<i>*tap to select</i></h4>${opt(BEANS,'bean',a=>a)}
 <h4>Sweetness Level<i>*tap to select</i></h4>${opt(SWEET,'sweet',a=>a)}
 <h4>Extra Toppings</h4>${TOPS.map((t,x)=>`<div class="top" data-t="${x}"><i></i><span>${t[0]}</span><u>+ ${rp(t[1])}</u></div>`).join('')}`:''}
 <h4>Notes for Barista</h4><textarea id="note" placeholder="*tap in here to write notes"></textarea></div>`;
 const rg=$('#rg'),pr=()=>rg.style.setProperty('--p',rg.value*50+'%');pr();
 rg.oninput=()=>{d.temp=+rg.value;pr()};
 $$('#dBody .opts').forEach(o=>o.onclick=e=>{const b=e.target.closest('button');if(!b)return;d[o.dataset.k]=+b.dataset.v;[...o.children].forEach(x=>x.classList.toggle('on',x===b))});
 $$('.top').forEach(t=>t.onclick=()=>{const x=+t.dataset.t;d.top[x]^=1;t.classList.toggle('on');dTot()});
 $('#note').oninput=e=>d.note=e.target.value;
 $('#dQty').textContent=1;dTot();go('detail')}
const unit=d=>d.i.price+d.top.reduce((a,v,x)=>a+v*TOPS[x][1],0);
function dTot(){const d=S.cur;$('#dTot').textContent=rp(unit(d)*d.qty)}
$('#dMinus').onclick=()=>{if(S.cur.qty>1){S.cur.qty--;$('#dQty').textContent=S.cur.qty;dTot()}};
$('#dPlus').onclick=()=>{S.cur.qty++;$('#dQty').textContent=S.cur.qty;dTot()};
$('#dBack').onclick=()=>go('menu');
$('.addbar .chev').onclick=()=>{const d=S.cur,c=d.i.cat==='coffee';
 const sub=c?[TEMPS[d.temp].toLowerCase(),SIZES[d.size][0].toLowerCase(),SWEET[d.sweet].toLowerCase()].join(' - '):TEMPS[d.temp]+' served';
 S.cart.push({id:d.i.id,name:d.i.name,qty:d.qty,unit:unit(d),sub});
 toast(d.qty+'x '+d.i.name+' ditambahkan');renderMenu();go('menu')};

/* CHECKOUT */
function renderCheckout(){
 $('#osCount').textContent=cnt()+' items • dine in';
 $('#osBox').innerHTML=(S.cart.length?S.cart.map((l,x)=>`<div class="ln"><i class="mn" data-x="${x}"></i><span class="q">${l.qty}×</span><div><b>${l.name}</b><small>${l.sub}</small></div><span>${rp(l.unit*l.qty)}</span></div>`).join(''):'<p class="empty">Keranjang kosong</p>')+
 `<div class="sum"><div><span>Subtotal</span><span>${rp(tot())}</span></div><div><span>Value Added Tax</span><span>Rp 0</span></div><div class="t"><b style="font-size:13px">Total Tagihan</b><b>${rp(tot())}</b></div></div>`;
 $$('.mn').forEach(m=>m.onclick=()=>{const x=+m.dataset.x,l=S.cart[x];if(l.qty>1){l.qty--;cartBar();renderCheckout()}else{S.rm=x;$('#mItem').textContent='1x '+l.name;$('#modal').classList.add('show')}});
 $$('.amt').forEach(a=>a.textContent=rp(tot()));$('#qrAmt').textContent=rp(tot()).replace('Rp ','Rp. ');
 drawQR()}
$('#mNo').onclick=()=>$('#modal').classList.remove('show');
$('#mYes').onclick=()=>{S.cart.splice(S.rm,1);$('#modal').classList.remove('show');cartBar();renderCheckout()};
$('#cBack').onclick=()=>go('menu');
$('#payQris').onclick=()=>pick('qris');
$('#payCash').onclick=e=>{pick('cash');const o=e.target.closest('.opt');if(o){S.cash=o.dataset.c;$$('.opt').forEach(x=>x.classList.toggle('on',x===o))}};
$('#cashIn').onclick=e=>e.stopPropagation();
function pick(p){S.pay=p;$('#payQris').classList.toggle('on',p==='qris');$('#payCash').classList.toggle('on',p==='cash');$('#ckErr').textContent=''}
function drawQR(){let s=tot()+7,r=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff,n=21,h='';
 const f=(x,y)=>(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(f(x,y))continue;if(r()>.52)h+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 [[0,0],[14,0],[0,14]].forEach(([a,b])=>h+=`<rect x="${a}" y="${b}" width="7" height="7"/><rect x="${a+1}" y="${b+1}" width="5" height="5" fill="#FFFDF9"/><rect x="${a+2}" y="${b+2}" width="3" height="3"/>`);
 $('#qr').innerHTML=`<svg viewBox="0 0 21 21" shape-rendering="crispEdges">${h}</svg>`}
$('#dl').onclick=e=>{e.stopPropagation();const svg=$('#qr').innerHTML.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420"'),a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download='qris-safari-garage.svg';a.click();toast('QRIS diunduh')};
$('#btnOrder').onclick=()=>{
 if(!cnt())return $('#ckErr').textContent='Keranjang masih kosong, pilih menu dulu ya';
 if(!S.pay)return $('#ckErr').textContent='Pilih metode pembayaran dulu ya';
 if(S.pay==='cash'&&S.cash==='change'&&!$('#cashIn').value.trim())return $('#ckErr').textContent='Tulis nominal uang kamu dulu ya';
 S.order++;$('#tNo').textContent='Order No : #ID-000-'+String(S.order).padStart(2,'0');
 $('#tTbl').textContent='Table '+String(S.table).padStart(2,'0');$('#tTot').textContent=rp(tot());
 $('#tMet').textContent='Metode : '+(S.pay==='qris'?'QRIS':'Cash');$('#tDone').textContent=S.pay==='qris'?'Done':'Pay at table';
 $('#tDone').style.color=S.pay==='qris'?'':'#D78536';go('thanks')};
$('#toMenu').onclick=()=>{S.cart=[];S.pay=null;pick(null);$('#cashIn').value='';renderMenu();go('menu')};
