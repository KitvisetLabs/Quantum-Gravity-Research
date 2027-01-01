const mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],add=(x,y)=>[x[0]+y[0],x[1]+y[1]],conj=x=>[x[0],-x[1]],norm=x=>x[0]*x[0]+x[1]*x[1];
const first={a:[5,0],b:[4,0],d:3};
const cases=[[4,0],[-4,0],[0,4]].map(beta=>{const second={a:[5,0],b:beta,d:3};const a=add(mul(second.a,first.a),mul(second.b,conj(first.b))),b=add(mul(second.a,first.b),mul(second.b,conj(first.a))),d=9;return{second,composed:{a,b,d},canonical:norm(a)-norm(b)===d*d,number_num:norm(b),number_den:d*d};});
const result={first,cases,scope:"ideal one-mode complex canonical algebra, relative phase control, no physical time dynamics"};
if(cases.map(x=>x.number_num).join()!=="1600,0,800"||cases.some(x=>!x.canonical)||cases[2].number_den!==81)throw Error("complex phase control");
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
