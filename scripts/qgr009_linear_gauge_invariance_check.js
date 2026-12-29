// SPDX-License-Identifier: Apache-2.0
// Original exact index-sum check: Reall 2022 eqs 7.5 and 7.13, see literature note.
const I=[0,1,2,3];
const H=[[2,1,0],[1,-2,3],[0,3,0]];
// Third derivative of cubic gauge covector: symmetric derivative indices.
const C=(a,b,c,d)=>{const s=[b,c,d].sort((x,y)=>x-y);return (a+1)*(1+s[0]+2*s[1]+3*s[2])};
const gauge=(a,b,i,j)=>C(a,b,i,j)+C(b,a,i,j);
const base=(a,b,i,j)=>a===b&&i&&j?-2*H[i-1][j-1]:0;
const curvature=(D,a,b,c,d)=>(D(a,d,b,c)+D(b,c,a,d)-D(b,d,a,c)-D(a,c,b,d))/2;
let pureNonzero=0,baseNonzero=0,changed=0,perturbationNonzero=0;
for(const a of I)for(const b of I)for(const c of I)for(const d of I){
 if(gauge(a,b,c,d))perturbationNonzero++;
 const r=curvature(base,a,b,c,d),g=curvature(gauge,a,b,c,d),rg=curvature((...x)=>base(...x)+gauge(...x),a,b,c,d);
 if(g)pureNonzero++;if(r)baseNonzero++;if(rg!==r)changed++;
}
if(perturbationNonzero===0||baseNonzero!==48||pureNonzero||changed)throw Error("gauge invariance");
const result={index_entries:256,perturbation_nonzero:perturbationNonzero,pure_gauge_curvature_nonzero:pureNonzero,base_curvature_nonzero:baseNonzero,changed_curvature_entries:changed,pass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
