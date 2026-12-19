const FFMPEG_CACHE_NAME = "trickcal-ffmpeg-assets-v5";

function isFfmpegAssetRequest(request) {
  if (request.method !== "GET") {
    return false;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return false;
  }

  return (
    url.pathname === "/ffmpeg-load-worker.js" ||
    /\/assets\/(?:ffmpeg-core|worker)-.*\.(?:js|wasm)$/.test(url.pathname)
  );
}

async function cacheFirst(request) {
  let cache;

  try {
    cache = await caches.open(FFMPEG_CACHE_NAME);
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
  } catch (error) {
    console.warn("FFmpeg asset cache lookup failed; falling back to network.", error);
  }

  const networkResponse = await fetch(request);
  if (cache && networkResponse.ok) {
    try {
      await cache.put(request, networkResponse.clone());
    } catch (error) {
      console.warn("FFmpeg asset cache write failed; using network response.", error);
    }
  }

  return networkResponse;
}

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((cacheName) => cacheName.startsWith("trickcal-ffmpeg-assets-"))
            .filter((cacheName) => cacheName !== FFMPEG_CACHE_NAME)
            .map((cacheName) => caches.delete(cacheName)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("fetch", (event) => {
  if (!isFfmpegAssetRequest(event.request)) {
    return;
  }

  event.respondWith(cacheFirst(event.request));
});

const RECOVERY_CONFIG={"version":"20261219-kr1217-r3","objects":[{"objectPath":"apostle-album/manifest.json","target":"recovery-data/content/25bf009f242b225d846241358f3d59042fd52eab81f97585fa8f2167468a4b4c/manifest.json","bytes":88342,"sha256":"25bf009f242b225d846241358f3d59042fd52eab81f97585fa8f2167468a4b4c"},{"objectPath":"local-voices/ko-voice-index.json","target":"recovery-data/content/de2b821299c7c2cf580ee9bc626ea18d52fc876a8fb4710506d51f2d06512c3d/ko-voice-index.json","bytes":1769503,"sha256":"de2b821299c7c2cf580ee9bc626ea18d52fc876a8fb4710506d51f2d06512c3d"},{"objectPath":"local-voices/voice-index.json","target":"recovery-data/content/338d322f34c620c16dcd50f2136d81c464422ee7792445918751c94c5a0e03c5/voice-index.json","bytes":799390,"sha256":"338d322f34c620c16dcd50f2136d81c464422ee7792445918751c94c5a0e03c5"},{"objectPath":"local-voices/ko/hero/alice/Voice_Alice_Affinity1_1.ogg","target":"recovery-data/content/379385602ba5999f687fa8e4abdc2c831d59bddb376d236b4f6d68cbcdf8b243/Voice_Alice_Affinity1_1.ogg","bytes":34711,"sha256":"379385602ba5999f687fa8e4abdc2c831d59bddb376d236b4f6d68cbcdf8b243"},{"objectPath":"spine/正常使徒/alice/Alice.skel.bytes","target":"recovery-data/content/1b9cb0d5412a7ae73f31039c7c8626757709039d61f0d66ed841d1faa7f1db5b/Alice.skel.bytes","bytes":1562936,"sha256":"1b9cb0d5412a7ae73f31039c7c8626757709039d61f0d66ed841d1faa7f1db5b"},{"objectPath":"spine/正常使徒/alice/Alice.atlas.txt","target":"recovery-data/content/1fc034091dde6c6f70ee0c0fb074f75bd46bb5e95d37e56d620cd4f020ba6e50/Alice.atlas.txt","bytes":7171,"sha256":"1fc034091dde6c6f70ee0c0fb074f75bd46bb5e95d37e56d620cd4f020ba6e50"},{"objectPath":"spine/正常使徒/alice/Alice.png","target":"recovery-data/content/d790e8c82c528f23c3eac1630ae60223615b60c0f0fbfbec257113d34bc3bbc4/Alice.png","bytes":874578,"sha256":"d790e8c82c528f23c3eac1630ae60223615b60c0f0fbfbec257113d34bc3bbc4"},{"objectPath":"unity-webgl/character-bundles/Alice/alice.bundle","target":"recovery-data/content/4b7de8568ea838348a064ee7ab060da8a5a6a51750d00a4f60b8539dd2a4736e/alice.bundle","bytes":5164429,"sha256":"4b7de8568ea838348a064ee7ab060da8a5a6a51750d00a4f60b8539dd2a4736e"},{"objectPath":"unity-webgl/character-bundles/manifest.json","target":"recovery-data/content/220626a76fe3e2a1366d365b5868e6721b9a9b471f86a09bc7853eb645c72b1d/manifest.json","bytes":368323,"sha256":"220626a76fe3e2a1366d365b5868e6721b9a9b471f86a09bc7853eb645c72b1d"}],"bundlePaths":["Alice/alice.bundle","Allet/allet.bundle","Amelia/amelia.bundle","AmeliaR41/ameliar41.bundle","Aragnia/aragnia.bundle","Arco/arco.bundle","Arnet/arnet.bundle","Asana/asana.bundle","Ashur/ashur.bundle","AshurMagi/ashurmagi.bundle","Aurora/aurora.bundle","Aya/aya.bundle","Ayla/ayla.bundle","Bana/bana.bundle","Barie/barie.bundle","Barong/barong.bundle","Belita/belita.bundle","Beni/beni.bundle","BeniBeni/benibeni.bundle","BigWood/bigwood.bundle","Blanchet/blanchet.bundle","Butter/butter.bundle","Canna/canna.bundle","Canta/canta.bundle","Carren/carren.bundle","Chloe/chloe.bundle","Chopi/chopi.bundle","Coffe/coffe.bundle","Crepe/crepe.bundle","CrepeTasteful/crepetasteful.bundle","Cuee/cuee.bundle","Daya/daya.bundle","DayaPureShine/dayapureshine.bundle","Delia/delia.bundle","Diana/diana.bundle","DianaYester/dianayester.bundle","Dudu/dudu.bundle","Ed/ed.bundle","EdRehab/edrehab.bundle","Eisia/eisia.bundle","Elena/elena.bundle","Epica/epica.bundle","Erpin/erpin.bundle","ErpinRoyale/erpinroyale.bundle","Espi/espi.bundle","Festa/festa.bundle","Fricle/fricle.bundle","Gabia/gabia.bundle","Goldy/goldy.bundle","Guin/guin.bundle","Haley/haley.bundle","HaleySane/haleysane.bundle","Heidi/heidi.bundle","Hilde/hilde.bundle","Ifrit/ifrit.bundle","Inkle/inkle.bundle","Iris/iris.bundle","Jade/jade.bundle","Joanne/joanne.bundle","Jubee/jubee.bundle","Kathy/kathy.bundle","Kidian/kidian.bundle","Kishya/kishya.bundle","Kommy/kommy.bundle","KommySwim/kommyswim.bundle","Kyarot/kyarot.bundle","Laika/laika.bundle","Lazy/lazy.bundle","Leets/leets.bundle","Lethe/lethe.bundle","Levi/levi.bundle","LeviGraduate/levigraduate.bundle","Lion/lion.bundle","MaestroMK2/maestromk2.bundle","Mago/mago.bundle","Maison/maison.bundle","Makasha/makasha.bundle","Marie/marie.bundle","Mayo/mayo.bundle","MayoCool/mayocool.bundle","Meluna/meluna.bundle","Miro/miro.bundle","Momo/momo.bundle","Murphy/murphy.bundle","Mute/mute.bundle","Mynx/mynx.bundle","Naia/naia.bundle","Ner/ner.bundle","NerRage/nerrage.bundle","Neti/neti.bundle","Nicole/nicole.bundle","Opal/opal.bundle","Orr/orr.bundle","Patula/patula.bundle","Picora/picora.bundle","Pira/pira.bundle","Polan/polan.bundle","Posher/posher.bundle","Ran/ran.bundle","Renewa/renewa.bundle","RenewaAwaken/renewaawaken.bundle","Ricota/ricota.bundle","Rim/rim.bundle","RimChaos/rimchaos.bundle","Risty/risty.bundle","Rohne/rohne.bundle","RohneMayor/rohnemayor.bundle","Rollett/rollett.bundle","Ronnie/ronnie.bundle","Rude/rude.bundle","Rufo/rufo.bundle","Sari/sari.bundle","Scizor/scizor.bundle","Selline/selline.bundle","Shady/shady.bundle","ShadyTwisted/shadytwisted.bundle","Shasha/shasha.bundle","Sherum/sherum.bundle","Shoupan/shoupan.bundle","Silphir/silphir.bundle","Silvia/silvia.bundle","Sist/sist.bundle","Skea/skea.bundle","Snorky/snorky.bundle","Sparrot/sparrot.bundle","Speaki/speaki.bundle","SpeakiMaid/speakimaid.bundle","Suro/suro.bundle","Sylla/sylla.bundle","Taida/taida.bundle","Tig/tig.bundle","TigHero/tighero.bundle","Ui/ui.bundle","UiMemory/uimemory.bundle","Uros/uros.bundle","UrosWicked/uroswicked.bundle","Vela/vela.bundle","Velvet/velvet.bundle","Veroo/veroo.bundle","Vivi/vivi.bundle","ViviDivine/vividivine.bundle","xXionx/xxionx.bundle","Yomi/yomi.bundle","Youngchun/youngchun.bundle","Yumimi/yumimi.bundle"]};
/* Exact build-generated routes only. No arbitrary proxy or user-data access. */
const recoveryBase=new URL('./',self.location.href);
const recoveryRemote='https://assets.927927927.xyz';
const recoveryObjects=new Map(RECOVERY_CONFIG.objects.map(row=>['/'+row.objectPath,row]));
const recoveryBundlePaths=new Set(RECOVERY_CONFIG.bundlePaths.map(row=>'/unity-webgl/character-bundles/'+row));
function recoveryMatch(input){
  const url=new URL(input);
  if(url.username||url.password)return null;
  let pathname;try{pathname=decodeURIComponent(url.pathname);}catch{return null;}
  if(url.origin===recoveryRemote&&recoveryObjects.has(pathname))return {...recoveryObjects.get(pathname),kind:'snapshot'};
  if(url.origin!==recoveryBase.origin)return null;
  const base=decodeURIComponent(recoveryBase.pathname);
  if(!pathname.startsWith(base))return null;
  const relative='/'+pathname.slice(base.length);
  if(relative==='/unity-webgl/character-bundles/manifest.json'||recoveryBundlePaths.has(relative)){
    if(recoveryObjects.has(relative))return {...recoveryObjects.get(relative),kind:'snapshot'};
    return {url:recoveryRemote+relative+url.search,kind:'unchanged-bundle'};
  }
  return null;
}
self.addEventListener('message',event=>{
  if(event.data?.type==='JOURNEY_RECOVERY_PING')event.ports[0]?.postMessage({version:RECOVERY_CONFIG.version});
});
self.addEventListener('fetch',event=>{
  if(!['GET','HEAD'].includes(event.request.method))return;
  const route=recoveryMatch(event.request.url);if(!route)return;
  event.respondWith((async()=>{
    try{
      if(route.kind==='unchanged-bundle')return await fetch(route.url,{method:event.request.method,mode:'cors',credentials:'omit',redirect:'error'});
      const url=new URL(route.target,recoveryBase);
      const headers=new Headers();
      for(const name of ['range','if-range'])if(event.request.headers.has(name))headers.set(name,event.request.headers.get(name));
      if(event.request.method==='HEAD'||headers.has('range'))return await fetch(url,{method:event.request.method,headers,credentials:'omit',redirect:'error'});
      // Fingerprinted payload URLs are immutable. Only this recovery cache is
      // touched; FFmpeg, IndexedDB, localStorage and user works stay intact.
      const cache=await caches.open('journey-recovery-content-v1').catch(()=>null);
      const cached=await cache?.match(url.href);
      if(cached)return cached;
      const response=await fetch(url,{credentials:'omit',redirect:'error',cache:'no-cache'});
      if(!response.ok)return response;
      const bytes=await response.arrayBuffer();
      const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
      if(bytes.byteLength!==route.bytes||hash!==route.sha256)return new Response('Recovery payload integrity check failed.',{status:502});
      const verified=new Response(bytes,{status:200,headers:response.headers});
      if(cache)await cache.put(url.href,verified.clone()).catch(()=>{});
      return verified;
    }catch{return new Response('Recovery resource could not be loaded.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}});}
  })());
});
