const ids=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24];
const dependent=[9,3,9,3,3,9,3,9,3,3,3,9,1,9,9,9,9,3,9,9,3,3,9];
const conditioned=[17,7,17,7,7,17,7,17,7,7,7,17,1,17,17,17,17,7,17,17,7,7,17];
const rows=ids.map((id,i)=>({id,dependent:dependent[i],conditioned:conditioned[i],difference:conditioned[i]-dependent[i]}));
const result={rows,not_listed_both:[11],difference_histogram:Object.fromEntries([0,4,8].map(d=>[d,rows.filter(r=>r.difference===d).length])),unchanged:rows.filter(r=>r.difference===0).map(r=>r.id),scope:"Kusalattika positive single conditions, Paṭiccavāra versus Paccayavāra"};
if(rows.length!==23||result.difference_histogram[0]!==1||result.difference_histogram[4]!==10||result.difference_histogram[8]!==12||result.unchanged[0]!==14)throw Error("counts differ");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
