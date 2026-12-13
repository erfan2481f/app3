(function(g){
'use strict';
const N=6,TY=5;
function rng(a){return function(){let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function seedOf(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function runs(b){const o=[];
 for(let y=0;y<N;y++){let x=0;while(x<N){const t=b[y][x];let e=x;while(e+1<N&&b[y][e+1]===t)e++;if(t>=0&&e-x>=2){const c=[];for(let i=x;i<=e;i++)c.push([i,y]);o.push({t,cells:c})}x=e+1}}
 for(let x=0;x<N;x++){let y=0;while(y<N){const t=b[y][x];let e=y;while(e+1<N&&b[e+1][x]===t)e++;if(t>=0&&e-y>=2){const c=[];for(let i=y;i<=e;i++)c.push([x,i]);o.push({t,cells:c})}y=e+1}}
 return o}
function hasMove(b){for(let y=0;y<N;y++)for(let x=0;x<N;x++)for(const[dx,dy]of[[1,0],[0,1]]){const X=x+dx,Y=y+dy;if(X>=N||Y>=N)continue;let t=b[y][x];b[y][x]=b[Y][X];b[Y][X]=t;const ok=runs(b).length>0;t=b[y][x];b[y][x]=b[Y][X];b[Y][X]=t;if(ok)return true}return false}
function genBoard(r){let b;do{b=[];for(let y=0;y<N;y++){b.push([]);for(let x=0;x<N;x++){let t;do{t=(r()*TY)|0}while((x>1&&b[y][x-1]===t&&b[y][x-2]===t)||(y>1&&b[y-1][x]===t&&b[y-2][x]===t));b[y].push(t)}}}while(!hasMove(b));return b}
const K=[['🦇',.7,3,1],['🕷️',1,4,1],['🐺',1.2,4,2]];
function mkWave(d,r,boss){
 if(boss){const h=Math.round((5+d*1.5)*2.2);return[{e:'🐉',hp:h,mx:h,t:5,T:5,dmg:2+((d/8)|0),boss:1}]}
 const n=Math.min(1+((r()*(1+d/4))|0),3),w=[];
 for(let j=0;j<n;j++){const k=K[Math.min(2,(r()*(1+d/3))|0)],h=Math.max(2,Math.round((3+d*1.2)*k[1]));w.push({e:k[0],hp:h,mx:h,t:k[2],T:k[2],dmg:k[3]+((d/10)|0)})}
 return w}
const need=l=>60+40*l;
const out={N,TY,rng,seedOf,runs,hasMove,genBoard,mkWave,need};
g.L=out;if(typeof module!=='undefined')module.exports=out;
})(typeof window!=='undefined'?window:globalThis);
