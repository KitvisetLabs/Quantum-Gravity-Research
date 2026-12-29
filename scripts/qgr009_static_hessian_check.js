// SPDX-License-Identifier: Apache-2.0
// Original algebraic implementation; convention and independent source in Phase 3 note.
const eta=[-1,1,1,1];
const cases=[{name:"mixed Hessian",H:[[2,1,-1],[1,3,2],[-1,2,4]]},{name:"harmonic",H:[[2,1,0],[1,-2,3],[0,3,0]]},{name:"zero",H:[[0,0,0],[0,0,0],[0,0,0]]}];
const matrix=f=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>f(i,j)));
function compute(H,full){
 const d2=(a,b,i,j)=>i&&j&&a===b&&(full||a===0)?-2*H[i-1][j-1]:0;
 const dGamma=(r,m,n,d)=>eta[r]*(d2(n,r,d,m)+d2(m,r,d,n)-d2(m,n,d,r))/2;
 const R=matrix((m,n)=>eta.reduce((s,_,r)=>s+dGamma(r,m,n,r)-dGamma(r,m,r,n),0));
 const scalar=eta.reduce((s,e,i)=>s+e*R[i][i],0);
 const G=matrix((m,n)=>R[m][n]-(m===n?eta[m]*scalar/2:0));
 return {R,scalar,G};
}
const report=cases.map(({name,H})=>{
 const t=H.reduce((s,r,i)=>s+r[i],0), full=compute(H,true), timeOnly=compute(H,false);
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const expectedR=matrix((m,n)=>m===n?t:0);
 const expectedG=matrix((m,n)=>m===0&&n===0?2*t:0);
 const expectTimeR=matrix((m,n)=>m===0&&n===0?t:m&&n?-H[m-1][n-1]:0);
 if(!eq(full.R,expectedR)||full.scalar!==2*t||!eq(full.G,expectedG)||!eq(timeOnly.R,expectTimeR)||timeOnly.scalar!==-2*t||timeOnly.G[0][0]!==0)throw Error(name);
 return {name,H,trace:t,full,timeOnly,pass:true};
});
if(typeof console!=="undefined") console.log(JSON.stringify(report,null,2));
