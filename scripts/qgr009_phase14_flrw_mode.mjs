const cases=[{name:"linear a, massless minimal",a:2,app:0,m2:0,xi6:0,k2:4},{name:"curved a, massless minimal",a:2,app:6,m2:0,xi6:0,k2:4},{name:"curved a, massless conformal",a:2,app:6,m2:0,xi6:1,k2:4},{name:"curved a, massive conformal",a:2,app:6,m2:3,xi6:1,k2:4},{name:"negative app, massless minimal",a:2,app:-6,m2:0,xi6:0,k2:4}];
const rows=cases.map(c=>({...c, a_times_potential:(c.xi6-1)*c.app+c.a**3*c.m2,a_times_omega2:c.a*c.k2+(c.xi6-1)*c.app+c.a**3*c.m2}));
const result={rows,status:"normalized local coefficients, not global evolution or quantum state",expected_omega2_scaled:[8,2,8,32,14]};
if(rows.some((r,i)=>r.a_times_omega2!==result.expected_omega2_scaled[i]))throw Error("coefficient check");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
