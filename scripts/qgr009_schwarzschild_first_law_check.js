// SPDX-License-Identifier: Apache-2.0
// Original normalization check of Schwarzschild semiclassical thermodynamic formulae.
// Source and SI units in accompanying Phase 6 note.
const masses=[1,2,4];
const results=masses.map(m=>({m,s:m*m,theta:1/(2*m),dsdm:2*m,product:(1/(2*m))*(2*m)}));
if(!results.every(r=>r.product===1)||results[1].s/results[0].s!==4||results[1].theta/results[0].theta!==0.5)throw Error("first law or scaling");
const finite={m0:1,m1:2,delta_m:1,delta_s:3,start_product:0.5*3,end_product:0.25*3,midpoint_product:(1/3)*3};
if(finite.start_product===finite.delta_m||finite.end_product===finite.delta_m||finite.midpoint_product!==finite.delta_m)throw Error("finite interval check");
const result={results,finite,passed:true};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
