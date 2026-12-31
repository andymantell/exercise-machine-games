// How large each version of a plant looks from the side, against the full clump of plants.js: width, height and the root of the area. All should be near 1, or
// plants change size as one draws nearer or away.   node tools/scenery/outlines.mjs
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const D = `${import.meta.dirname}/../../src/scenery/`; mkdirSync(D + '.tmp', { recursive: true });
const mk=(f,x)=>{writeFileSync(D+'.tmp/'+f,readFileSync(D+f,'utf8').replaceAll("'../app/","'../../app/").replaceAll("'./","'../")+`\nexport{${x}};`)};
mk('leaves.js','crown as crownL,wall as wallL');mk('plants.js','crown as crownP');
const L = await import(D + '.tmp/leaves.js'), P = await import(D + '.tmp/plants.js'); rmSync(D + '.tmp', { recursive: true });const tex=L.sprays(256).image.data,W=512;
const alpha=(u,v)=>tex[(Math.min(W-1,Math.floor(v*W))*W+Math.min(W-1,Math.floor(u*W)))*4+3]>115;
// side view silhouette, orthographic, 2 cm a pixel
function sil(g,sx,sy,sz,turn=0){const N=420,c=Math.max(sx*2.6,sy*1.4)/400,T=Math.cos(turn),U=Math.sin(turn),m=new Uint8Array(N*N),p=g.attributes.position.array,h=g.attributes.hang?.array,uv=g.attributes.uv?.array,lf=g.attributes.leaf?.array,k=Math.min(2.5,Math.max(.25,Math.cbrt(sx*sy*sz)));
for(let t=0;t<p.length/9;t++){const q=[0,1,2].map(i=>{const o=t*9+i*3;return[(p[o]*sx+(h?h[o]*k:0))*T+(p[o+2]*sz+(h?h[o+2]*k:0))*U,p[o+1]*sy+(h?h[o+1]*k:0),uv?uv[(t*3+i)*2]:0,uv?uv[(t*3+i)*2+1]:0]}),card=lf&&lf[t*3]===1;
const P=q.map(([x,y])=>[N/2+x/c,20+y/c]),x0=Math.max(0,Math.floor(Math.min(...P.map(a=>a[0])))),x1=Math.min(N-1,Math.ceil(Math.max(...P.map(a=>a[0])))),y0=Math.max(0,Math.floor(Math.min(...P.map(a=>a[1])))),y1=Math.min(N-1,Math.ceil(Math.max(...P.map(a=>a[1])))),A=(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(P[1][1]-P[0][1]);if(!A)continue;
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(m[y*N+x])continue;const X=x+.5,Y=y+.5,b=((X-P[0][0])*(P[2][1]-P[0][1])-(P[2][0]-P[0][0])*(Y-P[0][1]))/A,d=((P[1][0]-P[0][0])*(Y-P[0][1])-(X-P[0][0])*(P[1][1]-P[0][1]))/A;if(b<0||d<0||b+d>1)continue;if(card&&!alpha(q[0][2]+(q[1][2]-q[0][2])*b+(q[2][2]-q[0][2])*d,q[0][3]+(q[1][3]-q[0][3])*b+(q[2][3]-q[0][3])*d))continue;m[y*N+x]=1}}
let a=0;const cols=new Float64Array(N),rows=new Float64Array(N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(m[y*N+x]){a++;cols[x]++;rows[y]++}
// width: twice the mean distance out where half the peak column is filled; top: where a row is a quarter as wide as the widest
const pk=Math.max(...cols),rk=Math.max(...rows);let w=0,top=0;for(const v of cols)if(v>pk*.35)w++;rows.forEach((v,i)=>{if(v>rk*.25)top=i});return [w*c,(top-20)*c,a*c*c]}

const av=(g,r,h)=>{const a=[0,.8,1.6,2.4].map(t=>sil(g,r,h,r,t));return[0,1,2].map(i=>a.reduce((s,v)=>s+v[i],0)/4)};
const pr=(n,v,b)=>n+' '+[v[0]/b[0],v[1]/b[1],Math.sqrt(v[2]/b[2])].map(x=>x.toFixed(2)).join(' ');
for(const[kind,name,sizes]of[[2,'bush',[[.5,.6],[1,1.2],[2,2.2],[3,3]]],[0,'tree',[[1.2,1.8],[2,3.2],[3,5],[4.5,8],[6,10]]],[1,'pine',[[3,8],[5,12]]]]){const G=[P.crownP(kind,3+kind,1),L.crownL(kind,3+kind,false),L.crownL(kind,3+kind,true),P.crownP(kind,5+kind,0),P.crownP(kind,5+kind,-1)];
for(const[r,h]of sizes){const v=G.map((g,i)=>{const[o,t]=i===1||i===2?L.fill(kind,r,i===2):[1,1];return av(g,r*o,h*t)}),b=v[0];console.log(name,r,h,'lump near is',b.map((x,i)=>(x/[2*r,h,1][i]).toFixed(2)).join(' '),'of nominal |',pr('leaves',v[1],b),'|',pr('plain',v[2],b),'|',pr('mid',v[3],b),'|',pr('far',v[4],b))}}
