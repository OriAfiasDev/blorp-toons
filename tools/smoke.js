// Browserless smoke test: runs every frame of an episode against a stub canvas. Usage: node tools/smoke.js epNN
const fs=require('fs'),vm=require('vm');
const fake=()=>new Proxy(function(){},{get:(t,k)=>k==='measureText'?()=>({width:100}):(k===Symbol.toPrimitive?undefined:fake()),set:()=>true,apply:()=>fake()});
const ctx=new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:100}):(k.startsWith&&k.startsWith('create')?()=>({addColorStop(){}}):function(){return undefined}),set:()=>true});
const sb={window:{},document:{},console,Math,Object,Array,JSON,Symbol};sb.window=sb;vm.createContext(sb);
vm.runInContext(fs.readFileSync('engine/engine.js','utf8'),sb);
vm.runInContext(fs.readFileSync('episodes/'+process.argv[2]+'.js','utf8'),sb);
vm.runInContext('setupEpisode(window.EPISODE)',sb);
sb.__ctx=ctx;let n=0;for(let t=0;t<sb.EPISODE.duration;t+=1/30){sb.__t=t;vm.runInContext('renderFrame(__ctx,__t)',sb);n++}
console.log('ok frames',n, sb.EPISODE.title);
