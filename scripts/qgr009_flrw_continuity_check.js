// SPDX-License-Identifier: Apache-2.0
// Original rational-scale check of FLRW continuity equation; see Phase 7 note.
const cases=[{name:"dust",w:0,n:3},{name:"radiation",w:1/3,n:4},{name:"constant-vacuum component",w:-1,n:0}];
const results=cases.flatMap(({name,w,n})=>[1,2,4].map(a=>{
 const rho=1/a**n, volume=a**3,energy=rho*volume,p=w*rho;
 const dRho=-n/a**(n+1),continuity=dRho+3*(rho+p)/a;
 const dEnergy=(3-n)*a**(2-n),dVolume=3*a*a,work=dEnergy+p*dVolume;
 if(Math.abs(continuity)>1e-12||Math.abs(work)>1e-12)throw Error(name);
 return {name,a,w,rho,volume,energy,p,continuity_residual:continuity,work_residual:work};
}));
if(results[2].energy!==1||results[5].energy!==0.25||results[8].energy!==64)throw Error("comoving energy scalings");
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
