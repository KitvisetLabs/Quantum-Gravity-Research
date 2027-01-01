// SPDX-License-Identifier: Apache-2.0
// Original flat-space free scalar mass-shell/sign check.
const cases=[{name:"massive",E:5,p:3,m:4},{name:"massless",E:4,p:4,m:0},{name:"rest",E:3,p:0,m:3},{name:"off-shell negative control",E:6,p:3,m:4}];
const results=cases.map(({name,E,p,m})=>{
 const residual=E*E-p*p-m*m;
 const plusSignResidual=E*E-p*p+m*m;
 const norm=-E*E+p*p;
 const alternateConventionResidual=-E*E+p*p+m*m;
 if(alternateConventionResidual!==-residual)throw Error("signature");
 const ePrime=(5*E-3*p)/4,pPrime=(5*p-3*E)/4;
 if(ePrime*ePrime-pPrime*pPrime-m*m!==residual)throw Error("invariance"); 
 return {name,E,p,m,residual,plusSignResidual,norm,alternateConventionResidual,boosted:[ePrime,pPrime],boostedResidual:ePrime*ePrime-pPrime*pPrime-m*m};
});
if(!results.slice(0,3).every(r=>r.residual===0)||results[3].residual===0||results[0].plusSignResidual===0)throw Error("negative controls");
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
