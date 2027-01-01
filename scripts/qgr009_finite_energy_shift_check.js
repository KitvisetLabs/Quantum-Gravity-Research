// SPDX-License-Identifier: Apache-2.0
// Original finite matrix illustration of fixed-background Hamiltonian shifts, see Phase 8 note.
const N=4,I=Array.from({length:N},(_,i)=>i),matrix=f=>I.map(i=>I.map(j=>f(i,j)));
const mul=(A,B)=>matrix((i,j)=>I.reduce((s,k)=>s+A[i][k]*B[k][j],0));
const sub=(A,B)=>matrix((i,j)=>A[i][j]-B[i][j]);
const comm=(A,B)=>sub(mul(A,B),mul(B,A));
const H=matrix((i,j)=>i===j?2*i+1:0); // energies in units ħω/2
const X=matrix((i,j)=>Math.abs(i-j)===1?1:0); // arbitrary Hermitian observable (not oscillator position)
const reference=comm(H,X);
const result=[-1,0,10].map(k=>{
 const shifted=matrix((i,j)=>H[i][j]+(i===j?k:0));
 const levels=I.map(i=>shifted[i][i]),diffs=I.slice(1).map(i=>levels[i]-levels[i-1]);
 const invariant=JSON.stringify(comm(shifted,X))===JSON.stringify(reference);
 if(!invariant||diffs.some(x=>x!==2))throw Error("shift invariance");
 return {shift:k,levels,adjacent_gaps:diffs,commutator_unchanged:invariant};
});
// Separate exact finite-dimensional canonical commutator obstruction: trace of every commutator is zero.
const A=matrix((i,j)=>j===i+1?1:0),B=matrix((i,j)=>i===j+1?1:0);
const C=comm(A,B),trace=I.reduce((s,i)=>s+C[i][i],0);
if(trace!==0||trace===N)throw Error("finite-dimensional trace");
const report={result,reference_commutator:reference,finite_matrix_counterexample:{C,trace,identity_trace:N},pass:true};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));
