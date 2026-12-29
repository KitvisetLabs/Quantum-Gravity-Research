const s=[-1,1,1,1],g=(a,b)=>a===b?s[a]:0;
function invariants(K){let R=(a,b,c,d)=>K*(g(a,c)*g(b,d)-g(a,d)*g(b,c)),Ric=(b,d)=>s.reduce((z,sign,a)=>z+sign*R(a,b,a,d),0);let scalar=0,ric2=0,riem2=0;for(let a=0;a<4;a++){scalar+=s[a]*Ric(a,a);for(let b=0;b<4;b++){ric2+=s[a]*s[b]*Ric(a,b)**2;for(let c=0;c<4;c++)for(let d=0;d<4;d++)riem2+=s[a]*s[b]*s[c]*s[d]*R(a,b,c,d)**2;}}return {K,scalar,ric2,riem2,Weyl2:riem2-2*ric2+scalar**2/3,E4:riem2-4*ric2+scalar**2};}
const rows=[0,1,-1,2].map(invariants),result={rows,status:"local constant-curvature invariant check, no quantum coefficient prediction"};
if(rows.some(r=>r.scalar!==12*r.K||r.ric2!==36*r.K**2||r.riem2!==24*r.K**2||r.Weyl2!==0||r.E4!==24*r.K**2))throw Error("curvature contraction");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
