/* ---------- O MU BU MU ---------- Bir kategori ve aday sayısı seçilir, ikişer ikişer eleyerek finale gidilir.
   Eşleşme ekranı deathmatch ile aynı (#dm). MU=1 iken kura "mu_<kategori>" adıyla saklanır, yıl seçimlerine ve şampiyonlara dokunmaz. */
const MUB=[8,16,32,64,128];
let muI=-1,muGel=0,muT,muN=0;
const muSon=()=>LS.get("mu_son",{});
/* Kategorinin bütün adayları, aynı yapım iki yılda geçiyorsa bir kez */
function muHavuz(k){
  const g=new Set(),L=[],mz=/sarki|album/.test(CATS[k].t);
  for(const y in ALL[k])for(const f of ALL[k][y].g){const a=(norm(f[0])||f[0])+(mz?norm(f[4]||""):"");if(g.has(f[3])||g.has(a))continue;g.add(f[3]);g.add(a);L.push(f)}
  return L}
/* Oy sayısı bilinen kategorilerde en çok tanınanlar arasından, ötekilerde hepsinden rastgele */
function muKura(k,n){
  let L=muHavuz(k);if(L.every(f=>f[2]>0))L=L.sort((a,b)=>b[2]-a[2]).slice(0,n*2);
  return shuf(L).slice(0,n).map(f=>f[3])}
const muYari=k=>{const d=LS.get("mu_"+k,null);return d&&d.r&&!d.champ&&d.log.length&&d.r.flat(2).every(i=>!i||FILM[i])?d:null};
function muBasla(k,n,devam){
  const d=devam&&muYari(k);n=d?d.n:n;setCat(k);MU=1;DATA=ALL[k];YEARS=yk(DATA);S={year:YEARS[0],win:{}};
  DM=d||{r:[pairs(muKura(k,n))],bye:[],pre:false,log:[],champ:null,sig:"",n};LS.set(dmk(),DM);nowR=-1;
  perde(C.ad,()=>{go("dm");duel()})}
/* Sıradaki eşleşmelerin görselleri önceden iner, seçince beklenmez */
function muOn(){
  const[r,m]=at(),L=DM.r[r].slice(m+1,m+4).flatMap(x=>x.slice(0,2));if(!L.length)return;
  loadMeta(L);L.forEach(i=>{if(!GOOD[i]&&chain(i)[0])new Image().src=chain(i)[0]})}
/* Eşleşme bitince: şampiyon belli olduysa kaydı temizle, adını hatırla */
function muKayit(){const s=muSon();if(DM.champ){s[K]=DM.champ;LS.set("mu_son",s);try{localStorage.removeItem(dmk())}catch(e){}}}

const muM=()=>MAIN.filter(m=>m[2].length);
function mu(){
  go("mu");muI=-1;muGel=Date.now();if(!$("#mNav").children.length)$("#mNav").innerHTML=muM().map(m=>`<button style="--mc:${m[1]}">${m[0]}</button>`).join("");
  const i=LS.get("mu_kat",3);muAc(muM()[i]?i:0)}
function muAc(i,elle){
  const P=$("#mPan"),N=$$("#mNav>button");
  if(i===muI&&elle){if(phone()){muI=-1;P.innerHTML="";P.hidden=true;N.forEach(b=>{b.classList.remove("on");b.setAttribute("aria-expanded",false)})}return}
  muI=i;const[,c,L]=muM()[i],R=muSon();P.hidden=false;document.documentElement.style.setProperty("--acc",c);LS.set("mu_kat",i);
  N.forEach((b,k)=>{b.classList.toggle("on",k===i);b.setAttribute("aria-expanded",k===i)});
  if(phone())N[i].after(P);else if(P.parentNode!==$("#vMu"))$("#vMu").append(P);
  P.style.setProperty("--n",L.length>16?5:L.length>8?4:3);P.classList.toggle("many",L.length>8);
  P.innerHTML=L.map((k,j)=>{const w=R[k]&&FILM[R[k]]?R[k]:"",y=muYari(k);return`<button class="pn in2" style="--i:${j}" data-k="${k}" data-id="${w||CATS[k].rep}"><img alt=""><div><b>${CATS[k].ad}</b><span>${y?"Yarıda kaldı, devam et":muHavuz(k).length+" aday"}</span>${w?`<em>Son birinci: ${esc(FILM[w][0])}</em>`:""}</div></button>`}).join("");
  const ids=[...P.querySelectorAll("[data-id]")].map(e=>e.dataset.id);ids.forEach(d=>paint(d));loadMeta(ids);stage(ids[0])}
/* Kaç adayla başlanacağını soran pencere */
function muSor(k){
  const h=muHavuz(k).length,B=MUB.filter(n=>n<=h),y=muYari(k);$("#uT").textContent=CATS[k].ad;
  $("#uB").innerHTML=B.map(n=>`<button class="mb${n===(B.includes(muN)?muN:B[B.length-1]>32?32:B[B.length-1])?" on":""}" data-n="${n}"><b>${n}</b><span>${n-1} seçim</span></button>`).join("");
  $("#uB").style.setProperty("--n",B.length);const d=$("#uD");d.hidden=!y;if(y)d.textContent=`Devam et: ${y.n-y.log.length} aday kaldı`;
  $("#uB").onclick=e=>{const b=e.target.closest("[data-n]");if(!b||trans)return;muN=+b.dataset.n;$("#mMu").classList.remove("show");muBasla(k,muN)};
  d.onclick=()=>{if(trans)return;$("#mMu").classList.remove("show");muBasla(k,0,true)};
  $("#mMu").classList.add("show");(y?d:$("#uB .on")).focus({preventScroll:true})}
$("#vMu").addEventListener("click",e=>{const k=e.target.closest("[data-k]");if(k)return muSor(k.dataset.k);const b=e.target.closest("#mNav>button");if(b){clearTimeout(muT);muAc($$("#mNav>button").indexOf(b),true)}});
$("#mNav").addEventListener("pointerover",e=>{const b=e.target.closest("#mNav>button");if(e.pointerType!=="mouse"||!b||phone()||Date.now()-muGel<500)return;const i=$$("#mNav>button").indexOf(b);clearTimeout(muT);muT=setTimeout(()=>i!==muI&&muAc(i,true),110)});
$("#mNav").addEventListener("pointerleave",()=>clearTimeout(muT));
$("#mNav").addEventListener("focusin",e=>{const b=e.target.closest("#mNav>button");if(b&&!phone()&&b.matches(":focus-visible")){const i=$$("#mNav>button").indexOf(b);if(i!==muI)muAc(i)}});
$("#mPan").addEventListener("pointerover",e=>{const b=e.target.closest(".pn[data-id]");if(b&&e.pointerType==="mouse")stage(b.dataset.id)});
$("#oM").onclick=()=>{sesAc();document.documentElement.style.setProperty("--acc","#ff5a3c");perde("O mu Bu mu?",mu)};
