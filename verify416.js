// node verify416.js  枚举 3 到 6 阶有标号简单图
const count=x=>x?1+count(x&(x-1)):0;
for(let n=3;n<=6;n++){
 const V=(1<<n)-1;
 let eligible=0, leaves=0;
 for(let g=0;g<2**(n*(n-1)/2);g++){
  const a=Array(n).fill(0);
  let k=0;
  for(let i=0;i<n;i++)for(let j=0;j<i;j++)if(g&(1<<k++)){
   a[i]|=1<<j; a[j]|=1<<i;
  }
  const N=S=>a.reduce((u,x,i)=>S&(1<<i)?u|x:u,0);
  if(a.some((x,i)=>(x|N(x)|(1<<i))!==V))continue;
  eligible++;
  const P=a.reduce((p,x,i)=>count(x)===1?p|(1<<i):p,0);
  if(P)leaves++;
  const B=N(N(P));
  let I=0;
  for(let i=0;i<n;i++)if((B&(1<<i))&&!(a[i]&B))I|=1<<i;
  let best=-Infinity,size=-1,H=0,common=V;
  for(let S=0;S<=V;S++){
   const T=N(S);
   if(S&T)continue;
   const m=count(S),d=m-count(T);
   if(d>best||(d===best&&m>size)){
    best=d; size=m; H=0; common=V;
   }
   if(d===best&&m===size){H|=S;common&=S;}
  }
  if(I!==P||(P&common)!==P||count(H)<count(I)-2)throw Error([n,g]);
 }
 console.log({n,eligible,leaves});
}
