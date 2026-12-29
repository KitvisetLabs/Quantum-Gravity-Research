const states=[{name:"vacuum",mean:0,variance:0,purity:[1,1]},{name:"number state n=1",mean:1,variance:0,purity:[1,1]},{name:"thermal geometric r=1/2",mean:1,variance:2,purity:[1,3]}].map(s=>({...s,quadrature_variance_num:2*s.mean+1,quadrature_variance_den:2,covariance_det_num:(2*s.mean+1)**2,covariance_det_den:4}));
const result={states,scope:"ideal number-diagonal one-mode states, covariance and purity not a general correspondence"};
if(states[1].covariance_det_num!==states[2].covariance_det_num||states[1].purity[1]===states[2].purity[1]||states[2].variance!==2)throw Error("state distinction");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
