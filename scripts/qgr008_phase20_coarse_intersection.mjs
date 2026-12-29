const singles={asevana:["K>K","A>A","N>N"],vipaka:["N>N"]};
const intersection=singles.asevana.filter(x=>singles.vipaka.includes(x));
const canonical={asevana_vipaka:0,vipaka_asevana:0};
const refined={asevana:["N_functional>N"],vipaka:["N_resultant>N"]};
const refinedOverlap=refined.asevana.filter(x=>refined.vipaka.includes(x));
const result={singles,coarse_intersection:intersection,canonical,coarse_prediction_count:intersection.length,coarse_universal_rule_rejected:intersection.length!==canonical.asevana_vipaka,refined_conditioning_subtype_overlap:refinedOverlap,scope:"Paṭṭhāna Kusalattika 1.2.1.1 only",status:"source-scoped counterexample; refinement illustrative"};
if(intersection.length!==1||canonical.asevana_vipaka!==0||canonical.vipaka_asevana!==0||refinedOverlap.length!==0||!result.coarse_universal_rule_rejected)throw Error("counterexample failed");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
