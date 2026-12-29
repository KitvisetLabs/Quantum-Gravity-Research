// SPDX-License-Identifier: Apache-2.0
// Original implementation, using Reall 2022 eq. 7.5; cited in Phase 4 note.
const I=[0,1,2,3], eta=[-1,1,1,1];
const cases=[
 {name:"mixed",H:[[2,1,-1],[1,3,2],[-1,2,4]]},
 {name:"harmonic",H:[[2,1,0],[1,-2,3],[0,3,0]]},
 {name:"zero",H:[[0,0,0],[0,0,0],[0,0,0]]}
];
const report=cases.map(({name,H})=>{
 const D=(a,b,i,j)=>i>0&&j>0&&a===b?-2*H[i-1][j-1]:0;
 const R=(a,b,c,d)=>(D(a,d,b,c)+D(b,c,a,d)-D(b,d,a,c)-D(a,c,b,d))/2;
 let nonzero=0, symmetryPass=true, sumSquares=0;
 for(const a of I)for(const b of I)for(const c of I)for(const d of I){
   const x=R(a,b,c,d);if(x)nonzero++;sumSquares+=eta[a]*eta[b]*eta[c]*eta[d]*x*x;
   if(x!==-R(b,a,c,d)||x!==-R(a,b,d,c)||x!==R(c,d,a,b)||x+R(a,c,d,b)+R(a,d,b,c)!==0)symmetryPass=false;
 }
 const ricci=I.map(b=>I.map(d=>I.reduce((s,a)=>s+eta[a]*R(a,b,a,d),0)));
 const tidal=[1,2,3].map(i=>[1,2,3].map(j=>R(0,i,0,j)));
 const tr=H.reduce((s,row,i)=>s+row[i],0);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const expected=I.map(i=>I.map(j=>i===j?tr:0));
 if(!symmetryPass||!same(ricci,expected)||!same(tidal,H)|| (name==="harmonic"&&nonzero===0)||(name==="zero"&&nonzero!==0))throw Error(name);
 return {name,H,trace:tr,ricci,tidal,nonzero_components:nonzero,quadratic_contraction:sumSquares,passed:true};
});
if(typeof console!=="undefined") console.log(JSON.stringify(report,null,2));
