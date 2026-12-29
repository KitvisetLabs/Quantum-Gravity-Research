const cases=[{name:"identity",a:1,b:0,d:1},{name:"swap",a:0,b:1,d:1},{name:"rotate",a:3,b:4,d:5},{name:"inverse rotation",a:3,b:-4,d:5}];
const rows=cases.map(c=>{const D=18*c.d*c.d,x=81*c.a*c.a+c.b*c.b,y=81*c.b*c.b+c.a*c.a,z=80*c.a*c.b,det=x*y-z*z;return {...c,covariance_numerators:[[x,z],[z,y]],covariance_denominator:D,det_numerator:det,det_denominator:D*D,diagonal_product_numerator:x*y,trace_numerator:x+y,covariance_offdiagonal:z};});
const result={rows,scope:"ideal one-mode rotated covariance, independent algebra; no physical preparation or measurement"};
if(rows.some(r=>4*r.det_numerator!==r.det_denominator||r.trace_numerator*9!==41*r.covariance_denominator)||rows[2].covariance_offdiagonal===0||rows[2].diagonal_product_numerator===rows[2].det_numerator||rows[3].covariance_offdiagonal!==-rows[2].covariance_offdiagonal)throw Error("covariance invariant");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
