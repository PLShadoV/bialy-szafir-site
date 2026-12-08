import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
const base=path.resolve('dist');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain','.ico':'image/x-icon'};
http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=path.resolve(base,'.'+pathname);if(file!==base&&!file.startsWith(base+path.sep)){res.writeHead(403);res.end();return;}if(pathname==='/')file=path.join(base,'index.html');else if(!path.extname(pathname))file+='.html';let status=200;try{await stat(file);}catch{file=path.join(base,'404.html');status=404;}res.writeHead(status,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(await readFile(file));}catch{res.writeHead(500);res.end();}}).listen(4173,'127.0.0.1',()=>console.log('SEO preview http://127.0.0.1:4173'));
