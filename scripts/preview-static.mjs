import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('out'),base=(process.env.NEXT_PUBLIC_BASE_PATH||'').replace(/\/$/,''),port=Number(process.env.PORT||5188);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.wasm':'application/wasm','.glb':'model/gltf-binary','.ttf':'font/ttf'};
http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');
  let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(path===base&&base){res.writeHead(302,{Location:base+'/'});res.end();return}
  if(base&&!path.startsWith(base+'/')){res.writeHead(404);res.end('Not found');return}
  path=base?path.slice(base.length):path;
  let file=resolve(root,'.'+path);
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(404);res.end();return}
  try{
    if((await stat(file)).isDirectory()) file=resolve(file,'index.html');
    const body=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log(`Static tutorial: http://127.0.0.1:${port}${base}/`));
