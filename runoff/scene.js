import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
import {N,grid,scenarios,lots,inlets,storage,capacity} from './engine.js?v=3';

export function create(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const world=new T.Scene(), camera=new T.OrthographicCamera(-100,100,100,-100,1,700);
 const town=new T.Group(), field=new T.Group();
 world.add(town,field,new T.HemisphereLight(0xd4eaff,0x687389,1.65));
 const sun=new T.DirectionalLight(0xffd6af,2.05);
 sun.position.set(-75,50,25);world.add(sun);
 const V=T.Vector3, color=new T.Color();
 const height=i=>(grid.z[i]-100)*.48;
 const point=i=>new V(i%N-63.5,height(i),Math.floor(i/N)-63.5);
 const idx=(x,z)=>Math.min(127,Math.max(0,Math.floor(z)))*128+Math.min(127,Math.max(0,Math.floor(x)));
 function mesh(geo,mat,parent=world){
  const o=new T.Mesh(geo,mat);parent.add(o);return o;
 }
 const basic=c=>new T.MeshBasicMaterial({color:c});
 const box=new T.BoxGeometry(), tree=new T.IcosahedronGeometry(1,0);
 const roof=new T.CylinderGeometry(1,1,1,3);
 roof.rotateY(Math.PI/2);roof.rotateZ(Math.PI/2);
 const batches=new Map(), dummy=new T.Object3D();
 function part(parent,shape,x,y,z,w,h,d,c){
  const key=parent.id+'-'+shape.id;
  if(!batches.has(key))batches.set(key,{parent,shape,list:[]});
  dummy.position.set(x-64,y,z-64);dummy.scale.set(w,h,d);dummy.updateMatrix();
  batches.get(key).list.push([dummy.matrix.clone(),c]);
 }
 // Separate cell faces share corner elevations, preserving hard cover boundaries.
 const pos=[],shade=[];
 for(let i=0;i<N*N;i++){
  const x=i%128,z=i>>7, land=scenarios.Developed.cover[i];
  const c=land===1?0x465263:0x538574;
  color.set(c).multiplyScalar(.94+.07*Math.sin((x>>3)*5+(z>>3)*7));
  for(const [u,v] of [[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]){
   pos.push(x+u-64,height(idx(x+u,z+v)),z+v-64);shade.push(color.r,color.g,color.b);
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(shade,3));geo.computeVertexNormals();
 const ground=mesh(geo,new T.MeshLambertMaterial({vertexColors:true}),town);
 mesh(geo,new T.MeshLambertMaterial({color:0x699768}),field);
 part(world,box,64,-4,64,128,8,128,0x394a55);
 for(let side=0;side<4;side++)for(let j=0;j<128;j++){
  const x=side<2?127*side:j,z=side<2?j:127*(side-2),h=height(idx(x,z));
  part(world,box,x+.5,h/2-1,z+.5,1,h+1.94,1,0x455965);
 }
 for(const [n,l] of lots.entries()){
  const x=l.x+9,z=l.y+6.5,y=height(idx(x,z)),f=l.y%32===6?-1:1;
  part(town,box,x,y+1,z,12,3.25,9,n%3?0xc3b7a5:0x92a6b6);
  part(town,roof,x,y+3.22,z,12.6,1.5,5.65,n%4?0x394459:0x855b51);
  for(const side of [-1,1])for(const u of [-4,0,4])
    part(town,box,x+u,y+1.4,z+side*4.52,1.65,1.08,.12,(n+u)%3?0xffcf81:0x35485d);
  part(town,box,x-1,y+1,z+f*4.56,1.3,2.1,.15,0x4e5562);
  part(town,box,x+3,y+4,z+1,1,2,1,0x94786b);
 }
 function plant(parent,x,z,s){
  const h=height(idx(x,z));
  part(parent,box,x,h+1,z,.48,2.4,.48,0x645049);
  part(parent,tree,x,h+2.8,z,s,s*1.45,s,x%3<1?0x356456:0x264e4a);
 }
 for(const l of lots)plant(town,l.x+1.5,l.y+4,1.62);
 for(let n=0;n<95;n++){
  const x=(n*53)%124+2,z=(n*23+n*n)%126+1;
  if(Math.abs(x-64)>6)plant(field,x,z,1.4+n%3*.38);
 }
 for(let j=1;j<128;j+=5){
  part(town,box,64.5,height(idx(64,j))+.09,j,.26,.07,2.6,0xf5cb88);
  for(let z=3;z<128;z+=32)if(Math.abs(j-64)>4)
   part(town,box,j,height(idx(j,z))+.14,z,2.4,.05,.2,0xd5d7d3);
 }
 for(const {parent,shape,list} of batches.values()){
  const inst=new T.InstancedMesh(shape,new T.MeshLambertMaterial(),list.length);
  list.forEach(([m,c],i)=>{inst.setMatrixAt(i,m);inst.setColorAt(i,color.set(c))});parent.add(inst);
 }
 const pipe=mesh(new T.CylinderGeometry(1.5,1.5,16,16),new T.MeshLambertMaterial({color:0x99acb7}));
 pipe.rotation.x=Math.PI/2;pipe.position.set(.5,-2,72);
 const stream=mesh(new T.CircleGeometry(1,24),basic(0x5bcced));stream.rotation.x=-Math.PI/2;stream.position.set(.5,-3,82);
 const rings=inlets.map(i=>{
  const ring=mesh(new T.TorusGeometry(1.9,.44,8,32),basic(0x86fff3));
  ring.rotation.x=Math.PI/2;ring.position.copy(point(i));ring.position.y+=.65;
  const pond=mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x38aefb,transparent:true,opacity:.78}));
  pond.rotation.x=-Math.PI/2;pond.position.copy(ring.position);pond.position.y-=.17;
  return {ring,pond};
 });
 const tag=document.createElement('span');tag.textContent='OUTFALL';
 tag.style.cssText='position:absolute;pointer-events:none;font:600 10px system-ui;letter-spacing:1px;color:#b7f3ff;transform:translate(-50%,4px)';
 canvas.after(tag);
 let angle=.48,tilt=.81;
 function frame(){
  const ratio=canvas.clientWidth/canvas.clientHeight;
  const size=Math.max(106/ratio,88+13*Math.cos(tilt));
  Object.assign(camera,{left:-size*ratio,right:size*ratio,top:size,bottom:-size});
  camera.position.setFromSphericalCoords(300,tilt,angle);
  camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  const a=stream.position.clone().project(camera);
  tag.style.left=(a.x+1)*50+'%';tag.style.top=(1-a.y)*50+'%';
  rings.forEach(({ring},i)=>{
   const button=document.getElementById('pin'+i);
   if(!button)return;
   const p=ring.position.clone().project(camera);
   button.style.left=(p.x+1)*50+'%';button.style.top=(1-p.y)*50+'%';
  });
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);renderer.render(world,camera);
 }
 new ResizeObserver(frame).observe(canvas);frame();
 const ray=new T.Raycaster();
 function pick(e){
  const r=canvas.getBoundingClientRect();
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera);
  const hit=ray.intersectObject(ground,false)[0];
  return hit?[(hit.point.x+64)/128,(hit.point.z+64)/128]:null;
 }
 function cloud(n,rain){
  const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*3),3);
  g.setAttribute('position',p);
  const obj=rain?new T.LineSegments(g,new T.LineBasicMaterial({color:0xc8eaff,opacity:.56,transparent:true})):
    new T.Points(g,new T.PointsMaterial({color:0x66eaff,size:3.4,sizeAttenuation:false}));
  obj.frustumCulled=false;world.add(obj);return {p,g};
 }
 const drops=cloud(2000,true),water=cloud(1600,false);
 let paths=[];
 function prepare(name,storm){
  town.visible=name==='Developed';field.visible=!town.visible;
  paths=[];
  const s=scenarios[name];
  for(let k=0;k<1600;k++){
   let i=(k*7919)%16384;
   const start=(k*137.31)%storm.duration;
   if(!storm.rain((i%128+.5)/128,((i>>7)+.5)/128,start))continue;
   const path=[];
   while(!inlets.includes(i)){
    path.push(i);i=grid.next[i];
   }
   path.push(i);paths.push({start,path});
  }
 }
 function draw(name,storm,r,t,step){
  const s=scenarios[name];
  rings.forEach(({ring,pond},k)=>{
   const a=r.nodes[k],f=a.pond[step]/storage,load=Math.min(1,a.capture[step]/r.capacities[k]);
   ring.material.color.set(0x86fff3).lerp(color.set(0xff9b46),load**3);
   ring.scale.setScalar(1+.38*load**3);pond.visible=f>0;pond.scale.set(2+3*f,2+5*f,1);
  });
  stream.scale.setScalar(1.6+Math.sqrt(r.flow[step]));
  let n=0;
  if(t>0 && t<storm.duration)for(let k=0;k<1000;k++){
   const x=128*((k*.754877666)%1),z=128*((k*.569840296)%1);
   if(!storm.rain(x/128,z/128,t))continue;
   const h=height(idx(x,z))+((k*13.939-t*.55)%24+24)%24;
   drops.p.setXYZ(n++,x-64,h,z-64);drops.p.setXYZ(n++,x-64.35,h+2,z-64);
  }
  drops.g.setDrawRange(0,n);drops.p.needsUpdate=true;n=0;
  for(const {start,path} of paths){
   const remaining=s.seconds[path[0]]+start-t;
   if(t<start || remaining<=0)continue;
   let lo=0,hi=path.length-1;
   while(hi-lo>1){const m=(lo+hi)>>1;if(s.seconds[path[m]]>remaining)lo=m;else hi=m;}
   const i=path[lo],j=path[hi],u=(s.seconds[i]-remaining)/(s.seconds[i]-s.seconds[j]);
   const p=point(i).lerp(point(j),u);
   water.p.setXYZ(n++,p.x,p.y+(s.cover[i]===2?5:.38),p.z);
  }
  water.g.setDrawRange(0,n);water.p.needsUpdate=true;renderer.render(world,camera);
 }
 return {draw,prepare,pick,orbit(x,y){angle-=x*.009;tilt=T.MathUtils.clamp(tilt+y*.008,.3,1.25);frame()},
 reset(){angle=.48;tilt=.81;frame()}};
}
