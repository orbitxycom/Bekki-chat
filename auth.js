/* Wajib login sebelum masuk ke chat Bekki */
(function(){"use strict";
var URL_="https://adxyijyerblmosdzsbyp.supabase.co",KEY="sb_publishable_bCG2DJjBfLAMp2ME9Pe3cQ_jbPmlnnX";
var LOGIN="https://orbitxy.com/";
/* catatan diagnosa login: tersimpan di browser, dibaca lewat chat.orbitxy.com/?dbg=1 */
var T0=Date.now(),DBG=/[?&]dbg=1/.test(location.search),BKDBG="bk_dbg";
function L(m){try{var l=JSON.parse(localStorage.getItem(BKDBG)||"[]");l.push(((Date.now()-T0)/1000).toFixed(2)+"s "+m);localStorage.setItem(BKDBG,JSON.stringify(l.slice(-70)))}catch(e){}}
function showLog(){try{var p=document.createElement("pre");p.style.cssText="position:fixed;inset:0;z-index:99999;margin:0;padding:12px;overflow:auto;background:#000;color:#7CFC9A;font:11px/1.45 monospace;white-space:pre-wrap";p.textContent=JSON.parse(localStorage.getItem(BKDBG)||"[]").join("\n");document.documentElement.appendChild(p)}catch(e){}}
function toLogin(why){L("KE LOGIN: "+(why||"?"));if(DBG){showLog();return}location.replace(LOGIN)}
L("--- buka "+new Date().toISOString()+" online="+navigator.onLine+" hash="+(location.hash||"").replace(/=[^&]*/g,"=_")+" search="+(location.search||"").replace(/=[^&]*/g,"=_"));
try{var EQ0=decodeURIComponent(((location.search||"")+"&"+(location.hash||"")).replace(/\+/g," "));var em0=/error(_description|_code)?=[^&]*/g.exec(EQ0);if(em0)L("ERROR di alamat: "+em0[0].slice(0,160))}catch(e){}
/* akun ditangguhkan (banned): arahkan ke halaman Account-Suspended dengan alasan & tanggal pulih */
var SUSP="https://orbitxy.com/Account-Suspended/",EK="bekki_last_email";
function isBan(e){return !!e&&(e.code==="user_banned"||/banned/i.test(e.message||""))}
function lastEmail(){try{return localStorage.getItem(EK)||""}catch(e){return""}}
function toSuspended(email,force){
var done=false;
function go(a,p){if(done)return;done=true;clearLocal();var u=new URL(SUSP);u.searchParams.set("alasan",a||"ditangguhkan");if(p)u.searchParams.set("pulih",p);if(email&&email.length<255)u.searchParams.set("email",email);location.replace(u.toString())}
function no(){if(done)return;force?go():(done=true,toLogin("cek-ban"))}
var t=setTimeout(no,3000);
if(!email){clearTimeout(t);no();return}
try{sb.rpc("status_ban",{p_email:email}).then(function(r){clearTimeout(t);var d=r&&r.data;d&&d[0]?go(d[0].alasan,d[0].sampai||""):no()},function(){clearTimeout(t);no()})}catch(e){clearTimeout(t);no()}}
/* buang sisa tanda # di alamat (ditinggalkan library login setelah memproses sesi) */
(function(){var n=0,iv=setInterval(function(){if(location.href.slice(-1)==="#")history.replaceState(null,"",location.pathname+location.search);if(++n>24)clearInterval(iv)},250)})();
/* serah-terima sesi dari halaman login (orbitxy.com) lewat tanda di bagian # alamat */
var H=location.hash,M1=/[#&]bk_at=([^&]+)/.exec(H),M2=/[#&]bk_rt=([^&]+)/.exec(H),ready=Promise.resolve();
var sb=window.supabase&&window.supabase.createClient?window.supabase.createClient(URL_,KEY):null;
if(!sb){toLogin("library supabase tidak termuat");return}
/* login ditolak karena akun di-ban: Supabase mengembalikan error lewat alamat (? atau #) */
try{var EQ=decodeURIComponent(((location.search||"")+"&"+(location.hash||"")).replace(/\+/g," "));
if(/error_code=user_banned/i.test(EQ)||/error_description=[^&]*banned/i.test(EQ)){history.replaceState(null,"",location.pathname);toSuspended(lastEmail(),true);return}}catch(e){}
window.bekkiSB=sb;var userOut=false;

/* ===== simpan data per AKUN (server), bukan per browser ===== */
var SYNC=["bekki_riwayat_v2","bekki_proyek_v1","bekki_skills_v1","bekki_conn_v1","bekki_mem_v1","bekki_gi_v1","bekki_fb_v1","bekki_use_v1","bekki_av_v1","bekki_av_t","bekki_pref_v1"],UK="bekki_uid",syncOn=false,frozen=false,syncUid=null,syncTimer=null;
var _set=Storage.prototype.setItem,_rem=Storage.prototype.removeItem;
function isSync(st,k){return st===localStorage&&SYNC.indexOf(k)>-1}
Storage.prototype.setItem=function(k,v){if(frozen&&isSync(this,k))return;_set.apply(this,arguments);if(syncOn&&isSync(this,k))sched()};
Storage.prototype.removeItem=function(k){if(frozen&&isSync(this,k))return;_rem.apply(this,arguments);if(syncOn&&isSync(this,k))sched()};
function snap(){var o={};SYNC.forEach(function(k){var v=localStorage.getItem(k);if(v!==null)o[k]=v});return o}
function avT(o){return Number(o&&o.bekki_av_t)||0}
/* foto profil: yang terbaru menang, supaya perangkat lama tidak menimpa foto baru */
function avMerge(d){if(!d||avT(d)<=avT({bekki_av_t:localStorage.getItem("bekki_av_t")}))return false;
if(d.bekki_av_v1==null)return false;_set.call(localStorage,"bekki_av_v1",d.bekki_av_v1);_set.call(localStorage,"bekki_av_t",String(d.bekki_av_t));try{window.dispatchEvent(new Event("bekki-av"))}catch(e){}return true}
function avPull(){if(!syncOn||!syncUid||frozen)return Promise.resolve();return sb.from("bekki_data").select("data").eq("user_id",syncUid).maybeSingle().then(function(r){if(r&&r.data&&r.data.data)avMerge(r.data.data)},function(){})}
window.bekkiAvPull=avPull;
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")avPull()});window.addEventListener("focus",avPull);setInterval(avPull,60000);
function push(){if(!syncOn||!syncUid)return Promise.resolve();clearTimeout(syncTimer);syncTimer=null;
return sb.from("bekki_data").select("data").eq("user_id",syncUid).maybeSingle().then(function(r){try{if(r&&r.data&&r.data.data)avMerge(r.data.data)}catch(e){}},function(){}).then(function(){
return sb.from("bekki_data").upsert({user_id:syncUid,data:snap(),updated_at:new Date().toISOString()}).then(function(){},function(){})})}
function sched(){clearTimeout(syncTimer);syncTimer=setTimeout(push,1500)}

/* ===== daftar perangkat / sesi aktif per akun ===== */
var DK="bekki_did",DR="bekki_dreg";
function devId(){var d=localStorage.getItem(DK);if(!d){d="";try{d=Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)),function(b){return("0"+b.toString(16)).slice(-2)}).join("")}catch(e){d=String(Date.now())+Math.floor(Math.random()*1e6)}_set.call(localStorage,DK,d)}return d}
window.bekkiDevId=devId;
function devInfo(){var u=navigator.userAgent||"",os=/android/i.test(u)?"Android":/iphone|ipad|ipod/i.test(u)?"iOS":/windows/i.test(u)?"Windows":/mac os|macintosh/i.test(u)?"macOS":/cros/i.test(u)?"ChromeOS":/linux/i.test(u)?"Linux":"Perangkat",
br=/edg\//i.test(u)?"Edge":/opr\/|opera/i.test(u)?"Opera":/samsungbrowser/i.test(u)?"Samsung Internet":/firefox|fxios/i.test(u)?"Firefox":/chrome|crios/i.test(u)?"Chrome":/safari/i.test(u)?"Safari":"Browser",
kind=(/ipad|tablet/i.test(u)||(/android/i.test(u)&&!/mobile/i.test(u)))?"tablet":/android|iphone|ipod|mobile/i.test(u)?"mobile":"desktop";
return{name:br+" di "+os,os:os,browser:br,kind:kind}}
var devNx=false;
function devExtra(){return sb.auth.getSession().then(function(r){var u=r&&r.data&&r.data.session&&r.data.session.user;if(!u)return{};var p=(u.app_metadata&&u.app_metadata.provider)||"email",k="bekki_dev_ll",s="";try{s=localStorage.getItem(k)||""}catch(e){}var a=s.split("|"),ll;if(a[0]===syncUid&&a[1])ll=a[1];else{ll=u.last_sign_in_at||new Date().toISOString();try{_set.call(localStorage,k,syncUid+"|"+ll)}catch(e){}}return{login_method:p,last_login:ll}}).catch(function(){return{}})}
function devBeat(){if(!syncUid)return Promise.resolve();var id=devId(),reg=localStorage.getItem(DR)===syncUid;
function put(){var i=devInfo(),base={id:id,user_id:syncUid,name:i.name,os:i.os,browser:i.browser,kind:i.kind,last_seen:new Date().toISOString()};
function ok(x){if(x.error){console.warn("bekki_devices upsert:",x.error.message||x.error)}else{_set.call(localStorage,DR,syncUid)}}
return(devNx?Promise.resolve({}):devExtra()).then(function(ex){var withX=Object.keys(ex).length>0;return sb.from("bekki_devices").upsert(Object.assign({},base,ex)).then(function(x){if(x.error&&withX){devNx=true;return sb.from("bekki_devices").upsert(base).then(ok)}ok(x)})})}
try{return sb.from("bekki_devices").select("id").eq("user_id",syncUid).eq("id",id).maybeSingle().then(function(r){
if(r.error){console.warn("bekki_devices select:",r.error.message||r.error);return put()}
if(!r.data&&reg){_rem.call(localStorage,DR);window.bekkiLogout("local");return}
return put()}).catch(function(e){console.warn("bekki_devices:",e)})}catch(e){return Promise.resolve()}}
function devDel(){if(!syncUid)return Promise.resolve();try{_rem.call(localStorage,"bekki_dev_ll");}catch(e){}try{return sb.from("bekki_devices").delete().eq("user_id",syncUid).eq("id",devId()).then(function(){},function(){})}catch(e){return Promise.resolve()}}
window.bekkiFlush=push;
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&syncTimer)push()});
window.addEventListener("pagehide",function(){if(syncTimer)push()});
function clearSyncLocal(){SYNC.forEach(function(k){_rem.call(localStorage,k)});_rem.call(localStorage,UK);_rem.call(localStorage,"bekki_dreg")}
/* tarik data akun dari server; true = halaman sedang dimuat ulang */
function pullSync(uid){
syncUid=uid;
try{return pullSync2(uid)}catch(e){return Promise.resolve(false)}}
function pullSync2(uid){
return sb.from("bekki_data").select("data").eq("user_id",uid).maybeSingle().then(function(r){
if(r.error){return false}
var mk=localStorage.getItem(UK),flag=sessionStorage.getItem("bk_rl"),changed=false;
if(r.data&&r.data.data){
var d=r.data.data;frozen=true;
SYNC.forEach(function(k){var nv=d[k],cv=localStorage.getItem(k);
if(nv==null||nv===undefined){if(cv!==null){_rem.call(localStorage,k);changed=true}}
else if(nv!==cv){_set.call(localStorage,k,nv);changed=true}});
_set.call(localStorage,UK,uid);
if(changed&&!flag){sessionStorage.setItem("bk_rl","1");location.reload();return true}
frozen=false;sessionStorage.removeItem("bk_rl");syncOn=true;return false}
/* akun ini belum punya data di server */
if(mk&&mk!==uid){var had=SYNC.some(function(k){return localStorage.getItem(k)!==null});frozen=true;clearSyncLocal();_set.call(localStorage,UK,uid);
if(had&&!flag){sessionStorage.setItem("bk_rl","1");location.reload();return true}frozen=false}
_set.call(localStorage,UK,uid);sessionStorage.removeItem("bk_rl");syncOn=true;
return push().then(function(){return false})
}).catch(function(){frozen=false;return false})}
if(M1&&M2){ready=sb.auth.setSession({access_token:decodeURIComponent(M1[1]),refresh_token:decodeURIComponent(M2[1])}).catch(function(){});history.replaceState(null,"",location.pathname+location.search)}
/* token pengguna yang sedang login, dipakai script.js saat memanggil server */
window.bekkiToken=function(){return sb.auth.getSession().then(function(r){return r&&r.data&&r.data.session?r.data.session.access_token:KEY}).catch(function(){return KEY})};
/* ===== beberapa akun di satu browser (disimpan per browser, tidak ikut sinkron server) ===== */
var AK="bekki_accounts_v1";
function acctAll(){try{var x=JSON.parse(localStorage.getItem(AK)||"[]");return Array.isArray(x)?x:[]}catch(e){return[]}}
function acctPut(x){try{localStorage.setItem(AK,JSON.stringify(x.slice(0,5)))}catch(e){}}
function acctName(u){var m=(u&&u.user_metadata)||{},n=m.full_name||m.name||((m.first_name||"")+" "+(m.last_name||"")).trim();return n||String((u&&u.email)||"").split("@")[0]||"Akun"}
function acctSave(s){if(!s||!s.user||!s.access_token||!s.refresh_token)return;var all=acctAll(),rec={id:s.user.id,email:s.user.email||"",name:acctName(s.user),at:s.access_token,rt:s.refresh_token,ts:Date.now()},i=-1;all.forEach(function(x,k){if(x.id===rec.id)i=k});if(i>-1)all[i]=rec;else all.push(rec);acctPut(all)}
function acctDrop(id){acctPut(acctAll().filter(function(x){return x.id!==id}))}
function curSession(){return sb.auth.getSession().then(function(r){return r&&r.data&&r.data.session?r.data.session:null}).catch(function(){return null})}
function acctSwitch(id){var t=acctAll().filter(function(x){return x.id===id})[0];if(!t)return Promise.resolve(false);
return curSession().then(function(s){acctSave(s)}).then(function(){return push()}).then(function(){syncOn=false;userOut=true;
return sb.auth.setSession({access_token:t.at,refresh_token:t.rt})}).then(function(r){
if(!r||r.error||!r.data||!r.data.session){acctDrop(id);userOut=false;syncOn=true;return false}
acctSave(r.data.session);location.reload();return true}).catch(function(){acctDrop(id);userOut=false;syncOn=true;return false})}
function acctAdd(){return curSession().then(function(s){acctSave(s)}).then(function(){return Promise.race([push(),new Promise(function(r){setTimeout(r,2000)})])}).then(function(){syncOn=false;userOut=true;clearLocal();toLogin("tambah-akun")})}
function acctAddVia(pv){return curSession().then(function(s){acctSave(s)}).then(function(){return Promise.race([push(),new Promise(function(r){setTimeout(r,2000)})])}).then(function(){
var o={redirectTo:location.origin+"/"};if(pv==="google")o.queryParams={prompt:"select_account"};if(pv==="discord")o.queryParams={prompt:"consent"};
return sb.auth.signInWithOAuth({provider:pv,options:o})}).then(function(r){if(r&&r.error)throw r.error;return true}).catch(function(){return false})}
window.bekkiAccts={addVia:acctAddVia,list:function(){return acctAll().filter(function(x){return x.id!==syncUid}).map(function(x){return{id:x.id,name:x.name,email:x.email}})},switchTo:acctSwitch,add:acctAdd,remove:function(ids){(ids||[]).forEach(function(i){acctDrop(i)})}};
/* keluar: hapus sesi di browser ini pasti (tanpa bergantung pada jaringan), lalu ke halaman login */
function clearLocal(){try{clearSyncLocal();[localStorage,sessionStorage].forEach(function(st){Object.keys(st).forEach(function(k){if(/^sb-.*-auth-token/.test(k)||/^sb-.*-code-verifier/.test(k))st.removeItem(k)})})}catch(e){}}
window.bekkiLogout=function(scope){
var done=false,t0=Promise.race([Promise.all([push(),devDel()]),new Promise(function(r){setTimeout(r,2000)})]);t0.then(function(){syncOn=false;go(scope)});};
function go(scope){
try{if(syncUid)acctDrop(syncUid)}catch(e){}
userOut=true;var done=false;function fin(){if(done)return;done=true;try{sb.auth.signOut({scope:"local"}).catch(function(){})}catch(e){}clearLocal();toLogin("keluar")}
var t=setTimeout(fin,scope==="global"?3500:1500);
try{sb.auth.signOut({scope:scope==="global"?"global":"local"}).then(function(){clearTimeout(t);fin()},function(){clearTimeout(t);fin()})}catch(e){clearTimeout(t);fin()}}
function logout(){window.bekkiLogout("local")}
function addLogout(){
var foot=document.querySelector(".sb-foot");if(!foot||document.getElementById("logoutBtn"))return;
var b=document.createElement("button");b.className="new-chat";b.id="logoutBtn";b.style.border="0";
b.innerHTML='<svg viewBox="0 0 24 24" style="font-size:16px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>Keluar';
b.onclick=logout;foot.appendChild(b)}
ready.then(function(){L("ready selesai");return sb.auth.getSession()}).then(function(r){
L("getSession: sesi="+!!(r&&r.data&&r.data.session)+(r&&r.error?" error="+r.error.message:""));
if(!(r&&r.data&&r.data.session)){if(isBan(r&&r.error)){toSuspended(lastEmail(),true);return}toLogin("tidak ada sesi");return}
var uid=r.data.session.user.id;acctSave(r.data.session);try{if(r.data.session.user.email)localStorage.setItem(EK,r.data.session.user.email)}catch(e){}
var em=r.data.session.user.email||"";
return Promise.race([em?sb.rpc("status_ban",{p_email:em}).then(function(x){return !!(x&&x.data&&x.data[0])},function(){return false}):Promise.resolve(false),new Promise(function(x){setTimeout(function(){x(false)},2500)})]).then(function(banned){
L("cek ban selesai banned="+banned);if(banned){toSuspended(em,true);return true}
return Promise.race([pullSync(uid),new Promise(function(x){setTimeout(function(){x(false)},4000)})])}).then(function(rl){L("sinkron data selesai muat-ulang="+!!rl);if(rl)return;devBeat();setInterval(devBeat,120000);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")devBeat()});document.documentElement.classList.add("auth-ok");L("auth-ok");
if(location.search.indexOf("code=")>-1)history.replaceState(null,"",location.pathname);else if(location.href.indexOf("#")>-1)history.replaceState(null,"",location.pathname+location.search);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addLogout);else addLogout()
})}).catch(function(e){L("exception: "+(e&&e.message));isBan(e)?toSuspended(lastEmail(),true):toLogin("exception")});
sb.auth.onAuthStateChange(function(ev,ss){L("event "+ev);if((ev==="TOKEN_REFRESHED"||ev==="SIGNED_IN")&&ss)acctSave(ss);if(ev==="SIGNED_OUT"&&!userOut)toSuspended(lastEmail(),false)});
setTimeout(function(){var h=document.documentElement;if(h.classList.contains("auth-ok"))return;L("batas waktu 9 dtk terlewati");
/* terlambat (jaringan lambat): jangan tendang akun yang sudah punya sesi, cukup tampilkan aplikasinya */
Promise.race([sb.auth.getSession(),new Promise(function(r){setTimeout(function(){r(null)},3000)})]).then(function(r){
if(r&&r.data&&r.data.session){h.classList.add("auth-ok");if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addLogout);else addLogout()}else toLogin("batas waktu, sesi kosong")}).catch(function(){toLogin("batas waktu, error")})},9000);
})();
