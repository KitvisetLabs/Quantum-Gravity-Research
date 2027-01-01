const cases=[{name:"identity",a:1,b:0,d:1},{name:"canonical mixing",a:5,b:4,d:3},{name:"sign reversal mixing",a:5,b:-4,d:3},{name:"noncanonical",a:2,b:1,d:1}];
const rows=cases.map(c=>({...c,commutator_numerator:c.a*c.a-c.b*c.b,commutator_denominator:c.d*c.d,canonical:c.a*c.a-c.b*c.b===c.d*c.d,vacuum_number_numerator:c.b*c.b,vacuum_number_denominator:c.d*c.d}));
const result={rows,scope:"single ideal bosonic oscillator algebra, no finite matrix CCR or physical time evolution"};
if(!rows[0].canonical||!rows[1].canonical||!rows[2].canonical||rows[3].canonical||rows[1].vacuum_number_numerator!==16||rows[2].vacuum_number_numerator!==16||rows[0].vacuum_number_numerator!==0)throw Error("CCR control");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
