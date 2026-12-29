// SPDX-License-Identifier: Apache-2.0
// Original rational Lorentzian tangent-space examples. Reall 2022 §2.2, eqs 2.9–2.10.
const norm=([t,x])=>-t*t+x*x;
const classify=v=>v.every(z=>z===0)?"zero":norm(v)<0?"timelike":norm(v)>0?"spacelike":"null";
const boost=([t,x])=>[(5*t-3*x)/4,(5*x-3*t)/4];
const cases=[[8,4],[4,4],[4,8],[0,0]];
const result=cases.map(v=>{const w=boost(v);if(!w.every(Number.isInteger)||norm(v)!==norm(w)||classify(v)!==classify(w))throw Error("Lorentz invariant");return {v,w,norm:norm(v),class:classify(v),t_sign_before:Math.sign(v[0]),t_sign_after:Math.sign(w[0])};});
if(result[0].class===result[2].class||result[2].t_sign_before!==1||result[2].t_sign_after!==-1||result[1].class===result[3].class)throw Error("counterexamples");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
