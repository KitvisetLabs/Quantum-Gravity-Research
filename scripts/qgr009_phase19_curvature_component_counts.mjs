function count(d){let pairs=0,quad=0;for(let a=0;a<d;a++)for(let b=a+1;b<d;b++){pairs++;for(let c=b+1;c<d;c++)for(let e=c+1;e<d;e++)quad++;}const pairSymmetric=pairs*(pairs+1)/2,riemann=pairSymmetric-quad,ricci=d===2?1:d*(d+1)/2;return {d,pairs,pairSymmetric,independentBianchi:quad,riemann,ricci_image_dimension:ricci,weyl:riemann-ricci};}
const result={rows:[2,3,4,5,6].map(count),scope:"algebraic curvature tensors, nondegenerate metric, not propagating degrees"};
if(result.rows.some(r=>r.riemann!==r.d**2*(r.d**2-1)/12)||result.rows.map(r=>r.weyl).join()!=="0,0,10,35,84")throw Error("dimension counts");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
