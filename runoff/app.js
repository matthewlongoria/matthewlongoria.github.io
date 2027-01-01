import {cell,uniform,simulate,dt} from './engine.js';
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
 runs.forEach((a,k)=>{
  let path='M30 '+y(0);
  for(let j=0;j<end/dt;j++)path+=' L'+x((j+1)*dt)+' '+y(a.flow[j]||0);
  html+='<path d="'+path+'" fill="none" stroke="'+colors[k]+'" stroke-width="'+(k===active?2.7:1.7)+'"/><circle cx="'+x(a.time)+'" cy="'+y(a.peak)+'" r="3.6" fill="'+colors[k]+'"/>';
 });
 svg.innerHTML=html+'<path id="cursor" stroke="white" stroke-dasharray="3 3" d="M0 13 V'+(h-24)+'" transform="translate('+x(t)+' 0)"/>';
 $('#peaks').innerHTML=runs.map((a,k)=>'<div class="line" style="color:'+colors[k]+'"><b>'+names[k]+'</b><span>'+fmt(a.peak)+' cfs peak · '+clock(a.time)+'</span></div>').join('');
 const [p,d]=runs,delta=p.time-d.time;
 $('#summary').textContent=p.peak?'Developed peak is '+(d.peak/p.peak).toFixed(1)+'× the pasture peak, '+(delta?clock(Math.abs(delta))+(delta>0?' earlier.':' later.'):'at the same time.'):'No runoff.';
}
function render(){
 const a=runs[active],step=Math.min(a.flow.length-1,Math.max(0,Math.ceil(t/dt)-1));
 $('#flow').textContent=fmt(a.flow[step]);$('time').textContent=clock(t);
 $('#state').textContent=t>=end?'Complete':!playing?(t?'Paused':'Ready'):t<storm.duration?'Raining':'Draining';
 $('#cursor').setAttribute('transform','translate('+scale(t)+' 0)');
 scene?.draw(names[active],storm,a,t,step);
}
let animation;
function tick(now){
 if(!playing)return;
 t=Math.min(end,t+(now-last)*.06);last=now;
 if(t>=end)play(false);else animation=requestAnimationFrame(tick);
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
 orbit=on;$('#orbit').setAttribute('aria-pressed',on);map.style.cursor=on?'grab':'crosshair';
}
$('#orbit').onclick=()=>orbitMode(!orbit);
$('#reset').onclick=()=>{orbitMode(false);scene?.reset();active=1;select.selectedIndex=0;preset(false)};
$('#pause').onclick=()=>{if(t>=end)replay();else{play(!playing);render()}};
$('#run').onclick=()=>preset();
select.onchange=()=>preset();
names.forEach((name,k)=>$('#'+name).onclick=()=>{active=k;replay()});
map.onpointerdown=e=>{
 if(!scene||!e.isPrimary)return;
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
preset(false);
new ResizeObserver(chart).observe(svg);
try{
 const {create}=await import('./scene.js');
 scene=create(map);scene.prepare(names[active],storm);render();
}catch(error){
 console.error(error);
 $('#tip').textContent='3D unavailable. Use the storm presets to compare flow.';
 $('#orbit').disabled=true;
}
