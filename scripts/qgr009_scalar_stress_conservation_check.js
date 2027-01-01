// SPDX-License-Identifier: Apache-2.0
// Original flat-space classical scalar stress-tensor conservation check.
const I=[0,1,2,3],eta=[-1,1,1,1],u=[1,2,-1,3];
const cases=[{name:"massive local on-shell jet",phi:2,m:3,H:[[-2,1,0,2],[1,8,1,0],[0,1,4,1],[2,0,1,4]]},{name:"massive off-shell control",phi:2,m:3,H:[[-2,1,0,2],[1,9,1,0],[0,1,4,1],[2,0,1,4]]},{name:"massless local on-shell jet",phi:2,m:0,H:[[3,1,0,2],[1,1,1,0],[0,1,1,1],[2,0,1,1]]}];
const results=cases.map(({name,phi,m,H})=>{
 const diffT=(a,b,d)=>H[a][d]*u[b]+u[a]*H[b][d]-(a===b?eta[a]*(I.reduce((s,r)=>s+eta[r]*u[r]*H[r][d],0)+m*m*phi*u[d]):0);
 const residual=I.reduce((s,a)=>s+eta[a]*H[a][a],0)-m*m*phi;
 const divergence=I.map(b=>I.reduce((s,a)=>s+eta[a]*diffT(a,b,a),0));
 const expected=u.map(x=>x*residual);
 if(divergence.some((x,i)=>x!==expected[i]))throw Error(name);
 return {name,phi,m,H,gradient:u,eom_residual:residual,divergence,expected};
});
if(results[0].divergence.some(Boolean)||results[2].divergence.some(Boolean)||!results[1].divergence.some(Boolean))throw Error("negative control");
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
