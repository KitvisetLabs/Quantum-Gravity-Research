// SPDX-License-Identifier: Apache-2.0
// Original power-counting algebra, source Donoghue 1995 sec.6 eq.46.
const d=4;
const operators=[{name:"EH",dim_coefficient:2,dim_operator:2},{name:"R^2",dim_coefficient:0,dim_operator:4},{name:"R^3",dim_coefficient:-2,dim_operator:6}];
if(!operators.every(o=>o.dim_coefficient+o.dim_operator-d===0))throw Error("action dimensions");
const sample=[2,10,100].map(k=>({denominator:k,q_over_Eplanck:1/k,epsilon:1/(k*k),epsilon_squared:1/k**4})); // normalized q energy scale
if(sample.some(o=>Math.abs(o.epsilon_squared-o.epsilon**2)>1e-14)||Math.abs(sample[1].epsilon/sample[2].epsilon-100)>1e-12)throw Error("power scaling");
const result={operators,sample,all_pass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
