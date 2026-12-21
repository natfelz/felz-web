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
const slugs=['super','bebidas','botanas','lacteos','pan-y-galletas','despensa','pan','galletas','jugos','refrescos','navidad'];cats.push('Pan','Galletas','Jugos','Refrescos','Navidad en Felz');const groups={6:[9,10,11],7:[12,13],8:[14,15],9:[0,1,2],10:[3,14,19,2,8,12,13,16,18,9]};let cart={},fav=[],mode=-1,current=null
try{cart=JSON.parse(localStorage.felzCart||'{}');fav=JSON.parse(localStorage.felzFav||'[]')}catch{}
function save(){let num=Object.values(cart).reduce((a,b)=>a+b,0);$('count').textContent=num;$('count').nextElementSibling.textContent=num===1?'producto':'productos';if(num)$('bag').dataset.num=num;else delete $('bag').dataset.num;$('amount').textContent=money(p.reduce((a,x,i)=>a+(cart[i]||0)*x[2],0));$('bag').ariaLabel='Mi canasta, '+num+(num===1?' producto':' productos');$('likes').ariaLabel='Favoritos, '+fav.length;try{localStorage.felzCart=JSON.stringify(cart);localStorage.felzFav=JSON.stringify(fav)}catch{}}
// Desktop disclosures and touch accordions share the same catalogue links.
const nav=$('nav'),narrow=matchMedia('(max-width:900px)')
const aisleData=[
 [1,'Bebidas','tile t1',[[9,'Refrescos'],[8,'Jugos']],2,'Agua de mango y limón',3],
 [2,'Botanas','tile t2',[[2,'Todas las botanas'],[1,'Bebidas para acompañar']],4,'Para compartir',null],
 [3,'Lácteos','scene s0',[[3,'Leche y crema'],[4,'Pan y galletas']],5,'Carlota de limón',1],
 [6,'Pan','tile t3',[[6,'Pan de caja'],[7,'Galletas']],1,'Sándwich dorado',2],
 [7,'Galletas','scene s6',[[7,'Todas las galletas'],[3,'Leche y crema']],5,'Carlota de limón',1],
 [5,'Despensa','tile t0',[[5,'Básicos de cocina'],[6,'Pan para acompañar']],3,'Molletes de la casa',0]
]
const menus=new Map(aisleData.map(row=>[row[0],row]))
menus.set(4,[4,'Pan y galletas','tile t3',[[6,'Pan de caja'],[7,'Galletas']],1,'Sándwich dorado',2])
menus.set(10,[10,'Navidad en Felz','scene s4',[[2,'Botanas para compartir'],[1,'Bebidas'],[5,'Para la cena'],[7,'Algo dulce']],5,'Carlota de limón',1])
const linkCat=(id,label,cls='')=>'<a class="'+cls+'" href="#/'+slugs[id]+'">'+label+'</a>'
const skuLink=id=>'<button type="button" data-view="'+id+'">'+p[id][0]+' · '+p[id][1]+'</button>'
const skuList=id=>(groups[id]||order.filter(i=>p[i][3]===id)).map(skuLink).join('')
function generalMenu(){
 return aisleData.map(([id,title])=>'<div class="aisle">'+linkCat(id,title,'subhead')+skuList(id)+linkCat(id,'Ver '+title.toLowerCase(),'see')+'</div>').join('')
}
function departmentMenu(id){
 const [,title,picture,links,scene,recipe,read]=menus.get(id)
 return '<div class="aisle">'+linkCat(id,title,'subhead')+linkCat(id,'<span class="widePic '+picture+'"></span>Ver '+title.toLowerCase(),'see')+'</div>'+
 '<div class="aisle"><span class="subhead">Productos</span>'+skuList(id)+(id===4?'':linkCat(0,'Ver todo el súper','see'))+'</div>'+
 '<div class="aisle aside"><span class="subhead">Ideas para tu mesa</span>'+
 (read==null?linkCat(10,recipe):'<button data-read="'+read+'">'+recipe+'</button>')+
 links.map(([target,label])=>linkCat(target,label)).join('')+'<a href="#revista" class="see">Ir a la revista</a></div>'
}
function navGroup(id){
 return '<div class="group"><button class="trigger" data-group="'+id+'" aria-expanded="false" aria-controls="panel-'+id+'">'+(id===10?'Navidad':cats[id])+'</button>'+
 '<div class="mega '+(id===0?'general':'department')+'" id="panel-'+id+'" hidden>'+(id===0?generalMenu():departmentMenu(id))+'</div></div>'
}
nav.innerHTML=[0,1,2,3,4,5].map(navGroup).join('')+'<a href="#revista">Revista</a>'+navGroup(10)
const shade=document.createElement('div')
shade.className='dim';shade.hidden=true;shade.setAttribute('aria-hidden','true')
nav.after(shade)
let opened=null,leaveTimer,enterTimer
function fold(){
 clearTimeout(leaveTimer);clearTimeout(enterTimer)
 if(opened){opened.setAttribute('aria-expanded','false');opened.nextElementSibling.hidden=true}
 shade.hidden=true;opened=null
}
function reveal(button){
 fold();opened=button
 opened.setAttribute('aria-expanded','true');opened.nextElementSibling.hidden=false
 const bottom=nav.getBoundingClientRect().bottom
 shade.style.top=bottom+'px';shade.hidden=narrow.matches
 nav.style.setProperty('--room',Math.max(130,innerHeight-bottom-14)+'px')
}
for(const btn of nav.querySelectorAll('.trigger')){
 const group=btn.parentElement
 group.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse'||narrow.matches)return
  clearTimeout(leaveTimer);clearTimeout(enterTimer)
  if(opened!==btn)enterTimer=setTimeout(()=>reveal(btn),opened?60:95)
 })
 group.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='mouse'||narrow.matches)return
  clearTimeout(enterTimer);clearTimeout(leaveTimer);leaveTimer=setTimeout(fold,170)
 })
 btn.addEventListener('click',e=>{
  if(narrow.matches||e.detail===0||e.pointerType==='touch'){
   if(opened===btn)fold()
   else{reveal(btn);if(narrow.matches)btn.scrollIntoView({block:'nearest'})}
  }else show(+btn.dataset.group)
 })
 btn.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();reveal(btn);btn.nextElementSibling.querySelector('a,button').focus()}
 })
}
nav.addEventListener('click',e=>{
 if(e.target.closest('.mega button, a'))menu(false)
})
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))fold()})
nav.addEventListener('focusin',e=>{if(opened&&!opened.parentElement.contains(e.target))fold()})
document.addEventListener('pointerdown',e=>{
 if(!nav.contains(e.target)&&!$('menu').contains(e.target))menu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(opened){let btn=opened;fold();btn.focus()}
 else if(nav.classList.contains('open')){menu(false);$('menu').focus()}
})
addEventListener('resize',fold)
addEventListener('scroll',()=>{if(opened&&!narrow.matches)fold()},{passive:true})
function render(){
let q=$('q').value.trim(),ids=mode===-1?order.slice(0,12):mode===-2?order.filter(i=>fav.includes(i)):order.filter(i=>(!mode||p[i][3]===mode||groups[mode]?.includes(i))&&q.split(/\s+/).every(t=>norm(p[i][0]+p[i][1]+cats[p[i][3]]+([0,1,2].includes(i)?"refrescos coca":[3,4,5].includes(i)?"papas":[14,15].includes(i)?"jugos":"")).includes(norm(t))))
let home=mode===-1
$('hero').hidden=!home;$('lower').hidden=!home;$('crumb').hidden=home;$('filters').hidden=home
document.body.classList.toggle('browsing',!home)
$('result').textContent=ids.length+' producto'+(ids.length===1?'':'s')
if(!home){let sort=$('sort').value;if(sort==='abc')ids.sort((a,b)=>p[a][0].localeCompare(p[b][0],'es'));else if(sort!=='default')ids.sort((a,b)=>(p[a][2]-p[b][2])*(sort==='asc'?1:-1))}
$('title').textContent=q?'Resultados ('+ids.length+')':mode===-1?'La selección de diciembre':mode===-2?'Mis favoritos':cats[mode]
$('all').textContent=mode===0&&!q?'Volver al inicio':'Ver todo el súper'
document.querySelector('.shelf').classList.toggle('roll',mode===-1);document.querySelectorAll('nav .trigger').forEach(b=>b.classList.toggle('active',+b.dataset.group===mode))
$('grid').innerHTML=ids.map((i,j)=>{
let [n,u,v]=p[i],like=fav.includes(i)
return `<article class="card" style="--bg:${colors[j%6]}"><button class="photo" data-view="${i}"><img src="${src(i)}" alt="${n} ${u}"></button><button class="fav ${like?'saved':''}" data-fav="${i}" aria-label="Favorito: ${n}" aria-pressed="${like}">${icon('heart')}</button><button class="name" data-view="${i}">${n}</button><small>${u}</small><b class="price">${money(v)}</b><button class="add" data-add="${i}" aria-label="Agregar ${n}"><span>+</span></button></article>`
}).join('')||'<p style="grid-column:1/-1">'+(mode===-2?'Toca el corazón de un producto para guardarlo aquí.':'No encontramos ese producto. Prueba con otra marca o presentación.')+'</p>'
save()}
function show(m){
let hash=m===-1?'#inicio':m===-2?'#favoritos':'#/'+slugs[m]
if(location.hash===hash)route();else location.hash=hash
}
function route(){
menu(false);if($('drawer').open)$('drawer').close()
let hash=location.hash,anchor=$(hash.slice(1))
mode=hash==='#favoritos'?-2:hash.startsWith('#/')?slugs.indexOf(hash.slice(2)):-1
$('q').value='';$('sort').value='default';render()
document.title=mode===-1?'Felz | Tu tienda de la esquina':$('title').textContent+' | Felz'
$('grid').scrollLeft=0
if(anchor)anchor.scrollIntoView();else window.scrollTo(0,0);sticky();toast.hidden=true
}
window.addEventListener('hashchange',route)
$('sort').onchange=render
function panel(label,html){$('heading').textContent=label;$('body').innerHTML=html;if(!$('drawer').open){$('drawer').showModal();$('drawer').scrollTop=0}}
function basket(review=false){let sum=0,html=Object.keys(cart).map(i=>{let [n,u,v]=p[i],qty=cart[i];sum+=qty*v;return `<div class="line"><img src="${src(i)}" alt=""><div><b>${n}</b><small>${u}</small>${review?qty+(qty===1?' unidad':' unidades'):`<div class="qty"><button data-minus="${i}" aria-label="Quitar ${n}">−</button>${qty}<button data-add="${i}" aria-label="Sumar ${n}">+</button></div>`}</div><b>${money(qty*v)}</b></div>`}).join('')
panel(review?'Mi lista de compra':'Mi canasta',sum?html+`<div class="head total">Subtotal <b>${money(sum)}</b></div><p class="note">Precios de referencia en MXN. Tu lista se guarda en este dispositivo. No se envían pedidos ni se realizan cobros.</p><button class="pill" data-act="${review?'edit':'review'}">${review?'Editar canasta':'Revisar lista'}</button><button class="pill secondary" data-act="copy">Copiar lista</button><button class="pill secondary" data-act="exit">Seguir explorando</button>`:'<p>Tu canasta está vacía.</p><button class="pill" data-act="shop">Explorar productos</button>')}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset
if('cat'in d)show(+d.cat)
if('fav'in d){let i=+d.fav;fav=fav.includes(i)?fav.filter(n=>n!==i):fav.concat(i);render()}
if('view'in d){let i=+d.view,[n,u,v,c]=p[i];panel(cats[c],`<img class="detail" src="${src(i)}" alt="${n}"><h2>${n}</h2><p class="note">${u} · Precio de referencia</p><button class="pill" data-add="${i}">Agregar a mi canasta · ${money(v)}</button>`)}
if('add'in d||'minus'in d){let i=d.add??d.minus;cart[i]=(cart[i]||0)+('add'in d?1:-1);if(!cart[i])delete cart[i];save();if($('drawer').open)basket();else notifyCart(+i)}
if(d.act==='review'||d.act==='edit')basket(d.act==='review')
if(d.act==='exit'||d.act==='shop'||b.id==='close')$('drawer').close()
if(d.act==='shop')show(0);if(b.id==='explore')show([10,0,2][slide]);if(d.slide)rotate(+d.slide);if(d.move)move(+d.move)
if(b.id==='menu')menu(!$('nav').classList.contains('open'));if(b.id==='all')show(mode===0&&!$('q').value?-1:0)
if(b.id==='likes')show(-2)
if(b.id==='bag'||d.act==='bag'){toast.hidden=true;basket()}
if(d.act==='copy')copyList(b)
if(d.scroll)scrollDepartments(+d.scroll)
if(d.tip)tip(+d.tip)
if(d.read)readStory(+d.read)})
$('drawer').onclick=e=>{if(e.clientX<$('drawer').getBoundingClientRect().left)$('drawer').close()}
$('search').onsubmit=e=>{e.preventDefault();if(!$('q').value.trim())return show(0);$('q').blur();window.scrollTo(0,0)}
$('q').oninput=()=>{if(!$('q').value.trim()){route();return}
menu(false);mode=0;render();if(scrollY>250)window.scrollTo(0,0)}
$('q').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();route()}})
let slide=0
function rotate(step){
slide=(slide+step+3)%3
const banner=document.querySelector('.banner')
banner.style.backgroundImage=['','linear-gradient(90deg,#16142cb0,transparent),url(hero.jpg)','linear-gradient(90deg,#101022aa,#14152c22),url(departamentos.jpg)'][slide]
banner.style.backgroundSize=slide===2?'cover,202% auto':'cover'
banner.style.backgroundPosition=slide===2?'left bottom':''
banner.querySelector('h1').innerHTML=['Navidad<br>en Felz','Tu despensa<br>en Felz','Botanas para<br>compartir'][slide]
}
function move(n){let g=$('grid'),x=g.scrollLeft+n*(g.children[1].offsetLeft-g.children[0].offsetLeft)
g.scrollTo({left:x<0?g.scrollWidth:g.scrollLeft+g.clientWidth>=g.scrollWidth-2&&n>0?0:x,behavior:'smooth'})}
function menu(on){if(!on)fold();$('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',String(on))}
function sticky(){document.body.classList.toggle('compact',scrollY>260&&!matchMedia('(max-width:680px)').matches)}
addEventListener('scroll',sticky,{passive:true})
addEventListener('resize',sticky)

const toast=document.createElement('div')
toast.className='toast';toast.hidden=true;toast.setAttribute('role','status');document.body.append(toast)
let toastTimer
function notifyCart(i){
 toast.innerHTML=p[i][0]+' × '+cart[i]+' <button data-act="bag">Ver canasta</button>'
 toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3000)
}
async function copyList(b){
 let value='Mi lista de Felz\n'+Object.keys(cart).map(i=>cart[i]+' × '+p[i][0]+' · '+p[i][1]).join('\n')+'\nSubtotal estimado: '+$('amount').textContent+' MXN'
 try{await navigator.clipboard.writeText(value);b.textContent='Lista copiada'}
 catch{let area=document.createElement('textarea');area.value=value;area.readOnly=true;area.className='copylist';area.ariaLabel='Lista para copiar';b.replaceWith(area);area.select()}
}
const departments=[[5,'tile t0'],[9,'tile t1'],[6,'tile t3'],[3,'scene s0'],[2,'tile t2'],[8,'scene s2'],[7,'scene s6'],[1,'tile t1']]
$('departGrid').innerHTML=departments.map(([id,photo])=>'<button data-cat="'+id+'"><span class="'+photo+'"></span><span>'+cats[id]+'</span></button>').join('')
function scrollDepartments(step){
 let el=$('departGrid'),max=el.scrollWidth-el.clientWidth
 let delta=el.children[1].offsetLeft-el.children[0].offsetLeft
 el.scrollTo({left:step>0&&el.scrollLeft>=max-2?0:step<0&&el.scrollLeft<2?max:el.scrollLeft+step*delta,behavior:'smooth'})
}
const tips=['Para que el sándwich quede crujiente, deja que el pan se dore antes de tapar la sartén.','¿Te sobró pan? Congélalo por rebanadas y tuesta sólo las que vas a comer.','Agrega el limón a las papas justo antes de servirlas para que sigan crujientes.']
let tipIndex=0
function tip(step){tipIndex=(tipIndex+step+tips.length)%tips.length;$('tip').textContent=tips[tipIndex]}
tip(0)
const recipes=[
 [3,'Molletes de la casa','Para dos · 15 minutos','4 rebanadas de pan, 1 taza de frijoles bayos, 100 g de queso manchego, jitomate, cebolla y jalapeños.',['Machaca los frijoles calientes con un poco de su caldo.','Tuesta el pan, unta los frijoles y añade el queso. Gratina hasta que se derrita.','Pica el jitomate, la cebolla y los jalapeños y repártelos sobre los molletes.'],[9,18,19]],
 [5,'Carlota de limón','Para seis · 15 minutos y 4 horas de refrigeración','1 paquete de galletas Marías, 1 lata de leche condensada, 200 ml de crema y ½ taza de jugo de limón.',['Mezcla la crema con la leche condensada. Añade el jugo poco a poco hasta espesar.','Alterna capas de galletas y crema en un refractario. Termina con crema.','Refrigera cuatro horas y decora con ralladura de limón.'],[13,8]],
 [1,'Sándwich dorado','Para uno · 10 minutos','2 rebanadas de pan, 2 rebanadas de queso, mantequilla y un jitomate.',['Unta una cara de cada rebanada con mantequilla.','Pon el queso y unas rodajas finas de jitomate entre las dos caras sin mantequilla.','Dora en una sartén a fuego medio, unos tres minutos por lado.'],[11,10]],
 [2,'Agua de mango y hierbabuena','Para cuatro · 5 minutos','2 tazas de jugo de mango, 2 tazas de agua mineral, 2 limones, hielo y hierbabuena.',['Exprime los limones y mezcla su jugo con el de mango.','Reparte en cuatro vasos con hielo y hojas de hierbabuena.','Completa con agua mineral y sirve de inmediato.'],[14,15]]
]
function readStory(index){
 let [pic,title,portions,ingredients,steps,products]=recipes[index]
 panel('Dentro de Felz','<div class="recipe"><div class="scene s'+pic+'"></div><h3>'+title+'</h3><p>'+portions+'</p><h3>Ingredientes</h3><p>'+ingredients+'</p><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><h3>Encuentra en Felz</h3>'+products.map(i=>'<div class="line"><img src="'+src(i)+'" alt=""><div>'+p[i][0]+'<small>'+p[i][1]+'</small></div><button data-add="'+i+'">Agregar · '+money(p[i][2])+'</button></div>').join('')+'</div>')
 $('drawer').scrollTop=0
}
$('strip').innerHTML=[[7,0],[6,7],[2,8],[4,2],[0,3],[1,6]].map(([image,id])=>'<button aria-label="'+cats[id]+'" class="scene s'+image+'" data-cat="'+id+'"></button>').join('')
function swipe(el,fn){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)*1.4)fn(Math.sign(dx))})}
swipe(document.querySelector('.banner'),rotate)
swipe(document.querySelector('.quotes'),tip)

document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)route()}))
route()
