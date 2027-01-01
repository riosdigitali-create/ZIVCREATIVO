const byId = id => document.getElementById(id);
const destinations = [['Tu web',''], ['Mercado Libre','mercadolibre.com.mx'], ['Amazon','amazon.com.mx'], ['Walmart','walmart.com.mx'], ['Coppel','coppel.com']];
const initialChannels = destinations.map((_, index) => index);
const selected = new Set(initialChannels);
const action = byId('seller-action');
let mode = 'upload';
const brandAssets = {'mercadolibre.com.mx':'assets/marcas/mercadolibre.png','amazon.com.mx':'assets/marcas/amazon.png','walmart.com.mx':'assets/marcas/walmart.svg','coppel.com':'assets/marcas/coppel.svg'};
const logo = (domain) => domain ? '<img class="demo-brand" alt="" src="'+brandAssets[domain]+'">' : '<span aria-hidden="true">◎</span>';
function renderChoices() {
  byId('channel-list').innerHTML = destinations.map(([name,domain],i) =>
    '<button type="button" data-index="'+i+'" aria-pressed="'+selected.has(i)+'" '+(i===0?'disabled':'')+'>'+logo(domain)+name+'<b>'+(selected.has(i)?'✓':'+')+'</b></button>'
  ).join('');
}
byId('channel-list').onclick = event => {
  const button = event.target.closest('button');
  if (!button || mode !== 'select') return;
  const index = Number(button.dataset.index);
  if (index === 0) return;
  if (selected.has(index)) selected.delete(index); else selected.add(index);
  button.setAttribute('aria-pressed',String(selected.has(index)));
  button.querySelector('b').textContent=selected.has(index)?'✓':'+';
};
function showRoute() {
  const entries = destinations.filter((_,i)=>selected.has(i));
  byId('shelves').innerHTML=entries.map(([name,domain]) =>
    '<article data-channel="'+(domain || 'web')+'"><div>'+logo(domain)+' '+name+'</div><img src="assets/chancla.webp" alt=""><b>Chancla azul</b><span>$890 MXN</span><small>✓ Publicación simulada</small></article>'
  ).join('');
  byId('dispatch').hidden=false;
}
action.onclick=()=>{
  if(mode==='upload'){
    mode='select';
    byId('product-sheet').hidden=false; byId('targets').hidden=false;
    byId('phase').textContent='02 / CANALES'; byId('seller-title').textContent='Ficha lista';
    byId('seller-hint').textContent='Elige tus escaparates.'; action.textContent='Publicar mercancía';
    renderChoices();
    byId('dispatch').hidden=true;
    byId('shelves').replaceChildren();
  } else if(mode==='select'){
    mode='done'; byId('targets').hidden=true; byId('phase').textContent='03 / PUBLICACIÓN';
    byId('seller-title').textContent='Del panel al escaparate'; byId('seller-hint').textContent='Una ficha. '+selected.size+' '+(selected.size===1?'destino.':'destinos.');
    showRoute(); byId('seller-status').textContent='Simulación · Sin publicaciones reales. Demostración completada.'; action.textContent='Volver a probar';
    byId('demo-close').hidden=false;
    document.dispatchEvent(new CustomEvent('ziv:demo-completed'));
    action.focus({preventScroll:true});
  } else {
    mode='upload'; selected.clear();initialChannels.forEach(index => selected.add(index));
    for(const id of ['dispatch','targets','product-sheet','demo-close']) byId(id).hidden=true;
    byId('phase').textContent='01 / PRODUCTO';byId('seller-title').textContent='Nueva mercancía';
    byId('seller-hint').textContent='Prueba con esta chancla.';action.textContent='Subir mercancía';
    byId('seller-status').textContent='Simulación · Sin publicaciones reales';
  }

  action.closest('.seller').dataset.phase=mode;
  const target=byId(mode==='done'?'dispatch':mode==='select'?'seller-title':'simulador');
  requestAnimationFrame(()=>{
    const b=target.getBoundingClientRect(),h=window.zivScrollMetrics().height;
    if(mode==='done'||b.top<75||b.bottom>h-35||action.getBoundingClientRect().bottom>h-25)
      target.scrollIntoView({block:'start',behavior:document.body.classList.contains('paused')?'instant':'smooth'});
  });
};
