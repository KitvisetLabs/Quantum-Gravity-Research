// SPDX-License-Identifier: Apache-2.0
// Original linearized Bianchi identity test (flat spacetime algebra, not a physical simulation).
const I=[0,1,2,3],eta=[-1,1,1,1],matrix=f=>I.map(a=>I.map(b=>f(a,b)));
const h=[[2,1,3,-1],[1,4,2,0],[3,2,-2,1],[-1,0,1,5]];
const cases=[{name:"timelike",k:[3,1,0,0]},{name:"spacelike",k:[1,2,2,0]},{name:"null",k:[2,2,0,0]}];
const results=cases.map(({name,k})=>{
 const D=(a,b,i,j)=>-k[i]*k[j]*h[a][b];
 const R4=(a,b,c,d)=>(D(a,d,b,c)+D(b,c,a,d)-D(b,d,a,c)-D(a,c,b,d))/2;
 const R=matrix((b,d)=>I.reduce((s,a)=>s+eta[a]*R4(a,b,a,d),0));
 const scalar=I.reduce((s,a)=>s+eta[a]*R[a][a],0);
 const G=matrix((a,b)=>R[a][b]-(a===b?eta[a]*scalar/2:0));
 const div=T=>I.map(b=>I.reduce((s,a)=>s+eta[a]*k[a]*T[a][b],0));
 const g=div(G),r=div(R);
 if(g.some(x=>x!==0)||r.some((v,i)=>v!==k[i]*scalar/2))throw Error(name);
 return {name,k,h,R,scalar,G,ricci_contraction:r,einstein_contraction:g};
});
if(!results.some(r=>r.ricci_contraction.some(x=>x!==0)))throw Error("negative control insensitive");
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
