import {districts,sectorAt} from './palette';

const numbered=i=>String(i+1).padStart(2,'0');
const at=id=>document.getElementById(id);
function crop(node,d){
  node.style.setProperty('--left',50*(d.index%3)+'%');
  node.style.setProperty('--top',50*Math.floor(d.index/3)+'%');
}

// Each biome has a curated entrance and equal odds on a fresh departure.
// The optional URL only changes the starting station, never the route.
export function departure(params){
  const choice=params.get('biome')?.toLowerCase();
  const area=districts.find(d=>String(d.index+1)===choice||d.id===choice||d.name.toLowerCase().replaceAll(' ','-')===choice)
         ?? districts[Math.floor(Math.random()*districts.length)];
  crop(at('opening'),area);
  return area.start;
}

export function controls(jump,hold,changeCamera,views){
  const hud=at('controls'),route=at('route'),pause=at('pause'),sound=at('sound');
  const dialog=at('atlas'),stops=at('districts');
  let current,paused=false,dim,view=0;
  const cycle=at('camera');
  cycle.addEventListener('click',()=>{
    view=(view+1)%views.length;
    changeCamera(view);
    cycle.title=views[view]+' · Change camera (C)';
    cycle.setAttribute('aria-label',views[view]+' view. Change camera');
    show();
  });
  const buttons=districts.map(d=>{
    const b=document.createElement('button');
    b.type='button';b.className='stop';b.setAttribute('aria-label',d.name);
    b.setAttribute('aria-keyshortcuts',String(d.index+1));
    crop(b,d);
    b.innerHTML='<span class="art"></span><span class="count">'+numbered(d.index)+'</span><span class="name">'+d.name+'</span>';
    b.addEventListener('click',()=>select(d));
    stops.append(b);return b;
  });
  function show(){
    if(!hud.classList.contains('quiet')&&dim&&performance.now()-dim<250)return;
    hud.classList.remove('quiet');
    dim=performance.now();
  }
  function update(station){
    const d=sectorAt(station+8);
    if(d!==current){
      if(current)buttons[current.index].removeAttribute('aria-current');
      current=d;
      buttons[d.index].setAttribute('aria-current','location');
      at('number').textContent=numbered(d.index);
      at('place').textContent=d.name;
      route.setAttribute('aria-label',d.name+'. Choose a district');
      show();
    }
    if(!paused&&performance.now()-dim>4600)hud.classList.add('quiet');
  }
  function menu(){
    if(dialog.open){dialog.close();return}
    hold(true);
    dialog.showModal();
    buttons[current.index].focus({preventScroll:true});
  }
  function select(d){
    if(dialog.open)dialog.close();
    jump(d.start);show();
  }
  function toggle(){
    paused=!paused;
    const label=paused?'Resume':'Pause';
    pause.setAttribute('aria-label',label);pause.title=label+' (P)';
    pause.classList.toggle('paused',paused);
    hold(paused);show();
  }
  route.addEventListener('click',menu);
  pause.addEventListener('click',toggle);
  at('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{hold(paused);show()});
  document.addEventListener('pointermove',show,{passive:true});
  document.addEventListener('pointerdown',show,{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
    show();
    const key=e.key.toLowerCase();
    if(key==='r')menu();
    else if(/^[1-9]$/.test(key))select(districts[Number(key)-1]);
    else if(dialog.open){
      const i=buttons.indexOf(document.activeElement);
      const cols=getComputedStyle(stops).gridTemplateColumns.split(' ').length;
      const arrow={arrowleft:-1,arrowright:1,arrowup:-cols,arrowdown:cols}[key];
      if(arrow===undefined)return;
      buttons[(Math.max(i,0)+arrow+buttons.length)%buttons.length].focus();
    }else if(key==='p')toggle();
    else if(key==='m')sound.click();
    else if(key==='c')cycle.click();
    else if(key==='h')hud.hidden=!hud.hidden;
    else return;
    e.preventDefault();
  });
  hud.hidden=false;
  return update;
}
