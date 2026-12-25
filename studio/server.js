// Private editing studio. Run: npm run studio. It only runs on this computer (localhost) and is never uploaded.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const R=path.join(__dirname,'..'),K=crypto.randomBytes(12).toString('hex'),PORT=4000;
const M={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.xml':'text/xml','.txt':'text/plain'};
const run=c=>new Promise(r=>cp.exec(c,{cwd:R},(e,o,x)=>r({ok:!e,out:(o||'')+(x||'')})));
const send=(res,code,b,t='application/json')=>{res.writeHead(code,{'Content-Type':t});res.end(typeof b==='string'||Buffer.isBuffer(b)?b:JSON.stringify(b))};
const body=req=>new Promise((ok,no)=>{const b=[];let n=0;req.on('data',d=>{n+=d.length;if(n>30e6){no(new Error('File too big (max 30 MB)'));req.destroy()}else b.push(d)});req.on('end',()=>ok(Buffer.concat(b)))});
const file=(res,p,root)=>{const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return send(res,404,'Not found','text/plain');send(res,200,fs.readFileSync(f),M[path.extname(f).toLowerCase()]||'application/octet-stream')};
http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://x'),p=decodeURIComponent(u.pathname),h=(req.headers.host||'').split(':')[0];
 if(p.startsWith('/api/')){if(u.searchParams.get('k')!==K||!['localhost','127.0.0.1'].includes(h))return send(res,403,{error:'Not allowed'});
  if(p==='/api/content'&&req.method==='GET')return send(res,200,fs.readFileSync(R+'/content.json'));
  if(p==='/api/content'&&req.method==='POST'){const j=JSON.parse((await body(req)).toString());fs.writeFileSync(R+'/content.json',JSON.stringify(j,null,1));return send(res,200,await run('node build.js'))}
  if(p==='/api/photo'&&req.method==='POST'){const n=(u.searchParams.get('name')||'').replace(/[^a-zA-Z0-9._-]/g,'-');if(!/\.(jpe?g|png|webp)$/i.test(n))return send(res,400,{error:'Please use jpg, png or webp photos'});fs.mkdirSync(R+'/images',{recursive:true});fs.writeFileSync(path.join(R,'images',n),await body(req));return send(res,200,{file:n})}
  if(p==='/api/publish'&&req.method==='POST'){const m=(u.searchParams.get('msg')||'Update site').replace(/["`$\\%&|<>^]/g,'');const o=[];const b=await run('node build.js');if(!b.ok)return send(res,200,b);
   for(const c of ['git add -A','git commit -m "'+m+'"','git pull --rebase','git push']){const r=await run(c);o.push('> '+c+'\n'+r.out);if(!r.ok&&!c.startsWith('git commit'))return send(res,200,{ok:false,out:o.join('\n')})}
   return send(res,200,{ok:true,out:o.join('\n')})}
  return send(res,404,{error:'No such action'})}
 if(p==='/')return send(res,200,fs.readFileSync(__dirname+'/index.html','utf8').replace('__KEY__',K),'text/html');
 if(p.startsWith('/images/'))return file(res,p,R);
 if(p.startsWith('/site/'))return file(res,p.slice(6)||'index.html',R);
 send(res,404,'Not found','text/plain')}catch(e){send(res,500,{error:String(e.message)})}}).listen(PORT,'127.0.0.1',()=>{const url='http://localhost:'+PORT+'/';console.log('Studio running at '+url+'\nOnly this computer can open it. Press Ctrl+C to stop.');cp.exec((process.platform==='win32'?'start ""':process.platform==='darwin'?'open':'xdg-open')+' '+url)});
