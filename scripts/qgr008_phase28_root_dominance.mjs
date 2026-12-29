const root=["K>K","K>N","K>KN","A>A","A>N","A>AN","N>N"],dominance=["K>K","K>A","K>N","K>KN","A>A","A>N","A>AN","N>N","N>K","N>A"];
const intersection=root.filter(x=>dominance.includes(x)),canonicalPairCount=4;
const result={root,dominance,coarse_intersection:intersection,predicted_count:intersection.length,canonical_pair_count:canonicalPairCount,universal_coarse_intersection_rejected:intersection.length!==canonicalPairCount,scope:"Kusalattika Pañhāvāra 1.2.7.1"};
if(root.length!==7||dominance.length!==10||intersection.length!==7||canonicalPairCount!==4||!result.universal_coarse_intersection_rejected)throw Error("comparison");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
