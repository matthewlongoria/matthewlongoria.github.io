import {capacity,storage,cell,uniform,simulate,dt} from './engine.js?v=3';
const $=s=>document.querySelector(s),map=$('#map'),select=$('select'),svg=$('#graph');
const names=['Pasture','Developed'],colors=['#91e3c9','#ffbf81'];
const clock=t=>[Math.floor(t/60),Math.floor(t%60)].map(v=>String(v).padStart(2,'0')).join(':');
let scene,storm,runs,active=1,t=0,end=0,playing=false,last=0,orbit=false,drag;
const fmt=n=>n.toFixed(2);
let scale;
function chart(){
 const w=svg.clientWidth,h=svg.clientHeight;
 const ymax=Math.max(4,Math.ceil(Math.max(...runs.map(a=>a.peak))/4)*4);
 const x=seconds=>30+(w-48)*seconds/end,y=q=>h-24-(h-43)*q/ymax;
 scale=x;
 const label=(a,b,v)=>'<text fill="#a6bdcd" text-anchor="middle" x="'+a+'" y="'+b+'">'+v+'</text>';
 let html='';
 for(let j=0;j<=4;j++){
  const q=ymax*j/4;
  html+='<path stroke="#314657" d="M30 '+y(q)+' H'+x(end)+'"/>'+label(13,y(q)+4,q)+label(x(end*j/4),h-5,end*j/240);
 }
 html+=label(w-20,12,'min');
 const shown=challenge&&phase==="plan"?runs.slice(0,1):runs;
 shown.forEach((a,k)=>{
  let path='M30 '+y(0);
  for(let j=0;j<end/dt;j++)path+=' L'+x((j+1)*dt)+' '+y(a.flow[j]||0);
  html+='<path d="'+path+'" fill="none" stroke="'+colors[k]+'" stroke-width="'+(k===active?2.7:1.7)+'"/><circle cx="'+x(a.time)+'" cy="'+y(a.peak)+'" r="3.6" fill="'+colors[k]+'"/>';
 });
 svg.innerHTML=html+'<path id="cursor" stroke="white" stroke-dasharray="3 3" d="M0 13 V'+(h-24)+'" transform="translate('+x(t)+' 0)"/>';
 $('#peaks').innerHTML=shown.map((a,k)=>'<div class="line" style="color:'+colors[k]+'"><b>'+(challenge?['Original','Your plan'][k]:names[k])+'</b><span>'+fmt(a.peak)+' cfs peak · '+clock(a.time)+'</span></div>').join('');
 if(challenge){
  if(phase==="plan"){ $('#summary').textContent="Test your plan to compare peaks. Each inlet stores 240 ft³ before bypass begins.";return; }
  const change=runs[1].peak-runs[0].peak;
  $('#summary').textContent=Math.abs(change)<.005?'Capture more runoff at the inlets to prevent bypass. Watch the outfall peak as you upgrade.':'Peak '+(change>0?'rose':'fell')+' by '+fmt(Math.abs(change))+' cfs. Faster capture can send more water to the outfall at once.';
  return;
 }
 const [p,d]=runs,delta=p.time-d.time;
 $('#summary').textContent=p.peak?'Developed peak is '+(d.peak/p.peak).toFixed(1)+'× the pasture peak, '+(delta?clock(Math.abs(delta))+(delta>0?' earlier.':' later.'):'at the same time.'):'No runoff.';
}
function render(){
 const a=runs[active],step=Math.min(a.flow.length-1,Math.max(0,Math.ceil(t/dt)-1));
 $('#flow').textContent=fmt(a.flow[step]);$('time').textContent=clock(t);
 $('#state').textContent=t>=end?'Complete':!playing?(t?'Paused':'Ready'):t<storm.duration?'Raining':'Draining';
 $('#cursor').setAttribute('transform','translate('+scale(t)+' 0)');
 if(challenge)progress(step);
 scene?.draw(names[active],storm,a,t,step);
}
let animation;
function tick(now){
 if(!playing)return;
 t=Math.min(end,t+(now-last)*.06);last=now;
 if(t>=end){play(false);if(challenge)finish();}else animation=requestAnimationFrame(tick);
 render();
}
function play(value){
 if(value&&!playing){last=performance.now();animation=requestAnimationFrame(tick)}
 if(!value)cancelAnimationFrame(animation);
 playing=value;
 $('#pause').textContent=value?'Ⅱ':'▶︎';
 $('#pause').setAttribute('aria-label',value?'Pause playback':'Resume playback');
}
function replay(start=true){
 t=0;
 names.forEach((n,k)=>$('#'+n).setAttribute('aria-pressed',k===active));
 scene?.prepare(names[active],storm);chart();play(start);render();
}
function run(event,label,start=true){
 storm=event;
 runs=names.map(name=>simulate(name,storm));
 end=Math.max(240,Math.ceil(Math.max(...runs.map(r=>(r.flow.findLastIndex(q=>q>0)+2)*dt))/240)*240);
 $('#event').textContent=label+' · 1 second = 1 storm minute';
 $('#pause').disabled=false;replay(start);
}
function preset(start=true){
 const i=select.selectedIndex;
 if(!i)run(uniform(4,300),'Uniform rain · 4 in/hr for 5 min',start);
 else if(i===3)run(uniform(12,600),'Overload · 12 in/hr for 10 min',start);
 else run(cell([.5,i-1],[.5,2-i],.52,8,300),select.value+' · 8 in/hr center · 5 min',start);
}
function orbitMode(on){
 orbit=on;$('#orbit').setAttribute('aria-pressed',on);map.style.cursor=on?'grab':challenge?'default':'crosshair';
}
$('#orbit').onclick=()=>orbitMode(!orbit);
$('#reset').onclick=()=>{orbitMode(false);scene?.reset();active=1;select.selectedIndex=0;if(challenge)levelStart(level);else preset(false)};
$('#pause').onclick=()=>{if(t>=end)replay();else{play(!playing);render()}};
$('#run').onclick=()=>preset();
select.onchange=()=>preset();
names.forEach((name,k)=>$('#'+name).onclick=()=>{active=k;replay()});
map.onpointerdown=e=>{
 if(!scene||!e.isPrimary||(challenge&&!orbit))return;
 const a=scene.pick(e);if(!orbit&&!a)return;
 map.setPointerCapture(e.pointerId);
 drag={a,b:a,x:e.clientX,y:e.clientY,start:performance.now()};
};
map.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 if(orbit){scene.orbit(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY}
 else drag.b=scene.pick(e)||drag.b;
};
map.onpointercancel=()=>drag=null;
map.onpointerup=e=>{
 if(!drag||!e.isPrimary)return;
 const {a,b,start}=drag;drag=null;if(orbit)return;
 const moving=Math.hypot(a[0]-b[0],a[1]-b[1])>.045;
 const radius=moving ? .38 : .3+Math.min(.45,Math.max(0,performance.now()-start-150)/2300);
 run(cell(a,moving?b:a,radius,8,300),(moving?'Moving':'Local')+' cell · '+Math.round(radius*660)+' ft radius · 8 in/hr center · 5 min');
};
// Inlet upgrade challenge. Each credit increases capture by 2 cfs.
const levels=[
 ['North cloudburst',3,cell([.5,.2],[.5,.2],.46,10),'10 in/hr center over A. Intercept the first surge before it reaches B.'],
 ['Against the flow',5,cell([.5,1],[.5,0],.52,12),'12 in/hr center moving C → B → A. Look for the inlet with the longest overload.'],
 ['Chasing the flood',6,cell([.5,0],[.5,1],.52,12),'12 in/hr center moving A → B → C. Rain and runoff travel together.']
];
let challenge=false,level=0,credits=[0,0,0],best=[0,0,0],base,phase='plan';
try{best=best.map((_,k)=>Number(localStorage.getItem('fs.runoff.v1.'+k))||0)}catch{}
const used=()=>credits.reduce((a,b)=>a+b,0);
const left=()=>levels[level][1]-used();
const limits=()=>credits.map(c=>capacity+2*c);
const ids=['A','B','C'];
ids.forEach((id,k)=>{
 $('#pins').insertAdjacentHTML('beforeend','<button id="pin'+k+'" aria-label="Upgrade inlet '+id+'"></button>');
 $('#stations').insertAdjacentHTML('beforeend','<div class="station"><div class="line"><button aria-label="Remove upgrade from '+id+'">−</button><b></b><button aria-label="Upgrade '+id+'">+</button></div><meter min="0" max="'+storage+'" aria-label="Ponding at '+id+'"></meter><small></small></div>');
 $('#levels').insertAdjacentHTML('beforeend','<button aria-label="Storm '+(k+1)+'">'+(k+1)+'</button>');
 $('#levels').children[k].onclick=()=>levelStart(k);
 const [minus,plus]=$('#stations').children[k].querySelectorAll('button');
 minus.onclick=()=>edit(k,-1);plus.onclick=$('#pin'+k).onclick=()=>edit(k,1);
});
function update(){
 const locked=phase==='run';
 $('#budget').textContent=left()+' / '+levels[level][1]+' credits left';
 $('#rank').textContent='★ '+best.reduce((a,b)=>a+b,0)+' / 9 · Best';
 $('#test').hidden=locked;
 $('#test').textContent=phase==='won'?'Replay':'Test plan';
 $('#clear').disabled=locked;
 $('#next').hidden=phase!=='won';
 $('#next').textContent=level===2?'Play again':'Next storm →';
 $('#skip').hidden=!locked;
 ids.forEach((id,k)=>{
  const row=$('#stations').children[k],pin=$('#pin'+k);
  const [minus,plus]=row.querySelectorAll('button');
  minus.disabled=locked||!credits[k];plus.disabled=pin.disabled=locked||!left();
  row.querySelector('b').textContent=id+' · '+limits()[k];
  pin.textContent=id+' · '+limits()[k]+(plus.disabled?'':' +');
  $('#levels').children[k].setAttribute('aria-pressed',k===level);
 });
}
function progress(step){
 const a=runs[1];
 ids.forEach((id,k)=>{
  const row=$('#stations').children[k],node=a.nodes[k];
  let over=0; if(phase!=='plan')for(let j=0;j<=step;j++)over+=node.bypass[j]*dt;
  row.classList.toggle('hot',over>0);$('#pin'+k).classList.toggle('spill',over>0);
  row.querySelector('meter').value=node.pond[step];
  row.querySelector('small').textContent=phase==='plan'?['Upstream','Middle','Downstream'][k]:over>0?Math.ceil(over)+' ft³ bypass':phase==='run'?Math.round(node.pond[step]/storage*100)+'% full':'No bypass';
 });
}
function edit(k,amount){
 if(phase==='run'||(amount>0&&!left())||(amount<0&&!credits[k]))return;
 credits[k]+=amount;plan();
}
function plan(){
 phase='plan';play(false);t=0;
 $('#report').className='';
 $('#report').textContent='Prevent bypass at all three inlets. Tap + for 2 cfs per credit. Save one credit for ★★★.';
 runs=[base,base];end=duration();update();chart();render();

}
function duration(){
 return Math.max(240,Math.ceil(Math.max(...runs.map(r=>(r.flow.findLastIndex(q=>q>0)+2)*dt))/240)*240);
}
function levelStart(i){
 level=i;active=1;credits=[0,0,0];orbitMode(false);
 const [title,,event,hint]=levels[i];
 storm=event;base=simulate('Developed',storm);
 $('#brief').textContent=(i+1)+'/3 · '+title;
 $('#mission').textContent='Stop the bypass';
 $('#forecast').textContent=hint+' Five minutes of rain. Capacity in cfs.';
 scene?.prepare('Developed',storm);
 plan();
}
$('#test').onclick=()=>{
 const trial=simulate('Developed',storm,{capacities:limits()});
 runs=[base,trial];end=duration();phase='run';
 $('#report').className='';$('#report').textContent='Watch the storage meters. A full inlet can spill to the next one.';
 update();replay();
};
function finish(){
 phase='done';
 const failed=ids.filter((id,k)=>runs[1].nodes[k].bypass.some(q=>q>0));
 if(failed.length){
  $('#report').className='loss';
  $('#report').textContent='Bypass at '+failed.join(', ')+'. Try shifting capacity to '+failed[0]+' first, then retest.';
 }else{
  phase='won';
  const stars=left()>0?3:2;
  best[level]=Math.max(best[level],stars);
  try{localStorage.setItem('fs.runoff.v1.'+level,best[level])}catch{}
  $('#report').className='win';
  $('#report').textContent='★'.repeat(stars)+'☆'.repeat(3-stars)+' No bypass! '+(stars===3?'Efficient design.':'Can you save one credit?')+(best.every(v=>v>0)?' All storms cleared.':'');
 }
 update();
}
$('#skip').onclick=()=>{play(false);t=end;finish();render()};
$('#clear').onclick=()=>levelStart(level);
function mode(game){
 challenge=game;play(false);orbitMode(false);drag=null;
 map.setAttribute('aria-label',game?'Neighborhood with three drainage inlets. Use plus and minus to adjust capacity.':'Tap to make rain or drag a storm across the site.');
 document.body.classList.toggle('game',game);
 $('#missions').setAttribute('aria-pressed',game);
 $('#free').setAttribute('aria-pressed',!game);
 if(game)levelStart(level);else{active=1;preset(false)}
}
$('#missions').onclick=()=>mode(true);$('#free').onclick=()=>mode(false);
$('#next').onclick=()=>levelStart((level+1)%3);
mode(location.hash!=='#free');

new ResizeObserver(chart).observe(svg);
try{
 const {create}=await import('./scene.js?v=3');
 scene=create(map);scene.prepare(names[active],storm);render();
}catch(error){
 console.error(error);
 $('#tip').textContent='3D unavailable. Use the storm presets to compare flow.';
 $('#orbit').disabled=true;$('#stage').hidden=true;
}
