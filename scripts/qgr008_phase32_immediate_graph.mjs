const direct=["K>K","K>N","A>A","A>N","N>N","N>K","N>A"];
const twoStep=[];for(const e of direct)for(const f of direct){const [a,b]=e.split(">"),[c,d]=f.split(">");if(b===c)twoStep.push({start:a,via:b,end:d,pair:a+">"+d});}
const novel=[...new Set(twoStep.map(x=>x.pair).filter(x=>!direct.includes(x)))].sort(),result={direct,two_step_path_count:twoStep.length,two_step_unique:[...new Set(twoStep.map(x=>x.pair))].sort(),new_coarse_pairs:novel,witnesses:twoStep.filter(x=>novel.includes(x.pair)),scope:"coarse graph composition is not canonical immediate relation or actual mental sequence"};
if(direct.length!==7||novel.join()!=="A>K,K>A"||result.two_step_unique.length!==9)throw Error("composition control");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
