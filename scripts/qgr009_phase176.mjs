// Exact bound on asymmetric split: for equal |h|, f(h)−f(−h)=2h³>0.
// Since both roots small, f positive until h+, negative for h>h+; at |h-| f positive.
const result={symbolic:"f(h)-f(-h)=2h^3",fixedK:"21<K<22",epsilon:"0<epsilon<=1",rootMagnitudeOrder:"positive root offset exceeds absolute negative root offset",fixtures:[1,2,3].map(k=>({h:k/100,diffNumerator:String(2n*BigInt(k)**3n),denominator:"1000000"}))};if(!result.fixtures.every(x=>BigInt(x.diffNumerator)>0n))throw Error("sign");if(typeof console!=="undefined")console.log(JSON.stringify(result));
