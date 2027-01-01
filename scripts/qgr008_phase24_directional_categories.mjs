const dep={root:["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N","KN>N","AN>N"],object:["K>K","A>A","N>N"]};
const question={root:["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N"],object:["K>K","K>A","K>N","A>K","A>A","A>N","N>K","N>A","N>N"]};
const rows=Object.keys(dep).map(id=>({id,dependent:dep[id],question:question[id],added:question[id].filter(x=>!dep[id].includes(x)),removed:dep[id].filter(x=>!question[id].includes(x))}));
const result={rows,scope:"Kusalattika 1.2.1.1 versus 1.2.7.1; relation arguments differ in source grammar"};
if(rows[0].removed.length!==2||rows[1].added.length!==6||rows[0].question.length!==7||rows[1].question.length!==9)throw Error("category direction");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
