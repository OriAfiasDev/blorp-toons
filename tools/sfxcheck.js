const fs=require('fs');const vm=require('vm');
const ep=process.argv[2];const ctx={window:{},console};vm.createContext(ctx);
// stub globals used at load time
const src=fs.readFileSync('engine/engine.js','utf8');try{vm.runInContext(src,ctx)}catch(e){}
vm.runInContext(fs.readFileSync(`episodes/${ep}.js`,'utf8'),ctx);
const E=ctx.window.EPISODE;console.log(JSON.stringify({sfx:E.sfx,lines:E.lines.map(l=>({who:l.who,mood:l.mood}))}));
