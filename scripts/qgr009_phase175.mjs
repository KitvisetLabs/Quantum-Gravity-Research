// Upper split sharpen using q=sqrt(eps), 0<q<=1, K in (21,22).
// inner |h|=q/12: max (22+1/12)/144=265/1728 < 1/6.
// outer |h|=q/11: min (21-1/11)/121=230/1331 > 1/6.
const result={inner:{n:265,d:1728},outer:{n:230,d:1331},target:{n:1,d:6},offsets:"sqrt(epsilon)/12 < |h| < sqrt(epsilon)/11",epsilon:"0<eps<=1"};if(!(265*6<1728&&230*6>1331))throw Error("bounds");if(typeof console!=="undefined")console.log(JSON.stringify(result));
