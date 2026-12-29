const immediate=["K>K","K>N","A>A","A>N","N>N","N>K","N>A"],repetition=["K>K","A>A","N>N"];
const subtypeN={immediate:["resultant","functional"],repetition:["functional"]};
const result={immediate,repetition,coarse_subset:repetition.every(x=>immediate.includes(x)),joint_count_reported:3,subtypeN,identical_N_N_witness_domain:JSON.stringify(subtypeN.immediate)===JSON.stringify(subtypeN.repetition),scope:"Pañhāvāra 1.2.7.1 Anantara and Āsevana"};
if(result.joint_count_reported!==repetition.length||!result.coarse_subset||result.identical_N_N_witness_domain)throw Error("repetition control");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
