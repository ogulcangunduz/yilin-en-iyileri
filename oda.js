/* Bilgi Yarışması odaları: arkadaşlar kodla ya da linkle aynı odaya girer, soru herkese aynı anda gelir.
   index.html ve kick.html aynı dosyayı okur.
   Odayı kuranın tarayıcısı sunucu gibi çalışır, diğerleri ona doğrudan bağlanır (peerjs.min.js, WebRTC).
   Tarayıcıları tanıştıran sunucu PeerJS'in ücretsiz ortak sunucusudur. Kendi sunucuna geçmek için bu dosyadan önce
   window.ODA_SUNUCU={host:"...",port:443,path:"/",secure:true} yazmak yeterli.
   Hiçbir yerde kayıt tutulmaz: kurucu odadan çıkınca oda ve puanlar biter. */
window.ODA=(()=>{
const SUN=window.ODA_SUNUCU||{},ON="yeiyi-oda-",HARF="BCDFGHJKLMNRTVYZ",SURE=BSN*1000,COK=20,SURUM=2,TEK=20,TEKK=4; // TEK: soruyu yalnız bir kişi bilirse ona ek puan, en az TEKK kişilik oyunda
const rast=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>(b%36).toString(36)).join("");
const kodYap=()=>{let s="";while(s.length<4){const h=HARF[Math.random()*HARF.length|0];if(!s.endsWith(h))s+=h}return s};
const kodTem=s=>[...String(s||"").toUpperCase()].filter(h=>HARF.includes(h)).join("").slice(0,4);
const adTem=s=>String(s??"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim().slice(0,14);
const say=(x,a,b)=>Math.min(b,Math.max(a,Math.floor(+x)||0)),yaz=(s,n)=>String(s??"").slice(0,n);
const sak={al(){try{return JSON.parse(sessionStorage.getItem("oda"))}catch(e){return null}},yaz(v){try{v?sessionStorage.setItem("oda",JSON.stringify(v)):sessionStorage.removeItem("oda")}catch(e){}}};
let O=null,yk=null,uyan=null;

/* ---------- EKRAN ---------- */
document.head.insertAdjacentHTML("beforeend",`<style>
#bOda{align-self:flex-start;min-height:52px;padding:0 20px;font-size:17px;background:#fff;color:#0a0a0c}#bOda:hover{background:var(--acc)}#bOda svg{width:22px;height:22px}
#vOda{min-height:calc(100vh - var(--mb));min-height:calc(100dvh - var(--mb));padding:26px 34px 34px;display:flex;flex-direction:column;gap:26px}#vOda[hidden]{display:none}
#vOda label,.oet{display:block;font-weight:700;font-size:16px;color:#d6d6dc;margin-bottom:8px}
#vOda input{width:100%;min-width:0;border:0;border-radius:14px;background:var(--s2);color:#fff;font:900 clamp(24px,2.6vw,40px)/1 var(--D);height:clamp(64px,10vh,92px);padding:0 20px;letter-spacing:-.01em}
#vOda input::placeholder{color:#ffffff40}#vOda input:focus{outline:3px solid var(--acc);outline-offset:0}
.og{flex:1;display:grid;align-content:center;gap:28px;max-width:1080px;width:100%;margin:0 auto}
.og .iki{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.og .okr{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:left;min-height:min(34vh,260px);padding:24px;border-radius:18px;background:var(--acc);color:#0a0a0c;transition:background .15s}
.og .okr:not(:disabled):hover{background:#fff}.og .okr b{font:900 clamp(30px,3.6vw,56px)/1 var(--D);letter-spacing:-.03em}.og .okr span{font-weight:700;margin-top:8px}
.og form.og2{display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:24px;border-radius:18px;background:var(--s1)}
#vOda .og2 input{text-transform:uppercase;letter-spacing:.12em}#vOda .og2 input::placeholder{letter-spacing:.12em}
.og2 .btn,.ol .btn.gold{min-height:58px;font-size:18px;border-radius:14px}#oBas{padding:0 44px}.iki.kl form{order:-1}
.odu{min-height:26px;font-weight:700;color:#e3e3e8}.odu.hata{color:#ffb4a8}
.ol{flex:1;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(24px,5vw,90px);align-content:center;align-items:start;max-width:1500px;width:100%;margin:0 auto}
.kd{container-type:inline-size;min-width:0}.okod{font:900 clamp(56px,8vw,150px)/.86 var(--D);font-size:min(22.4cqw,34vh,230px);letter-spacing:-.04em;color:var(--acc);margin:0 0 20px;user-select:all;white-space:nowrap}
.oy{display:flex;flex-direction:column;gap:6px;list-style:none;margin-top:0}.oy li{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 16px;border-radius:12px;background:var(--s1);font-weight:800;font-size:18px}
.oy li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.oy li em{font:700 14px/1 var(--T);color:var(--mute)}.oy li.off span{opacity:.45}.oy li.ben{box-shadow:inset 0 0 0 2px var(--acc)}
.ol .ltab{flex-wrap:wrap;margin:0 0 22px;padding:0;overflow:visible}.ol .ltab button.on{background:var(--acc)}
.osec{font:900 clamp(34px,4.4vw,72px)/1 var(--D);letter-spacing:-.03em;margin:0 0 14px}.osec small{display:block;font-size:.5em;margin-top:10px;color:var(--acc);letter-spacing:-.01em}
.oalt{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.oalt p{color:#d6d6dc;font-weight:600;max-width:26em}
/* soru ekranındaki sıralama */
#sR{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 calc(var(--pad)*-1);padding:0 var(--pad);flex:none}#sR::-webkit-scrollbar{display:none}
.oc{position:relative;flex:none;display:flex;align-items:center;gap:8px;height:38px;padding:0 13px 0 11px;border-radius:10px;background:#1f1f24eb;font-weight:700;font-size:15px;white-space:nowrap;transition:background .2s,color .2s}
.oc u{text-decoration:none;font:900 15px/1 var(--D);color:var(--acc)}.oc em{font:800 15px/1 var(--T);font-variant-numeric:tabular-nums;color:#d6d6dc}
.oc.hz{background:#fff;color:#0a0a0c}.oc.hz em{color:#3a3a42}.oc.hz u{color:#0a0a0c}.oc.off{opacity:.45}.oc.ben{box-shadow:inset 0 0 0 2px var(--acc)}
.oc s{text-decoration:none;color:#0a0a0c;background:#2fdc8c;border-radius:6px;padding:3px 6px;font:800 13px/1 var(--T)}
.sk.se,.sk.se:disabled{background:#fff;color:#0a0a0c}
/* sonuç */
#vSon.oda .btns:not(.osb),#vSon:not(.oda) .osb{display:none}
#vSon.oda .sl li{grid-template-columns:52px 1fr auto;align-items:center;min-height:64px;padding:10px 20px 10px 10px}#vSon.oda .sl u{text-decoration:none;text-align:center;font:900 24px/1 var(--D);color:var(--acc)}
#vSon.oda .sl b{font-size:19px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#vSon.oda .sl em{font:900 24px/1 var(--D);font-variant-numeric:tabular-nums}#vSon.oda .sl li.ben{box-shadow:inset 0 0 0 2px var(--acc)}#vSon.oda .sl div{min-width:0}
.obag{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;background:#fff;color:#0a0a0c;font-weight:700;font-size:15px;border-radius:12px;padding:12px 18px;width:max-content;max-width:calc(100vw - 24px)}.obag[hidden]{display:none}
@media(max-width:900px),(max-height:560px){
 #vOda{padding:14px 16px 28px;gap:18px}#bOda{align-self:stretch}
 .og{gap:18px;align-content:start}.og .okr{min-height:132px;padding:18px}.og form.og2{padding:18px}
 .ol{align-content:start}.oalt{align-items:stretch;flex-direction:column;gap:10px}
}
@media(max-width:700px){
 .og .iki,.ol{grid-template-columns:minmax(0,1fr)}.ol{gap:26px}.okod{margin-bottom:14px}.ol .kd .btn{width:100%}
 .ol .ltab{gap:6px;margin-bottom:18px}.ol .ltab button{padding:0 13px;font-size:15px}
}
@media(max-width:700px) and (max-height:640px),(max-height:430px){.oc{height:30px;font-size:13px;gap:6px;padding:0 9px}.oc em,.oc u{font-size:13px}.oc s{font-size:11px;padding:2px 4px}}
@media(max-width:700px) and (max-height:640px) and (orientation:portrait){#sR~.sa{min-height:92px}.oc{height:28px}}
</style>`);
const V0=$("#vOda"),GER=`<svg viewBox="0 0 24 24"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>Geri`;
const bag=document.createElement("div");bag.className="obag";bag.hidden=true;bag.setAttribute("role","status");document.body.append(bag);
const bagY=m=>{bag.hidden=!m;bag.textContent=m||""};
const renk=k=>document.documentElement.style.setProperty("--acc",BK[k][2]);
const ust=t=>`<div class="brand"><button class="btn back" type="button" id="oGer">${GER}</button>${t}</div>`;
const durum=(m,h)=>{const e=$("#oDu");if(e){e.textContent=m||"";e.classList.toggle("hata",!!h)}};
const kilit=v=>$$("#vOda button:not(.back),#vOda input").forEach(e=>e.disabled=v);

/* Giriş: takma ad, oda kur ya da koda gir */
function giris(kod,m){
  go("oda");stage();renk(say(LS.get("bil_kat",0),0,BK.length-1));kod=kodTem(kod);
  V0.innerHTML=ust("Arkadaşlarla oyna")+`<div class="og">
  <div><label for="oAd">Takma adın</label><input id="oAd" maxlength="14" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="done"></div>
  <div class="iki${kod?" kl":""}"><button class="okr" type="button" id="oKur"><b>Oda kur</b><span>Kod çıkar, arkadaşlarına gönderirsin.</span></button>
  <form class="og2" id="oFr"><label for="oKod">Oda kodu</label><input id="oKod" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KRTM" enterkeyhint="go"><button class="btn gold">Odaya gir</button></form></div>
  <p class="odu" id="oDu" role="status"></p></div>`;
  $("#oAd").value=adTem(LS.get("oda_ad",""));$("#oKod").value=kod;durum(m,true);$("#oGer").onclick=back;
  $("#oKur").onclick=()=>{const a=adAl();if(a){sesAc();kur(a)}};
  $("#oFr").onsubmit=e=>{e.preventDefault();const a=adAl(),k=kodTem($("#oKod").value);if(!a)return;if(k.length<4){durum("Kod 4 harfli olmalı.",true);return $("#oKod").focus()}sesAc();gir(a,k)};
  $("#oAd").onkeydown=e=>{if(e.key==="Enter"&&kodTem($("#oKod").value).length===4){e.preventDefault();$("#oFr").requestSubmit()}};
  $("#oKod").oninput=e=>{const v=kodTem(e.target.value);if(v!==e.target.value)e.target.value=v};
  if(!phone()||kod)($("#oAd").value?$("#oKod"):$("#oAd")).focus({preventScroll:true});
}
function adAl(){const a=adTem($("#oAd").value);if(!a){durum("Önce bir takma ad yaz.",true);$("#oAd").focus();return""}LS.set("oda_ad",a);return a}

/* Bekleme odası */
const link=()=>location.href.split("#")[0]+"#oda="+O.kod;
function lobi(){
  const a=O;a.du="lobi";if(view!=="oda")go("oda");$("#vSon").classList.remove("oda");seritSil();renk(a.k);
  V0.innerHTML=ust("Bilgi Yarışması odası")+`<div class="ol"><div class="kd"><span class="oet">Oda kodu</span><div class="okod">${esc(a.kod)}</div><button class="btn gold" type="button" id="oPay">${navigator.share&&phone()?"Linki gönder":"Linki kopyala"}</button></div>
  <div>${a.kur?`<span class="oet">Kategori</span><div class="ltab" id="oK" role="group" aria-label="Kategori">${BK.map((k,i)=>`<button type="button" data-k="${i}">${k[1]}</button>`).join("")}</div><span class="oet">Zorluk</span><div class="ltab" id="oZ" role="group" aria-label="Zorluk">${BZ.map((z,i)=>`<button type="button" data-z="${i}">${z}</button>`).join("")}</div>`:`<div class="osec" id="oS2"></div>`}
  <span class="oet" id="oSy"></span><ul class="oy" id="oOy"></ul><div class="oalt" style="margin-top:20px">${a.kur?`<button class="btn gold" type="button" id="oBas">Başlat</button>`:""}<p id="oDu" role="status"></p></div></div></div>`;
  $("#oGer").onclick=back;
  $("#oPay").onclick=()=>{const u=link();if(navigator.share&&phone())navigator.share({title:"Bilgi Yarışması",text:`Odama gel, kod: ${O.kod}`,url:u}).catch(e=>{if(e.name!=="AbortError")copy(u,"Link kopyalandı")});else copy(u,"Link kopyalandı")};
  if(a.kur){$("#oK").onclick=e=>{const b=e.target.closest("[data-k]");if(b)ayar(+b.dataset.k,a.z)};$("#oZ").onclick=e=>{const b=e.target.closest("[data-z]");if(b)ayar(a.k,+b.dataset.z)};$("#oBas").onclick=basla}
  lobiCiz();
}
function lobiCiz(){
  const a=O;if(!a||a.du!=="lobi"||!$("#oOy"))return;const on=a.l.filter(p=>p.on).length;renk(a.k);donen(a.k);
  $$("#oK button").forEach((b,i)=>{b.classList.toggle("on",i===a.k);b.setAttribute("aria-pressed",i===a.k)});$$("#oZ button").forEach((b,i)=>{b.classList.toggle("on",i===a.z);b.setAttribute("aria-pressed",i===a.z)});
  if($("#oS2"))$("#oS2").innerHTML=`${BK[a.k][1]}<small>${BZ[a.z]}</small>`;
  $("#oSy").textContent=`Odadakiler (${a.l.length})`;
  $("#oOy").innerHTML=a.l.map(p=>`<li class="${p.n===a.no?"ben":""} ${p.on?"":"off"}"><span>${esc(p.ad)}</span><em>${!p.on?"bağlantısı koptu":p.n===0?"kurucu":p.n===a.no?"sen":""}</em></li>`).join("");
  if(a.kur){$("#oBas").disabled=on<2;$("#oDu").textContent=on<2?"En az bir arkadaşın girince başlatabilirsin.":""}else $("#oDu").textContent="Kurucu başlatınca oyun açılacak.";
}

/* Soru ekranındaki sıralama şeridi: cevap verenin kutusu beyazlar, puanlar açılınca yer değiştirir */
const sirala=l=>[...l].sort((x,y)=>y.p-x.p||x.n-y.n),sira=(l,p)=>1+l.filter(x=>x.p>p.p).length;
const seritSil=()=>{const e=$("#sR");if(e)e.remove()};
function serit(){
  const a=O;let e=$("#sR");if(!e){e=document.createElement("div");e.id="sR";e.setAttribute("aria-label","Sıralama");$("#sL").after(e)}
  const once={};[...e.children].forEach(c=>once[c.dataset.n]=c.offsetLeft);const ac=a.du!=="soru";
  e.innerHTML=sirala(a.l).map(p=>`<span class="oc ${p.n===a.no?"ben":""} ${p.on?"":"off"} ${!ac&&p.h?"hz":""}" data-n="${p.n}"><u>${sira(a.l,p)}</u>${esc(p.ad)}<em>${p.p.toLocaleString("tr")}</em>${ac&&p.a?`<s>+${p.a}</s>`:""}</span>`).join("");
  [...e.children].forEach(c=>{const o=once[c.dataset.n];if(o!==undefined&&o!==c.offsetLeft)c.animate([{transform:`translateX(${o-c.offsetLeft}px)`},{transform:"none"}],{duration:450,easing:"cubic-bezier(.2,.9,.2,1)"})});
  const b=e.querySelector(".ben");if(b&&e.scrollWidth>e.clientWidth)e.scrollLeft=b.offsetLeft-e.clientWidth/2+b.offsetWidth/2;
}

/* ---------- OYUNCU TARAFI (kurucu da oyuncudur) ---------- */
const listeAl=l=>(Array.isArray(l)?l:[]).slice(0,60).map(p=>({n:say(p&&p.n,0,1e6),ad:adTem(p&&p.ad)||"?",p:say(p&&p.p,0,1e6),d:say(p&&p.d,0,99),a:say(p&&p.a,0,1e4),on:!!(p&&p.on),h:!!(p&&p.h)}));
function al(a,m){
  if(O!==a||!m||typeof m!=="object")return;a.son=Date.now();
  if(m.t==="n")return;
  if(m.t==="oda"){a.icinde=true;a.den=0;a.kop=0;bagY();a.no=say(m.no,0,1e6)}
  if(m.l)a.l=listeAl(m.l);
  if("k"in m){a.k=say(m.k,0,BK.length-1);a.z=say(m.z,0,2)}
  if(m.t==="oda"){kaydet();if(m.du==="lobi")lobi()}
  else if(m.t==="lobi")lobi();
  else if(m.t==="ayar")lobiCiz();
  else if(m.t==="l"){if(view==="oda")lobiCiz();else if(view==="soru")serit()}
  else if(m.t==="q")soruGel(a,m);
  else if(m.t==="a")cevapGel(a,m);
  else if(m.t==="son"){a.du="son";const bit=()=>{if(O===a&&a.du==="son")sonucO()};if(trans||document.hidden)bit();else perde(sira(a.l,ben())+".",bit)}
  else if(m.t==="kapat")bitir("Kurucu odayı kapattı.");
  else if(m.t==="dolu")bitir(`Bu oda dolu, en fazla ${COK} kişi girebiliyor.`);
  else if(m.t==="eski")bitir("Sayfanın sürümü odayla uyuşmuyor. Sayfayı yenileyip yeniden gir.");
  else if(m.t==="baska")bitir("Bu odaya başka bir sekmeden girdin.");
}
const ben=()=>O.l.find(p=>p.n===O.no)||{p:0,d:0,n:O.no,ad:""};
function soruGel(a,m){
  const n=say(m.n,1,50),i=say(m.i,0,n-1),kal=say(m.kal,0,SURE);
  if(a.oy!==m.oy||!a.B){a.oy=m.oy;a.B={oda:true,k:a.k,z:a.z,i:0,c:[],q:Array.from({length:n},()=>({s:"",o:[],d:0,a:""}))};bP={}}
  B=a.B;while(B.c.length<i)B.c.push(null);B.c.length=i;B.i=i;
  B.q[i]={s:yaz(m.s,400),o:[0,1,2,3].map(x=>yaz((m.o||[])[x],160)),d:0,a:"",m:/^[^|]{1,160}\|[^|]{1,160}\|\d*$/.test(m.m)?m.m:"",k:say(m.kt,0,BK.length-1)};
  a.du="soru";a.v=null;a.t0=performance.now()-(SURE-kal);
  const ac=()=>{if(O!==a||B!==a.B||B.i!==i||a.du!=="soru")return;renk(a.k);go("soru");soru();serit();if(m.v!==undefined&&m.v!==null){a.v=say(m.v,-1,3);kitle()}};
  /* Süre perde kalkınca başlar, herkes kendi ekranındaki süreye göre yarışır */
  const yurut=()=>{if(O!==a||B!==a.B||B.i!==i||a.du!=="soru"||!bA)return;if(trans)return setTimeout(yurut,50);if(kal<SURE)bA.currentTime=SURE-kal;else a.t0=performance.now();bA.play()};
  if(!m.gec&&i===0&&!trans&&!document.hidden)perde(BZ[a.z],ac).then(yurut);else{ac();yurut()}
}
function kitle(){const v=O.v;$$("#sO .sk").forEach((e,j)=>{e.disabled=true;e.classList.toggle("se",j===v)});$("#sA").innerHTML=v<0?"<b>Süre doldu.</b>":"<b>Cevabın alındı.</b> Diğerleri bekleniyor."}
function cevapla(n){const a=O;if(!a||a.du!=="soru"||a.v!==null||trans)return;a.v=n;kitle();yolla({t:"c",i:B.i,v:n,ms:Math.round(Math.min(SURE,performance.now()-a.t0))})}
function cevapGel(a,m){
  if(!a.B||B!==a.B||m.i!==B.i||a.du!=="soru")return;a.du="acik";const q=B.q[B.i];q.d=q.o[say(m.d,0,3)];q.a=yaz(m.a,400);
  if(view!=="soru")go("soru");$$("#sO .se").forEach(e=>e.classList.remove("se"));bAcik(a.v===null?-1:a.v);serit();const t=a.l.find(p=>p.n===m.tek);if(t)$("#sA b").textContent=t.n===a.no?`Doğru, tek bilen sensin: +${TEK} puan.`:`${$("#sA b").textContent} Yalnız ${t.ad} bildi: +${TEK} puan.`;
  if(!a.kur){$("#sG").hidden=true;$("#sA").insertAdjacentHTML("beforeend",`<span class="bm">Kurucu ${B.i===B.q.length-1?"sonucu":"sıradaki soruyu"} açacak.</span>`)}
}
function sonucO(){
  const a=O,l=sirala(a.l),b=ben(),s=sira(l,b),il=l.filter(p=>p.p===(l[0]||b).p);B=null;a.B=null;seritSil();go("son");
  const S=$("#vSon");S.classList.add("oda");if(!$(".osb"))$("#vSon .sp").insertAdjacentHTML("beforeend",'<div class="btns osb"><button class="btn gold" id="oYn">Yeni tur</button><button class="btn" id="oCk">Odadan çık</button></div>');
  $("#nK").textContent=`${BK[a.k][1]} · ${BZ[a.z]}`;$("#nN").innerHTML=`${s}.<small>/ ${l.length}</small>`;
  $("#nB").textContent=il.length>1?"Birincilik paylaşıldı":s===1?"Kazandın":`${il[0].ad} kazandı`;
  $("#nP").textContent=`${b.d} doğru cevapla ${b.p.toLocaleString("tr")} puan topladın.`+(a.kur?"":" Kurucu yeni turu açınca odaya dönersin.");
  $("#nL").innerHTML=l.map(p=>`<li class="${p.n===a.no?"ben":""}"><u>${sira(l,p)}</u><div><b>${esc(p.ad)}</b><span>${p.d} doğru</span></div><em>${p.p.toLocaleString("tr")}</em></li>`).join("");
  $("#oYn").hidden=!a.kur;$("#oYn").onclick=yeniTur;$("#oCk").onclick=()=>{cik();bil()};
}

/* ---------- KURUCU TARAFI ---------- */
const lis=a=>a.P.map(p=>({n:p.n,ad:p.ad,p:p.p,d:p.d,a:p.a||0,on:p.on,h:p.v!==undefined}));
const ver=(c,m)=>{try{if(c&&c.open)c.send(m)}catch(e){}};
function yay(m){const a=O;a.P.forEach(p=>ver(p.c,m));al(a,m)}
const liste=()=>{if(O&&O.kur)yay({t:"l",l:lis(O)})};
function yolla(m){const a=O;if(a.kur)gelen(a,null,m);else ver(a.conn,m)}
function ayar(k,z){const a=O;a.k=k;a.z=z;LS.set("bil_kat",k);kaydet();yay({t:"ayar",k,z})}
const soruM=(a,p)=>{const q=a.S[a.i];return{t:"q",oy:a.no2,i:a.i,n:a.S.length,s:q.s,o:q.o,m:q.m,kt:q.k,kal:p?Math.min(SURE,Math.max(0,SURE-(Date.now()-a.bas))):SURE,...(p?{gec:1,v:p.v}:{})}};
const acM=a=>({t:"a",i:a.i,d:a.S[a.i].o.indexOf(a.S[a.i].d),a:a.S[a.i].a,tek:a.tek,l:lis(a)});
function gelen(a,c,m){
  if(O!==a||!m||typeof m!=="object")return;let p=c?a.P.find(p=>p.c===c):a.P[0];
  if(p){p.son=Date.now();if(!p.on){p.on=true;liste()}}
  if(m.t==="gir"&&c&&!p){
    if(m.s!==SURUM)return ver(c,{t:"eski"});if(!/^[a-z0-9]{12,40}$/.test(m.pid))return;
    p=a.P.find(p=>p.pid===m.pid);
    if(p){const e=p.c;p.c=c;if(e){ver(e,{t:"baska"});setTimeout(()=>e.close(),500)}}
    else{if(a.P.length>=COK)return ver(c,{t:"dolu"});const t=adTem(m.ad)||"Oyuncu";let ad=t,i=2;while(a.P.some(p=>p.ad.toLocaleLowerCase("tr")===ad.toLocaleLowerCase("tr")))ad=t.slice(0,12)+" "+i++;p={n:++a.sn,pid:m.pid,ad,p:0,d:0,c};a.P.push(p)}
    p.on=true;p.son=Date.now();ver(c,{t:"oda",no:p.n,k:a.k,z:a.z,du:a.du,l:lis(a)});liste();
    if(a.du==="soru")ver(c,soruM(a,p));else if(a.du==="acik"){ver(c,soruM(a,p));ver(c,acM(a))}else if(a.du==="son")ver(c,{t:"son",l:lis(a)});
  }else if(!p)return;
  else if(m.t==="c"){if(a.du!=="soru"||m.i!==a.i||p.v!==undefined)return;p.v=say(m.v,-1,3);p.ms=Number.isFinite(m.ms)?say(m.ms,0,SURE):SURE;liste();kontrol(a)}
  else if(m.t==="cik"&&c){a.P=a.P.filter(x=>x!==p);liste();kontrol(a);setTimeout(()=>c.close(),200)}
}
function kontrol(a){if(O===a&&a.du==="soru"&&a.P.every(p=>!p.on||p.v!==undefined)){clearTimeout(a.sy);a.sy=setTimeout(()=>ac(a),450)}}
function basla(){
  const a=O,L=bSoru(a.k,a.z);if(a.du!=="lobi"||trans)return;if(!L.length)return toast("Sorular yüklenemedi, sayfayı yenile");
  a.P=a.P.filter(p=>p.on);a.P.forEach(p=>{p.p=p.d=p.a=0;p.v=undefined});a.no2=rast(6);a.S=L;sor(a,0);
}
function sor(a,i){
  a.i=i;a.bas=Date.now()+(i?0:1700);a.P.forEach(p=>{p.v=undefined;p.ms=SURE;p.a=0});a.du="soru";
  yay({...soruM(a),l:lis(a),k:a.k,z:a.z});clearTimeout(a.sy);a.sy=setTimeout(()=>ac(a),SURE+(i?2500:4500));
}
function ac(a){
  if(O!==a||a.du!=="soru")return;clearTimeout(a.sy);const q=a.S[a.i],d=q.o.indexOf(q.d);
  a.P.forEach(p=>{p.a=p.v===d?Math.round((500+500*(1-p.ms/SURE))/10)*10:0;p.p+=p.a;if(p.a)p.d++});
  const bil=a.P.filter(p=>p.a),kac=a.P.filter(p=>p.on||p.v!==undefined).length;a.tek=-1;if(kac>=TEKK&&bil.length===1){a.tek=bil[0].n;bil[0].a+=TEK;bil[0].p+=TEK}yay(acM(a));
}
function ileri(){const a=O;if(!a||!a.kur||a.du!=="acik"||trans)return;scrollTo(0,0);if(a.i<a.S.length-1)sor(a,a.i+1);else yay({t:"son",l:lis(a)})}
function yeniTur(){const a=O;if(!a||!a.kur||trans)return;a.P.forEach(p=>{p.p=p.d=p.a=0;p.v=undefined});yay({t:"lobi",l:lis(a),k:a.k,z:a.z})}

/* ---------- BAĞLANTI ---------- */
const yukle=()=>window.Peer?Promise.resolve():yk=yk||new Promise((ok,no)=>{const s=document.createElement("script");s.src="peerjs.min.js";s.onload=ok;s.onerror=()=>{yk=null;s.remove();no()};document.head.append(s)});
const kaydet=()=>{const a=O;if(a)sak.yaz({kur:a.kur,kod:a.kod,ad:a.ad,pid:a.pid,tok:a.tok,k:a.k,z:a.z,t:Date.now()})};
const uyanik=async()=>{try{if(O&&!uyan&&!document.hidden){uyan=await navigator.wakeLock.request("screen");uyan.onrelease=()=>uyan=null;if(!O)uyan.release()}}catch(e){uyan=null}};
function yeni(kur,ad,kod,dev){
  if(O)cik();const a=O={kur,ad,kod,pid:dev&&dev.pid||rast(24),tok:dev&&dev.tok||rast(16),k:say(dev?dev.k:LS.get("bil_kat",0),0,BK.length-1),z:say(dev?dev.z:0,0,2),l:[],P:[],sn:0,no:0,du:"bag",den:0,son:Date.now(),dev:!!dev};
  let on=Date.now();a.nb=setInterval(()=>{const t=Date.now(),ara=t-on;on=t; // telefon uyuduysa karşı tarafa toparlanma süresi tanı
    if(a.kur){if(a.du==="bag")return;let d=false;a.P.forEach(p=>{if(!p.c&&p.n){d=d||p.on;p.on=false;return}if(!p.n)return;if(ara>7000)p.son=t;ver(p.c,{t:"n"});if(p.on&&t-p.son>12000){p.on=false;d=true}});if(d){liste();kontrol(a)}if(a.peer&&a.peer.disconnected&&!a.peer.destroyed)try{a.peer.reconnect()}catch(e){}}
    else if(a.icinde&&!a.kop){if(ara>7000)a.son=Math.max(a.son,t-7000);ver(a.conn,{t:"n"});if(t-a.son>12000)kopuk(a)}
    if(a.icinde)kaydet()},3000);
  uyanik();return a;
}
const HATA={lib:"Oda dosyası yüklenemedi, sayfayı yenileyip yeniden dene.",sun:"Bağlantı sunucusuna ulaşılamadı. Biraz sonra yeniden dene.",yok:"Bu kodla açık bir oda yok. Kodu kontrol et, kurucu da odayı açık tutsun.",ag:"Odaya bağlanılamadı. Biriniz başka bir ağdan (Wi-Fi yerine mobil veri gibi) deneyin.",tar:"Bu tarayıcı odaları desteklemiyor. Güncel Chrome ya da Safari ile dene."};
function bitir(m){const k=O&&!O.kur?O.kod:"";cik();giris(k,m)}
async function kur(ad,dev){
  const a=yeni(true,ad,dev?dev.kod:kodYap(),dev);durum("Oda kuruluyor…");kilit(true);
  try{await yukle()}catch(e){return O===a&&bitir(HATA.lib)}if(O!==a)return;if(!Peer||!window.RTCPeerConnection)return bitir(HATA.tar);
  const dene=k=>{const p=a.peer=new Peer(ON+a.kod,{debug:0,...SUN,token:a.tok});let bek=setTimeout(()=>{if(O===a&&!a.icinde&&a.peer===p)bitir(HATA.sun)},12000);
    p.on("open",()=>{clearTimeout(bek);if(O!==a||a.icinde)return;a.P=[{n:0,pid:a.pid,ad,p:0,d:0,on:true,son:Date.now(),c:null}];al(a,{t:"oda",no:0,k:a.k,z:a.z,du:"lobi",l:lis(a)})});
    p.on("connection",c=>{c.on("data",m=>gelen(a,c,m));c.on("close",()=>{const x=a.P.find(x=>x.c===c);if(O!==a||!x)return;x.c=null;x.on=false;liste();kontrol(a)});c.on("error",()=>{})});
    p.on("error",e=>{if(O!==a||a.icinde||a.peer!==p)return;clearTimeout(bek);if(e.type==="unavailable-id"&&k<6){p.destroy();if(!a.dev)a.kod=kodYap();setTimeout(()=>O===a&&dene(k+1),a.dev?2000:100)}else bitir(e.type==="browser-incompatible"?HATA.tar:HATA.sun)})};
  dene(0);
}
async function gir(ad,kod,dev){
  const a=yeni(false,ad,kod,dev);durum("Odaya bağlanılıyor…");kilit(true);
  try{await yukle()}catch(e){return O===a&&bitir(HATA.lib)}if(O!==a)return;if(!Peer||!window.RTCPeerConnection)return bitir(HATA.tar);
  tanis(a);
}
function tanis(a){ // tanıştırma sunucusuna bağlan, sonra odaya
  clearTimeout(a.bt);a.bt=setTimeout(()=>kopuk(a,"sun"),12000);
  if(a.peer&&!a.peer.destroyed){if(!a.peer.disconnected)return bagla(a);try{return a.peer.reconnect()}catch(e){a.peer.destroy()}}
  const p=a.peer=new Peer("yeiyi-m-"+rast(20),{debug:0,...SUN});
  p.on("open",()=>{if(O===a&&a.peer===p&&!(a.conn&&a.conn.open))bagla(a)});
  p.on("error",e=>{if(O!==a||a.peer!==p)return;if(e.type==="peer-unavailable")kopuk(a,"yok");else if(e.type==="browser-incompatible")bitir(HATA.tar);else if(!(a.conn&&a.conn.open)&&e.type!=="webrtc")kopuk(a,"sun")});
}
function bagla(a){
  const e=a.conn;a.conn=null;if(e)e.close();clearTimeout(a.bt);a.bt=setTimeout(()=>kopuk(a,"ag"),12000);
  const c=a.conn=a.peer.connect(ON+a.kod,{reliable:true,serialization:"json"});if(!c)return kopuk(a,"sun");
  c.on("open",()=>{if(O!==a||a.conn!==c)return;clearTimeout(a.bt);a.son=Date.now();ver(c,{t:"gir",s:SURUM,pid:a.pid,ad:a.ad});a.bt=setTimeout(()=>{if(!a.icinde||a.kop)kopuk(a,"ag")},6000)});
  c.on("data",m=>{if(a.conn===c){if(m&&m.t==="oda")clearTimeout(a.bt);al(a,m)}});c.on("close",()=>{if(a.conn===c)kopuk(a,"ag")});c.on("error",()=>{if(a.conn===c)kopuk(a,"ag")});
}
function kopuk(a,n){ // bağlantı koptu ya da kurulamadı: biraz bekleyip yeniden dene
  if(O!==a||a.bekle)return;clearTimeout(a.bt);const e=a.conn;a.conn=null;if(e)e.close();a.den++;
  if(a.icinde){a.kop=a.kop||Date.now();if(Date.now()-a.kop>18e4)return bitir("Kurucuyla bağlantı kesildi.");bagY("Kurucuya bağlanılıyor…")}
  else if(a.den>=(a.dev?12:n==="yok"?2:3))return bitir(HATA[n]||HATA.ag);
  a.bekle=setTimeout(()=>{a.bekle=0;if(O===a)tanis(a)},a.icinde||a.dev?2500:1200);
}
function cik(){
  const a=O;if(!a)return;if(a.kur)a.P.forEach(p=>ver(p.c,{t:"kapat"}));else ver(a.conn,{t:"cik"});
  O=null;clearInterval(a.nb);clearTimeout(a.sy);clearTimeout(a.bt);clearTimeout(a.bekle);sak.yaz(null);bagY();seritSil();$("#vSon").classList.remove("oda");if(B&&B.oda)B=null;if(uyan)uyan.release();
  setTimeout(()=>{if(a.peer)a.peer.destroy()},400);
}
/* Geri düğmesi: oyundayken yanlışlıkla çıkılmasın diye ikinci basış ister */
function geri(){
  if(view==="oda"&&!O){bil();return true}if(!O)return false;const a=O;
  if(!a.icinde){cik();giris(a.kur?"":a.kod);return true}
  if(a.kur&&a.P.length<2||a.tus&&Date.now()-a.tus<3000){cik();bil();return true}
  a.tus=Date.now();toast(a.kur?"Çıkarsan oda herkes için kapanır. Çıkmak için bir daha bas.":"Odadan çıkmak için bir daha bas.");return true;
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&O)uyanik()});
const hash=()=>{const m=/^#oda=([a-z]{4})$/i.exec(location.hash);if(!m)return false;try{history.replaceState(history.state,"",location.href.split("#")[0])}catch(e){}if(O&&O.kod===kodTem(m[1]))return true;if(O)cik();giris(m[1]);return true};
addEventListener("hashchange",hash);
$("#bOda").hidden=false;$("#bOda").onclick=()=>giris();
/* Sayfa yenilenirse odaya geri dön: kurucu aynı kodla bekleme odasını yeniden açar, oyuncu puanıyla geri girer */
if(!hash()){const s=sak.al();if(s&&s.kod&&s.ad&&Date.now()-s.t<18e5){giris(s.kur?"":s.kod);s.kur?kur(s.ad,s):gir(s.ad,s.kod,s)}else sak.yaz(null)}
return{ac:giris,geri,cevap:cevapla,ileri,get durum(){return O}};
})();
