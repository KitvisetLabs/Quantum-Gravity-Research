// Eq. 6.11 Reall (2022); integer scaling by 6 avoids rounding.
const cases=[{name:"flat nonzero field",R:0,phi:2,m2:3,box:6},{name:"positive scalar curvature",R:6,phi:2,m2:3,box:6},{name:"negative scalar curvature",R:-6,phi:2,m2:3,box:6},{name:"zero field control",R:6,phi:0,m2:3,box:0}];
const rows=cases.map(c=>{const scaledResidual=xi6=>6*(c.box-c.m2*c.phi)-xi6*c.R*c.phi;return {...c,residual_times6_minimal:scaledResidual(0),residual_times6_xi_one_sixth:scaledResidual(1),difference_times6:scaledResidual(1)-scaledResidual(0)}});
const result={rows,units:"normalized inverse-length-squared operator, common scalar field normalization; toy local jet",identity:"6(E_1/6-E_0)=-R*phi",status:"mathematical counterexample, not observational evidence"};
if(rows.some(c=>c.difference_times6!==-c.R*c.phi)||rows[0].difference_times6!==0||rows[1].difference_times6!==-12||rows[2].difference_times6!==12||rows[3].difference_times6!==0)throw Error("residual controls failed");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
