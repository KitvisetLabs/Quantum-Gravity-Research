const dependentRoot=["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N","KN>N","AN>N"];
const conditionedRoot=["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N","N>K","N>A","N>KN","N>AN","KN>K","KN>N","KN>KN","AN>A","AN>N","AN>AN"];
const dependentObject=["K>K","A>A","N>N"],conditionedObject=["K>K","A>A","N>N","N>K","N>A","KN>K","AN>A"];
const compare=(a,b)=>({dependent:a,conditioned:b,added:b.filter(x=>!a.includes(x)),removed:a.filter(x=>!b.includes(x))});
const result={root:compare(dependentRoot,conditionedRoot),object:compare(dependentObject,conditionedObject),scope:"Kusalattika 1.2.1.1/1.2.3.1 positive categories"};
if(result.root.added.length!==8||result.object.added.length!==4||result.root.removed.length||result.object.removed.length||new Set(conditionedRoot).size!==17||new Set(conditionedObject).size!==7)throw Error("category check");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
