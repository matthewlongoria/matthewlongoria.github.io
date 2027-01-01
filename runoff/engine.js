// Field & Signal | Synthetic catchment. Distance in ft, time in seconds.
// Arrays use row-major order, +y downstream. Flow samples are interval means.
export const N = 128, acres = 10, dt = 5;
const count = N*N, area = acres*43560/count;
export const dx = Math.sqrt(area);
export const inlets = [40,84,127].map(y => y*N+64);
export const outfall = {x:64, y:143}; // grid coordinates beyond the southern edge
export const covers = [
  {name:'Grass', C:0.20, fps:0.48},
  {name:'Pavement', C:0.90, fps:2.4},
  {name:'Roof', C:0.95, fps:1.8}
];
const pipeSpeed = 5, spillSpeed = 1.4;
export const capacity = 6, storage = 240; // cfs and ft³ per inlet
const array = n => new Float64Array(n);
const maxOf = a => a.reduce((m,v)=>Math.max(m,v),0);
const raw = array(count), developed = new Uint8Array(count);
export const lots = [];
for(let i=0;i<count;i++){
  const x=i%N, y=i>>7;
  // Crossfall to a collecting street, with a shallow isolated depression.
  raw[i]=100+dx*(0.01*(127-y)+0.032*Math.abs(x-64))
    -1.1*Math.exp(-((x-29)**2+(y-63)**2)/10);
  if(Math.abs(x-64)<=3 || y%32<6 || x<4 || x>=124) developed[i]=1;
}
for(const left of [4,23,42,68,87,106]){
  for(let top=6;top<N;top+=32){
    for(const y of [top,top+13]){
      lots.push({x:left,y,width:18,height:13});
      for(let b=0;b<13;b++) for(let a=0;a<18;a++){
        const i=(y+b)*N+left+a;
        if(a>=3 && a<15 && b>=2 && b<11) developed[i]=2;
        else if(a>=6 && a<10 && (y===top?b<2:b>=11)) developed[i]=1;
      }
    }
  }
}
function neighbors(i, visit){
  for(let v=-1;v<=1;v++) for(let u=-1;u<=1;u++){
    const j=i+v*N+u;
    if(j>=0 && j<count && Math.abs(j%N-i%N)<=1 && i!==j)
      visit(j,u&&v?Math.SQRT2:1);
  }
}
// Priority flood from the sole surface exit. Closed divides elsewhere.
// A tiny positive rise resolves filled flats without cycles.
function terrain(){
  const z=raw.slice(), seen=new Uint8Array(count), heap=[];
  function push(i){
    seen[i]=1;
    let k=heap.length;
    while(k && z[heap[(k-1)>>1]]>z[i]){
      heap[k]=heap[(k-1)>>1];
      k=(k-1)>>1;
    }
    heap[k]=i;
  }
  const exit=inlets[2];
  push(exit);
  while(heap.length){
    const i=heap[0], tail=heap.pop();
    if(heap.length){
      let k=0;
      while(2*k+1<heap.length){
        let j=2*k+1;
        if(j+1<heap.length && z[heap[j+1]]<z[heap[j]]) j++;
        if(z[heap[j]]>=z[tail]) break;
        heap[k]=heap[j]; k=j;
      }
      heap[k]=tail;
    }
    neighbors(i,j=>{
      if(!seen[j]){
        z[j]=Math.max(z[j],z[i]+1e-6);
        push(j);
      }
    });
  }
  const next=new Int32Array(count).fill(-1), length=array(count);
  for(let i=0;i<count;i++){
    let best=0;
    neighbors(i,(j,d)=>{
      const slope=(z[i]-z[j])/(dx*d);
      if(slope>best){best=slope; next[i]=j; length[i]=dx*d;}
    });
    if(i!==exit && next[i]<0) throw Error('Unresolved sink at '+i);
  }
  return {raw,z,next,length};
}
export const grid=terrain();
const order=Array.from(grid.z.keys()).sort((a,b)=>grid.z[a]-grid.z[b]);
export const receiver=new Uint8Array(count);
function surface(cover){
  const seconds=array(count), lag=new Uint32Array(count);
  for(const i of order){
    const k=inlets.indexOf(i), j=grid.next[i];
    if(k>=0) receiver[i]=k;
    else {
      receiver[i]=receiver[j];
      seconds[i]=seconds[j]+grid.length[i]/covers[cover[i]].fps;
    }
    lag[i]=Math.round(seconds[i]/dt);
  }
  return {cover,seconds,lag};
}
export const scenarios={Pasture:surface(new Uint8Array(count)), Developed:surface(developed)};
export const uniform=(rate,duration)=>({duration, rain:()=>rate});
// Normalized centers and radius in site widths. Smooth finite storm footprint.
export function cell(from,to=from,radius=0.4,rate=6,duration=300){
  return {duration,rain(x,y,t){
    const u=x-from[0]-(to[0]-from[0])*t/duration;
    const v=y-from[1]-(to[1]-from[1])*t/duration;
    return rate*Math.max(0,1-(u*u+v*v)/(radius*radius));
  }};
}
const bins=(distance,speed)=>Math.max(1,Math.round(distance/speed/dt));
const pipe=inlets.map(i=>bins((outfall.y-(i>>7))*dx,pipeSpeed));
const spill=inlets.map((i,k)=>bins(((k<2?inlets[k+1]>>7:outfall.y)-(i>>7))*dx,spillSpeed));

// Compute in advance, independent of rendering. All queues and storage use ft³.
export function simulate(name,storm,{limits=true,C,capacities=[capacity,capacity,capacity]}={}){
  const s=scenarios[name];
  if(!s || !(storm.duration>0 && Number.isFinite(storm.duration)) ||
    (C!==undefined && !(C>=0 && C<=1))) throw Error('Invalid event parameters');
  const wet=Math.ceil(storm.duration/dt);
  const n=wet+maxOf(s.lag)+spill.reduce((a,b)=>a+b)+maxOf(pipe)
    +3*Math.ceil(storage/(capacity*dt))+2;
  const nodes=inlets.map(()=>({queue:array(n),arrival:array(n),capture:array(n),
    pond:array(n),bypass:array(n)}));
  const outlet=array(n), flow=array(n), rain=array(n), losses=array(n);
  const inMotion=array(n); // range additions over occupied travel intervals
  for(let t=0;t<wet;t++){
    const width=Math.min(dt,storm.duration-t*dt);
    for(let i=0;i<count;i++){
      const r=storm.rain((i%N+0.5)/N,((i>>7)+0.5)/N,t*dt+width/2);
      if(!(r>=0 && Number.isFinite(r))) throw Error('Invalid rainfall');
      if(!r) continue;
      const vol=r*area*width/43200;
      const runoff=vol*(C??covers[s.cover[i]].C);
      rain[t]+=vol;
      losses[t]+=vol-runoff;
      const arrival=t+s.lag[i];
      nodes[receiver[i]].queue[arrival]+=runoff;
      inMotion[t]+=runoff;
      inMotion[arrival]-=runoff;
    }
  }
  for(let k=0;k<3;k++){
    const a=nodes[k], target=k===2?outlet:nodes[k+1].queue;
    let pond=0;
    for(let t=0;t<n;t++){
      const available=a.queue[t]+pond;
      const take=limits?Math.min(available,capacities[k]*dt):available;
      pond=Math.min(storage,available-take);
      const excess=available-take-pond;
      a.arrival[t]=a.queue[t]/dt;
      a.capture[t]=take/dt;
      a.pond[t]=pond;
      a.bypass[t]=excess/dt;
      inMotion[t]+=take+excess;
      if(take) {
        outlet[t+pipe[k]]+=take;
        inMotion[t+pipe[k]]-=take;
      }
      if(excess) inMotion[t+spill[k]]-=excess;
      if(excess) target[t+spill[k]]+=excess;
    }
  }
  // Sum volumes occupying travel intervals independently of the outflow ledger.
  const stored=array(n);
  let transit=0, input=0, lost=0, output=0, worst=0, peak=0, time=0;
  for(let t=0;t<n;t++){
    input+=rain[t]; lost+=losses[t]; output+=outlet[t];
    transit+=inMotion[t];
    stored[t]=transit+nodes[0].pond[t]+nodes[1].pond[t]+nodes[2].pond[t];
    if(input) worst=Math.max(worst,Math.abs(input-lost-output-stored[t])/input);
    flow[t]=outlet[t]/dt;
    peak=Math.max(peak,flow[t]);
  }
  // First interval ending at the maximum, ignoring floating-point noise.
  if(peak) time=(flow.findIndex(q=>q>=peak*(1-1e-12))+1)*dt;
  return {name,capacities,nodes,flow,stored,peak,time,input,lost,output,worst};
}
export function checks(){
  const rational=simulate('Developed',uniform(4,3600),{limits:false,C:0.6});
  const expected=0.6*4*acres*43560/43200;
  const plateau=rational.flow.slice(3000/dt,3600/dt);
  const storm=uniform(4,300);
  const pasture=simulate('Pasture',storm), built=simulate('Developed',storm);
  const stress=simulate('Developed',uniform(12,600));
  const sweep=reverse=>simulate('Developed',cell(reverse?[.5,1]:[.5,0],
    reverse?[.5,0]:[.5,1],.52,8,300));
  const down=sweep(false), up=sweep(true);
  const runs=[rational,pasture,built,stress,down,up];
  const error=Math.max(...runs.map(r=>Math.max(r.worst,
    Math.abs(r.input-r.lost-r.output)/r.input,Math.abs(r.stored.at(-1))/r.input)));
  const pass=[
    plateau.every(q=>Math.abs(q-expected)/expected<0.001),
    error<0.01 && stress.nodes.every(a=>maxOf(a.bypass)>0),
    built.peak>pasture.peak && built.time<pasture.time,
    Math.abs(down.input-up.input)/down.input<1e-9 && down.peak>up.peak
  ];
  return {pass,error,expected,plateau,groups:[[pasture,built],[down,up],[rational],[stress]]};
}
