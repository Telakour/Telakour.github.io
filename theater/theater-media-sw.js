/* Local media plus an explicitly enumerated production app shell. Never cache
 * local APIs, private catalogs, game resource URLs or reference recordings. */
const BASE=new URL('.',self.location.href).pathname,scoped=path=>BASE+path.replace(/^\/+/,'');
const SUFFIX=BASE==='/'?'':':'+BASE;
const PREFIX=scoped('/__theater_media/v1/'),DB='journey-theater-media-v1'+SUFFIX,LOCK='theater-media-storage-v1'+SUFFIX;
const SHELL='theater-shell-v1-'+(BASE==='/'?'':encodeURIComponent(BASE)+'-'),MANIFEST=scoped('/offline-shell.json');
const shellPath=pathname=>{if(!pathname.startsWith(BASE))return false;const path='/'+pathname.slice(BASE.length);return ['/theater-web.json','/index.html','/catalog.json','/player-runtime.json','/woodland-stage.png','/creator-leaves.svg','/help/story.png','/help/font.png','/help/effects.png','/help/timeline.png','/help/reaction.png','/help/templates.png','/help/tutorial.png','/help/files.png','/ui-art/brand-face.webp','/ui-art/helper-welcome.webp','/ui-art/helper-warning.webp','/ui-art/helper-success.webp','/ui-art/workspace-backdrop.webp','/fan-watermarks/fan-work-zh.png','/fan-watermarks/fan-work-en.png','/fan-watermarks/fan-work-ko.png'].includes(path)||/^\/(?:audio-kit\/[a-z0-9-]+\.(?:ogg|wav|mp3)|licenses\/(?:audio|font)-[a-z0-9-]+\.txt|fonts\/(?:JingNanBoBoHei-Bold-2|NEXONLv1GothicBold|RocknRollOne-Regular|ONEMobilePOP-Regular)\.ttf)$/.test(path)||/^\/assets\/[a-zA-Z0-9_.-]+\.(?:js|mjs|css|wasm|png|webp)$/.test(path);};
async function installShell(){
 // Development serves no manifest. Media storage must still activate there.
 let spec;try{const response=await fetch(MANIFEST,{cache:'no-store'});if(!response.ok||!response.headers.get('content-type')?.includes('application/json'))return;spec=await response.json();}catch{return;}
 if(!/^[a-f0-9]{64}$/.test(spec?.version)||!Array.isArray(spec.files)||!spec.files.length||!spec.files.every(shellPath))return;
 const name=SHELL+spec.version,cache=await caches.open(name);
 if(await cache.match(MANIFEST))return;
 // Chapter cards are optional, content-hashed images. Don't fetch the whole directory on install.
 try{await cache.addAll(spec.files.filter(file=>!storyArt(file)));await cache.put(MANIFEST,new Response(JSON.stringify(spec),{headers:{'Content-Type':'application/json'}}));}
 catch{await caches.delete(name);}
}
const storyArt=path=>/^\/assets\/(?:ChapterImage|BannerTitle)_[\w-]+\.webp$/.test('/'+path.slice(BASE.length));
async function cachedShell(request){
 const names=(await caches.keys()).filter(n=>n.startsWith(SHELL)).reverse();
 for(const name of names){const cache=await caches.open(name),response=await cache.match(request);if(response)return response;}
 if(names.length&&storyArt(new URL(request.url).pathname)){
  const response=await fetch(request);
  if(response.ok&&response.headers.get('content-type')?.startsWith('image/webp')){
   const cache=await caches.open(names[0]);
   await cache.put(request,response.clone()).catch(()=>{});
  }
  return response;
 }
}
self.addEventListener('install',event=>event.waitUntil(installShell()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Keep the preceding version for open tabs that still import older chunks.
 const names=(await caches.keys()).filter(n=>n.startsWith(SHELL));for(const name of names.slice(0,-2))await caches.delete(name);
})()));
const valid=id=>typeof id==='string'&&/^[a-f0-9]{64}$/.test(id);
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('sessions');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function transaction(store,mode,fn){const db=await openDB();try{return await new Promise((resolve,reject)=>{const tx=db.transaction(store,mode);let result;fn(tx.objectStore(store),v=>result=v);tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error??Error('Media transaction aborted'));});}finally{db.close();}}
const get=(store,key)=>transaction(store,'readonly',(s,set)=>{const r=s.get(key);r.onsuccess=()=>set(r.result);});
const put=(store,key,value)=>transaction(store,'readwrite',s=>s.put(value,key));
const all=store=>transaction(store,'readonly',(s,set)=>{const r=s.getAll();r.onsuccess=()=>set(r.result);});
const locked=fn=>navigator.locks.request(LOCK,fn);
async function directory(){if(!navigator.storage?.getDirectory)return null;try{return await(await navigator.storage.getDirectory()).getDirectoryHandle('theater-media-v1'+(BASE==='/'?'':'-'+encodeURIComponent(BASE)),{create:true});}catch(e){if(e.name==='SecurityError'||e.name==='NotAllowedError')return null;throw e;}}
async function readBlob(record){if(!record)throw Error('Missing local media');if(record.backend==='idb')return record.blob;const dir=await directory();if(!dir)throw Error('Local media storage unavailable');return (await dir.getFileHandle(record.id)).getFile();}
async function pin(clientId,ids,pending=false){
 const current=await get('sessions',clientId)??{id:clientId,roots:[],pending:{}};const at=Date.now();
 if(pending)for(const id of ids)current.pending[id]=at;
 else{current.roots=ids;for(const id of ids)delete current.pending[id];}
 // Incomplete imports stay pinned while their page is open, including long imports.
 await put('sessions',clientId,current);
}
async function digestBlob(blob){
 if(!(blob instanceof Blob))throw Error('Invalid media blob');
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 const type=/^(image\/(png|jpeg|webp|gif)|audio\/[\w.+;-]+(?:;codecs=[\w.-]+)?|video\/(mp4|webm)|font\/[\w.+-]+|text\/plain|application\/(octet-stream|json))$/i.test(blob.type)?blob.type:'application/octet-stream';
 const typed=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(type+'\0'+hex))),id=Array.from(typed,b=>b.toString(16).padStart(2,'0')).join('');return {id,type};
}
async function storeBlob(blob,clientId){
 const {id,type}=await digestBlob(blob);
 let existing=await get('records',id),usable=false;if(existing)try{usable=(await readBlob(existing)).size===blob.size;}catch{}
 if(!usable){const dir=await directory();let record={id,type,size:blob.size,backend:'idb',blob};if(dir){const handle=await dir.getFileHandle(id,{create:true});if(handle.createWritable){const writer=await handle.createWritable();try{await writer.write(blob);await writer.close();}catch(e){await writer.abort().catch(()=>{});throw e;}record={id,type,size:blob.size,backend:'opfs'};}}
  await put('records',id,record);existing=record;
 }
 await pin(clientId,[id],true);return {url:PREFIX+id,backend:existing.backend,size:blob.size};
}
function collectUrls(value,used){const stack=[value];while(stack.length){const v=stack.pop();if(typeof v==='string'&&v.startsWith(PREFIX)){const id=v.slice(PREFIX.length);if(valid(id))used.add(id);}else if(v&&typeof v==='object')stack.push(...Object.values(v));}}
async function recoveryRoots(used){
 // A versionless open does not upgrade or rewrite the editor's recovery database.
 const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('journey-fan-theater-v2'+SUFFIX);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 try{if(!db.objectStoreNames.contains('recovery'))return;await new Promise((resolve,reject)=>{const tx=db.transaction('recovery'),r=tx.objectStore('recovery').openCursor();r.onsuccess=()=>{const c=r.result;if(c){collectUrls(c.value,used);c.continue();}};tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}finally{db.close();}
}
async function collect(){
 const used=new Set();await recoveryRoots(used);const clients=new Set((await self.clients.matchAll({type:'window',includeUncontrolled:true})).map(c=>c.id)),sessions=await all('sessions');
 for(const session of sessions){if(!clients.has(session.id)){await transaction('sessions','readwrite',s=>s.delete(session.id));continue;}for(const id of session.roots)used.add(id);for(const id of Object.keys(session.pending))used.add(id);}
 let removed=0,bytes=0;const dir=await directory();
 for(const record of await all('records'))if(valid(record.id)&&!used.has(record.id)){if(record.backend==='opfs'&&dir)try{await dir.removeEntry(record.id);}catch(e){if(e.name!=='NotFoundError')throw e;}await transaction('records','readwrite',s=>s.delete(record.id));removed++;bytes+=record.size;}
 // Failed writes may leave a closed file without metadata. Never touch unrelated names.
 if(dir){const records=new Set((await all('records')).map(r=>r.id));for await(const [id]of dir.entries())if(valid(id)&&!records.has(id)&&!used.has(id)){const f=await(await dir.getFileHandle(id)).getFile();await dir.removeEntry(id);removed++;bytes+=f.size;}}
 return {removed,bytes};
}
self.addEventListener('message',event=>{
 if(event.data?.channel!=='theater-media-v1'||!event.ports[0]||!event.source?.id)return;
 const port=event.ports[0];event.waitUntil(locked(async()=>{
  const client=await self.clients.get(event.source.id);if(!client||!new URL(client.url).pathname.startsWith(BASE))throw Error('Media client is outside this app scope');
  const {op,blob,urls}=event.data;
  if(op==='put')return storeBlob(blob,event.source.id);
  if(op==='digest')return (await digestBlob(blob)).id;
  if(op==='roots'){await pin(event.source.id,[...new Set((urls??[]).filter(u=>typeof u==='string'&&u.startsWith(PREFIX)).map(u=>u.slice(PREFIX.length)).filter(valid))]);return true;}
  if(op==='pin'){await pin(event.source.id,(urls??[]).map(u=>u.slice(PREFIX.length)).filter(valid),true);return true;}
  if(op==='collect')return collect();
  if(op==='status'){const records=await all('records');return {backend:records.some(r=>r.backend==='idb')?(records.some(r=>r.backend==='opfs')?'mixed':'idb'):(await directory())?'opfs':'idb',count:records.length,bytes:records.reduce((n,r)=>n+r.size,0)};}
  throw Error('Unknown local media operation');
 }).then(result=>port.postMessage({ok:true,result}),e=>port.postMessage({ok:false,error:{name:e.name,message:e.message}})).finally(()=>port.close()));
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;
 if(!url.pathname.startsWith(PREFIX)){
  const editorNavigation=event.request.mode==='navigate'&&[BASE,scoped('/index.html'),scoped('/help'),scoped('/help/')].includes(url.pathname);
  if(event.request.method!=='GET'||url.search&&!editorNavigation)return;
  if(editorNavigation)event.respondWith((async()=>{
   try{const response=await fetch(event.request,{signal:AbortSignal.timeout(3000)});if(response.ok)return response;}catch{}
   return await cachedShell(scoped('/index.html'))??new Response('Editor offline files are unavailable. Reconnect and open the editor once.',{status:503});
  })());
  else if(shellPath(url.pathname))event.respondWith((async()=>await cachedShell(event.request)??fetch(event.request))());
  return;
 }
 event.respondWith((async()=>{
  const id=url.pathname.slice(PREFIX.length);if(!valid(id))return new Response('Invalid local media',{status:400});
  try{const record=await get('records',id),blob=await readBlob(record),headers={'Content-Type':record.type,'Content-Length':String(blob.size),'Accept-Ranges':'bytes','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
   if(!['GET','HEAD'].includes(event.request.method))return new Response(null,{status:405});
   const range=event.request.headers.get('Range');if(range){const m=/^bytes=(\d*)-(\d*)$/.exec(range);let start,end;
    if(m&&(m[1]||m[2])){start=m[1]?Number(m[1]):Math.max(0,blob.size-Number(m[2]));end=m[1]?(m[2]?Math.min(blob.size-1,Number(m[2])):blob.size-1):blob.size-1;}
    if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=blob.size||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}});
    return new Response(event.request.method==='HEAD'?null:blob.slice(start,end+1).stream(),{status:206,headers:{...headers,'Content-Length':String(end-start+1),'Content-Range':`bytes ${start}-${end}/${blob.size}`}});
   }
   return new Response(event.request.method==='HEAD'?null:blob.stream(),{headers});
  }catch{return new Response('Local media is missing. Relink it in the editor.',{status:404,headers:{'Cache-Control':'no-store'}});}
 })());
});

// Isolated web build be897d9c8d3dbcc88f1e02c72d25a443ddd43d6fa66c3767d1da642b9c02c65f
