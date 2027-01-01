const fs=require('fs'),ts=require('topojson-server'),tc=require('topojson-client'),tp=require('topojson-simplify');
let t=ts.topology({r:JSON.parse(fs.readFileSync('sel.json'))},1e5);
// aynı ülke+aynı tarih birleşsin
const G=t.objects.r.geometries,by={};G.forEach(g=>{const k=g.properties.c+'|'+g.properties.k;(by[k]=by[k]||[]).push(g)});
const geoms=Object.entries(by).map(([k,a])=>({...tc.mergeArcs(t,a),properties:{k:a[0].properties.k,c:a[0].properties.c}}));
t.objects={r:{type:'GeometryCollection',geometries:geoms}};
t=tp.presimplify(t);t=tp.simplify(t,0.0012);t=tp.filter(t,tp.filterAttachedWeight(t,0.006));
const F=tc.feature(t,t.objects.r);
const own={};t.objects.r.geometries.forEach((g,i)=>{(function w(a){a.forEach(x=>Array.isArray(x)?w(x):(own[x<0?~x:x]=own[x<0?~x:x]||new Set()).add(i))})(g.arcs)});
const T=tc.feature(t,{type:'GeometryCollection',geometries:[]});
const arcs=t.arcs.map((_,i)=>tc.mesh(t,{type:'LineString',arcs:[i]}).coordinates[0]);
const E=arcs.map((a,i)=>own[i]?{o:[...own[i]],p:a}:null).filter(Boolean);
let w=ts.topology({r:JSON.parse(fs.readFileSync('selw.json'))},1e5);w=tp.presimplify(w);w=tp.simplify(w,0.012);w=tp.filter(w,tp.filterAttachedWeight(w,0.09));const WF=tc.feature(w,w.objects.r).features,o2={},N0=F.features.length;w.objects.r.geometries.forEach((g,i)=>{(function q(a){a&&a.forEach(x=>Array.isArray(x)?q(x):(o2[x<0?~x:x]=o2[x<0?~x:x]||new Set()).add(i+N0))})(g.arcs)});
w.arcs.forEach((_,i)=>{if(o2[i])E.push({o:[...o2[i]],p:tc.mesh(w,{type:'LineString',arcs:[i]}).coordinates[0]})});F.features.push(...WF);
fs.writeFileSync('simp.json',JSON.stringify({f:F.features,e:E}));
let L=ts.topology({l:JSON.parse(fs.readFileSync('ne/ne_50m_land.json'))},1e5);L=tp.presimplify(L);L=tp.simplify(L,0.01);L=tp.filter(L,tp.filterWeight(L,0.08));
fs.writeFileSync('land.json',JSON.stringify(tc.feature(L,L.objects.l)));
console.log(F.features.length,E.length,arcs.reduce((s,a)=>s+a.length,0));
