const cases=[{name:"vacuum",Q:[1,2],P:[1,2]},{name:"scaled q",Q:[9,2],P:[1,18]},{name:"scaled p",Q:[1,18],P:[9,2]},{name:"invalid both reduced",Q:[1,18],P:[1,18]}];
const rows=cases.map(c=>{const [qn,qd]=c.Q,[pn,pd]=c.P,detN=qn*pn,detD=qd*pd;return {...c,detN,detD,uncertainty_valid:4*detN>=detD,number_formula_num:qn*pd+pn*qd-qd*pd,number_formula_den:2*qd*pd};});
const result={rows,scope:"ideal one-mode zero-mean diagonal covariance, [q,p]=i, no implementation or measurement"};
if(!rows[0].uncertainty_valid||!rows[1].uncertainty_valid||!rows[2].uncertainty_valid||rows[3].uncertainty_valid||4*rows[1].detN!==rows[1].detD||9*rows[1].number_formula_num!==16*rows[1].number_formula_den)throw Error("uncertainty controls");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
