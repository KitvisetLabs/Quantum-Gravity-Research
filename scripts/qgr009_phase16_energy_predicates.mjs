const cases=[{name:"dust",rho:3,p:0},{name:"radiation",rho:3,p:1},{name:"positive vacuum",rho:3,p:-3},{name:"negative rho toy",rho:-1,p:2},{name:"large positive p toy",rho:1,p:2},{name:"zero",rho:0,p:0}];
const rows=cases.map(c=>({...c,NEC:c.rho+c.p>=0,WEC:c.rho>=0&&c.rho+c.p>=0,SEC:c.rho+c.p>=0&&c.rho+3*c.p>=0,DEC:c.rho>=Math.abs(c.p)}));
const result={rows,status:"classical isotropic stress-tensor predicate comparisons, not physical material models"};
if(!rows[2].WEC||rows[2].SEC||!rows[3].SEC||rows[3].WEC||!rows[4].WEC||rows[4].DEC||!rows[5].DEC)throw Error("logical controls");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
