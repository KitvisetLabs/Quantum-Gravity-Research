const first={a:5,b:4,d:3},same={a:5,b:4,d:3},inverse={a:5,b:-4,d:3},identity={a:1,b:0,d:1};
function compose(x,y){return {a:x.a*y.a+x.b*y.b,b:x.a*y.b+x.b*y.a,d:x.d*y.d};}
const cases=[{name:"repeat",second:same},{name:"inverse",second:inverse},{name:"identity",second:identity}].map(c=>{let t=compose(first,c.second);return {...c,composition:t,canonical:t.a*t.a-t.b*t.b===t.d*t.d,number_num:t.b*t.b,number_den:t.d*t.d};});
const result={first,cases,scope:"algebraic composition of ideal single-mode real Bogoliubov basis changes; no physical evolution or engineered system"};
if(cases.some(r=>!r.canonical)||cases[0].number_num!==1600||cases[0].number_den!==81||cases[1].number_num!==0||cases[2].number_num!==16)throw Error("composition");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
