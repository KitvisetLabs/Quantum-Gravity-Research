const ids=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24];
const mixed=[3,3,3,3,3,3,3,3,3,3,3,3,1,3,3,3,3,3,3,3,3,3,3],associated=[3,3,3,3,3,3,3,3,3,3,3,3,1,3,3,3,3,3,3,3,3,3,3];
const result={rows:ids.map((id,i)=>({id,mixed:mixed[i],associated:associated[i]})),matches:ids.filter((id,i)=>mixed[i]===associated[i]).length,unlisted:[11],mixed_negative_counts:{1:2,3:3,10:3,11:3,12:3,13:3,14:3,17:1,18:1,20:3},associated_negative_counts:{1:2,3:3,10:3,11:3,12:3,13:3,14:3,17:1,18:1,20:3},witness_scope:"Saṃsaṭṭhavāra 1.2.5, Sampayuttavāra 1.2.6 positive & negative Suddha",independent_witness:false};
if(result.matches!==23||result.rows.filter(r=>r.mixed===1).length!==1||Object.keys(result.mixed_negative_counts).length!==10||JSON.stringify(result.mixed_negative_counts)!==JSON.stringify(result.associated_negative_counts))throw Error("crosswalk");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
