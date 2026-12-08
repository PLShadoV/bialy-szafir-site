// Runs the SEO/UX check against dist/: starts scripts/preview-seo.mjs, runs scripts/check-seo.mjs, then stops the server.
// Use through `npm run seo:check` (builds first). Needs Microsoft Edge installed (Playwright channel "msedge").
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['scripts/preview-seo.mjs'],{stdio:['ignore','pipe','inherit']});
const ready=new Promise((resolve,reject)=>{
 server.stdout.on('data',d=>{if(String(d).includes('127.0.0.1:4173'))resolve();});
 server.on('exit',code=>reject(new Error('Preview server exited with code '+code+' (is port 4173 busy?)')));
});
let code=1;
try{
 await ready;
 code=await new Promise(resolve=>spawn(process.execPath,['scripts/check-seo.mjs'],{stdio:'inherit'}).on('exit',resolve));
}catch(e){console.error(e.message);}
finally{server.kill();}
process.exit(code);
