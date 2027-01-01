const sets={root:["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N"],object:["K>K","K>A","K>N","A>K","A>A","A>N","N>K","N>A","N>N"],dominance:["K>K","K>A","K>N","K>KN","A>A","A>N","A>AN","N>N","N>K","N>A"],coarising:["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N","KN>N","AN>N"]};
const rows=[["root","coarising",7,7],["root","dominance",4,4],["object","dominance",7,7]].map(([a,b,forward,reverse])=>({a,b,intersection:sets[a].filter(x=>sets[b].includes(x)),forward,reverse})).map(r=>({...r,predicted:r.intersection.length,matches:r.intersection.length===r.forward}));
const result={sets,rows,scope:"Pañhāvāra 1.2.7.1; pair-direction numerical counts only"};
if(rows.map(r=>r.predicted).join()!=="7,7,8"||rows.map(r=>r.matches).join()!=="true,false,false"||rows.some(r=>r.forward!==r.reverse))throw Error("pair check");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
