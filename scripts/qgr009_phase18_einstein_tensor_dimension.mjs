function calc(d,K){const s=Array.from({length:d},(_,i)=>i===0?-1:1),g=(a,b)=>a===b?s[a]:0,R=(a,b,c,e)=>K*(g(a,c)*g(b,e)-g(a,e)*g(b,c)),Ric=(b,e)=>s.reduce((z,sign,a)=>z+sign*R(a,b,a,e),0),scalar=s.reduce((z,sign,a)=>z+sign*Ric(a,a),0);const G=s.map((_,a)=>s.map((_,b)=>Ric(a,b)-scalar*g(a,b)/2)),traceG=s.reduce((z,sign,a)=>z+sign*G[a][a],0);return {d,K,scalar,G,traceG};}
const rows=[2,3,4,5].flatMap(d=>[0,1,-1].map(K=>calc(d,K))),result={rows,status:"constant curvature tensor algebra, geometric identity only"};
if(rows.some(r=>r.scalar!==r.d*(r.d-1)*r.K||r.traceG!==(1-r.d/2)*r.scalar||r.G.flat().every(x=>x===0)!==(r.d===2||r.K===0)))throw Error("dimension curvature control");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
