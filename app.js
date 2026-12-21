const $=id=>document.getElementById(id),icons={bars:'M2 5h20M2 12h20M2 19h20',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',shop:'M3 11v10h18V11M2 10l2-7h16l2 7Q20 14 17 10Q15 14 12 10Q9 14 7 10Q4 14 2 10ZM9 21v-6h6v6',truck:'M2 17V6h12v11H8M2 17h2M14 9h5l3 4v4h-2m-6 0h2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',bag:'M2 9h20l-3 12H5L2 9Zm4 0 4-6m8 6-4-6M9 13v4m6-4v4',heart:'M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',menu:'M3 5H9V11H3ZM15 5H21V11H15ZM3 15H9V21H3ZM15 15H21V21H15Z'}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
const cats=['Todo el súper','Bebidas','Botanas','Lácteos','Pan y galletas','Despensa'],p=[
['Coca-Cola Original','600 ml',19.83,1],['Coca-Cola Sin Azúcar','600 ml',18.10,1],['Coca-Cola Original','Lata · 355 ml',19.83,1],
['Sabritas Original','105 g',37.04,2],['Sabritas Adobadas','42 g',19.44,2],['Sabritas Receta Crujiente Sal','57 g',18.52,2],
['Leche Entera Lala','1 L',33,3],['Leche Deslactosada Lala','1 L',34,3],['Crema Ácida Lala','200 ml',24,3],
['Pan Blanco Bimbo','620 g',50,4],['Pan Integral Bimbo','620 g',54,4],['Pan Blanco Artesano Bimbo','567 g',53,4],['Galletas Emperador Chocolate','Gamesa · 121 g',19.44,4],['Galletas Marías Clásicas','Gamesa · 185 g',18.52,4],
['Jumex Mango','960 ml',28.45,1],['Jugo de Mango Jumex','413 ml',17.24,1],['Doritos Nacho','58 g',19.44,2],['Aceite de Soya Nutrioli','946 ml',48,5],['Frijoles Bayos Enteros La Costeña','560 g',20,5],['Jalapeños Enteros La Costeña','240 g',17,5]]
const order=[0,3,6,9,14,16,12,19,2,8,7,1,13,10,17,4,15,18,11,5],colors=['#ffebe4','#fff2c6','#e4f1fe','#ffead7','#e7f4dc','#f5e9fa'],money=v=>'$'+v.toFixed(2),src=i=>i+(i===17?'.webp':'.jpg'),norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
let cart={},fav=[],mode=-1,current=null
try{cart=JSON.parse(localStorage.felzCart||'{}');fav=JSON.parse(localStorage.felzFav||'[]')}catch{}
function save(){let num=Object.values(cart).reduce((a,b)=>a+b,0);$('count').textContent=num;$('amount').textContent=money(p.reduce((a,x,i)=>a+(cart[i]||0)*x[2],0));$('bag').ariaLabel='Mi canasta, '+num+' productos';$('likes').ariaLabel='Favoritos, '+fav.length;try{localStorage.felzCart=JSON.stringify(cart);localStorage.felzFav=JSON.stringify(fav)}catch{}}
$('nav').innerHTML=cats.map((c,i)=>'<button data-cat="'+i+'">'+c+'</button>').join('')+'<a href="#story">Nosotros</a>'
function render(){
let q=$('q').value.trim(),ids=mode===-1?order.slice(0,12):mode===-2?order.filter(i=>fav.includes(i)):order.filter(i=>(!mode||p[i][3]===mode)&&q.split(/\s+/).every(t=>norm(p[i][0]+p[i][1]+cats[p[i][3]]).includes(norm(t))))
$('title').textContent=q?'Resultados ('+ids.length+')':mode===-1?'La selección de diciembre':mode===-2?'Mis favoritos':cats[mode]
$('all').textContent=mode===0&&!q?'Ver destacados':'Ver todo'
document.querySelector('.shelf').classList.toggle('roll',mode===-1);document.querySelectorAll('nav [data-cat]').forEach(b=>b.classList.toggle('active',+b.dataset.cat===mode))
$('grid').innerHTML=ids.map((i,j)=>{
let [n,u,v]=p[i],like=fav.includes(i)
return `<article class="card" style="--bg:${colors[j%6]}"><button class="photo" data-view="${i}"><img src="${src(i)}" alt="${n} ${u}"></button><button class="fav ${like?'saved':''}" data-fav="${i}" aria-label="Favorito: ${n}" aria-pressed="${like}">${icon('heart')}</button><button class="name" data-view="${i}">${n}</button><small>${u}</small><b class="price">${money(v)}</b><button class="add" data-add="${i}" aria-label="Agregar ${n}">+</button></article>`
}).join('')||'<p style="grid-column:1/-1">'+(mode===-2?'Toca el corazón de un producto para guardarlo aquí.':'No encontramos ese producto. Prueba con otra marca o presentación.')+'</p>'
save()}
function show(m){menu(false);$('hero').hidden=false;$('hero').style.display='';mode=m;$('q').value='';render();$('catalog').scrollIntoView({behavior:'smooth'})}
function panel(label,html){$('heading').textContent=label;$('body').innerHTML=html;if(!$('drawer').open)$('drawer').showModal()}
function basket(review=false){let sum=0,html=Object.keys(cart).map(i=>{let [n,u,v]=p[i],qty=cart[i];sum+=qty*v;return `<div class="line"><img src="${src(i)}" alt=""><div><b>${n}</b><small>${u}</small>${review?qty+' unidades':`<div class="qty"><button data-minus="${i}" aria-label="Quitar ${n}">−</button>${qty}<button data-add="${i}" aria-label="Sumar ${n}">+</button></div>`}</div><b>${money(qty*v)}</b></div>`}).join('')
panel(review?'Resumen de compra':'Mi canasta',sum?html+`<div class="head total">Subtotal <b>${money(sum)}</b></div><p class="note">Precios de referencia en MXN. Esta es una simulación. No se enviará ningún pedido ni se realizará ningún cobro.</p><button class="pill" data-act="${review?'edit':'review'}">${review?'Editar canasta':'Revisar pedido'}</button><button class="pill" data-act="exit">Seguir explorando</button>`:'<p>Tu canasta está vacía.</p><button class="pill" data-act="shop">Explorar productos</button>')}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset
if('cat'in d)show(+d.cat)
if('fav'in d){let i=+d.fav;fav=fav.includes(i)?fav.filter(n=>n!==i):fav.concat(i);render()}
if('view'in d){let i=+d.view,[n,u,v,c]=p[i];panel(cats[c],`<img class="detail" src="${src(i)}" alt="${n}"><h2>${n}</h2><p class="note">${u} · Precio de referencia</p><button class="pill" data-add="${i}">Agregar a mi canasta · ${money(v)}</button>`)}
if('add'in d||'minus'in d){let i=d.add??d.minus;cart[i]=(cart[i]||0)+('add'in d?1:-1);if(!cart[i])delete cart[i];save();basket()}
if(d.act==='review'||d.act==='edit')basket(d.act==='review')
if(d.act==='exit'||d.act==='shop'||b.id==='close')$('drawer').close()
if(d.act==='shop')show(0);if(b.id==='explore')show([0,5,2][slide]);if(d.slide)rotate(+d.slide);if(d.move)move(+d.move)
if(b.id==='menu')menu(!$('nav').classList.contains('open'));if(b.id==='all')show(mode===0&&!$('q').value?-1:0)
if(b.id==='likes')show(-2)
if(b.id==='bag')basket()})
$('drawer').onclick=e=>{if(e.clientX<$('drawer').getBoundingClientRect().left)$('drawer').close()}
$('search').onsubmit=e=>{e.preventDefault();$('q').blur();$('catalog').scrollIntoView({behavior:'smooth'})}
$('q').oninput=()=>{mode=$('q').value?0:-1;render();$('hero').hidden=!!$('q').value;$('hero').style.display=$('q').value?'none':''}
$('q').addEventListener('keydown',e=>{if(e.key==='Escape')show(-1)})
render()
let slide=0
function rotate(step){
slide=(slide+step+3)%3
const banner=document.querySelector('.banner')
banner.style.backgroundImage=['','linear-gradient(90deg,#16142cb0,transparent),url(hero.jpg)','linear-gradient(90deg,#101022aa,#14152c22),url(departamentos.jpg)'][slide]
banner.style.backgroundSize=slide===2?'cover,202% auto':'cover'
banner.style.backgroundPosition=slide===2?'left bottom':'center'
banner.querySelector('h1').innerHTML=['Navidad<br>en Felz','Tu despensa<br>en Felz','Botanas para<br>compartir'][slide]
}
function move(n){let g=$('grid'),x=g.scrollLeft+n*(g.children[1].offsetLeft-g.children[0].offsetLeft)
g.scrollTo({left:x<0?g.scrollWidth:g.scrollLeft+g.clientWidth>=g.scrollWidth-2&&n>0?0:x,behavior:'smooth'})}
function menu(on){$('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',String(on))}
addEventListener('scroll',()=>document.body.classList.toggle('compact',scrollY>260),{passive:true})
$('nav').addEventListener('click',()=>menu(false))
