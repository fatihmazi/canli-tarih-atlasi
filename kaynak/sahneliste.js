const fs=require('fs'),vm=require('vm');global.window=global;global.THREE=require('three');global.Ses=new Proxy({},{get:()=>()=>{}});
let src='';for(const f of['maket','sahneler','kalip','s1','s2','s3','s4','s5','s6','s7'])src+=fs.readFileSync('site/'+f+'.js','utf8')+'\n';
src=src.replace("yol};","yol};");
src=src.replace(/const Maket=/,'globalThis.Maket=').replace(/^const SAHNE=/m,'globalThis.SAHNE=').replace('const SAHNE_=[];const KLP=','globalThis.SAHNE_=[];globalThis.KLP=');
src=src.replace("return{ekle,B,culus","for(const k of[]);return{ekle,B,culus");
vm.runInThisContext(src);module.exports=[...SAHNE,...SAHNE_];
