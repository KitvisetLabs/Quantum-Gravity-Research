const rows=[["K>K",["S"]],["K>N",["S","D"]],["K>KN",["S"]],["A>A",["S"]],["A>N",["S","D"]],["A>AN",["S"]],["N>N",["S"]]].map(([pair,types])=>({pair,types}));
const result={rows,coarising_pairs:rows.filter(r=>r.types.includes("S")).map(r=>r.pair),different_moment_pairs:rows.filter(r=>r.types.includes("D")).map(r=>r.pair),scope:"Pañhāvāra 1.2.7.1 Kamma, seven positive categories; explicit dual labels plus co-arising reading of associated aggregates"};
if(result.coarising_pairs.length!==7||result.different_moment_pairs.join()!=="K>N,A>N")throw Error("temporal classification");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
