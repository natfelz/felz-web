const $=id=>document.getElementById(id),icons={bars:'M2 5h20M2 12h20M2 19h20',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',shop:'M3 11v10h18V11M2 10l2-7h16l2 7Q20 14 17 10Q15 14 12 10Q9 14 7 10Q4 14 2 10ZM9 21v-6h6v6',truck:'M2 17V6h12v11H8M2 17h2M14 9h5l3 4v4h-2m-6 0h2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',bag:'M2 9h20l-3 12H5L2 9Zm4 0 4-6m8 6-4-6M9 13v4m6-4v4',heart:'M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',menu:'M3 5H9V11H3ZM15 5H21V11H15ZM3 15H9V21H3ZM15 15H21V21H15Z'}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i))
const cats=['Todo el súper','Bebidas','Botanas','Lácteos','Pan y galletas','Despensa'],p=[
['Coca-Cola Original','600 ml',19.83,1],['Coca-Cola Sin Azúcar','600 ml',18.10,1],['Coca-Cola Original','Lata · 355 ml',19.83,1],
['Sabritas Original','105 g',37.04,2],['Sabritas Adobadas','42 g',19.44,2],['Sabritas Receta Crujiente Sal','57 g',18.52,2],
['Leche Entera Lala','1 L',33,3],['Leche Deslactosada Lala','1 L',34,3],['Crema Ácida Lala','200 ml',24,3],
['Pan Blanco Bimbo','620 g',50,4],['Pan Integral Bimbo','620 g',54,4],null,['Galletas Emperador Chocolate','Gamesa · 121 g',19.44,4],['Galletas Marías Clásicas','Gamesa · 185 g',18.52,4],
['Jumex Mango','960 ml',28.45,1],['Jugo de Mango Jumex','413 ml',17.24,1],['Doritos Nacho','58 g',19.44,2],['Aceite de Soya Nutrioli','946 ml',48,5],['Frijoles Bayos Enteros La Costeña','560 g',20,5],['Jalapeños Enteros La Costeña','240 g',17,5]]
const order=[20,0,3,44,21,37,16,43,40,6,24,12,39,22,9,38,32,41,1,35,14,31,19,23,2,8,7,26,13,10,17,4,15,18,5,25,27,28,29,30,33,34,36,45,46,47,48,49,50,51,52,54,55,56,57,58],colors=['#ffebe4','#fff2c6','#e4f1fe','#ffead7','#e7f4dc','#f5e9fa'],money=v=>'$'+v.toFixed(2),src=i=>catalogPhotos[i]||i+(Number(i)===17?'.webp':'.jpg'),norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
const slugs=['super','bebidas','botanas','lacteos','pan-y-galletas','despensa','pan','galletas','jugos','refrescos','navidad'];cats.push('Pan de caja','Galletas','Jugos','Refrescos','Navidad en Felz');const groups={6:[9,10],7:[12,13],8:[14,15],9:[0,1,2],10:[3,14,19,2,8,12,13,16,18,9]};let cart={},fav=[],mode=-1,current=null
function restoreLists(){
cart={};fav=[]
try{cart=JSON.parse(localStorage.felzCart||'{}');fav=JSON.parse(localStorage.felzFav||'[]')}catch{}
// Ignore obsolete products and invalid quantities saved by earlier versions.
cart=Object.fromEntries(order.filter(i=>Number.isSafeInteger(cart?.[i])&&cart[i]>0).map(i=>[i,cart[i]]))
fav=Array.isArray(fav)?order.filter(i=>fav.includes(i)):[]
}
restoreLists()
function updateBadges(){let num=Object.values(cart).reduce((a,b)=>a+b,0);$('count').textContent=num;$('count').nextElementSibling.textContent=num===1?'producto':'productos';if(num)$('bag').dataset.num=num;else delete $('bag').dataset.num;$('amount').textContent=money(p.reduce((a,x,i)=>a+(cart[i]||0)*(x?.[2]||0),0));$('bag').ariaLabel='Mi canasta, '+num+(num===1?' producto':' productos');$('likes').ariaLabel='Favoritos, '+fav.length}
function save(){updateBadges();try{localStorage.felzCart=JSON.stringify(cart);localStorage.felzFav=JSON.stringify(fav)}catch{}}
// Desktop disclosures and touch accordions share the same catalogue links.
const nav=$('nav'),narrow=matchMedia('(max-width:900px)')
// Stable product IDs keep stored baskets valid. Each navigation link opens a category.
const subcategories=[
 ['papas','Papas fritas',[3,4,5]],['maiz','Botanas de maíz',[16]],
 ['leches','Leches',[6,7]],['cremas','Cremas',[8]],
 ['pan-blanco','Pan blanco',[9]],['pan-integral','Pan integral',[10]],
 ['galletas-sencillas','Galletas sencillas',[13]],['galletas-rellenas','Galletas rellenas',[12]],
 ['aceites','Aceites de cocina',[17]],['conservas','Conservas',[18,19]],
 ['frijoles','Frijoles',[18]],['chiles','Chiles en conserva',[19]],
 ['sin-azucar','Refrescos sin azúcar',[1]],['cola','Refrescos de cola',[0,1,2]],
 ['leche-entera','Leche entera',[6]],['deslactosada','Leche deslactosada',[7]],
 ['papas-sal','Papas con sal',[3,5]],['papas-sabor','Papas saborizadas',[4]]
]
for(const [slug,label,items] of subcategories){groups[cats.length]=items;cats.push(label);slugs.push(slug)}
// Menu headings are labels. Every leaf owns one destination across the six menus.
const samples=new Map()
function category(label,examples='',items=[]){
 const slug=label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')
 let id=slugs.indexOf(slug)
 if(id<0){id=cats.length;cats.push(label);slugs.push(slug);groups[id]=items}
 if(examples)samples.set(id,examples.split('|'))
 return id
}
const departmentsNav=[
 ['Cerveza y licores',[
 ['Cervezas',[category('Cerveza nacional','Victoria Mega 1.2 L|Corona Extra 1.2 L'),category('Cerveza artesanal','Allende IPA en lata 355 ml|Allende IPA en botella 355 ml')]],
 ['Destilados',[category('Tequila y mezcal','José Cuervo Especial Reposado 990 ml|Hornitos Reposado 200 ml|400 Conejos Espadín Joven 700 ml'),category('Ron y vodka','Bacardí Blanco 980 ml|Havana Club Añejo Especial 700 ml|Absolut Raspberry 750 ml'),category('Whisky','Passport Selection 700 ml|Johnnie Walker Red Label 1 L')]],
 ['Vinos y cocteles',[category('Vinos tintos y blancos','Finca Las Moras Malbec 750 ml|L.A. Cetto Merlot 750 ml|Finca Las Moras Sauvignon Blanc 750 ml'),category('Bebidas preparadas','Bacardí Ron y Coca-Cola 355 ml|BuzzBallz Piña Colada 187 ml')]]]],
 ['Bebidas',[
 ['Refrescos y jugos',[9,category('Refrescos de sabor','Jarritos Mandarina 2 L|Jarritos Tutifruti 2 L'),8,category('Té frío','Lipton Verde Cítricos 600 ml|Lipton Negro Limón 600 ml')]],
 ['Agua y hielo',[category('Agua natural','Ciel 1 L|Bonafont garrafón 20 L'),category('Agua mineral','Peñafiel 1 L|Topo Chico 1.5 L'),category('Agua de sabor','Bonafont Agua Fresca Guayaba 1 L|Bonafont Agua Fresca Guayaba 1.5 L'),category('Hielo','Hielo en cubos 5 kg')]],
 ['Hidratación y energía',[category('Sueros e isotónicas','Electrolit Fresa 625 ml|Electrolit Coco 625 ml|Powerade Moras 1 L'),category('Energéticas','Monster Green 473 ml')]]]],
 ['Botanas y dulces',[
 ['Botanas saladas',[11,category('Frituras de maíz','Cheetos Torciditos 55 g|Cheetos Xtra Flamin Hot 55 g',[16]),category('Cacahuates','Golden Nuts Dorados 110 g|Golden Nuts Enchilados 110 g'),category('Salsas para botana','La Botanera Clásica 370 ml|La Botanera Clásica 1 L')]],
 ['Antojos dulces',[category('Chocolates','Kinder Chocolate 12.5 g|Kinder Chocolate en barra 21 g'),category('Pastelitos y pan dulce','Marinela Gansito 50 g|Bimbo Rebanadas 55 g'),7]],
 ['Congelados',[category('Helados','Nestlé Mega Almonds 64 g|Nestlé Sándwich Tandem Vainilla 73 g'),category('Paletas','Nestlé Limón 83 g|Nestlé Fresa 83 g')]]]],
 ['Lácteos y huevo',[
 ['Leche y crema',[25,26,14]],['Refrigerados',[category('Yogurt y fermentados','Activia Bebible Ciruela Pasa 225 g|Alpura Batido Fresa 125 g|Yakult 80 ml')]],['Básicos',[category('Huevo fresco','El Calvario|San Juan')]]]],
 ['Despensa',[
 ['Desayuno',[6,category('Cereales',"Kellogg’s Froot Loops 90 g|Alpura Crunchy con aros de maíz 125 g")]],
 ['Para cocinar',[category('Arroz y harinas','Verde Valle Super Extra 1 kg|Selecta Harina de trigo 1 kg'),category('Sopas y pastas','La Moderna Pluma 200 g|Knorr Letras 95 g'),19]],
 ['Enlatados y salsas',[21,22,category('Aderezos y condimentos','La Costeña Catsup 320 g|Hunt’s BBQ Original 620 g')]]]],
 ['Hogar y más',[
 ['Limpieza',[category('Detergentes y suavizantes','Roma en polvo 500 g|Ace en polvo 250 g|Suavitel Fresco Aroma del Sol 750 ml'),category('Cloro y limpiadores','Cloralex 950 ml|Fabuloso Lavanda 1 L'),category('Papel y desechables','Vogue papel higiénico 600 hojas|Vasos desechables 10 piezas')]],
 ['Cuidado diario',[category('Higiene personal','Colgate Cepillo Premier|Palmolive Oliva y Aloe Vera 120 g'),category('Alimento para mascotas','Pedigree Croquetas Res 500 g|Pedigree Filetes Cordero 100 g')]],
 ['En mostrador',[category('Recargas','Recargas de tiempo aire en caja'),category('Tabaco','Cigarros en cajetilla · Solo para mayores de edad')]]]]
]
cats[9]='Refrescos de cola'
// Match photographed presentations to category leaves before building the department index.
const arrivals=[
 ['Cerveza nacional','Victoria Mega','1.2 L',42.24],
 ['Cerveza nacional','Corona Extra','1.2 L',43.10],
 ['Cerveza artesanal','Allende IPA','Botella · 355 ml',44.30],
 ['Cerveza artesanal','Allende IPA','Lata · 355 ml',38.16],
 ['Tequila y mezcal','José Cuervo Especial Reposado','990 ml',128.47],
 ['Tequila y mezcal','Hornitos Reposado','200 ml',89.59],
 ['Tequila y mezcal','400 Conejos Espadín Joven','700 ml',314.97],
 ['Ron y vodka','Bacardí Blanco','980 ml',152.69],
 ['Ron y vodka','Havana Club Añejo Especial','700 ml',160.02],
 ['Ron y vodka','Absolut Raspberry','750 ml',126.77],
 ['Whisky','Passport Selection','700 ml',87.33],
 ['Whisky','Johnnie Walker Red Label','1 L',219.18],
 ['Vinos tintos y blancos','Finca Las Moras Malbec','750 ml',114.49],
 ['Vinos tintos y blancos','L.A. Cetto Merlot','750 ml',139.02],
 ['Vinos tintos y blancos','Finca Las Moras Sauvignon Blanc','750 ml',121.30],
 ['Bebidas preparadas','Bacardí Ron y Coca-Cola','355 ml',16.36],
 ['Bebidas preparadas','BuzzBallz Piña Colada','187 ml',47.75],
 ['Agua natural','Ciel','1 L',12.07],
 ['Agua mineral','Peñafiel','1 L',20.69],
 ['Energéticas','Monster Green','473 ml',31.03],
 ['Refrescos de sabor','Jarritos Mandarina','2 L',22.41],
 ['Sueros e isotónicas','Electrolit Fresa','625 ml',21.55],
 null,
 ['Chocolates','Kinder Chocolate','Barra · 21 g',12.04],
 ['Pastelitos y pan dulce','Marinela Gansito','50 g',17.59],
 ['Agua de sabor','Bonafont Agua Fresca Guayaba','1 L',18.10],
 ['Cloro y limpiadores','Cloralex','950 ml',17.24],
 ['Cacahuates','Golden Nuts Dorados','110 g',23.15],
 ['Hielo','Hielo en cubos','5 kg',37],
 ['Cereales',"Kellogg’s Froot Loops",'90 g',23.15],
 ['Salsas para botana','La Botanera Clásica','370 ml',17],
 ['Yogurt y fermentados','Yakult','80 ml',10],
 ['Aderezos y condimentos',"Hunt’s BBQ Original",'620 g',62],
 null,
 ['Alimento para mascotas','Pedigree Filetes de Res','100 g',11.21],
 ['Alimento para mascotas','Pedigree Filetes de Cordero','100 g',11.21],
 ['Detergentes y suavizantes','Roma en polvo','500 g',23.28],
 ['Arroz y harinas','Selecta Harina de trigo','1 kg',25],
 ['Papel y desechables','Vogue Papel higiénico','600 hojas · 1 pieza',11.21]
]
arrivals.forEach((item,j)=>{
 if(!item)return
 const [label,name,size,price]=item,id=20+j,leaf=cats.indexOf(label)
 p[id]=[name,size,price,leaf]
 groups[leaf].push(id)
 const left=samples.get(leaf)?.filter(entry=>{
  if(id===45||id===50)return !entry.endsWith(size)
  if(id===55)return !entry.includes('Cordero')
  return !norm(entry).includes(norm(name))
 })||[]
 if(id<=36||id===39||id===44||!left.length)samples.delete(leaf)
 else samples.set(leaf,left)
})
const restricted=id=>id>=20&&id<=36
const aliases={24:'tequila',25:'tequila',26:'mezcal',27:'ron',28:'ron',29:'vodka',32:'vino tinto',33:'vino tinto',34:'vino blanco',35:'coctel',36:'coctel'}
const panels=new Map(),owner=new Map()
for(const [name,cols] of departmentsNav){
 const leaves=cols.flatMap(c=>c[1])
 const id=category(name,'',leaves.flatMap(i=>groups[i]||[]))
 groups[id]=leaves.flatMap(i=>groups[i]||[])
 panels.set(id,cols)
 for(const child of leaves)owner.set(child,id)
}
const linkCat=(id,label=cats[id],cls='')=>'<a class="'+cls+'" href="#/'+slugs[id]+'">'+label+'</a>'
const panelIds=[...panels.keys()]
function departmentMenu(id){
 if(id===0)return panelIds.map(parent=>'<div class="aisle">'+linkCat(parent,cats[parent],'subhead')+panels.get(parent).flatMap(col=>col[1]).map(i=>linkCat(i)).join('')+'</div>').join('')+'<div class="menuFoot">'+linkCat(0,'Ver todo el súper →','see')+'</div>'

 return panels.get(id).map(([heading,links])=>'<div class="aisle"><span class="subhead">'+heading+'</span>'+links.map(i=>linkCat(i)).join('')+'</div>').join('')+
 '<div class="menuFoot">'+linkCat(id,'Ver toda la sección →','see')+(id===panelIds[0]?'<span>Solo mayores de 18 años</span>':'')+'</div>'
}
function navGroup(id){
 return '<div class="group"><button class="trigger" data-group="'+id+'" aria-expanded="false" aria-controls="panel-'+id+'">'+cats[id]+'</button><div class="mega '+(id===0?'general':'department')+'" id="panel-'+id+'" hidden>'+departmentMenu(id)+'</div></div>'
}
nav.innerHTML=[0,...panelIds].map(navGroup).join('')
const families=panelIds.map(id=>[id,panels.get(id).flatMap(col=>col[1])])
const synonyms={cervezas:'cerveza',chelas:'cerveza',chela:'cerveza',aguas:'agua',huevos:'huevo',leches:'leche',cocas:'coca',vinos:'vino',tequilas:'tequila',yogur:'yogurt',whiskey:'whisky',zero:'sinazucar',sodas:'refresco',soda:'refresco',papitas:'papas',lacteo:'lacteos',refrescos:'refresco',cheve:'cerveza',botanitas:'botana',licor:'licores'}
function searchTerms(q){
 return q.toLowerCase().trim().split(/\s+/).filter(Boolean).map(word=>Object.hasOwn(synonyms,norm(word))?synonyms[norm(word)]:norm(word)||'!')
}
function matchesTerms(terms,fields){
 if(!terms.length)return true
 const words=fields.filter(Boolean).map(norm)
 return terms.every(k=>{
  if(['ron','te','sal'].includes(k))return fields.some(f=>f&&f.split(/[^a-záéíóúüñ0-9]+/i).some(word=>norm(word)===k))
  return words.some(w=>w.includes(k))
 })
}
const searchIndex=order.reduce((index,i)=>{
 const [name,size,,leaf]=p[i]
 const [parent,children]=families.find(([id])=>groups[id].includes(i))
 const child=children.find(k=>groups[k].includes(i))
 const spirit=i>=24&&i<=31
 index[i]=[name,size,name+size,leaf===child?'':cats[leaf],spirit&&i<=29?'':cats[child],aliases[i],
 restricted(i)?'alcohol licores':parent===panelIds[3]?'lácteos':cats[parent],
 spirit?'destilados':'',i===1?'coca zero':'',i===16?'botanas maiz':'']
 return index
},{})
function inStore(q,ids){
 const terms=searchTerms(q)
 const rows=[]
 for(const [id,entries] of samples){
  const parent=owner.get(id)
  if(mode!==0&&mode!==id&&mode!==parent)continue
  const matches=entries.filter(t=>matchesTerms(terms,[parent===panelIds[3]?(cats[id]==='Huevo fresco'?'':'lácteos'):cats[parent],cats[id],t]))
  if(matches.length)rows.push([id,matches])
 }
 const onlyStore=!ids.length&&rows.length>0
 $('filters').hidden=mode===-1||onlyStore
 document.querySelector('.shelf').hidden=onlyStore
 const section=$('storeRange')
 section.hidden=!rows.length
 const adult=mode===panelIds[0]||owner.get(mode)===panelIds[0]||cats[mode]==='Tabaco'
 section.innerHTML=rows.length?'<h3>'+(onlyStore?'En tienda':'También en tienda')+'</h3><p>Consulta precio y disponibilidad en tu sucursal.'+(adult?' Solo para mayores de 18 años.':'')+'</p><div class="ranges">'+rows.map(([id,items])=>'<article>'+(mode===id?'':linkCat(id))+'<ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul></article>').join('')+'</div>':''
 return rows.reduce((n,r)=>n+r[1].length,0)
}
// Keep shopping lists in sync without resetting a form or product quantity.
addEventListener('storage',e=>{
 if(!['felzCart','felzFav',null].includes(e.key))return
 restoreLists()
 updateBadges()
 if($('drawer').open&&['Mi canasta','Mi lista de compra'].includes($('heading').textContent))basket($('heading').textContent==='Mi lista de compra')
 if(mode===-2)render()
 else document.querySelectorAll('[data-fav]').forEach(el=>{
  const liked=fav.includes(+el.dataset.fav)
  el.setAttribute('aria-pressed',String(liked))
  if(el.classList.contains('fav'))el.classList.toggle('saved',liked)
 })
})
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
   else{reveal(btn);if(narrow.matches)nav.scrollTop=btn.parentElement.offsetTop}
  }else show(+btn.dataset.group)
 })
 btn.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();reveal(btn);btn.nextElementSibling.querySelector('a,button').focus()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   const all=[...nav.querySelectorAll('.trigger')]
   all[(all.indexOf(btn)+(e.key==='ArrowRight'?1:-1)+all.length)%all.length].focus()
  }
 })
}
nav.addEventListener('click',e=>{
 if(e.target.closest('.mega button, a'))menu(false)
})
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget)&&e.relatedTarget!==$('menu'))menu(false)})
nav.addEventListener('focusin',e=>{if(opened&&!opened.parentElement.contains(e.target))fold()})
document.addEventListener('pointerdown',e=>{
 const side=$('sideCategories')
 if(side&&narrow.matches&&!side.contains(e.target))side.open=false
 if(!nav.contains(e.target)&&!$('menu').contains(e.target))menu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 const side=$('sideCategories')
 if(side?.open&&narrow.matches){side.open=false;side.querySelector('summary').focus();return}
 if(opened){let btn=opened;fold();btn.focus()}
 else if(nav.classList.contains('open')){menu(false);$('menu').focus()}
})
addEventListener('resize',()=>{fold();const side=$('sideCategories');if(side&&!narrow.matches)side.open=true})
addEventListener('scroll',()=>{if(opened&&!narrow.matches)fold()},{passive:true})
let large=false,page=1,sku=null
const homePath='<a href="#inicio">Inicio</a>'
const pathFor=i=>'#/producto/'+i
const delivery='<a href="#/entregas">Ver opciones de entrega →</a>'
function picture(i){return '<img src="'+src(i)+'" alt="'+p[i][0]+' '+p[i][1]+'">'}
function card(i,home=false){
 const [n,u,v]=p[i],liked=fav.includes(i)
 return `<article class="card"><a class="photo" href="${pathFor(i)}">${picture(i)}</a><button class="fav ${liked?'saved':''}" data-fav="${i}" aria-label="Favorito: ${n} · ${u}" aria-pressed="${liked}">${icon('heart')}</button><a class="name" href="${pathFor(i)}">${n}${home?' · '+u:''}</a><div class="cost">${home?'':'<small>'+u+'</small>'}<b class="price">${money(v)}</b></div>${home?'':'<div class="buy"><button data-add="'+i+'" aria-label="Agregar '+n+' · '+u+'">'+icon('bag')+' Añadir</button><a href="'+pathFor(i)+'">Info</a></div>'}</article>`
}
function detailsPage(i){
 const [name,size,price]=p[i],department=panelIds.find(k=>groups[k].includes(i)),siblings=groups[department],leaf=panels.get(department).flatMap(c=>c[1]).find(k=>groups[k].includes(i))
 const related=[...new Set([...groups[leaf],...siblings])].filter(k=>k!==i).slice(0,4)
 $('crumb').innerHTML=[homePath,linkCat(0),linkCat(department),linkCat(leaf),name].join(' &nbsp; » &nbsp; ')
 $('title').textContent=name
 $('item').innerHTML=`<div class="itemMain"><button class="bigImage" aria-label="Ampliar imagen" data-zoom="${i}">${icon('search')}${picture(i)}</button><div class="description"><p>${linkCat(leaf)} · ${size}</p><p>${restricted(i)?'Venta exclusiva a mayores de 18 años. ':''}Consulta la disponibilidad en tu sucursal Felz.</p><details><summary>Presentación</summary><p>${name} · ${size}</p></details><details><summary>Entrega a domicilio</summary><p>Busca Felz en Uber Eats, Rappi o DiDi. Elige tu sucursal para ver la cobertura y los tiempos de entrega.</p>${delivery}</details><details><summary>Información adicional</summary><p>Precio de referencia en pesos mexicanos. La canasta guarda tu lista en este dispositivo.</p></details><div class="detailPrice">${money(price)} <small>MXN</small></div><div class="itemTools"><input aria-label="Cantidad" type="number" required id="units" min="1" max="99" value="1"><button class="pill" data-add="${i}" data-many="yes">${icon('bag')} Añadir</button><button data-fav="${i}" class="wish" aria-pressed="${fav.includes(i)}" aria-label="Favorito">${icon('heart')}</button></div></div></div><h2>Productos relacionados</h2><div class="related">${related.map(j=>card(j)).join('')}</div>`
}
function arrange(home,q,ids,extra){
 const detail=sku!==null,directory=!home&&!q&&mode===0,side=!home&&!directory&&!detail
 document.body.classList.toggle('directory',directory)
 document.body.classList.toggle('single',detail)
 $('item').hidden=!detail;$('listing').hidden=detail;$('directory').hidden=!directory
 $('storeSide').hidden=!side;$('productPages').hidden=true
 $('all').hidden=home||directory||detail
 $('filters').hidden=home||detail||directory||!ids.length
 $('adultNotice').hidden=detail||!ids.some(restricted)
 $('priceNote').hidden=detail
 $('listing').classList.toggle('withSide',side)
 $('title').setAttribute('role','heading')
 $('title').setAttribute('aria-level',home?'2':'1')
 if(detail){detailsPage(sku);return}
 const parent=owner.get(mode)??mode,children=families.find(f=>f[0]===parent)?.[1]||panelIds
 $('crumb').innerHTML=[homePath,...(mode===0&&!q?[]:[linkCat(0)]),...(!q&&parent!==mode?[linkCat(parent)]:[]),q?'Búsqueda':$('title').textContent].join(' &nbsp; » &nbsp; ')
 if(directory){
 const mosaics=['tile t3','tile t1','tile t2','scene s0','tile t0','homeProducts','scene s1','scene s6']
 $('directory').innerHTML='<h2>Departamentos de Felz</h2><div class="deptCards">'+[...panelIds,6,7].map((id,j)=>linkCat(id,'<span class="'+mosaics[j]+'">'+(j===5?picture(56)+picture(46):'')+'</span><b>'+cats[id]+'</b>')).join('')+'</div><h2>Favoritos de Felz</h2>'
 }
 if(side){
 const head=panels.has(parent)?parent:0
 $('storeSide').innerHTML='<details id="sideCategories" '+(innerWidth>900?'open':'')+'><summary>Categorías</summary><div>'+linkCat(head,cats[head],'rootCat')+children.map(i=>linkCat(i,cats[i],mode===i?'chosen':'')).join('')+'</div></details><div class="coverage"><b>Entrega a domicilio</b>'+delivery+'</div>'
 }
 const limit=large?12:25,showAll=home||directory
 const pages=Math.max(1,Math.ceil(ids.length/limit));page=Math.min(page,pages)
 const start=showAll?0:(page-1)*limit,last=showAll?ids.length:Math.min(ids.length,start+limit)
 $('result').textContent=ids.length?'Mostrando '+(start+1)+'–'+last+' de '+ids.length+(extra?' con precio':' resultados'):''
 $('listing').classList.toggle('large',large&&!showAll)
 $('fine').setAttribute('aria-pressed',String(!large));$('coarse').setAttribute('aria-pressed',String(large))
 if(!showAll&&pages>1){$('productPages').hidden=false;$('productPages').innerHTML=Array.from({length:pages},(_,k)=>'<button data-page="'+(k+1)+'" aria-current="'+(page===k+1?'page':'false')+'">'+(k+1)+'</button>').join('')}
 $('grid').innerHTML=ids.slice(start,last).map(i=>card(i,home)).join('')||'<p style="grid-column:1/-1">'+(mode===-2?'Toca el corazón de un producto para guardarlo aquí.':'No encontramos ese producto. Prueba con otra marca o presentación.')+'</p>'
}

function render(){
$('infoPage').hidden=true;$('infoPage').innerHTML='';$('catalog').hidden=false
let q=$('q').value.trim(),terms=searchTerms(q)
let ids=mode===-1?order.slice(0,18):mode===-2?order.filter(i=>fav.includes(i)):
 order.filter(i=>(!mode||(!panels.has(mode)&&p[i][3]===mode)||groups[mode]?.includes(i))&&matchesTerms(terms,searchIndex[i]))
let home=mode===-1
$('hero').hidden=!home;$('lower').hidden=!home;$('crumb').hidden=home;$('filters').hidden=home
document.body.classList.toggle('browsing',!home)
const extra=inStore(q,ids)
$('adultNotice').hidden=!ids.some(restricted)
$('result').textContent=ids.length+' producto'+(ids.length===1?'':'s')+(extra?' con precio':'')
if(!home){let sort=$('sort').value;if(sort==='abc')ids.sort((a,b)=>p[a][0].localeCompare(p[b][0],'es'));else if(sort!=='default')ids.sort((a,b)=>(p[a][2]-p[b][2])*(sort==='asc'?1:-1))}
$('title').textContent=q?'Resultados para «'+q+'» ('+(ids.length+extra)+')':mode===-1?'Favoritos de Felz':mode===-2?'Mis favoritos':cats[mode]
$('all').textContent=mode===0&&!q?'Volver al inicio':'Ver todo el súper'
document.querySelector('.shelf').classList.toggle('roll',mode===-1);document.querySelectorAll('nav .trigger').forEach(b=>b.classList.toggle('active',+b.dataset.group===(owner.get(mode)??mode)))
arrange(home,q,ids,extra)
updateBadges()}
function show(m){
let hash=m===-1?'#inicio':m===-2?'#favoritos':'#/'+slugs[m]
if(location.hash===hash)route();else location.hash=hash
}
function route(){
menu(false);if($('drawer').open)$('drawer').close()
let hash=location.hash,anchor=['#revista','#departamentos','#nosotros','#entregas'].includes(hash)?$(hash.slice(1)):null
if(Object.hasOwn(felzPages,hash)){
 const [title,content]=felzPages[hash]
 mode=-1;sku=null;page=1;$('q').value='';$('sort').value='default'
 for(const id of ['hero','lower','catalog'])$(id).hidden=true
 for(const name of ['browsing','directory','single'])document.body.classList.toggle(name,false)
 document.querySelectorAll('nav .trigger').forEach(b=>b.classList.toggle('active',false))
 const info=$('infoPage')
 info.innerHTML='<div class="infoPath"><a href="#inicio">Inicio</a> / '+title+'</div><h1>'+title+'</h1>'+content
 info.hidden=false;document.title=title+' | Felz'
 updateBadges();toast.hidden=true;window.scrollTo(0,0);sticky();return
}
const query=hash.startsWith('#/buscar?')?new URLSearchParams(hash.slice(9)).get('q')?.slice(0,120):''
const match=hash.match(/^#\/producto\/(\d+)$/)
sku=match&&order.includes(+match[1])?+match[1]:null
page=1
mode=query?0:sku!==null?-3:hash==='#favoritos'?-2:hash.startsWith('#/')?slugs.indexOf(hash.slice(2)):-1
$('q').value=query||''
const state=typeof history==='undefined'?null:history.state
$('sort').value=state?.sort||'default'
page=state?.page||1
render()
document.title=mode===-1?'Felz | Tu tienda de la esquina':$('title').textContent+' | Felz'
$('grid').scrollLeft=0
if(anchor)anchor.scrollIntoView();else window.scrollTo(0,0);sticky();toast.hidden=true
}
window.addEventListener('hashchange',route)
function rememberView(){
 history.replaceState({...history.state,page,sort:$('sort').value},'')
}
$('sort').onchange=()=>{page=1;render();rememberView()}
function panel(label,html){$('heading').textContent=label;$('body').innerHTML=html;if(!$('drawer').open){$('drawer').showModal();$('drawer').scrollTop=0}}
function basket(review=false){let sum=0,html=Object.keys(cart).map(i=>{let [n,u,v]=p[i],qty=cart[i];sum+=qty*v;return `<div class="line"><img src="${src(i)}" alt=""><div><b>${n}</b><small>${u}</small>${review?qty+(qty===1?' unidad':' unidades'):`<div class="qty"><button data-minus="${i}" aria-label="Quitar ${n}">−</button>${qty}<button data-add="${i}" aria-label="Sumar ${n}">+</button></div>`}</div><b>${money(qty*v)}</b></div>`}).join('')
panel(review?'Mi lista de compra':'Mi canasta',sum?html+`<div class="head total">Subtotal <b>${money(sum)}</b></div><p class="note">Precios de referencia en MXN. Tu lista se guarda en este dispositivo. No se envían pedidos ni se realizan cobros.</p><button class="pill" data-act="${review?'edit':'review'}">${review?'Editar canasta':'Revisar lista'}</button><button class="pill secondary" data-act="copy">Copiar lista</button><button class="pill secondary" data-act="exit">Seguir explorando</button>`:'<p>Tu canasta está vacía.</p><button class="pill" data-act="shop">Explorar productos</button>')}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset
if(d.jump)$(d.jump).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
if('cat'in d)show(+d.cat)
if('fav'in d){
 const i=+d.fav,liked=!fav.includes(i)
 fav=liked?fav.concat(i):fav.filter(n=>n!==i)
 if(mode===-2){save();render()}
 else{
  document.querySelectorAll('[data-fav="'+i+'"]').forEach(el=>{
   el.setAttribute('aria-pressed',String(liked))
   if(el.classList.contains('fav'))el.classList.toggle('saved',liked)
  })
  save()
 }
}
if('zoom'in d)panel(p[d.zoom][0],'<div class="zoomImage">'+picture(+d.zoom)+'</div>')
if(b.id==='fine'||b.id==='coarse'){large=b.id==='coarse';page=1;render();rememberView()}
if(d.page){page=+d.page;render();rememberView();$('title').scrollIntoView({block:'start'})}
if('add'in d||'minus'in d){let i=d.add??d.minus;let units=d.many?$('units'):null;if(units&&!units.reportValidity())return;cart[i]=(cart[i]||0)+('add'in d?(units?Number(units.value)||1:1):-1);if(cart[i]<=0)delete cart[i];save();if($('drawer').open){
 if(b.closest('.recipe')){b.textContent='En canasta · '+cart[i]+'  +';b.setAttribute('aria-label','Añadir otra unidad de '+p[i][0])}
 else {basket();$('drawer').querySelector('[data-'+('minus'in d?'minus':'add')+'="'+i+'"]')?.focus({preventScroll:true})}
}else notifyCart(+i)}
if(d.act==='review'||d.act==='edit'){basket(d.act==='review');$('drawer').scrollTop=0;$('close').focus({preventScroll:true})}
if(d.act==='exit'||d.act==='shop'||b.id==='close')$('drawer').close()
if(d.act==='shop')show(0);if(b.id==='explore')show([10,5,panelIds[2]][slide]);if(d.slide)rotate(+d.slide);if(d.move)move(+d.move)
if(b.id==='menu')menu(!$('nav').classList.contains('open'));if(b.id==='all')show(mode===0&&!$('q').value?-1:0)
if(b.id==='likes')show(-2)
if(b.id==='bag'||d.act==='bag'){toast.hidden=true;basket();$('drawer').scrollTop=0}
if(d.act==='copy')copyList(b)
if(d.scroll)scrollDepartments(+d.scroll)

if('read'in d)readStory(+d.read)})
$('drawer').onclick=e=>{if(e.target===$('drawer')&&e.clientX<$('drawer').getBoundingClientRect().left)$('drawer').close()}
$('search').onsubmit=e=>{e.preventDefault();if(!$('q').value.trim())return show(0);$('q').blur();window.scrollTo(0,0)}
function exitSearch(){
 if(location.hash.startsWith('#/buscar?')){
  history.replaceState(null,'',history.state?.originHash||'#inicio')
 }
 route()
}
$('q').oninput=()=>{
 const value=$('q').value.trim()
 if(!value){exitSearch();return}
 const editing=location.hash.startsWith('#/buscar?')
 const originHash=editing?history.state?.originHash:location.hash
 if(!editing)$('sort').value='default'
 history[editing?'replaceState':'pushState']({originHash,sort:$('sort').value},'','#/buscar?'+new URLSearchParams({q:value}))
 menu(false);sku=null;page=1;mode=0;render()
 document.title=$('title').textContent+' | Felz'
 if(scrollY>250)window.scrollTo(0,0)
}
$('q').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();exitSearch()}})
let slide=0
function rotate(step){
slide=(slide+step+3)%3
const banner=document.querySelector('.banner')
banner.style.backgroundImage=['','linear-gradient(90deg,#061341aa,transparent),url(tienda.avif)','linear-gradient(90deg,#071541bb,transparent),url(barrio.jpg?v=6)'][slide]
banner.style.backgroundSize=slide===2?'cover,max(306vw,1280px) auto':'cover'
banner.style.backgroundPosition=slide===2?'center':''
banner.querySelector('h1').innerHTML=['Navidad en<br>Felz','Tu despensa<br>en Felz','Botanas para<br>compartir'][slide]
}
function move(n){let g=$('grid'),x=g.scrollLeft+n*(g.children[1].offsetLeft-g.children[0].offsetLeft)
g.scrollTo({left:x<0?g.scrollWidth:g.scrollLeft+g.clientWidth>=g.scrollWidth-2&&n>0?0:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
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
const departments=[[panelIds[0],'tile t3'],[1,'tile t1'],[panelIds[2],'tile t2'],[panelIds[3],'scene s0'],[5,'tile t0'],[6,'scene s1'],[7,'scene s6'],[8,'scene s2'],[panelIds[5],'homeProducts']]
$('verBotanas').dataset.cat=panelIds[2]
$('barTile').dataset.cat=panelIds[0]
$('snackTile').dataset.cat=panelIds[2]
$('departGrid').innerHTML=departments.map(([id,photo])=>'<button data-cat="'+id+'"><span class="'+photo+'">'+(photo==='homeProducts'?'<img src="'+src(56)+'" alt=""><img src="'+src(46)+'" alt="">':'')+'</span><span>'+cats[id]+'</span></button>').join('')
function scrollDepartments(step){
 let el=$('departGrid'),max=el.scrollWidth-el.clientWidth
 let delta=el.children[1].offsetLeft-el.children[0].offsetLeft
 el.scrollTo({left:step>0&&el.scrollLeft>=max-2?0:step<0&&el.scrollLeft<2?max:el.scrollLeft+step*delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
const recipes=[
 [3,'Botanas para compartir','Para dos · 5 minutos','Papas con sal, botanas de maíz y refrescos.',['Sirve las papas y los triángulos de maíz por separado.','Acompaña con refrescos bien fríos.'],[3,16,0,1]],
 [5,'Marías con leche','Para uno · 2 minutos','Galletas Marías y un vaso de leche.',['Elige leche entera o deslactosada.','Sumerge cada galleta justo antes de comerla para que conserve su textura.'],[13,6,7]],
 [1,'Pan de caja con frijoles','Para uno · 10 minutos','Dos rebanadas de pan de caja, frijoles bayos y jalapeños.',['Calienta y machaca los frijoles con un poco de su caldo.','Tuesta las rebanadas y unta los frijoles.','Añade jalapeños picados al gusto.'],[9,10,18,19]],
 [2,'Hielos de mango','Para dos · 4 horas de congelación','Jugo de mango.',['Llena una charola para hielos con jugo de mango.','Congela hasta que los cubos estén firmes.','Úsalos para enfriar el resto del jugo sin diluirlo.'],[14,15]]
]
function readStory(index){
 let [pic,title,portions,ingredients,steps,products]=recipes[index]
 panel('Dentro de Felz','<div class="recipe"><div class="scene s'+pic+'"></div><h3>'+title+'</h3><p>'+portions+'</p><h3>Ingredientes</h3><p>'+ingredients+'</p><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><h3>Encuentra en Felz</h3>'+products.map(i=>'<div class="line"><img src="'+src(i)+'" alt=""><div>'+p[i][0]+'<small>'+p[i][1]+'</small></div><button data-add="'+i+'">Agregar · '+money(p[i][2])+'</button></div>').join('')+'<button class="pill" data-act="bag">Ver canasta</button></div>')
 $('drawer').scrollTop=0
}
$('strip').innerHTML=[[7,5],[6,7],[2,8],[4,panelIds[2]],[0,panelIds[3]],[1,6],[3,11],[5,7],[8,0]].map(([image,id])=>image===8?'<a href="#/entregas" aria-label="Entrega a domicilio" class="scene s8"></a>':'<button aria-label="'+cats[id]+'" class="scene s'+image+'" data-cat="'+id+'"></button>').join('')
function swipe(el,fn){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)*1.4)fn(Math.sign(dx))})}
swipe(document.querySelector('.banner'),rotate)


document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 if(a.hash==='#contenido'){e.preventDefault();$('contenido').focus();$('contenido').scrollIntoView();return}
 if(location.hash===a.hash){e.preventDefault();route()}
})
route()
