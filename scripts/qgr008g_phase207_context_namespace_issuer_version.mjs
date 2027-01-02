let E={issuer:"toy-I",start:10,end:20,revision:1,unit:"toy-tick",origin:"toy-origin-A",originVersion:1,originNamespace:"toy-ns",nsIssuer:"toy-NI",nsIssuerVersion:1,versionScope:"toy-local",scopeRevision:1,scopeRevisionNamespace:"toy-rev-ns",scopeNamespaceIssuer:"toy-sni",scopeNamespaceIssuerRevision:1,issuerRevisionNamespace:"toy-in",revisionNamespaceIssuer:"toy-rni",revisionNamespaceIssuerVersion:1,effectiveScope:"toy-effective",effectiveScopeVersion:1,effectiveScopeVersionNamespace:"toy-esvn",effectiveScopeNamespaceIssuer:"toy-esni",effectiveScopeNamespaceIssuerVersion:1,effectiveScopeIssuerVersionNamespace:"toy-esivn",effectiveScopeIssuerVersionNamespaceIssuer:"toy-esivni",effectiveScopeIssuerVersionNamespaceIssuerVersion:1},base={...E,tick:15},cases=[["start",{...base,tick:10}],["inside",{...base,tick:19}],["wrongNamespaceIssuerVersion",{...base,effectiveScopeIssuerVersionNamespaceIssuerVersion:2}],["missingNamespaceIssuerVersion",Object.fromEntries(Object.entries(base).filter(([k])=>k!=="effectiveScopeIssuerVersionNamespaceIssuerVersion"))],["typedNamespaceIssuerVersion",{...base,effectiveScopeIssuerVersionNamespaceIssuerVersion:"1"}],["wrongVersion",{...base,nsIssuerVersion:2}],["end",{...base,tick:20}]],checks=cases.map(([id,x])=>({id,pass:Object.keys(E).every(k=>x[k]===E[k])&&Number.isInteger(x.tick)&&x.tick>=E.start&&x.tick<E.end,actualOutcome:null,acceptedEvidence:false}));if(checks.filter(x=>x.pass).length!==2)throw Error("scope");console.log(JSON.stringify({expected:E,checks,independentMeasurementCount:0,sourceIdentity:null,entityEvidence:null,communicationEvidence:null}));















