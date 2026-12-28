/* Kartu profil di bawah sidebar + menu (Laporan bug, Ganti tema, Settings, dst.) */
(function(){"use strict";
/* Isi alamat halaman di sini kalau sudah ada. Kosong = muncul tulisan "segera hadir". */
var LINKS={settings:"",security:"",upgrade:"",support:"",terms:"",privacy:""};
var APP="Bekki";

var CSS=".sb-foot{position:relative}"
+".sb-foot>.new-chat{display:none!important}"
+".pf-card{display:flex;align-items:center;gap:12px;width:100%;padding:8px;border-radius:12px;text-align:left;transition:background .15s}"
+".pf-card:hover,.pf-card[aria-expanded=true]{background:var(--sidebar-accent)}"
+".pf-av{width:40px;height:40px;border-radius:10px;background:color-mix(in oklab,var(--foreground) 12%,transparent);color:color-mix(in oklab,var(--foreground) 65%,transparent);display:grid;place-items:center;font-size:14px;font-weight:600;flex:none}"
+".pf-txt{min-width:0;display:flex;flex-direction:column;gap:1px}"
+".pf-name{font-size:14px;font-weight:500;color:var(--foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
+".pf-sub{font-size:12px;color:var(--muted-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
+".pf-menu{position:fixed;overflow-y:auto;background:var(--popover);color:var(--popover-foreground);border:1px solid color-mix(in oklab,var(--border) 80%,transparent);border-radius:16px;padding:8px;box-shadow:var(--shadow-float);z-index:80;animation:pf-in .16s var(--ease-spring) both}"
+".pf-menu[hidden]{display:none}"
+"@keyframes pf-in{0%{opacity:0;transform:translateY(6px) scale(.98)}to{opacity:1;transform:none}}"
+".pf-item{display:flex;align-items:center;gap:12px;width:100%;height:42px;padding:0 10px;border-radius:10px;font-size:14px;color:var(--foreground);text-align:left;transition:background .15s}"
+".pf-item:hover{background:var(--sidebar-accent)}"
+".pf-sep{height:1px;margin:6px 4px;background:color-mix(in oklab,var(--foreground) 10%,transparent)}"
+".ib-badge{flex:none;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--foreground);color:var(--background);font-size:12px;font-weight:700;display:inline-grid;place-items:center;line-height:1}.pf-item .ib-badge{margin-left:auto}.ib-badge[hidden]{display:none}"
+".pf-item svg{font-size:18px;opacity:.85;flex:none}"
+".pf-item .pf-r{margin-left:auto;font-size:13px;color:var(--muted-foreground)}"
+".pf-item .pf-chev{margin-left:auto;font-size:16px;opacity:.6}"
+".pf-mode{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;border:1px solid transparent;color:var(--foreground);transition:background .15s}"
+".pf-mode svg{font-size:18px}"
+".pf-mode:hover{background:var(--sidebar-accent)}"
+".pf-mode[aria-pressed=true]{border-color:color-mix(in oklab,var(--foreground) 35%,transparent);background:var(--sidebar-accent)}";
var I={
mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg>',
bug:'<svg viewBox="0 0 24 24"><path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>',
sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
moon:'<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>',
pc:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
lock:'<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
up:'<svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
gauge:'<svg viewBox="0 0 24 24"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
help:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>',
out:'<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>',
dsk:'<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="12" rx="2.5"/><path d="M9 20h6M12 16.5V20"/></svg>',
phn:'<svg viewBox="0 0 24 24"><rect x="6.5" y="3" width="11" height="18" rx="3"/><path d="M11 18h2"/></svg>',
add:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
chev:'<svg class="pf-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>'};
function $(i){return document.getElementById(i)}
function item(id,icon,label,extra){return '<button class="pf-item" id="'+id+'" type="button" role="menuitem">'+icon+'<span>'+label+'</span>'+(extra||"")+'</button>'}
function init(){
var foot=document.querySelector(".sb-foot");if(!foot||$("pfCard"))return;
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
var card=document.createElement("button");card.className="pf-card";card.id="pfCard";card.type="button";card.setAttribute("aria-haspopup","menu");card.setAttribute("aria-expanded","false");
card.innerHTML='<span class="pf-av" id="pfAv">?</span><span class="pf-txt"><span class="pf-name" id="pfName">Akun saya</span><span class="pf-sub" id="pfSub">Akun saya</span></span>';
var menu=document.createElement("div");menu.className="pf-menu";menu.id="pfMenu";menu.hidden=true;menu.setAttribute("role","menu");
menu.innerHTML=item("pfSettings",I.gear,"Pengaturan",'<span class="ib-badge" id="pfIbB" hidden></span>')+'<div class="pf-sep" role="separator"></div>'+'<div id="pfAccts"></div>'+item("pfAdd",I.add,"Tambahkan Akun")+'<div class="pf-sep" role="separator"></div>'+item("pfOut",I.out,"Keluar");
document.body.appendChild(menu);foot.appendChild(card);

function mode(){try{var n=localStorage.getItem("bekki_tema");return n==="dark"||n==="light"||n==="system"?n:"dark"}catch(e){return "dark"}}
function dark(){return document.documentElement.classList.contains("dark")}
function setTheme(m){
try{localStorage.setItem("bekki_tema",m)}catch(e){}
document.documentElement.classList.toggle("dark",m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))}
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if(mode()==="system")setTheme("system")})}catch(e){}
(function(){var m=mode();document.documentElement.classList.toggle("dark",m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))})();
function toast(t){var o=document.querySelector(".pf-toast");if(o)o.remove();var e=document.createElement("div");e.className="pf-toast";e.textContent=t;document.body.appendChild(e);setTimeout(function(){e.remove()},2200)}
function pos(){var r=card.getBoundingClientRect();if(r.width<120){menu.style.width=Math.min(280,innerWidth-16)+"px";menu.style.left=Math.max(8,Math.min(r.right+8,innerWidth-Math.min(280,innerWidth-16)-8))+"px";menu.style.bottom=Math.max(8,innerHeight-r.bottom)+"px";menu.style.maxHeight=Math.max(200,innerHeight-16)+"px";return}var w=Math.min(r.width,innerWidth-16),l=Math.max(8,Math.min(r.left,innerWidth-w-8));menu.style.width=w+"px";menu.style.left=l+"px";menu.style.bottom=(innerHeight-r.top+8)+"px";menu.style.maxHeight=Math.max(200,r.top-16)+"px"}
var AS=null;
function addSheetClose(){if(!AS)return;var e=AS;AS=null;e.classList.add("out");document.removeEventListener("keydown",AS_K,true);setTimeout(function(){e.remove()},220)}
function AS_K(e){if(e.key==="Escape"){e.stopPropagation();addSheetClose()}}
function addSheet(){if(AS)return;tutup();var P=[["google","Google","Google.png"],["github","GitHub","github.png"],["discord","Discord","Discord.png"]];
var bk=document.createElement("div");bk.className="as-back";bk.innerHTML='<div class="as-sheet" role="dialog" aria-modal="true" aria-label="Tambahkan Akun"><button type="button" class="as-x" aria-label="Tutup"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button><h2 class="as-t">Tambahkan Akun</h2><div class="as-list"></div><p class="as-n">Dengan melanjutkan, Anda menyetujui <a href="https://orbitxy.com/Terms-of-Service/" target="_blank" rel="noopener">Ketentuan Layanan</a> dan <a href="https://orbitxy.com/Privacy-Policy/" target="_blank" rel="noopener">Kebijakan Privasi</a> Bekki AI.</p></div>';
var L=bk.querySelector(".as-list");P.forEach(function(x,i){var b=document.createElement("button");b.type="button";b.className="as-b"+(i===0?" pri":"");b.innerHTML='<img class="as-lg as-'+x[0]+'" alt="" draggable="false" src="'+x[2]+'" onload="this.classList.add(\'ok\')" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'grid\'"><i class="as-mono" aria-hidden="true">'+x[1].charAt(0)+'</i><span>Lanjutkan dengan '+x[1]+'</span>';
b.onclick=function(){if(b.disabled)return;Array.prototype.forEach.call(L.children,function(k){k.disabled=true});b.classList.add("busy");var A=window.bekkiAccts;(A&&A.addVia?A.addVia(x[0]):Promise.resolve(false)).then(function(ok){if(!ok){Array.prototype.forEach.call(L.children,function(k){k.disabled=false});b.classList.remove("busy");toast("Gagal membuka "+x[1]+". Coba lagi.")}})};L.appendChild(b)});
document.body.appendChild(bk);AS=bk;requestAnimationFrame(function(){bk.classList.add("in")});
bk.onclick=function(e){if(e.target===bk)addSheetClose()};bk.querySelector(".as-x").onclick=addSheetClose;document.addEventListener("keydown",AS_K,true)}
function renderAccts(){var box=$("pfAccts"),add=$("pfAdd"),A=window.bekkiAccts;if(!box)return;box.innerHTML="";var l=A?A.list():[];add.style.display=l.length?"none":"";
l.forEach(function(a,i){var w=document.createElement("div");w.className="pf-arow";var b=document.createElement("button");b.className="pf-item pf-acct";b.type="button";b.setAttribute("role","menuitem");
var av=document.createElement("span");av.className="pf-aav";av.textContent=(a.name||a.email||"?").trim().slice(0,2).toUpperCase();var tx=document.createElement("span");tx.className="pf-an";var n=document.createElement("b");n.textContent=a.name;var m=document.createElement("small");m.textContent=a.email;tx.append(n,m);b.append(av,tx);
b.onclick=function(){tutup();toast("Beralih ke "+a.name);A.switchTo(a.id).then(function(ok){if(!ok){toast("Sesi akun habis, masuk lagi");setTimeout(addSheet,700)}})};w.appendChild(b);
if(i===l.length-1){var x=document.createElement("button");x.type="button";x.className="pf-aadd";x.setAttribute("aria-label","Tambahkan akun");x.innerHTML=I.add;x.onclick=function(e){e.stopPropagation();addSheet()};w.appendChild(x)}
box.appendChild(w)})}
function buka(){renderAccts();menu.hidden=false;pos();card.setAttribute("aria-expanded","true")}
addEventListener("resize",function(){if(!menu.hidden)pos()});
function tutup(){menu.hidden=true;card.setAttribute("aria-expanded","false")}
var PK=null,PKS=false;
var PKN={starter:"Starter",pro:"Pro",promax:"Pro Max"};
function pkCode(){var s="";try{var a=new Uint8Array(20);crypto.getRandomValues(a);for(var i=0;i<20;i++)s+=(a[i]%36).toString(36)}catch(e){s=Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,12)}return s}
function pktOpen(fromLoad){
PK=PK||document.getElementById("pkt");if(!PK){toast("Segera hadir");return}
if(!PK.hidden)return;
PK.hidden=false;PK.scrollTop=0;
var base=location.search.slice(1).split("=")[0]||"c0";
var code=(typeof fromLoad==="string"&&fromLoad)||pkCode();
window.bekkiPkt=code;
try{var url=location.pathname+"?"+base+"="+code;if(fromLoad)history.replaceState({pkt:2},"",url);else history.pushState({pkt:1},"",url)}catch(e){}
var sb=window.bekkiSB;
if(sb)sb.auth.getSession().then(function(r){
var u=r&&r.data&&r.data.session&&r.data.session.user;if(!u)return;
var m=u.user_metadata||{},mail=u.email||"";
var plan=String(m.plan||(u.app_metadata&&u.app_metadata.plan)||"starter").toLowerCase().replace(/[^a-z]/g,"");
if(!PKN[plan])plan="starter";
var a=document.getElementById("pkAcc");
if(a){a.textContent="";a.appendChild(document.createTextNode("Masuk sebagai "));var b1=document.createElement("b");b1.textContent=mail;a.appendChild(b1);a.appendChild(document.createTextNode(" \u00b7 Paket saat ini: "));var b2=document.createElement("b");b2.textContent=PKN[plan];a.appendChild(b2)}
Array.prototype.forEach.call(PK.querySelectorAll(".card"),function(c){
c.classList.remove("now");var o=c.querySelector(".badge.cur");if(o)o.remove();
if(c.getAttribute("data-plan")===plan){c.classList.add("now");var bd=document.createElement("span");bd.className="badge cur";bd.textContent="Paket Anda";c.appendChild(bd);var t=c.querySelector(".cta");if(t&&!c.hasAttribute("data-soon"))t.textContent="Paket saat ini"}})
}).catch(function(){})
}
function pktClose(fromPop){
if(!PK||PK.hidden)return;
PK.hidden=true;window.bekkiPkt=false;
if(fromPop)return;
if(history.state&&history.state.pkt===1){try{history.back();return}catch(e){}}
try{var bs=location.search.slice(1).split("=")[0];history.replaceState(null,"",bs&&bs!=="c0"?location.pathname+"?"+bs:location.pathname)}catch(e){}
}
window.addEventListener("popstate",function(){if(PK&&!PK.hidden&&location.search.indexOf("=")<0)pktClose(true)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&PK&&!PK.hidden){e.stopPropagation();pktClose()}},true);
function go(k){tutup();if(k==="upgrade"){pktOpen();return}var u=LINKS[k];if(!u){toast("Segera hadir");return}if(u.charAt(0)==="/")location.assign(u);else window.open(u,"_blank","noopener")}


card.onclick=function(e){e.stopPropagation();menu.hidden?buka():tutup()};
document.addEventListener("click",function(e){if(!menu.hidden&&!menu.contains(e.target))tutup()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")tutup()});
$("pfSettings").onclick=function(){go("settings")};
$("pfAdd").onclick=addSheet;
$("pfOut").onclick=function(){tutup();var sb=window.bekkiSB;(window.bekkiLogout?window.bekkiLogout("local"):location.replace("https://orbitxy.com/"))};

var AGE_CSS="h1 { font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-size: clamp(34px, 8vw, 64px); font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; padding: 0 20px 4px; text-wrap: balance; background: linear-gradient(180deg, #fff 35%, #8d8f98); -webkit-background-clip: text; background-clip: text; color: transparent; } :host { color-scheme: dark; display: block; } * { margin: 0; padding: 0; box-sizing: border-box; } :host { background: #000; } main { height: 100%; overflow: hidden; min-height: 100%; width: 100%; display: grid; place-items: center; align-content: center; gap: 24px; text-align: center; color: #fff; font-family: system-ui, sans-serif; --fill-on: #fff; --fill-slab: #000; } .wks { display: flex; align-items: center; gap: 16px; padding: 16px; color: var(--fill-on, #17181a); } .wks-track { display: flex; align-items: center; gap: 4px; height: 48px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; border-radius: 6px; } .wks-track:focus-visible { outline: 2px solid #2231dd; outline-offset: 6px; } .wks-bar { flex: none; width: 3px; border-radius: 3px; background: color-mix(in srgb, var(--fill-on, #17181a) 32%, var(--fill-slab, #fff)); transform-origin: 50% 50%; transition: background-color 160ms ease; } .wks-bar[data-on] { background: var(--fill-on, #17181a); } .wks-num { flex: none; width: 46px; height: 46px; border-radius: 12px; border: 1.5px solid #3a3b40; background: #0e0f11; color: #fff; text-align: center; font: 600 17px system-ui, sans-serif; font-variant-numeric: tabular-nums; outline: none; transition: border-color 160ms ease; -webkit-appearance: none; appearance: none; } .wks-num:focus { border-color: #fff; } .tst { position: relative; font-family: var(--font-ui, system-ui, sans-serif); color: var(--fill-on, var(--ink)); --tst-mute: color-mix(in srgb, var(--fill-on, #17181a) 52%, var(--fill-slab, #ffffff)); --tst-wash: color-mix(in srgb, var(--fill-on, #17181a) 6%, var(--fill-slab, #ffffff)); } .tst-toast { position: absolute; left: 0; top: 0; width: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 16px; border-radius: var(--tst-r); background: var(--fill-slab, #ffffff); transform-origin: 50% 0; transition: background-color 220ms ease, box-shadow 220ms ease; } .tst:not([data-open]) .tst-toast:not([data-front]) { background: color-mix(in srgb, var(--fill-on, #17181a) 6%, var(--fill-slab, #ffffff)); box-shadow: 0 0 0 1px color-mix(in srgb, var(--fill-on, #17181a) 6%, transparent); } [data-stroke=\"on\"] .tst-toast { box-shadow: 0 0 0 1px var(--pane-edge); } .tst-toast > * { transition: opacity 220ms ease; } .tst:not([data-open]) .tst-toast:not([data-front]) > * { opacity: 0; } .tst-icon { flex: none; display: grid; place-items: center; } .tst-toast[data-kind=\"success\"] .tst-icon { color: #1f9d55; } .tst-toast[data-kind=\"error\"] .tst-icon { color: #e5484d; } .tst-toast[data-kind=\"warning\"] .tst-icon { color: #e09a12; } .tst-toast[data-kind=\"info\"] .tst-icon { color: var(--tst-mute); } .tst-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; } .tst-text b { font-size: 14px; font-weight: 500; line-height: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.01em; } .tst-text span { font-size: 13px; line-height: 17px; color: var(--tst-mute); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: 0em; } .tst-act { flex: none; height: 28px; padding: 0 12px; border: 0; border-radius: 999px; background: var(--tst-wash); color: inherit; font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; transition: scale 160ms cubic-bezier(0.22, 1, 0.36, 1); letter-spacing: 0em; } .tst-act:active { scale: 0.96; } .tst-x { flex: none; width: 28px; height: 28px; display: grid; place-items: center; border: 0; border-radius: 999px; background: none; color: var(--tst-mute); cursor: pointer; transition: background-color 160ms ease, color 160ms ease; } .tst-x:hover { background: var(--tst-wash); color: var(--fill-on, var(--ink)); } .tst-act:focus-visible, .tst-x:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--signal, #2231dd); } .tst { position: fixed; top: calc(16px + env(safe-area-inset-top, 0px)); right: 16px; width: min(360px, calc(100% - 32px)); height: 84px; text-align: left; --fill-on: #fff; --fill-slab: #1c1d20; --tst-r: 16px; z-index: 5; transform: translateX(calc(100% + 24px)); visibility: hidden; transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s 420ms; } .tst[data-show] { transform: none; visibility: visible; transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1); } .tst[data-open] { height: 208px; } .tst .tst-toast { height: 64px; transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease, box-shadow 220ms ease; } @media (prefers-reduced-motion: reduce) { .tst, .tst .tst-toast { transition: none; } } .tst { top: calc(50% - 37px); width: min(290px, calc(100% - 32px)); height: 74px; --tst-r: 13px; } .tst[data-open] { height: 178px; } .tst .tst-toast { height: 54px; gap: 10px; padding: 0 8px 0 12px; } .tst .tst-text b { font-size: 13px; line-height: 16px; } .tst .tst-text span { font-size: 12px; line-height: 15px; } .tst .tst-x { width: 24px; height: 24px; } @media (max-width: 1000px) { .tst { top: auto; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); } } .lanjut { height: 48px; width: min(280px, calc(100% - 48px)); border: 0; border-radius: 999px; background: #fff; color: #000; font: 600 16px system-ui, sans-serif; cursor: pointer; transition: opacity 200ms ease, scale 160ms ease; } .lanjut:active { scale: 0.97; } .lanjut:disabled { opacity: 0.3; cursor: not-allowed; scale: 1; } .setuju { display: flex; align-items: flex-start; gap: 10px; width: min(300px, calc(100% - 48px)); margin: 0 auto -8px; text-align: left; font-size: 13px; line-height: 1.45; color: #9b9ca3; cursor: pointer; -webkit-tap-highlight-color: transparent; } .setuju a { color: #fff; text-decoration: underline; text-underline-offset: 2px; } .cek { position: absolute; opacity: 0; width: 0; height: 0; } .kt { flex: none; width: 20px; height: 20px; margin-top: 1px; border-radius: 6px; border: 1.5px solid #6b6c73; display: grid; place-items: center; transition: background-color 160ms ease, border-color 160ms ease; } .kt svg { width: 14px; height: 14px; fill: none; stroke: #000; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transition: opacity 120ms ease; } .cek:checked + .kt { background: #fff; border-color: #fff; } .cek:checked + .kt svg { opacity: 1; } .cek:focus-visible + .kt { outline: 2px solid #2231dd; outline-offset: 3px; } main { position: relative; } .setuju { position: absolute; left: 0; right: 0; margin: 0 auto; bottom: calc(env(safe-area-inset-bottom, 0px) + 94px); } .lanjut { position: absolute; left: 0; right: 0; margin: 0 auto; bottom: calc(env(safe-area-inset-bottom, 0px) + 26px); } h1 { position: absolute; left: 0; right: 0; bottom: calc(50% + 52px); } @media (max-height: 470px) { main { padding-top: 40px; } h1 { position: static; } .setuju, .lanjut { position: static; margin: 0 auto; } .setuju { margin-bottom: -8px; } } .pg2 h2 { font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-size: clamp(34px, 8vw, 64px); font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; padding: 0 20px 4px; text-wrap: balance; background: linear-gradient(180deg, #fff 35%, #8d8f98); -webkit-background-clip: text; background-clip: text; color: transparent; } .pg2 { position: absolute; inset: 0; display: grid; place-items: center; align-content: center; gap: 14px; text-align: center; color: #fff; font-family: system-ui, sans-serif; background: #000; } .pg2[hidden] { display: none; } main[hidden] { display: none; } .pg2 p { color: #9b9ca3; font-size: 15px; line-height: 1.4; padding: 0 24px; margin-top: -6px; } .nama { width: min(300px, calc(100% - 48px)); height: 52px; margin-top: 10px; border-radius: 14px; border: 1.5px solid #3a3b40; background: #0e0f11; color: #fff; text-align: center; font: 500 17px system-ui, sans-serif; outline: none; transition: border-color 160ms ease; -webkit-appearance: none; appearance: none; } .nama::placeholder { color: #6b6c73; } .nama:focus { border-color: #fff; } .prog { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 14px); left: 0; right: 0; margin: 0 auto; width: min(320px, calc(100% - 48px)); display: flex; gap: 6px; z-index: 2; } .prog i { flex: 1; height: 7px; border-radius: 7px; background: #2a2b30; transition: background-color 300ms ease; } .prog i.on { background: #fff; } .lanjut:focus-visible { outline: 2px solid #2231dd; outline-offset: 4px; } .foot { position: absolute; left: 0; right: 0; margin: 0 auto; bottom: calc(env(safe-area-inset-bottom, 0px) + 26px); width: min(280px, calc(100% - 48px)); display: flex; gap: 10px; z-index: 2; } .foot[hidden] { display: none; } .foot .lanjut { position: static; flex: 1; width: auto; margin: 0; } .kembali { flex: 1; height: 48px; padding: 0; border-radius: 999px; border: 1.5px solid #3a3b40; background: transparent; color: #fff; font: 500 16px system-ui, sans-serif; cursor: pointer; transition: border-color 160ms ease, scale 160ms ease; } .kembali:hover { border-color: #6b6c73; } .kembali:active { scale: 0.97; } .pg2 { padding-bottom: 96px; box-sizing: border-box; } .pil { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; width: min(340px, calc(100% - 40px)); margin-top: 10px; } .pi { height: 44px; padding: 0 18px; border-radius: 999px; border: 1.5px solid #3a3b40; background: #0e0f11; color: #d6d7db; font: 500 15px system-ui, sans-serif; cursor: pointer; transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease, scale 160ms ease; -webkit-tap-highlight-color: transparent; } .pi:active { scale: 0.96; } .pi[aria-pressed='true'] { background: #fff; border-color: #fff; color: #000; } .pg3 h2 { font-size: clamp(30px, 7vw, 54px); } .setuju { position: absolute; left: 0; right: 0; margin: 0 auto; bottom: calc(env(safe-area-inset-bottom, 0px) + 94px); } .pg4 h2 { font-size: clamp(30px, 7vw, 54px); } .catatan { display: block; width: min(300px, calc(100% - 48px)); margin: -2px auto 0; color: #8d8f98; font: 400 13px/1.5 system-ui, sans-serif; text-wrap: balance; }  .tst { top: calc(16px + env(safe-area-inset-top, 0px)); bottom: auto; width: min(320px, calc(100% - 32px)); height: 80px; --tst-r: 14px; } .tst[data-open] { height: 196px; } .tst .tst-toast { height: 60px; } .tst .tst-text b { font-size: 14px; line-height: 17px; } .tst .tst-text span { font-size: 13px; line-height: 16px; } @media (max-width: 1000px) { .tst { top: calc(12px + env(safe-area-inset-top, 0px)); bottom: auto; } }";
var AGE_HTML="<main><h1>Berapa usiamu?</h1><div class=\"wks\"><div class=\"wks-track\" role=\"slider\" tabindex=\"0\" aria-label=\"Usia\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div><input class=\"wks-num\" type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]*\" maxlength=\"3\" autocomplete=\"off\" aria-label=\"Ketik usia\" value=\"0\"></div></main><div class=\"prog\" aria-hidden=\"true\"><i class=\"on\"></i><i></i><i></i><i></i></div><section class=\"pg2\" hidden><h2>Siapa namamu?</h2><p>Bekki memakai nama ini untuk menyapamu.</p><input class=\"nama\" type=\"text\" maxlength=\"40\" autocomplete=\"name\" autocapitalize=\"words\" enterkeyhint=\"done\" placeholder=\"Nama panggilan\" aria-label=\"Namamu\"><small class=\"catatan\">Kami menyarankan tidak memakai nama lengkap demi menjaga privasimu. Cukup nama panggilan.</small><label class=\"setuju\"><input type=\"checkbox\" class=\"cek\"><i class=\"kt\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"m5 12.5 4.5 4.5L19 7.5\"/></svg></i><span>Dengan melanjutkan, Anda menyetujui <a href=\"https://orbitxy.com/Terms-of-Service/\" target=\"_blank\" rel=\"noopener\">Ketentuan Layanan</a> dan <a href=\"https://orbitxy.com/Privacy-Policy/\" target=\"_blank\" rel=\"noopener\">Kebijakan Privasi</a> kami.</span></label></section><section class=\"pg2 pg3\" hidden><h2>Untuk apa memakai Bekki?</h2><p>Pilih satu atau lebih.</p><div class=\"pil\" role=\"group\" aria-label=\"Kegunaan\"><button type=\"button\" class=\"pi\" data-v=\"Belajar\">Belajar</button><button type=\"button\" class=\"pi\" data-v=\"Pekerjaan\">Pekerjaan</button><button type=\"button\" class=\"pi\" data-v=\"Coding\">Coding</button><button type=\"button\" class=\"pi\" data-v=\"Menulis\">Menulis</button><button type=\"button\" class=\"pi\" data-v=\"Riset\">Riset</button><button type=\"button\" class=\"pi\" data-v=\"Ide dan hiburan\">Ide dan hiburan</button></div></section><section class=\"pg2 pg4\" hidden><h2>Tahu Bekki dari mana?</h2><p>Pilih satu atau lebih.</p><div class=\"pil\" role=\"group\" aria-label=\"Sumber\"><button type=\"button\" class=\"pi\" data-v=\"Teman atau keluarga\">Teman atau keluarga</button><button type=\"button\" class=\"pi\" data-v=\"Media sosial\">Media sosial</button><button type=\"button\" class=\"pi\" data-v=\"Pencarian Google\">Pencarian Google</button><button type=\"button\" class=\"pi\" data-v=\"Berita atau artikel\">Berita atau artikel</button><button type=\"button\" class=\"pi\" data-v=\"Lainnya\">Lainnya</button></div></section><div class=\"foot\"><button class=\"kembali\" type=\"button\">Kembali</button><button class=\"lanjut lanjut2\" type=\"button\" disabled>Lanjutkan</button></div><div class=\"tst\" aria-live=\"polite\"></div>";
function ageGate(u){
var sb=window.bekkiSB;if(!sb)return;
if(!document.getElementById("bkFont")){var fl=document.createElement("link");fl.id="bkFont";fl.rel="stylesheet";fl.href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&display=swap";document.head.appendChild(fl)}
var host=document.createElement("div");host.id="nmGate";host.setAttribute("role","dialog");host.setAttribute("aria-modal","true");
host.style.cssText="position:fixed;inset:0;z-index:3000;overflow:hidden;background:#000";
var root=host.attachShadow({mode:"open"});
root.innerHTML="<style>"+AGE_CSS+"</style>"+AGE_HTML;
document.body.appendChild(host);
var AGE=0,vv=window.visualViewport;
function fit(){var h=vv?vv.height:innerHeight;host.style.height=h+"px";host.style.bottom="auto";host.style.top=(vv?vv.offsetTop:0)+"px"}
fit();if(vv){vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit)}addEventListener("resize",fit);
function cleanup(){if(vv){vv.removeEventListener("resize",fit);vv.removeEventListener("scroll",fit)}removeEventListener("resize",fit)}
var pm=(u&&u.user_metadata)||{},nIn=root.querySelector(".nama"),b2=root.querySelector(".lanjut2"),kb=root.querySelector(".kembali"),pgs=[root.querySelector(".pg2:not(.pg3):not(.pg4)"),root.querySelector("main"),root.querySelector(".pg3"),root.querySelector(".pg4")],PG=1,USE=[],HEARD=[];
nIn.value=String(pm.full_name||pm.name||"").trim().slice(0,40);
function nOk(){b2.disabled=PG===1?(!nIn.value.trim()||!cek.checked):PG===2?value<=0:PG===3?!USE.length:!HEARD.length}
nIn.addEventListener("input",nOk);
nIn.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();if(!b2.disabled)next()}});
function show(n){PG=n;pgs.forEach(function(s,i){s.hidden=i!==n-1});kb.style.display=n===1?"none":"";root.querySelectorAll(".prog i").forEach(function(x,i){x.classList.toggle("on",i<n)});b2.textContent=n===4?"Mulai":"Lanjutkan";nOk();if(n===1)setTimeout(function(){try{nIn.focus()}catch(e){}},350)}
kb.addEventListener("click",function(){show(PG-1)});
function pick(sel,arr){root.querySelectorAll(sel).forEach(function(c){c.addEventListener("click",function(){var v=c.getAttribute("data-v"),k=arr.indexOf(v);if(k>-1)arr.splice(k,1);else arr.push(v);c.setAttribute("aria-pressed",k>-1?"false":"true");nOk()})})}
pick(".pg3 .pi",USE);pick(".pg4 .pi",HEARD);
b2.addEventListener("click",function(){if(!b2.disabled)next()});
function next(){
if(PG===1){show(2)}
else if(PG===2){if(value<=13){young=false;toasts(true);return}AGE=value;show(3)}
else if(PG===3){show(4)}
else finish()}
function finish(){
var v=nIn.value.trim().replace(/\s+/g," ");if(!v||!USE.length||!HEARD.length)return;b2.disabled=true;
var parts=v.split(" "),f=parts.shift(),l=parts.join(" ");
sb.auth.updateUser({data:{usia:AGE,age_set:true,first_name:f,last_name:l,full_name:v,name_set:true,use:USE.join(", "),use_set:true,heard:HEARD.join(", "),heard_set:true}}).then(function(r){
if(r&&r.error){nOk();return}
var nu=(r&&r.data&&r.data.user)||u;try{stUser=nu}catch(e){}isi(nu);cleanup();
host.style.transition="opacity .26s";host.style.opacity="0";setTimeout(function(){host.remove()},280)
}).catch(function(){nOk()})}


    const tst = root.querySelector('.tst');
    const notes = [
      ['warning', '!', 'Usia kamu 1–13 tahun', 'Kamu perlu izin orang tua.'],
      ['info', 'i', 'Ajak orang tua', 'Minta mereka menemani daftar.'],
      ['error', '×', 'Belum bisa lanjut sendiri', 'Tunggu persetujuan dulu.']
    ];
    let young = false;

    function layout() {
      const open = tst.hasAttribute('data-open');
      [...tst.children].forEach((t, i) => {
        t.style.zIndex = 3 - i;
        t.toggleAttribute('data-front', i === 0);
        t.style.transform = open ? `translateY(${i * 68}px)` : `translateY(${i * 8}px) scale(${1 - i * 0.05})`;
      });
    }
    function fan(open) { tst.toggleAttribute('data-open', open); layout(); }
    function toasts(show) {
      if (show === young) return;
      young = show;
      if (show) {
        tst.innerHTML = notes.map(([kind, icon, title, text]) => `<div class="tst-toast" data-kind="${kind}"><i class="tst-icon" aria-hidden="true" style="font-style:normal;font-weight:700;width:16px">${icon}</i><div class="tst-text"><b>${title}</b><span>${text}</span></div><button class="tst-x" type="button" aria-label="Tutup">×</button></div>`).join('');
        fan(false);
      }
      tst.toggleAttribute('data-show', show);
    }
    tst.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') fan(true); });
    tst.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') fan(false); });
    tst.addEventListener('click', e => {
      const x = e.target.closest('.tst-x');
      if (!x) return fan(true);
      x.parentElement.remove();
      if (!tst.children.length) tst.removeAttribute('data-show');
      layout();
    });
    root.addEventListener('pointerdown', e => { if (!tst.contains(e.target)) fan(false); });

    const lanjut = b2;
    const cek = root.querySelector('.cek');
    cek.addEventListener('change', () => nOk());
    const track = root.querySelector('.wks-track');
    const out = root.querySelector('.wks-num');
    const N = 32;
    const bars = Array.from({ length: N }, () => {
      const b = document.createElement('span');
      b.className = 'wks-bar';
      return track.appendChild(b);
    });
    const heights = new Array(N).fill(14);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let value = 0, frame = 0;

    function draw() {
      const head = value / 100 * (N - 1);
      let moving = false;
      bars.forEach((b, i) => {
        const target = 14 + 20 * Math.exp(-((i - head) ** 2) / 8);
        heights[i] += (target - heights[i]) * (still ? 1 : 0.18);
        if (Math.abs(target - heights[i]) > 0.1) moving = true;
        b.style.height = heights[i] + 'px';
      });
      frame = moving ? requestAnimationFrame(draw) : 0;
    }

    function set(v) {
      value = Math.round(Math.min(100, Math.max(0, v)));
      if (root.activeElement !== out) out.value = value;
      if (value > 13) toasts(false);
      nOk();
      track.setAttribute('aria-valuenow', value);
      bars.forEach((b, i) => b.toggleAttribute('data-on', value > 0 && i <= value / 100 * (N - 1)));
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function fromPointer(e) {
      const r = track.getBoundingClientRect();
      set((e.clientX - r.left) / r.width * 100);
    }

    track.addEventListener('pointerdown', e => { track.setPointerCapture(e.pointerId); fromPointer(e); });
    track.addEventListener('pointermove', e => { if (track.hasPointerCapture(e.pointerId)) fromPointer(e); });
    track.addEventListener('keydown', e => {
      const next = { ArrowLeft: value - 1, ArrowDown: value - 1, ArrowRight: value + 1, ArrowUp: value + 1, PageDown: value - 10, PageUp: value + 10, Home: 0, End: 100 }[e.key];
      if (next !== undefined) { e.preventDefault(); set(next); }
    });
    out.addEventListener('input', () => { out.value = out.value.replace(/\D/g, '').slice(0, 3); const v = Math.min(100, parseInt(out.value, 10) || 0); if (out.value !== '' && String(v) !== out.value) out.value = v; set(v); });
    out.addEventListener('blur', () => { out.value = value; });
    out.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); out.blur(); } });
    set(value);
    show(1);
  
}
function askName(u){
var m=(u&&u.user_metadata)||{};
if(!u||document.getElementById("nmGate")||m.age_set||m.name_set)return;
ageGate(u)}
function isi(u){
var m=(u&&u.user_metadata)||{},mail=(u&&u.email)||"";
var nama=m.full_name||((m.first_name||m.last_name)?((m.first_name||"")+" "+(m.last_name||"")).trim():"")||m.name||(mail?mail.split("@")[0]:"Akun saya");try{var fn=String(nama||"").trim().split(/\s+/)[0]||"";if(fn&&fn!=="Akun"){window.bekkiName=fn;window.bekkiGreet&&window.bekkiGreet()}}catch(e){}
var w=String(nama).replace(/[._-]+/g," ").trim().split(/\s+/);
var ini=(w.length>1?w[0][0]+w[1][0]:String(nama).replace(/[^A-Za-z0-9]/g,"").slice(0,2)||"?").toUpperCase();
var foto=m.avatar_url||m.picture||"";setTimeout(applyAv,0);window.addEventListener("bekki-av",function(){applyAv()});if(!/^https:\/\//i.test(foto))foto="";["pfAv"].forEach(function(id){var e=$(id);e.textContent=ini;e.style.backgroundImage=foto?"url(\""+foto.replace(/["\\()\s]/g,encodeURIComponent)+"\")":"";e.style.backgroundSize="cover";e.style.backgroundPosition="center";e.style.color=foto?"transparent":""});
$("pfName").textContent=nama;
$("pfSub").textContent=mail||"Akun saya"}
/* ===== Jendela Settings ===== */
var SCSS=".st-back{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:70;display:flex;align-items:center;justify-content:center;padding:12px;animation:fade-up .18s var(--ease-spring) both}"
+".st-back[hidden]{display:none}"
+".st-box{position:relative;display:flex;width:min(880px,100%);height:min(560px,88dvh);background:var(--background);color:var(--foreground);border:1px solid color-mix(in oklab,var(--border) 80%,transparent);border-radius:18px;overflow:hidden;box-shadow:var(--shadow-float)}"
+".st-side{width:260px;flex:none;padding:14px;background:color-mix(in oklab,var(--foreground) 4%,var(--background));border-right:1px solid color-mix(in oklab,var(--border) 80%,transparent);display:flex;flex-direction:column;gap:12px}"
+".st-who{display:flex;align-items:center;gap:10px;min-width:0;padding:2px 2px 6px}"
+".st-who .pf-av{width:36px;height:36px;border-radius:9px;font-size:12px}"
+".st-nav{display:flex;flex-direction:column;gap:4px}"
+".st-tab{display:flex;align-items:center;gap:12px;height:40px;padding:0 12px;border-radius:10px;font-size:14px;color:var(--foreground);text-align:left;border:1px solid transparent}"
+".st-tab svg{font-size:17px;opacity:.85;flex:none}"
+".st-tab:hover{background:var(--sidebar-accent)}"
+".st-tab[aria-selected=true]{background:var(--sidebar-accent);border-color:color-mix(in oklab,var(--foreground) 22%,transparent)}"
+".st-main{flex:1;min-width:0;overflow-y:auto;padding:26px 28px}"
+".st-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:var(--foreground);z-index:2}"
+".st-x:hover{background:var(--sidebar-accent)}.st-x svg{font-size:20px}"
+".st-h{font-size:20px;font-weight:600;margin:0 40px 18px 0}"
+".st-card{border:1px solid color-mix(in oklab,var(--border) 80%,transparent);border-radius:14px;margin-bottom:16px;overflow:hidden}"
+".st-in{padding:20px}.st-ct{font-size:16px;font-weight:600;margin:0 0 16px}"
+".st-big{width:64px;height:64px;border-radius:12px;background:#e8e0d5;color:#111;display:grid;place-items:center;font-size:22px;font-weight:600}"
+".st-f{display:flex;flex-direction:column;gap:6px;min-width:0}.st-f label{font-size:13px;font-weight:500}"
+".st-row2{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:16px}"
+".st-f input{height:40px;border-radius:10px;border:1px solid color-mix(in oklab,var(--border) 90%,transparent);background:transparent;color:var(--foreground);padding:0 12px;font-size:14px;width:100%;min-width:0}"
+".st-f input:disabled{opacity:.7}"
+".st-bar{display:flex;align-items:center;gap:10px;padding:14px 20px;border-top:1px solid color-mix(in oklab,var(--border) 80%,transparent);flex-wrap:wrap}"
+".st-bar .lbl{font-size:13px;color:var(--muted-foreground)}"
+".st-id{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;background:color-mix(in oklab,var(--foreground) 7%,transparent);font:12px ui-monospace,Menlo,monospace;color:var(--muted-foreground)}"
+".st-id button{display:grid;place-items:center;color:var(--foreground)}.st-id svg{font-size:15px}"
+".st-btn{height:40px;padding:0 18px;border-radius:10px;font-size:14px;font-weight:500;background:var(--foreground);color:var(--background);margin-left:auto}"
+".st-btn:disabled{opacity:.5}"
+".st-btn.out{background:transparent;color:var(--foreground);border:1px solid color-mix(in oklab,var(--border) 90%,transparent);margin-left:0}"
+".st-line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;font-size:14px}"
+".st-line+.st-line{border-top:1px solid color-mix(in oklab,var(--border) 80%,transparent)}"
+".st-line small{display:block;color:var(--muted-foreground);font-size:12px;margin-top:2px}"
+".st-msg{font-size:13px;color:var(--muted-foreground)}"
+"@media(max-width:700px){.st-back{align-items:flex-start;padding:56px 0 0}.st-box{flex-direction:column;height:auto;max-height:calc(100dvh - 56px);width:100%;border-radius:18px 18px 0 0}"
+".st-side{width:auto;border-right:0;border-bottom:1px solid color-mix(in oklab,var(--border) 80%,transparent);padding:12px 56px 12px 12px}.st-who{display:none}.st-nav{flex-direction:row;flex-wrap:wrap}"
+".st-main{padding:20px}.st-big{margin:0 auto;width:68px;height:68px}.st-row2{grid-template-columns:1fr}}"
+".st-back{padding:0;align-items:stretch;justify-content:stretch;background:var(--background);animation:stIn .32s cubic-bezier(.2,.8,.2,1) both}"
+"@keyframes stIn{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}"
+".st-box{width:100%;height:100dvh;max-height:none;border:0;border-radius:0;box-shadow:none}"
+".st-side{width:min(320px,32vw);min-width:250px;padding:34px 22px;gap:18px;background:color-mix(in oklab,var(--foreground) 3.5%,var(--background))}"
+".st-who{padding:0 4px 18px;border-bottom:1px solid color-mix(in oklab,var(--border) 70%,transparent);gap:12px}"
+".st-who .pf-av{width:44px;height:44px;border-radius:12px;font-size:14px}"
+".st-who .pf-name{font-size:15px;font-weight:600}.st-who .pf-sub{font-size:12.5px}"
+".st-nav{gap:6px}.st-nav::before{content:'Settings';font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted-foreground);margin:2px 12px 8px}"
+".st-tab{height:46px;padding:0 14px;border-radius:12px;font-size:15px;transition:background .18s,transform .18s}"
+".st-tab:active{transform:scale(.98)}"
+".st-tab[aria-selected=true]{background:var(--foreground);color:var(--background);border-color:transparent;font-weight:500}"
+".st-tab[aria-selected=true] svg{opacity:1}"
+".st-main{touch-action:pan-y;will-change:transform}"
+".st-main{padding:64px clamp(24px,6vw,96px) 80px;scroll-behavior:smooth}"
+".st-main>*{max-width:760px;margin-left:auto;margin-right:auto}"
+".st-main.rise>.st-h,.st-main.rise>.st-card{animation:stRise .38s cubic-bezier(.2,.8,.2,1) both}.st-main.rise>.st-card{animation-delay:.06s}"
+"@keyframes stRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}"
+".st-h{font-size:30px;font-weight:700;letter-spacing:-.01em;margin-top:0;margin-bottom:26px}"
+".st-card{border-radius:18px;margin-bottom:20px}"
+".st-in{padding:26px}.st-ct{font-size:17px;margin-bottom:20px}"
+".st-big{width:76px;height:76px;border-radius:18px;font-size:26px}"
+".st-f input{height:44px;border-radius:12px;font-size:15px;transition:border-color .18s,box-shadow .18s}"
+".st-f input:focus{outline:0;border-color:var(--foreground);box-shadow:0 0 0 3px color-mix(in oklab,var(--foreground) 10%,transparent)}"
+".st-bar{padding:18px 26px}.st-line{padding:18px 26px;font-size:15px}"
+".st-btn{height:44px;padding:0 22px;border-radius:12px;transition:opacity .18s,transform .18s}.st-btn:active{transform:scale(.97)}"
+".st-x{top:22px;right:26px;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in oklab,var(--foreground) 14%,transparent);background:color-mix(in oklab,var(--background) 55%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:0 4px 18px rgba(0,0,0,.10),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .16s cubic-bezier(.2,.8,.2,1),background .18s,box-shadow .18s}"
+".st-x:hover{background:color-mix(in oklab,var(--foreground) 9%,color-mix(in oklab,var(--background) 55%,transparent))}"
+".st-x svg{width:24px;height:24px;font-size:0;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}"
+".st-x:active{transform:scale(.88);box-shadow:0 1px 6px rgba(0,0,0,.12),inset 0 1px 0 rgba(255,255,255,.3);background:color-mix(in oklab,var(--foreground) 14%,color-mix(in oklab,var(--background) 55%,transparent))}"
+"@media(max-width:700px){.st-back{padding:0}.st-box{flex-direction:column;height:100dvh;max-height:none;border-radius:0}"
+".st-side{width:auto;min-width:0;padding:max(14px,env(safe-area-inset-top)) 64px 0 16px;gap:0;border-right:0;border-bottom:1px solid color-mix(in oklab,var(--border) 70%,transparent);background:var(--background)}"
+".st-nav{flex-direction:row;flex-wrap:nowrap;overflow-x:auto;gap:4px;scrollbar-width:none;padding-bottom:12px}.st-nav::-webkit-scrollbar{display:none}.st-nav::before{display:none}"
+".st-tab{flex:none;height:40px;padding:0 14px;font-size:14px;white-space:nowrap;border-radius:999px}"
+".st-main{flex:1;min-height:0;padding:28px 18px max(40px,env(safe-area-inset-bottom))}"
+".st-h{font-size:24px;margin-bottom:18px;margin-right:0}.st-in{padding:18px}.st-bar{padding:14px 18px}.st-line{padding:15px 18px}"
+".st-x{top:max(10px,env(safe-area-inset-top));right:14px;width:40px;height:40px}"
+".st-big{margin:0 auto}.st-row2{grid-template-columns:1fr}}"
+".app-in{display:flex;gap:20px;align-items:flex-start}"
+".app-tx{min-width:0}.app-tx .st-ct{margin-bottom:6px}"
+".app-tx p{margin:0 0 14px;font-size:14px;line-height:1.55;color:var(--muted-foreground)}"
+".app-chips{display:flex;flex-wrap:wrap;gap:8px}"
+".app-chips span{font-size:12px;padding:5px 12px;border-radius:999px;border:1px solid color-mix(in oklab,var(--foreground) 14%,transparent);background:color-mix(in oklab,var(--foreground) 4%,transparent)}"
+".app-bar{gap:14px}.app-hint{flex:1;min-width:0;font-size:12.5px;line-height:1.45;color:var(--muted-foreground)}"
+".st-btn:disabled{opacity:.55;cursor:default}"
+"@media(max-width:700px){.app-in{flex-direction:column;gap:14px}.app-bar{flex-wrap:wrap}.app-bar .st-btn{width:100%}}"
+".st-main.rise>.pf-open{animation:stRise .38s cubic-bezier(.2,.8,.2,1) both}"
+".pf-open{border:0!important;background:transparent!important;box-shadow:none!important;border-radius:0!important;overflow:visible!important}"
+".pf-hero{display:flex;flex-direction:column;align-items:center;text-align:center;gap:16px;padding:8px 0 38px}"
+".pf-open .st-big{width:108px;height:108px;margin:0;border-radius:50%;font-size:36px;font-weight:600;letter-spacing:.02em;background:var(--foreground);color:var(--background);box-shadow:0 0 0 7px color-mix(in oklab,var(--foreground) 7%,transparent),0 14px 34px rgba(0,0,0,.14)}"
+".pf-hero-t b{display:block;font-size:24px;font-weight:700;letter-spacing:-.01em;margin-bottom:4px}.pf-hero-t span{font-size:14px;color:var(--muted-foreground)}"
+".pf-form{display:grid;gap:20px;max-width:520px;margin:0 auto}"
+".pf-form .st-row2{display:grid;grid-template-columns:1fr 1fr;gap:16px}"
+".pf-open .st-f label{display:block;font-size:12.5px;font-weight:600;color:var(--muted-foreground);margin:0 0 8px 18px}"
+".pf-open .st-f input{width:100%;height:52px;padding:0 22px;border-radius:999px;font-size:15px;border:1px solid transparent;background:color-mix(in oklab,var(--foreground) 6%,transparent);transition:background .18s,border-color .18s,box-shadow .18s}"
+".pf-open .st-f input:focus{background:var(--background);border-color:var(--foreground);box-shadow:0 0 0 4px color-mix(in oklab,var(--foreground) 9%,transparent)}"
+".pf-open .st-f input:disabled{opacity:.65}"
+".pf-meta{max-width:520px;margin:30px auto 0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 6px 0 18px;height:50px;border-radius:999px;border:1px dashed color-mix(in oklab,var(--foreground) 20%,transparent);font-size:13px;color:var(--muted-foreground)}"
+".pf-meta .st-id{background:none!important;border:0!important;padding:0!important;border-radius:0!important;height:auto!important;display:inline-flex;align-items:center;gap:8px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--foreground)}"
+".pf-meta .st-id button{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:0;background:color-mix(in oklab,var(--foreground) 7%,transparent);color:inherit;transition:transform .16s}.pf-meta .st-id button:active{transform:scale(.88)}"
+".pf-join.pf-two{flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;height:auto;padding:0 6px 0 18px}.pf-r{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px}.pf-r+.pf-r{border-top:1px dashed color-mix(in oklab,var(--foreground) 20%,transparent)}"
+".pf-join{margin-top:22px}"
+".pf-join .lbl{display:inline-flex;align-items:center;gap:9px}.pf-join .lbl svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;opacity:.85}"
+".pf-jv{padding-right:12px;font-size:14px;font-weight:600;color:var(--foreground);white-space:nowrap}"
+".pf-act{max-width:520px;margin:26px auto 0;display:flex;align-items:center;justify-content:flex-end;gap:14px}.pf-act .st-msg{flex:1;font-size:13px}"
+".pf-hero{flex-direction:row;align-items:center;text-align:left;gap:26px;padding:6px 0 4px;margin-bottom:24px;border-bottom:0}"
+".pf-open .st-big{width:96px;height:96px;font-size:32px;flex:none;box-shadow:0 0 0 5px color-mix(in oklab,var(--foreground) 7%,transparent),0 10px 26px rgba(0,0,0,.12)}"
+".pf-hero-t{min-width:0}.pf-hero-t b{font-size:26px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pf-hero-t span{display:inline-flex;align-items:center;height:28px;padding:0 12px;margin-top:6px;border-radius:999px;background:color-mix(in oklab,var(--foreground) 6%,transparent);font-size:13px}"
+".pf-form,.pf-meta,.pf-act{max-width:none;margin-left:0;margin-right:0}.pf-form{gap:22px}"
+".pf-open .st-f label{margin-left:6px}"
+".pf-meta{margin-top:26px;border-radius:16px;height:56px}.pf-join{margin-top:22px}.pf-act{margin-top:22px}"
+".us-card{margin-top:22px}.us-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.us-head .st-ct{margin:0}"
+".us-pill{font-size:12.5px;font-weight:600;padding:5px 12px;border-radius:999px;background:color-mix(in oklab,var(--foreground) 7%,transparent);white-space:nowrap}.us-pill.hot{background:var(--foreground);color:var(--background)}"
+".us-bar{position:relative;height:10px;border-radius:999px;background:color-mix(in oklab,var(--foreground) 9%,transparent);overflow:visible}.us-bar i{display:block;height:100%;border-radius:999px;background:var(--foreground);transform-origin:left;animation:usGrow .9s cubic-bezier(.2,.8,.2,1) both}"
+".us-bar.hot i{background:var(--foreground);animation:usGrow .9s cubic-bezier(.2,.8,.2,1) both}"
+".us-bar b{position:absolute;top:-4px;bottom:-4px;width:2px;border-radius:2px;background:#ef4444;opacity:.0}.us-bar.hot b{opacity:.9}"
+".us-still *,.us-still *::before{animation:none!important;transition:none!important}.us-still .us-line{stroke-dashoffset:0}.us-still .us-area,.us-still .us-dot{opacity:1}"
+".us-msg{margin:10px 0 6px;font-size:13px;color:var(--muted-foreground)}.us-msg.hot{color:var(--foreground);font-weight:600}"
+".us-svg{width:100%;height:auto;display:block;margin:10px 0 6px;color:var(--foreground);overflow:visible}"
+".us-ax{stroke:color-mix(in oklab,var(--foreground) 22%,transparent);stroke-width:1}.us-gr{stroke:color-mix(in oklab,var(--foreground) 10%,transparent);stroke-width:1;stroke-dasharray:3 5}"
+".us-lim{stroke:#ef4444;stroke-width:1.6;stroke-dasharray:6 5;opacity:.85}.us-limt{fill:#ef4444;font-size:11px;font-weight:600}"
+".us-svg text{stroke:none!important;stroke-width:0!important;font-weight:500}.us-yt,.us-xt{fill:var(--muted-foreground);font-size:11px}"
+".us-line{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:usDraw 1.2s cubic-bezier(.4,0,.2,1) .1s forwards}"
+".us-area{stroke:none!important;opacity:0;animation:usFade .8s ease .7s forwards}"
+".us-dot{fill:var(--background);stroke:currentColor;stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:center;animation:usPop .4s cubic-bezier(.2,.8,.2,1) forwards}.us-dot.now{fill:currentColor}"
+".us-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.us-tiles div{padding:12px 14px;border-radius:14px;background:color-mix(in oklab,var(--foreground) 5%,transparent)}.us-tiles small{display:block;font-size:11.5px;color:var(--muted-foreground);margin-bottom:4px}.us-tiles b{font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}"
+".us-note{margin:14px 0 0;font-size:12px;line-height:1.5;color:var(--muted-foreground)}"
+"@keyframes usDraw{to{stroke-dashoffset:0}}@keyframes usFade{to{opacity:1}}@keyframes usPop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}@keyframes usGrow{from{transform:scaleX(0)}}@keyframes usPulse{0%,100%{opacity:1}50%{opacity:.55}}"
+"@media(max-width:700px){.us-tiles{grid-template-columns:repeat(2,1fr)}.us-head{flex-wrap:wrap}}"
+".pf-avw{position:relative;flex:none;display:block}"
+".pf-edit{position:absolute;right:-4px;bottom:-4px;width:38px;height:38px;padding:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:var(--foreground);border:1px solid color-mix(in oklab,var(--foreground) 18%,transparent);background:color-mix(in oklab,var(--background) 50%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);box-shadow:0 6px 18px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.55);transition:transform .16s cubic-bezier(.2,.8,.2,1),background .18s}"
+".pf-edit svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}"
+".pf-edit:hover{background:color-mix(in oklab,var(--background) 30%,transparent)}.pf-edit:hover svg{transform:rotate(-12deg)}"
+".pf-edit:active{transform:scale(.8)}.pf-edit.tap{animation:pfTap .5s ease-out}"
+"@keyframes pfTap{0%{box-shadow:0 0 0 0 color-mix(in oklab,var(--foreground) 38%,transparent),0 6px 18px rgba(0,0,0,.2)}100%{box-shadow:0 0 0 14px transparent,0 6px 18px rgba(0,0,0,.2)}}"
+"@media(max-width:700px){.pf-edit{width:30px;height:30px;right:-6px;bottom:-6px}.pf-edit svg{width:15px;height:15px}}"
+".pv-t{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted-foreground);margin-bottom:14px}"
+".pv{display:flex;flex-direction:column;gap:12px}.pv .msg.user{justify-content:flex-end}.pv .msg{display:flex}"
+".pf-d{margin:-8px 0 16px;font-size:13.5px;color:var(--muted-foreground)}"
+".sw-row{display:flex;gap:14px;flex-wrap:wrap}"
+".sw{position:relative;width:46px;height:46px;border-radius:50%;padding:0;border:2px solid transparent;background:var(--c);cursor:pointer;display:grid;place-items:center;box-shadow:0 0 0 1px color-mix(in oklab,var(--foreground) 14%,transparent);transition:transform .16s cubic-bezier(.2,.8,.2,1),box-shadow .2s}"
+".sw svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(.4);transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}"
+".sw[data-c=inv] svg{stroke:var(--background);filter:none}.sw.def svg{stroke:var(--foreground);filter:none}"
+".sw.on{box-shadow:0 0 0 2px var(--background),0 0 0 4px var(--foreground)}.sw.on svg{opacity:1;transform:none}.sw:active{transform:scale(.86)}"
+".fs-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}"
+".fs{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;height:76px;padding:8px 4px;border-radius:16px;border:1px solid color-mix(in oklab,var(--foreground) 12%,transparent);background:color-mix(in oklab,var(--foreground) 4%,transparent);color:var(--foreground);cursor:pointer;transition:transform .16s cubic-bezier(.2,.8,.2,1),background .2s,color .2s}"
+".fs span{font-size:11.5px;opacity:.75;white-space:nowrap}.fs b{font-weight:600;line-height:1}"
+".fs.on{background:var(--foreground);color:var(--background);border-color:transparent}.fs.on span{opacity:.9}.fs:active{transform:scale(.94)}"
+"@media(max-width:700px){.fs-row{gap:8px}.fs span{font-size:10.5px}.sw-row{gap:12px}}"
+".dv-head{padding-bottom:4px}.dv-head .st-ct{margin-bottom:6px}.dv-head p{margin:0;font-size:14px;line-height:1.55;color:var(--muted-foreground)}"
+".dv-list{padding:6px 26px 4px}.dv-err{display:block;margin-top:8px;font-size:12px;opacity:.8;word-break:break-word}.dv-empty{padding:18px 0;font-size:14px;color:var(--muted-foreground)}"
+".dv-row{display:flex;align-items:center;gap:14px;padding:16px 0;border-top:1px solid color-mix(in oklab,var(--foreground) 9%,transparent);overflow:hidden;max-height:90px;animation:dvIn .4s cubic-bezier(.2,.8,.2,1) both;transition:max-height .32s ease,opacity .3s,padding .32s,transform .3s}"
+".dv-row:first-child{border-top:0}.dv-row.gone{max-height:0;opacity:0;padding-top:0;padding-bottom:0;transform:translateX(24px)}"
+"@keyframes dvIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"
+".dv-ic{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;background:color-mix(in oklab,var(--foreground) 6%,transparent);border:1px solid color-mix(in oklab,var(--foreground) 10%,transparent)}"
+".dv-ic svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}"
+".dv-tx{flex:1;min-width:0}.dv-tx b{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:15px;font-weight:600}"
+".dv-tx em{font-style:normal;font-size:11px;font-weight:600;padding:2px 9px;border-radius:999px;background:var(--foreground);color:var(--background)}"
+".dv-tx small{display:flex;align-items:center;gap:7px;margin-top:4px;font-size:12.5px;color:var(--muted-foreground)}"
+".dv-dot{width:7px;height:7px;border-radius:50%;background:color-mix(in oklab,var(--foreground) 30%,transparent)}.dv-dot.live{background:var(--foreground);animation:dvPulse 1.8s ease-in-out infinite}"
+"@keyframes dvPulse{0%{box-shadow:0 0 0 0 color-mix(in oklab,var(--foreground) 40%,transparent)}100%{box-shadow:0 0 0 7px transparent}}"
+".dv-out{flex:none;height:38px;padding:0 16px;border-radius:999px;font-size:13px;font-weight:500;color:var(--foreground);background:transparent;border:1px solid color-mix(in oklab,var(--foreground) 20%,transparent);cursor:pointer;transition:transform .16s cubic-bezier(.2,.8,.2,1),background .18s}"
+".dv-out:hover{background:color-mix(in oklab,var(--foreground) 7%,transparent)}.dv-out:active{transform:scale(.9)}.dv-out:disabled{opacity:.5}"
+".dv-sk{height:46px;margin:14px 0;border-radius:14px;background:linear-gradient(90deg,color-mix(in oklab,var(--foreground) 5%,transparent),color-mix(in oklab,var(--foreground) 10%,transparent),color-mix(in oklab,var(--foreground) 5%,transparent));background-size:200% 100%;animation:dvSk 1.2s linear infinite}"
+"@keyframes dvSk{to{background-position:-200% 0}}"
+".dv-bar{gap:14px;justify-content:space-between}.dv-bar .st-msg{flex:1;min-width:0;font-size:12.5px}.dv-bar .st-btn:disabled{opacity:.45;cursor:default}"
+"@media(max-width:700px){.dv-list{padding:4px 18px}.dv-bar{flex-wrap:wrap}.dv-bar .st-btn{width:100%}.dv-out{padding:0 13px}}"
+".pf-act .st-btn{height:50px;padding:0 32px;border-radius:999px;background:var(--foreground);color:var(--background);border-color:transparent;font-weight:500}"
+"@media(max-width:700px){.pf-form .st-row2{grid-template-columns:1fr}.pf-act{flex-direction:column-reverse;align-items:stretch}.pf-act .st-btn{width:100%}.pf-hero{gap:16px;padding-bottom:2px;margin-bottom:18px}.pf-open .st-big{width:70px;height:70px;font-size:24px}.pf-hero-t b{font-size:20px}.pf-meta{border-radius:14px}}"
+".ib-badge{flex:none;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--foreground);color:var(--background);font-size:12px;font-weight:700;display:inline-grid;place-items:center;line-height:1}.pf-item .ib-badge{margin-left:auto}"
+".ib-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:-4px 0 14px}.ib-tabs{display:flex;gap:8px}.ib-tab{position:relative;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;border:1px solid color-mix(in oklab,var(--foreground) 14%,transparent);background:color-mix(in oklab,var(--foreground) 4%,transparent);color:var(--foreground);transition:background .2s,color .2s,transform .15s,border-color .2s}.ib-tab:active{transform:scale(.92)}.ib-tab svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.ib-tab.on{background:var(--foreground);color:var(--background);border-color:var(--foreground)}.ib-pt{position:absolute;top:7px;right:7px;width:9px;height:9px;border-radius:50%;background:var(--foreground);box-shadow:0 0 0 2px var(--background)}.ib-tab.on .ib-pt{background:var(--background);box-shadow:0 0 0 2px var(--foreground)}.ib-note{margin:0 0 12px;padding:10px 14px;border-radius:12px;border:1px dashed color-mix(in oklab,var(--foreground) 30%,transparent);font-size:13px;color:var(--muted-foreground)}.ib-note[hidden]{display:none}.ib-empty{padding:40px 8px;text-align:center;color:var(--muted-foreground);font-size:14px}.ib-empty small{display:block;margin-top:8px;font-size:12px;opacity:.75}.ib-top .st-btn[disabled]{opacity:.45;pointer-events:none}"
+".ib-list{display:flex;flex-direction:column;gap:12px}"
+".ib-card{position:relative;display:grid;grid-template-columns:auto 1fr auto;column-gap:12px;row-gap:6px;align-items:baseline;width:100%;padding:16px 18px;border-radius:18px;border:1px solid color-mix(in oklab,var(--foreground) 12%,transparent);background:color-mix(in oklab,var(--foreground) 3%,transparent);text-align:left;transition:background .2s,transform .15s}"
+".ib-card:hover{background:color-mix(in oklab,var(--foreground) 6%,transparent)}.ib-card:active{transform:scale(.99)}"
+".ib-dot{width:9px;height:9px;border-radius:50%;background:var(--foreground);align-self:center;opacity:0;transform:scale(.4);transition:opacity .2s,transform .2s}.ib-card.un .ib-dot{opacity:1;transform:none}"
+".ib-t{font-size:15px;font-weight:600;min-width:0}.ib-card:not(.un) .ib-t{font-weight:500;color:var(--muted-foreground)}"
+".ib-d{font-size:12px;color:var(--muted-foreground);white-space:nowrap}"
+".ib-b{grid-column:2/4;font-size:14px;line-height:1.55;color:var(--muted-foreground)}.ib-card.un .ib-b{color:var(--foreground);opacity:.85}"
+"@media(max-width:700px){.ib-card{grid-template-columns:auto 1fr}.ib-d{grid-column:2;grid-row:2}.ib-b{grid-column:2;grid-row:3}}"
+".ib-list{gap:6px}.ib-grp{margin:16px 4px 6px;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--muted-foreground)}.ib-grp:first-child{margin-top:4px}"
+".ib-list .ib-card{display:flex;align-items:flex-start;gap:14px;grid-template-columns:none;padding:14px 14px 14px 14px;border-radius:18px;border:1px solid transparent;background:transparent;cursor:pointer;text-align:left;transition:background .2s,border-color .2s,transform .15s}"
+".ib-list .ib-card:hover{background:color-mix(in oklab,var(--foreground) 5%,transparent)}.ib-list .ib-card:focus-visible{outline:none;border-color:var(--foreground)}"
+".ib-list .ib-card.un{background:color-mix(in oklab,var(--foreground) 5%,transparent);border-color:color-mix(in oklab,var(--foreground) 12%,transparent)}.ib-list .ib-card.open{background:color-mix(in oklab,var(--foreground) 7%,transparent);border-color:color-mix(in oklab,var(--foreground) 16%,transparent)}"
+".ib-ic{position:relative;flex:none;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:color-mix(in oklab,var(--foreground) 7%,transparent);color:var(--muted-foreground);transition:background .2s,color .2s}.ib-ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}"
+".ib-card.un .ib-ic{background:var(--foreground);color:var(--background)}.ib-ic .ib-dot{position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:var(--foreground);border:2px solid var(--background);opacity:1;transform:none;align-self:auto}.ib-card.un .ib-ic .ib-dot{background:var(--background);border-color:var(--foreground)}"
+".ib-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}.ib-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}"
+".ib-list .ib-t{font-size:15px;font-weight:600;line-height:1.35;color:var(--foreground)}.ib-list .ib-card:not(.un) .ib-t{font-weight:550;color:color-mix(in oklab,var(--foreground) 78%,transparent)}"
+".ib-list .ib-d{flex:none;font-size:12px;color:var(--muted-foreground)}"
+".ib-list .ib-b{grid-column:auto;grid-row:auto;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.55;color:var(--muted-foreground);opacity:1}.ib-list .ib-card.rd{cursor:default;pointer-events:auto}.ib-list .ib-card.rd:hover{background:transparent}.ib-list .ib-card.rd .ib-b,.ib-list .ib-card.open .ib-b{display:block;-webkit-line-clamp:unset;color:var(--foreground);opacity:.88;white-space:pre-wrap}"
+".ib-top #ibAll{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 16px;border-radius:14px}.ib-top #ibAll svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"
+".ib-empty{display:flex;flex-direction:column;align-items:center;gap:14px;padding:56px 8px}.ib-eic{width:64px;height:64px;border-radius:20px;display:grid;place-items:center;background:color-mix(in oklab,var(--foreground) 6%,transparent)}.ib-eic svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.7}"
+"@media(max-width:700px){.ib-top #ibAll span{white-space:nowrap;font-size:13px}.ib-top #ibAll{padding:0 13px}.ib-list .ib-card{gap:12px;padding:13px 12px}}"
+".st-card.lg-card{overflow:visible;position:relative;z-index:4}"
+".lg-dd{display:none;position:relative;margin-top:14px;width:max-content;min-width:200px;max-width:100%}"
+".lg-sel{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;height:46px;padding:0 14px 0 16px;border-radius:12px;border:1px solid color-mix(in oklab,var(--foreground) 22%,transparent);background:var(--background);color:var(--foreground);font:inherit;font-size:15px;font-weight:600;text-align:left;transition:border-color .2s,box-shadow .2s}"
+".lg-sel.open{border-color:var(--foreground);box-shadow:0 0 0 3px color-mix(in oklab,var(--foreground) 10%,transparent)}"
+".lg-sel svg{width:16px;height:16px;flex:none;fill:none;stroke:var(--muted-foreground);stroke-width:2.2;transition:transform .22s}.lg-sel.open svg{transform:rotate(180deg)}"
+".lg-menu{position:absolute;z-index:30;left:0;top:calc(100% + 6px);min-width:100%;width:max-content;max-width:calc(100vw - 48px);padding:6px;border-radius:14px;border:1px solid color-mix(in oklab,var(--foreground) 14%,transparent);background:var(--popover);box-shadow:0 18px 44px -12px rgba(0,0,0,.35),0 2px 8px rgba(0,0,0,.08);animation:lgIn .16s ease both;transform-origin:top left}"
+".lg-menu[hidden]{display:none}"
+".lg-o{display:flex;align-items:center;justify-content:space-between;gap:18px;width:100%;height:42px;padding:0 12px;border-radius:9px;font-size:15px;color:var(--foreground);text-align:left;transition:background .15s}"
+".lg-o:hover,.lg-o:focus-visible{background:color-mix(in oklab,var(--foreground) 8%,transparent)}.lg-o.on{background:color-mix(in oklab,var(--foreground) 6%,transparent)}"
+".lg-o svg{width:17px;height:17px;flex:none;fill:none;stroke:var(--foreground);stroke-width:2.4;opacity:0}.lg-o.on svg{opacity:1}"
+"@keyframes lgIn{from{opacity:0;transform:translateY(-6px) scale(.97)}to{opacity:1;transform:none}}"
+".lg-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}"
+".lg{position:relative;display:flex;align-items:center;gap:12px;min-height:58px;padding:10px 14px;border-radius:16px;border:1px solid color-mix(in oklab,var(--foreground) 12%,transparent);background:color-mix(in oklab,var(--foreground) 3%,transparent);text-align:left;transition:background .2s,border-color .2s,transform .15s}"
+".lg:hover{background:color-mix(in oklab,var(--foreground) 7%,transparent)}.lg:active{transform:scale(.97)}"
+".lg.on{border-color:var(--foreground);background:color-mix(in oklab,var(--foreground) 8%,transparent)}"
+".lg-b{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:700;background:var(--foreground);color:var(--background)}"
+".lg-n{display:flex;flex-direction:column;min-width:0;line-height:1.25}.lg-n b{font-size:14px;font-weight:600}.lg-n small{font-size:12px;color:var(--muted-foreground)}"
+".lg-ck{position:absolute;right:12px;top:50%;width:18px;height:18px;margin-top:-9px;fill:none;stroke:var(--foreground);stroke-width:2.6;opacity:0;transform:scale(.6);transition:opacity .2s,transform .2s}.lg.on .lg-ck{opacity:1;transform:none}"
+"@media(max-width:420px){.lg-row{grid-template-columns:1fr}}"
+"@media(max-width:700px){.lg-dd{display:block}.lg-row{display:none}}";
var SI={
mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg>',
user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
sl:'<svg viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',
sh:'<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
shc:'<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
x:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
cp:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>'};
var TABS=[["profile","Profile",SI.user],["pref","Preferences",SI.sl],["sec","Security &amp; Access",SI.sh],["inbox","Inbox",SI.mail],["priv","Privacy",SI.shc]];
var stEl=null,stUser=null,stTab="profile",stLast=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nm(u){var m=(u&&u.user_metadata)||{},mail=(u&&u.email)||"";var f=m.first_name,l=m.last_name;
if(f==null&&l==null){var full=m.full_name||m.name||(mail?mail.split("@")[0]:"");var p=String(full).split(/\s+/);f=p.shift()||"";l=p.join(" ")}
return {f:f||"",l:l||""}}
function inis(u){var n=nm(u),a=((n.f[0]||"")+(n.l[0]||"")).toUpperCase();return a||((u&&u.email||"?")[0]).toUpperCase()}
var DEF=null;addEventListener("beforeinstallprompt",function(e){e.preventDefault();DEF=e});addEventListener("appinstalled",function(){DEF=null});
function isStd(){return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true}
function appInit(ab,ah){
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
if(isStd()){ab.disabled=true;ab.textContent="Sudah terpasang";return}
ab.onclick=function(){
if(DEF){var d=DEF;DEF=null;d.prompt();d.userChoice.then(function(c){ah.textContent=c.outcome==="accepted"?"Terpasang. Cek layar utamamu.":"Dibatalkan."}).catch(function(){});return}
ah.textContent=ios?"Ketuk ikon Bagikan di Safari, lalu pilih Tambah ke Layar Utama.":"Buka menu browser (titik tiga), lalu pilih Pasang aplikasi atau Tambahkan ke layar utama."}}
var BATAS=30;
function dkey(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function usageData(){var days=[],c={},log={};
try{log=(JSON.parse(localStorage.getItem("bekki_use_v1")||"{}")||{}).d||{}}catch(e){}
try{var r=JSON.parse(localStorage.getItem("bekki_riwayat_v2")||"{}"),ch=Array.isArray(r)?r:(r.chats||[]);ch.forEach(function(x){(x.msgs||[]).forEach(function(m){if(m.role==="assistant"&&m.t){var k=dkey(new Date(m.t));c[k]=(c[k]||0)+1}})})}catch(e){}
for(var i=13;i>=0;i--){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);var k=dkey(d);days.push({k:k,d:d,n:Math.min(BATAS,Math.max(log[k]||0,c[k]||0))})}
return days}
function usageHTML(){
var D=usageData(),n=D.length,today=D[n-1].n,sum7=0,tot=0,mx=0;
D.forEach(function(x,i){tot+=x.n;if(x.n>mx)mx=x.n;if(i>=n-7)sum7+=x.n});
var pct=Math.min(100,Math.round(today/BATAS*100)),near=pct>=80,full=pct>=100;
var W=600,H=200,pl=38,pr=14,pt=16,pb=28,bw=W-pl-pr,bh=H-pt-pb,ym=Math.max(BATAS,mx)*1.12;
function X(i){return pl+i*bw/(n-1)}function Y(v){return pt+bh*(1-v/ym)}
var P=D.map(function(x,i){return[X(i),Y(x.n)]}),base=pt+bh,dd="M"+P[0][0].toFixed(1)+" "+P[0][1].toFixed(1);
for(var i=0;i<n-1;i++){var p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n-1,i+2)];
var c1x=p1[0]+(p2[0]-p0[0])/6,c1y=Math.min(base,Math.max(pt,p1[1]+(p2[1]-p0[1])/6)),c2x=p2[0]-(p3[0]-p1[0])/6,c2y=Math.min(base,Math.max(pt,p2[1]-(p3[1]-p1[1])/6));
dd+=" C"+c1x.toFixed(1)+" "+c1y.toFixed(1)+","+c2x.toFixed(1)+" "+c2y.toFixed(1)+","+p2[0].toFixed(1)+" "+p2[1].toFixed(1)}
var area=dd+" L"+P[n-1][0].toFixed(1)+" "+base+" L"+P[0][0].toFixed(1)+" "+base+" Z",ly=Y(BATAS).toFixed(1);
var svg='<svg class="us-svg'+(near?" hot":"")+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Grafik pemakaian 14 hari"><defs><linearGradient id="usA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>'
+'<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+base+'" y2="'+base+'" class="us-ax"/><line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+Y(BATAS/2).toFixed(1)+'" y2="'+Y(BATAS/2).toFixed(1)+'" class="us-gr"/>'
+'<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+ly+'" y2="'+ly+'" class="us-lim"/><text x="'+(W-pr)+'" y="'+(parseFloat(ly)-6)+'" text-anchor="end" class="us-limt">Batas '+BATAS+'</text>'
+'<text x="'+(pl-8)+'" y="'+(base+4)+'" text-anchor="end" class="us-yt">0</text>'
+'<path d="'+area+'" fill="url(#usA)" class="us-area"/><path d="'+dd+'" pathLength="1" class="us-line"/>';
D.forEach(function(x,i){var hot=x.n/BATAS>=.8,last=i===n-1;
svg+='<circle cx="'+P[i][0].toFixed(1)+'" cy="'+P[i][1].toFixed(1)+'" r="'+(last?5:3.4)+'" class="us-dot'+(hot?' hot':'')+(last?' now':'')+'" style="animation-delay:'+(0.55+i*0.05).toFixed(2)+'s"><title>'+x.d.getDate()+"/"+(x.d.getMonth()+1)+": "+x.n+' pesan</title></circle>';
if(i===0||i===4||i===8||i===n-1)svg+='<text x="'+P[i][0].toFixed(1)+'" y="'+(H-8)+'" text-anchor="'+(i===0?'start':i===n-1?'end':'middle')+'" class="us-xt">'+(last?"Hari ini":x.d.getDate()+"/"+(x.d.getMonth()+1))+'</text>'});
svg+='</svg>';
var msg=full?"Batas harian tercapai.":near?"Hampir mencapai batas harian. Sisa "+(BATAS-today)+" pesan.":"Sisa "+(BATAS-today)+" pesan hari ini.";
return '<div class="st-card us-card'+(full?" us-still":"")+'"><div class="st-in"><div class="us-head"><h3 class="st-ct">Usage Statistics</h3><span class="us-pill'+(near?' hot':'')+'">Hari ini '+today+' / '+BATAS+'</span></div>'
+'<div class="us-bar'+(near?' hot':'')+'"><i style="width:'+pct+'%"></i><b style="left:80%"></b></div><div class="us-msg'+(near?' hot':'')+'" role="status">'+msg+'</div>'
+svg
+'<div class="us-tiles"><div><small>Hari ini</small><b>'+today+'</b></div><div><small>7 hari</small><b>'+sum7+'</b></div><div><small>Rata-rata/hari</small><b>'+(tot/n).toFixed(1).replace(/\.0$/,"")+'</b></div><div><small>Tertinggi</small><b>'+mx+'</b></div></div>'
+'<p class="us-note">Dihitung dari pesan yang kamu kirim di akun ini selama 14 hari terakhir. Batas harian hanya sebagai panduan.</p></div></div>'}
function applyAv(){var a="";try{a=localStorage.getItem("bekki_av_v1")||""}catch(e){}if(!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(a))return;
Array.prototype.forEach.call(document.querySelectorAll("#pfAv,.st-who .pf-av,.st-big"),function(e){e.style.backgroundImage='url("'+a+'")';e.style.backgroundSize="cover";e.style.backgroundPosition="center";e.style.color="transparent"})}
var CL=[["def","Bawaan","var(--secondary)",null],["inv","Hitam / Putih","var(--foreground)","var(--background)"],["blue","Biru","linear-gradient(135deg,#3b82f6,#2563eb)","#fff"],["violet","Ungu","linear-gradient(135deg,#8b5cf6,#6d28d9)","#fff"],["pink","Pink","linear-gradient(135deg,#f472b6,#db2777)","#fff"]];
var FSZ=[["s","Kecil",.9],["m","Normal",1],["l","Besar",1.14],["xl","Sangat besar",1.3]];
function getPref(){try{var o=JSON.parse(localStorage.getItem("bekki_pref_v1")||"{}")||{};return{c:o.c||"def",s:o.s||"m",l:o.l||"",ib:Array.isArray(o.ib)?o.ib:[]}}catch(e){return{c:"def",s:"m",l:"",ib:[]}}}
function setPref(k,v){var o=getPref();o[k]=v;try{localStorage.setItem("bekki_pref_v1",JSON.stringify(o))}catch(e){}applyPref();if(k==="l"&&window.bkLang)window.bkLang()}
function applyPref(){var o=getPref(),r=document.documentElement.style,c=CL.filter(function(x){return x[0]===o.c})[0],f=FSZ.filter(function(x){return x[0]===o.s})[0];
if(!document.getElementById("bkPref")){var st=document.createElement("style");st.id="bkPref";st.textContent=".msg.user .bubble{background:var(--bk-bub,var(--secondary));color:var(--bk-bubfg,inherit);transition:background .25s}.msg .bubble{font-size:calc(13px*var(--bk-fs,1))}.msg .bubble code{font-size:calc(12px*var(--bk-fs,1))}.pv .msg{animation:none!important}";document.head.appendChild(st)}
if(c&&c[0]!=="def"){r.setProperty("--bk-bub",c[2]);r.setProperty("--bk-bubfg",c[3])}else{r.removeProperty("--bk-bub");r.removeProperty("--bk-bubfg")}var AC={inv:"var(--foreground)",blue:"#3b82f6",violet:"#8b5cf6",pink:"#f472b6"};if(c&&AC[c[0]])r.setProperty("--bk-acc",AC[c[0]]);else r.removeProperty("--bk-acc");
if(f&&f[2]!==1)r.setProperty("--bk-fs",String(f[2]));else r.removeProperty("--bk-fs")}
applyPref();
var IBOPEN={},IBMSG="",IBTAB="",IBD=null,IBR={},IBERR="",IBT=0,IBUID="",IBBUSY=false;
function ibLang(){return getPref().l||"id"}
function ibUnread(){return IBD?IBD.filter(function(m){return !IBR[m.id]}).length:0}
function ibBadge(){var n=ibUnread(),b=$("pfIbB");if(b){b.textContent=n;b.hidden=!n}}
function ibUid(){var sb=window.bekkiSB;if(IBUID)return Promise.resolve(IBUID);if(!sb||!sb.auth)return Promise.resolve("");return sb.auth.getSession().then(function(r){IBUID=(r&&r.data&&r.data.session&&r.data.session.user&&r.data.session.user.id)||"";return IBUID}).catch(function(){return ""})}
function ibFetch(force){var sb=window.bekkiSB;if(!sb||!sb.from||IBBUSY)return Promise.resolve();if(!force&&IBD&&Date.now()-IBT<15000)return Promise.resolve();IBBUSY=true;
return ibUid().then(function(uid){if(!uid){IBBUSY=false;return}
return Promise.all([sb.from("bekki_inbox_global").select("id,title,body,i18n,created_at").order("created_at",{ascending:false}).limit(60),sb.from("bekki_inbox_pribadi").select("id,title,body,i18n,created_at").eq("user_id",uid).order("created_at",{ascending:false}).limit(60)]).then(function(ab){var a=ab[0],c=ab[1];
var er=(a&&a.error)||(c&&c.error);
if(er){IBERR=er.message||er.code||"error";IBBUSY=false;IBT=Date.now();if(IBD===null)IBD=[];if(stEl&&stTab==="inbox")stBody();return}
return sb.from("bekki_inbox_read").select("msg_id").eq("user_id",uid).then(function(b){
var rd={};((b&&b.data)||[]).forEach(function(x){rd[x.msg_id]=1});
var d=((c.data||[]).map(function(m){m.user_id=uid;return m})).concat((a.data||[]).map(function(m){m.user_id=null;return m}));
d.sort(function(x,y){return x.created_at<y.created_at?1:-1});
var ch=JSON.stringify(d)!==JSON.stringify(IBD)||JSON.stringify(rd)!==JSON.stringify(IBR)||IBERR;
IBD=d;IBR=rd;IBERR="";IBT=Date.now();IBBUSY=false;ibBadge();if(ch&&stEl&&stTab==="inbox")stBody()})})}).catch(function(){IBBUSY=false;IBT=Date.now()})}
function ibMark(ids,read){var sb=window.bekkiSB;if(!ids.length)return;ids.forEach(function(id){if(read)IBR[id]=1;else delete IBR[id]});ibBadge();stBody();
ibUid().then(function(uid){if(!uid||!sb)return;var q=read?sb.from("bekki_inbox_read").upsert(ids.map(function(id){return{user_id:uid,msg_id:id}}),{onConflict:"user_id,msg_id",ignoreDuplicates:true}):sb.from("bekki_inbox_read").delete().eq("user_id",uid).in("msg_id",ids);
q.then(function(r){if(r&&r.error){IBMSG=r.error.message||r.error.code||"error";ids.forEach(function(id){if(read)delete IBR[id];else IBR[id]=1})}else IBMSG="";ibBadge();if(stEl&&stTab==="inbox")stBody()},function(e){IBMSG=String((e&&e.message)||e||"error");ids.forEach(function(id){if(read)delete IBR[id];else IBR[id]=1});ibBadge();if(stEl&&stTab==="inbox")stBody()})})}
var IBTC=null,IBQ={},IBTRY={},IBLN={en:"English",zh:"Simplified Chinese",ar:"Arabic",ru:"Russian",de:"German"};
function ibtc(){if(!IBTC){try{IBTC=JSON.parse(localStorage.getItem("bekki_ibt_v1")||"{}")||{}}catch(e){IBTC={}}}return IBTC}
function ibh(t){var h=5381,i;for(i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36)}
function ibKey(m,L){return m.id+":"+L+":"+ibh(m.title+"|"+m.body)}
function ibTr(m,L){if(!L||L==="id"||!IBLN[L])return null;var c=ibtc()[ibKey(m,L)];if(c)return c;ibQueue(L);return null}
function ibQueue(L){if(IBQ[L]||(IBTRY[L]&&Date.now()-IBTRY[L]<60000))return;IBQ[L]=1;setTimeout(function(){ibRunTr(L)},0)}
function ibRunTr(L){var items=(IBD||[]).filter(function(m){return !(m.i18n&&m.i18n[L])&&!ibtc()[ibKey(m,L)]}).slice(0,20);
if(!items.length){IBQ[L]=0;return}
var G="https://adxyijyerblmosdzsbyp.supabase.co",W="sb_publishable_bCG2DJjBfLAMp2ME9Pe3cQ_jbPmlnnX";
var q="Translate the title (t) and body (b) of every item in this JSON array into "+IBLN[L]+". Keep the meaning, tone, names and numbers. Return ONLY a JSON array with the same number of items in the same order, each shaped like {\"t\":\"...\",\"b\":\"...\"}. No explanations, no code fences.\n\n"+JSON.stringify(items.map(function(m){return{t:m.title,b:m.body}}));
(window.bekkiToken?window.bekkiToken():Promise.resolve(W)).then(function(tok){return fetch(G+"/functions/v1/chat",{method:"POST",headers:{"Content-Type":"application/json",apikey:W,Authorization:"Bearer "+tok},body:JSON.stringify({q:q,messages:[{role:"user",content:q}]})})})
.then(function(r){return r.json().then(function(j){if(!r.ok||!j.reply)throw new Error("x");return j.reply})})
.then(function(t){var a=t.indexOf("["),b=t.lastIndexOf("]");var arr=JSON.parse(t.slice(a,b+1));if(!Array.isArray(arr)||arr.length!==items.length)throw new Error("n");
var c=ibtc();items.forEach(function(m,i){var x=arr[i]||{};if(typeof x.t==="string"&&typeof x.b==="string"&&x.t&&x.b)c[ibKey(m,L)]={t:x.t,b:x.b}});
try{localStorage.setItem("bekki_ibt_v1",JSON.stringify(c))}catch(e){}IBQ[L]=0;if(stEl&&stTab==="inbox"&&ibLang()===L)stBody()})
.catch(function(){IBTRY[L]=Date.now();IBQ[L]=0})}
function inboxHTML(){var L=ibLang(),LC={id:"id-ID",en:"en-US",zh:"zh-CN",ar:"ar",ru:"ru-RU",de:"de-DE"}[L]||"id-ID";var h='<h2 class="st-h">Inbox</h2>';
if(IBD===null)return h+'<div class="ib-empty">Memuat...</div>';
if(IBERR)return h+'<div class="ib-empty">Fitur ini belum diaktifkan.<br><small class="ib-err"></small></div>';
var pe=IBD.filter(function(m){return m.user_id}),gl=IBD.filter(function(m){return !m.user_id});
if(IBTAB!=="p"&&IBTAB!=="g")IBTAB=pe.length?"p":"g";
var cur=IBTAB==="p"?pe:gl,unc=cur.filter(function(m){return !IBR[m.id]}).length;
h+='<div class="ib-top"><div class="ib-tabs" role="tablist"><button type="button" class="ib-tab'+(IBTAB==="p"?' on':'')+'" data-k="p" role="tab" aria-selected="'+(IBTAB==="p")+'" aria-label="Pribadi" title="Pribadi"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-3.6 3.5-5.5 7.5-5.5s6.9 1.9 7.5 5.5"/></svg>'+(pe.some(function(m){return !IBR[m.id]})?'<i class="ib-pt"></i>':'')+'</button><button type="button" class="ib-tab'+(IBTAB==="g"?' on':'')+'" data-k="g" role="tab" aria-selected="'+(IBTAB==="g")+'" aria-label="Global" title="Global"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.6 5.3 3.6 8.5s-1.2 6-3.6 8.5c-2.4-2.5-3.6-5.3-3.6-8.5S9.6 6 12 3.5z"/></svg>'+(gl.some(function(m){return !IBR[m.id]})?'<i class="ib-pt"></i>':'')+'</button></div><button type="button" class="st-btn out" id="ibAll"'+(unc?'':' disabled')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 12.5 4 4 7-8.5M11.5 16.5l1 1 8-9.5"/></svg><span>Tandai semua dibaca</span></button></div>';
h+='<div class="ib-note" id="ibNote"'+(IBMSG?'':' hidden')+'></div>';
if(!cur.length)return h+'<div class="ib-empty"><span class="ib-eic"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="m3.8 8 8.2 5.8L20.2 8"/></svg></span>Belum ada pesan.</div>';
var MA='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="m3.8 8 8.2 5.8L20.2 8"/></svg>',MO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.2 12 4l8 6.2V17a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="m4.5 10.5 7.5 5.5 7.5-5.5"/></svg>';
var td=new Date();td.setHours(0,0,0,0);var T0=td.getTime(),gk="",out="";
cur.forEach(function(m){var x=(m.i18n&&m.i18n[L])||ibTr(m,L)||{},t=x.t||m.title,bd=x.b||m.body,un=!IBR[m.id],op=!!IBOPEN[m.id],dt=new Date(m.created_at),d="";
try{d=dt.toLocaleDateString(LC,{day:"numeric",month:"long",year:"numeric"})}catch(e){}
var age=T0-new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime(),g=age<=0?"Hari ini":age<=864e5?"Kemarin":age<=6048e5?"7 hari terakhir":"Lebih lama";
if(g!==gk){gk=g;out+='<div class="ib-grp">'+g+'</div>'}
out+='<div class="ib-card'+(un?' un':' rd')+'"'+(un?' role="button" tabindex="0"':'')+' data-i="'+esc(m.id)+'"><span class="ib-ic">'+(un?MA:MO)+(un?'<i class="ib-dot"></i>':'')+'</span><span class="ib-main"><span class="ib-row"><span class="ib-t">'+esc(t)+'</span><span class="ib-d">'+esc(d)+'</span></span><span class="ib-b">'+esc(bd)+'</span>'+'</span></div>'});
return h+'<div class="ib-list">'+out+'</div>'}
function inboxBind(box){var all=box.querySelector("#ibAll"),er=box.querySelector(".ib-err"),nt=box.querySelector("#ibNote");if(nt&&IBMSG)nt.textContent="Gagal menyimpan status baca: "+IBMSG;if(er)er.textContent="Pesan dari server: "+IBERR;
if(all)all.onclick=function(){ibMark((IBD||[]).filter(function(m){return !IBR[m.id]&&(IBTAB==="p"?m.user_id:!m.user_id)}).map(function(m){return m.id}),true)};
Array.prototype.forEach.call(box.querySelectorAll(".ib-tab"),function(b){b.onclick=function(){var k=b.getAttribute("data-k");if(k!==IBTAB){IBTAB=k;stBody()}}});
Array.prototype.forEach.call(box.querySelectorAll(".ib-card.un"),function(b){var id=b.getAttribute("data-i");var go=function(){if(!IBR[id])ibMark([id],true)};b.onclick=go;b.onkeydown=function(e){if((e.key==="Enter"||e.key===" ")&&e.target===b){e.preventDefault();go()}}});ibFetch(false)}
var LDD=[["id","Bahasa Indonesia"],["en","English"],["zh","\u4e2d\u6587 (Mandarin)"],["ar","\u0627\u0644\u0639\u0631\u0628\u064a\u0629 (Arabic)"],["ru","\u0420\u0443\u0441\u0441\u043a\u0438\u0439 (Russian)"],["de","Deutsch (German)"]];
var LGS=[["id","ID","Bahasa Indonesia",""],["en","EN","English",""],["zh","\u4e2d","\u4e2d\u6587","Mandarin"],["ar","\u0639","\u0627\u0644\u0639\u0631\u0628\u064a\u0629","Arabic"],["ru","RU","\u0420\u0443\u0441\u0441\u043a\u0438\u0439","Russian"],["de","DE","Deutsch","German"]];
function langHTML(){var o=getPref();return '<div class="st-card lg-card"><div class="st-in"><div class="st-ct">Bahasa</div><p class="pf-d">Bahasa tampilan dan jawaban Bekki.</p><div class="lg-row" role="radiogroup" aria-label="Bahasa">'+LGS.map(function(x){return '<button type="button" class="lg'+(x[0]===o.l?' on':'')+'" role="radio" aria-checked="'+(x[0]===o.l)+'" data-l="'+x[0]+'" lang="'+x[0]+'"><i class="lg-b">'+x[1]+'</i><span class="lg-n"><b>'+x[2]+'</b>'+(x[3]?'<small>'+x[3]+'</small>':'')+'</span><svg class="lg-ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>'}).join("")+'</div><div class="lg-dd"><button type="button" class="lg-sel" aria-haspopup="listbox" aria-expanded="false"><span class="lg-cur">'+(LDD.filter(function(x){return x[0]===(o.l||"id")})[0]||LDD[0])[1]+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="lg-menu" role="listbox" hidden>'+LDD.map(function(x){var on=x[0]===(o.l||"id");return '<button type="button" class="lg-o'+(on?' on':'')+'" role="option" aria-selected="'+on+'" data-l="'+x[0]+'" lang="'+x[0]+'"><span>'+x[1]+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>'}).join("")+'</div></div></div></div></div>'}
function prefHTML(){var o=getPref();
return '<div class="st-card pv-card"><div class="st-in"><div class="pv-t">Pratinjau</div><div class="pv"><div class="msg user"><div class="bubble">Halo Bekki, tolong bantu saya</div></div><div class="msg bot"><div class="bubble">Tentu, dengan senang hati!</div></div></div></div></div>'
+'<div class="st-card"><div class="st-in"><div class="st-ct">Warna gelembung chat</div><p class="pf-d">Warna pesan yang kamu kirim.</p><div class="sw-row" role="radiogroup" aria-label="Warna gelembung">'
+CL.map(function(x){return '<button type="button" class="sw'+(x[0]===o.c?' on':'')+(x[0]==="def"?' def':'')+'" role="radio" aria-checked="'+(x[0]===o.c)+'" data-c="'+x[0]+'" aria-label="'+x[1]+'" title="'+x[1]+'" style="--c:'+x[2]+'"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>'}).join("")+'</div></div></div>'
+'<div class="st-card"><div class="st-in"><div class="st-ct">Ukuran teks</div><p class="pf-d">Ukuran tulisan di dalam chat.</p><div class="fs-row" role="radiogroup" aria-label="Ukuran teks">'
+FSZ.map(function(x,i){return '<button type="button" class="fs'+(x[0]===o.s?' on':'')+'" role="radio" aria-checked="'+(x[0]===o.s)+'" data-s="'+x[0]+'"><b style="font-size:'+(13+i*3)+'px">Aa</b><span>'+x[1]+'</span></button>'}).join("")+'</div></div></div>'}
var DVI={mobile:'<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',tablet:'<svg viewBox="0 0 24 24"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M11 17.5h2"/></svg>',desktop:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'};
function relT(ts){var s=Math.max(0,(Date.now()-new Date(ts).getTime())/1000);if(s<300)return"Aktif sekarang";var m=Math.round(s/60);if(m<60)return"Aktif "+m+" menit lalu";var h=Math.round(m/60);if(h<24)return"Aktif "+h+" jam lalu";return"Aktif "+Math.round(h/24)+" hari lalu"}
function devHTML(){return '<div class="st-card dv-card"><div class="st-in dv-head"><h3 class="st-ct">Sesi aktif</h3><p>Perangkat yang sedang masuk ke akunmu. Keluarkan yang tidak kamu kenal.</p></div><div id="dvList" class="dv-list"><div class="dv-sk"></div><div class="dv-sk"></div></div><div class="st-bar dv-bar"><span class="st-msg" id="dvMsg" role="status"></span><button class="st-btn" id="dvAll" type="button" disabled>Keluarkan semua perangkat lain</button></div></div>'}
function devLoad(box){var sb=window.bekkiSB,list=box.querySelector("#dvList"),all=box.querySelector("#dvAll"),msg=box.querySelector("#dvMsg");if(!list)return;
var uid=stUser&&stUser.id,me=window.bekkiDevId?window.bekkiDevId():"";
if(!sb||!uid){list.innerHTML='<div class="dv-empty">Belum tersedia.</div>';return}
function render(rows){rows.sort(function(a,b){return(b.id===me)-(a.id===me)||new Date(b.last_seen)-new Date(a.last_seen)});
if(!rows.length){list.innerHTML='<div class="dv-empty">Belum ada perangkat tercatat.</div>';all.disabled=true;return}
list.innerHTML=rows.map(function(r,i){var mine=r.id===me,live=(Date.now()-new Date(r.last_seen).getTime())<3e5;
return '<div class="dv-row" data-id="'+esc(r.id)+'" style="animation-delay:'+(i*.06)+'s"><div class="dv-ic">'+(DVI[r.kind]||DVI.desktop)+'</div><div class="dv-tx"><b>'+esc(r.name||"Perangkat")+(mine?'<em>Perangkat ini</em>':'')+'</b><small><i class="dv-dot'+(live?' live':'')+'"></i>'+(mine?"Aktif sekarang":relT(r.last_seen))+'</small></div>'+(mine?'':'<button type="button" class="dv-out">Keluarkan</button>')+'</div>'}).join("");
all.disabled=rows.length<2;
Array.prototype.forEach.call(list.querySelectorAll(".dv-out"),function(b){b.onclick=function(){var row=b.closest(".dv-row"),id=row.getAttribute("data-id");b.disabled=true;b.textContent="Mengeluarkan...";
sb.from("bekki_devices").delete().eq("user_id",uid).eq("id",id).then(function(r){if(r&&r.error){b.disabled=false;b.textContent="Keluarkan";msg.textContent="Gagal mengeluarkan";return}
row.classList.add("gone");setTimeout(function(){row.remove();var n=list.querySelectorAll(".dv-row").length;all.disabled=n<2;msg.textContent="Perangkat dikeluarkan. Ia akan keluar dalam beberapa menit."},320)})}})}
sb.from("bekki_devices").select("*").eq("user_id",uid).then(function(r){if(r.error){list.innerHTML='<div class="dv-empty">Fitur ini belum diaktifkan.<br><small class="dv-err"></small></div>';var er=list.querySelector(".dv-err");if(er)er.textContent="Pesan dari server: "+(r.error.message||r.error.code||"tidak diketahui");return}render(r.data||[])},function(){list.innerHTML='<div class="dv-empty">Tidak bisa memuat perangkat.</div>'});
all.onclick=function(){all.disabled=true;sb.from("bekki_devices").delete().eq("user_id",uid).neq("id",me).then(function(r){if(r&&r.error){all.disabled=false;msg.textContent="Gagal";return}
Array.prototype.forEach.call(list.querySelectorAll(".dv-row"),function(row){if(row.getAttribute("data-id")!==me)row.classList.add("gone")});setTimeout(function(){Array.prototype.forEach.call(list.querySelectorAll(".dv-row.gone"),function(x){x.remove()})},320);msg.textContent="Semua perangkat lain dikeluarkan."})}}
function stClose(){if(stEl){stEl.remove();stEl=null}}
function stBody(){
var u=stUser||{},n=nm(u),box=stEl.querySelector(".st-main"),h="";var rise=(stLast!==stTab);stLast=stTab;
if(stTab==="profile"){
var id=u.id||"",sid=id?id.slice(0,8)+"..."+id.slice(-7):"-";var rg="";try{var lg2=getPref().l||"id",LC2={id:"id-ID",en:"en-US",zh:"zh-CN",ar:"ar",ru:"ru-RU",de:"de-DE"},TZ={"Asia/Jakarta":"ID","Asia/Pontianak":"ID","Asia/Makassar":"ID","Asia/Jayapura":"ID","Asia/Kuala_Lumpur":"MY","Asia/Kuching":"MY","Asia/Singapore":"SG","Asia/Bangkok":"TH","Asia/Ho_Chi_Minh":"VN","Asia/Manila":"PH","Asia/Tokyo":"JP","Asia/Seoul":"KR","Asia/Shanghai":"CN","Asia/Hong_Kong":"HK","Asia/Taipei":"TW","Asia/Kolkata":"IN","Asia/Calcutta":"IN","Asia/Dubai":"AE","Asia/Riyadh":"SA","Asia/Karachi":"PK","Asia/Dhaka":"BD","Europe/London":"GB","Europe/Berlin":"DE","Europe/Paris":"FR","Europe/Madrid":"ES","Europe/Rome":"IT","Europe/Amsterdam":"NL","Europe/Moscow":"RU","Europe/Istanbul":"TR","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Toronto":"CA","America/Sao_Paulo":"BR","America/Mexico_City":"MX","Australia/Sydney":"AU","Australia/Melbourne":"AU","Australia/Perth":"AU","Pacific/Auckland":"NZ","Africa/Cairo":"EG","Africa/Lagos":"NG","Africa/Johannesburg":"ZA"},cc=TZ[Intl.DateTimeFormat().resolvedOptions().timeZone]||"";if(!cc){var ls2=navigator.languages||[navigator.language||""];for(var q=0;q<ls2.length&&!cc;q++){var mm=/^[a-z]{2,3}-([A-Za-z]{2})$/.exec(ls2[q]);if(mm)cc=mm[1].toUpperCase()}}if(cc)rg=new Intl.DisplayNames([LC2[lg2]||"id-ID"],{type:"region"}).of(cc)||""}catch(e){}
var jd="";try{if(u.created_at){var LC={id:"id-ID",en:"en-US",zh:"zh-CN",ar:"ar",ru:"ru-RU",de:"de-DE"},lg=getPref().l||"id";jd=new Date(u.created_at).toLocaleDateString(LC[lg]||"id-ID",{day:"numeric",month:"long",year:"numeric"})}}catch(e){}
h='<h2 class="st-h">Profile</h2><div class="st-card pf-open"><div class="pf-hero"><div class="pf-avw"><div class="st-big">'+esc(inis(u))+'</div><button type="button" class="pf-edit" id="stEdit" aria-label="Ganti foto profil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button><input type="file" id="stFile" accept="image/*" hidden></div><div class="pf-hero-t"><b>'+esc((n.f+" "+n.l).trim()||(u.email||"").split("@")[0])+'</b><span>'+esc(u.email||"")+'</span></div></div>'
+'<div class="pf-form"><div class="st-row2"><div class="st-f"><label for="stFn">First name</label><input id="stFn" value="'+esc(n.f)+'" maxlength="60" autocomplete="given-name"></div><div class="st-f"><label for="stLn">Last name</label><input id="stLn" value="'+esc(n.l)+'" maxlength="60" autocomplete="family-name"></div></div>'
+'<div class="st-f"><label for="stEm">Email</label><input id="stEm" type="email" disabled value="'+esc(u.email||"")+'"></div></div>'
+'<div class="pf-meta pf-uid"><span class="lbl">User ID</span><span class="st-id"><span>'+esc(sid)+'</span><button type="button" id="stCp" aria-label="Salin">'+SI.cp+'</button></span></div>'
+'<div class="pf-act"><span class="st-msg" id="stMsg" role="status"></span><button class="st-btn" id="stSave" type="button">Update profile</button></div>'
+((jd||rg)?'<div class="pf-meta pf-join pf-two">'+(jd?'<div class="pf-r"><span class="lbl"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><span>Tanggal bergabung</span></span><span class="pf-jv">'+esc(jd)+'</span></div>':'')+(rg?'<div class="pf-r"><span class="lbl"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.6 5.3 3.6 8.5s-1.2 6-3.6 8.5c-2.4-2.5-3.6-5.3-3.6-8.5S9.6 6 12 3.5z"/></svg><span>Wilayah akun</span></span><span class="pf-jv">'+esc(rg)+'</span></div>':'')+'</div>':'')
+'</div>'+usageHTML()}
else if(stTab==="pref"){
h='<h2 class="st-h">Preferences</h2><div class="st-card th-card"><div class="th-t">Theme</div><div class="th-grid" role="group" aria-label="Tema">'
+'<button class="th-opt" data-m="system" type="button" aria-pressed="false"><span class="th-pv th-s"><i class="th-m l"><b class="th-is"></b><b class="th-b1"></b><b class="th-b2"></b><b class="th-b3"></b><b class="th-b4"></b></i><i class="th-m d"><b class="th-is"></b><b class="th-b1"></b><b class="th-b2"></b><b class="th-b3"></b><b class="th-b4"></b></i><svg class="th-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3.2 3.2L17 9"/></svg></span><span class="th-lb">System</span></button>'
+'<button class="th-opt" data-m="light" type="button" aria-pressed="false"><span class="th-pv"><i class="th-m l"><b class="th-is"></b><b class="th-b1"></b><b class="th-b2"></b><b class="th-b3"></b><b class="th-b4"></b></i><svg class="th-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3.2 3.2L17 9"/></svg></span><span class="th-lb">Light</span></button>'
+'<button class="th-opt" data-m="dark" type="button" aria-pressed="false"><span class="th-pv"><i class="th-m d"><b class="th-is"></b><b class="th-b1"></b><b class="th-b2"></b><b class="th-b3"></b><b class="th-b4"></b></i><svg class="th-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12.5l3.2 3.2L17 9"/></svg></span><span class="th-lb">Dark</span></button>'
+'</div></div>'+langHTML()+prefHTML()}
else if(stTab==="sec"){
var pv=(u.app_metadata&&u.app_metadata.provider)||"email";
h='<h2 class="st-h">Security &amp; Access</h2><div class="st-card"><div class="st-line"><div>Metode masuk<small>'+(pv==="google"?"Google":"Kode lewat email")+' · '+esc(u.email||"")+'</small></div></div>'
+'<div class="st-line"><div>Keluar dari perangkat ini</div><button class="st-btn out" id="stOut" type="button">Log out</button></div>'
+'<div class="st-line"><div>Keluar dari semua perangkat<small>Semua HP dan browser harus login lagi</small></div><button class="st-btn out" id="stOutAll" type="button">Log out semua</button></div></div>'+devHTML()+'<div class="st-card st-app"><div class="st-in app-in"><div class="app-tx"><h3 class="st-ct">Download aplikasi</h3><p>Pasang Bekki AI di layar utama seperti aplikasi biasa. Buka lebih cepat dan tampil layar penuh, tanpa toko aplikasi.</p><div class="app-chips"><span>Android</span><span>iPhone</span><span>Windows</span><span>Mac</span></div></div></div><div class="st-bar app-bar"><span class="st-msg app-hint" id="appHint" role="status"></span><button class="st-btn" id="appBtn" type="button">Pasang aplikasi</button></div></div>'}
else if(stTab==="inbox"){h=inboxHTML()}
else{
h='<h2 class="st-h">Privacy</h2><div class="st-card">'
+'<div class="st-line"><div>Terms</div><button class="st-btn out" id="stTerms" type="button">Buka</button></div>'
+'<div class="st-line"><div>Privacy policy</div><button class="st-btn out" id="stPriv" type="button">Buka</button></div></div>'}
box.innerHTML=h;box.classList.toggle("rise",rise);applyAv();if(rise)box.scrollTop=0;
Array.prototype.forEach.call(stEl.querySelectorAll(".st-tab"),function(b){b.setAttribute("aria-selected",String(b.getAttribute("data-t")===stTab))});ibBadge();
function g(i){return stEl.querySelector("#"+i)}
if(stTab==="profile"){
g("stEdit").onclick=function(){var b=g("stEdit");b.classList.remove("tap");void b.offsetWidth;b.classList.add("tap");g("stFile").click()};
g("stFile").onchange=function(){var f=this.files&&this.files[0];this.value="";if(!f)return;var ms=g("stMsg");if(!/^image\//.test(f.type)){ms.textContent="Pilih file gambar";return}
var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var S=256,c=document.createElement("canvas");c.width=c.height=S;var x=c.getContext("2d"),q=Math.min(im.width,im.height);x.fillStyle="#fff";x.fillRect(0,0,S,S);x.drawImage(im,(im.width-q)/2,(im.height-q)/2,q,q,0,0,S,S);
try{localStorage.setItem("bekki_av_v1",c.toDataURL("image/jpeg",.86));localStorage.setItem("bekki_av_t",String(Date.now()))}catch(e){ms.textContent="Gagal menyimpan foto";return}applyAv();ms.textContent="Foto diperbarui"};im.onerror=function(){ms.textContent="Gambar tidak bisa dibaca"};im.src=rd.result};rd.readAsDataURL(f)};
g("stCp").onclick=function(){try{navigator.clipboard.writeText(u.id||"");g("stMsg").textContent="Tersalin"}catch(e){}};
g("stSave").onclick=function(){
var f=g("stFn").value.trim(),l=g("stLn").value.trim(),sb=window.bekkiSB,bt=g("stSave"),ms=g("stMsg");
if(!sb){ms.textContent="Belum siap";return}
bt.disabled=true;ms.textContent="Menyimpan...";
sb.auth.updateUser({data:{first_name:f,last_name:l,full_name:(f+" "+l).trim()}}).then(function(r){
bt.disabled=false;if(r&&r.error){ms.textContent="Gagal menyimpan";return}
stUser=(r&&r.data&&r.data.user)||stUser;isi(stUser);stEl.querySelector(".st-big").textContent=inis(stUser);
stEl.querySelector("#stWho").textContent=(f+" "+l).trim()||u.email;ms.textContent="Tersimpan"},function(){bt.disabled=false;ms.textContent="Gagal menyimpan"})}}
if(stTab==="pref"){
var m=mode();Array.prototype.forEach.call(box.querySelectorAll(".th-opt"),function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-m")===m));b.onclick=function(){setTheme(b.getAttribute("data-m"));stBody()}})}
if(stTab==="pref"){var ls=box.querySelector(".lg-sel"),lm=box.querySelector(".lg-menu");if(ls&&lm){var lc=function(){lm.hidden=true;ls.setAttribute("aria-expanded","false");ls.classList.remove("open");document.removeEventListener("pointerdown",lo,true);document.removeEventListener("keydown",lk,true)};
var lo=function(e){if(!e.target.closest(".lg-dd"))lc()},lk=function(e){if(e.key==="Escape"){e.stopPropagation();lc()}};
ls.onclick=function(){if(!lm.hidden){lc();return}lm.hidden=false;ls.setAttribute("aria-expanded","true");ls.classList.add("open");document.addEventListener("pointerdown",lo,true);document.addEventListener("keydown",lk,true)};
Array.prototype.forEach.call(lm.querySelectorAll(".lg-o"),function(b){b.onclick=function(){lc();setPref("l",b.getAttribute("data-l"));stBody()}})}Array.prototype.forEach.call(box.querySelectorAll(".lg"),function(b){b.onclick=function(){setPref("l",b.getAttribute("data-l"));stBody()}})}
if(stTab==="pref"){Array.prototype.forEach.call(box.querySelectorAll(".sw"),function(b){b.onclick=function(){setPref("c",b.getAttribute("data-c"));stBody()}});Array.prototype.forEach.call(box.querySelectorAll(".fs"),function(b){b.onclick=function(){setPref("s",b.getAttribute("data-s"));stBody()}})}
if(stTab==="sec"){
appInit(g("appBtn"),g("appHint"));devLoad(box);
g("stOut").onclick=function(){$("pfOut").click()};
g("stOutAll").onclick=function(){var sb=window.bekkiSB;(window.bekkiLogout?window.bekkiLogout("global"):location.replace("https://orbitxy.com/"))}}
if(stTab==="inbox")inboxBind(box);
if(stTab==="priv"){

g("stTerms").onclick=function(){go("terms")};g("stPriv").onclick=function(){go("privacy")}}}
function stOpen(t){
tutup();stClose();stLast=null;stTab=(typeof t==="string")?t:"profile";
var sb=window.bekkiSB;
var back=document.createElement("div");back.className="st-back";
back.innerHTML='<div class="st-box" role="dialog" aria-modal="true" aria-label="Settings"><button class="st-x" id="stX" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>'
+'<div class="st-side"><div class="st-who"><span class="pf-av">?</span><span class="pf-txt"><span class="pf-name" id="stWho"></span><span class="pf-sub" id="stMail"></span></span></div><div class="st-nav" role="tablist">'
+TABS.map(function(t){return '<button class="st-tab" role="tab" data-t="'+t[0]+'" type="button">'+t[2]+'<span>'+t[1]+'</span></button>'}).join("")
+'</div></div><div class="st-main"></div></div>';
document.body.appendChild(back);stEl=back;
var sty=document.getElementById("stCss");if(!sty){sty=document.createElement("style");sty.id="stCss";sty.textContent=SCSS;document.head.appendChild(sty)}
back.onclick=function(e){if(e.target===back)stClose()};
back.querySelector("#stX").onclick=stClose;
var order=TABS.map(function(t){return t[0]}),busy=false,mq=window.matchMedia("(max-width:700px)");
function goTab(t,dir,dist){var m=back.querySelector(".st-main");if(t===stTab||busy||!m)return;
if(!dir)dir=order.indexOf(t)>order.indexOf(stTab)?1:-1;busy=true;
m.style.transition="transform .2s cubic-bezier(.4,0,1,1),opacity .2s";m.style.transform="translateX("+(-dir*(dist||70))+"px)";m.style.opacity="0";
setTimeout(function(){stTab=t;stLast=t;stBody();m.scrollTop=0;
m.style.transition="none";m.style.transform="translateX("+(dir*70)+"px)";m.style.opacity="0";void m.offsetWidth;
m.style.transition="transform .32s cubic-bezier(.2,.8,.2,1),opacity .32s";m.style.transform="";m.style.opacity="";
var tb=back.querySelector('.st-tab[data-t="'+t+'"]');if(tb&&tb.scrollIntoView){try{tb.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}catch(e){}}
setTimeout(function(){m.style.transition="";busy=false},340)},200)}
Array.prototype.forEach.call(back.querySelectorAll(".st-tab"),function(b){b.onclick=function(){var t=b.getAttribute("data-t");if(mq.matches)goTab(t);else{stTab=t;stBody()}}});
var sm=back.querySelector(".st-main"),sx=0,sy=0,dx=0,lk=0,t0=0;
sm.addEventListener("touchstart",function(e){dx=0;lk=0;if(busy||e.touches.length!==1||!mq.matches){lk=2;return}if(e.target.closest&&e.target.closest("input,textarea"))lk=2;sx=e.touches[0].clientX;sy=e.touches[0].clientY;t0=Date.now()},{passive:true});
sm.addEventListener("touchmove",function(e){if(busy||lk===2||e.touches.length!==1)return;var x=e.touches[0].clientX-sx,y=e.touches[0].clientY-sy;
if(!lk){if(Math.abs(x)>10&&Math.abs(x)>Math.abs(y)*1.4)lk=1;else if(Math.abs(y)>10){lk=2;return}else return}
if(e.cancelable)e.preventDefault();var i=order.indexOf(stTab),w=x<0?1:-1,ok=order[i+w]!==undefined;dx=ok?x:x*.25;
sm.style.transition="none";sm.style.transform="translateX("+(dx*.8)+"px)";sm.style.opacity=String(1-Math.min(Math.abs(dx)/500,.4))},{passive:false});
function sEnd(){if(lk!==1||busy){lk=0;return}lk=0;var i=order.indexOf(stTab),w=dx<0?1:-1,nx=order[i+w],v=Math.abs(dx)/Math.max(1,Date.now()-t0);
if(nx!==undefined&&(Math.abs(dx)>70||(v>.5&&Math.abs(dx)>30)))goTab(nx,w,Math.max(80,Math.abs(dx)));
else{sm.style.transition="transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s";sm.style.transform="";sm.style.opacity="";setTimeout(function(){sm.style.transition=""},320)}}
sm.addEventListener("touchend",sEnd);sm.addEventListener("touchcancel",sEnd);
document.addEventListener("keydown",function k(e){if(!stEl){document.removeEventListener("keydown",k);return}if(e.key==="Escape"){stClose()}});
function fill(u){stUser=u||{};var n=nm(stUser),full=(n.f+" "+n.l).trim();back.querySelector(".st-who .pf-av").textContent=inis(stUser);
back.querySelector("#stWho").textContent=full||stUser.email||"Akun saya";back.querySelector("#stMail").textContent=stUser.email||"";stBody()}
fill(null);
if(sb)sb.auth.getSession().then(function(r){if(stEl===back)fill(r&&r.data&&r.data.session?r.data.session.user:null)}).catch(function(){})}
$("pfSettings").onclick=function(){stOpen("profile")};
var pm=/^\?([^=&]{3,})=([a-z0-9]{12,})$/i.exec(location.search);if(pm&&pm[1]!=="c")setTimeout(function(){pktOpen(pm[2])},0);
var pb=document.getElementById("pkBack");if(pb)pb.onclick=function(){pktClose()};
var sb=window.bekkiSB;
if(sb){var asked=false;function tryAsk(uu){if(!uu||asked)return;asked=true;isi(uu);askName(uu)}
sb.auth.getSession().then(function(r){var uu=r&&r.data&&r.data.session?r.data.session.user:null;if(uu)tryAsk(uu);else isi(null)}).catch(function(){});
try{sb.auth.onAuthStateChange(function(ev,s){if(s&&s.user&&(ev==="SIGNED_IN"||ev==="INITIAL_SESSION"))setTimeout(function(){tryAsk(s.user)},0)})}catch(e){}
setTimeout(function(){if(!asked)sb.auth.getSession().then(function(r){tryAsk(r&&r.data&&r.data.session?r.data.session.user:null)}).catch(function(){})},2500)}
ibFetch(true);setInterval(function(){ibFetch(true)},120000);document.addEventListener("visibilitychange",function(){if(!document.hidden)ibFetch(false)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* ===== Bahasa (Language): Indonesia, English, Mandarin, Arab ===== */
(function(){
var E=[["Chat baru","New chat","新对话","محادثة جديدة","Новый чат","Neuer Chat"],
["Hapus semua","Delete all","全部删除","حذف الكل","Удалить все","Alle löschen"],
["Konteks","Context","上下文","السياق","Контекст","Kontext"],
["Proyek","Projects","项目","المشاريع","Проекты","Projekte"],
["Obrolan","Chats","对话","المحادثات","Чаты","Chats"],
["Belum ada proyek","No projects yet","暂无项目","لا توجد مشاريع بعد","Проектов пока нет","Noch keine Projekte"],
["Konektor","Connectors","连接器","الموصلات","Коннекторы","Konnektoren"],
["Keahlian","Skills","技能","المهارات","Навыки","Fähigkeiten"],
["Pengaturan","Settings","设置","الإعدادات","Настройки","Einstellungen"],
["Unduh Aplikasi Desktop","Download desktop app","下载桌面应用","تنزيل تطبيق سطح المكتب","Скачать приложение для ПК","Desktop-App herunterladen"],
["Unduh Aplikasi Seluler","Download mobile app","下载手机应用","تنزيل تطبيق الجوال","Скачать мобильное приложение","Mobile App herunterladen"],
["Tambahkan Akun","Add account","添加账户","إضافة حساب","Добавить аккаунт","Konto hinzufügen"],
["Dukungan","Support","支持","الدعم","Поддержка","Support"],
["Ketentuan","Terms","条款","الشروط","Условия","Nutzungsbedingungen"],
["Kebijakan privasi","Privacy policy","隐私政策","سياسة الخصوصية","Политика конфиденциальности","Datenschutzerklärung"],
["Keluar","Log out","退出登录","تسجيل الخروج","Выйти","Abmelden"],
["Tanya apa saja...","Ask anything...","随便问点什么...","اسأل أي شيء...","Спросите что угодно...","Frag mich alles..."],
["Bekki bisa keliru. Periksa kembali jawabannya.","Bekki can make mistakes. Check answers.","Bekki 可能会出错，请核实答案。","قد يخطئ Bekki. تحقق من الإجابات.","Bekki может ошибаться. Проверяйте ответы.","Bekki kann Fehler machen. Prüfe die Antworten."],
["Cari","Search","搜索","بحث","Поиск","Suchen"],
["Kamera","Camera","相机","الكاميرا","Камера","Kamera"],
["Album","Album","相册","الألبوم","Альбом","Album"],
["Dokumen","Documents","文档","المستندات","Документы","Dokumente"],
["Ada yang bisa dibantu?","How can I help?","有什么可以帮您？","كيف يمكنني مساعدتك؟","Чем могу помочь?","Wie kann ich helfen?"],
["Buatkan kode algoritma Dijkstra","Write code for Dijkstra's algorithm","写一段 Dijkstra 算法的代码","اكتب كود خوارزمية ديكسترا","Напиши код алгоритма Дейкстры","Schreibe Code für den Dijkstra-Algorithmus"],
["Bantu saya menulis esai atau surat","Help me write an essay or letter","帮我写一篇文章或一封信","ساعدني في كتابة مقال أو رسالة","Помоги написать эссе или письмо","Hilf mir, einen Aufsatz oder Brief zu schreiben"],
["Kabar terbaru dunia AI","Latest news in AI","AI 领域的最新动态","آخر أخبار الذكاء الاصطناعي","Последние новости об ИИ","Neueste Nachrichten aus der KI-Welt"],
["Jelaskan hal rumit dengan sederhana","Explain something complex simply","用简单的方式解释复杂的事","اشرح أمرًا معقدًا ببساطة","Объясни сложное простыми словами","Erkläre etwas Kompliziertes einfach"],
["Rekomendasi film untuk malam ini","Movie recommendations for tonight","推荐今晚看的电影","اقترح أفلامًا لهذه الليلة","Посоветуй фильмы на сегодняшний вечер","Filmempfehlungen für heute Abend"],
["Rencanakan liburan seru akhir pekan","Plan a fun weekend getaway","规划一次有趣的周末旅行","خطّط لعطلة نهاية أسبوع ممتعة","Спланируй интересные выходные","Plane einen tollen Wochenendausflug"],
["Resep mudah dari bahan seadanya","Easy recipe from what I have at home","用现有食材做的简单食谱","وصفة سهلة بما هو متوفر لدي","Простой рецепт из того, что есть дома","Einfaches Rezept aus vorhandenen Zutaten"],
["Terjemahkan kalimat ke bahasa Inggris","Translate a sentence into English","把句子翻译成英文","ترجم جملة إلى الإنجليزية","Переведи предложение на английский","Übersetze einen Satz ins Englische"],
["Buat jadwal belajar yang efektif","Make an effective study schedule","制定高效的学习计划","أنشئ جدول دراسة فعّالًا","Составь эффективный график учёбы","Erstelle einen effektiven Lernplan"],
["Perbaiki bug di kode saya","Fix a bug in my code","修复我代码中的错误","أصلح خطأً في الكود الخاص بي","Исправь ошибку в моём коде","Behebe einen Fehler in meinem Code"],
["Ide bisnis kecil dengan modal sedikit","Small business ideas with low capital","小本创业的点子","أفكار مشاريع صغيرة برأس مال قليل","Идеи малого бизнеса с небольшим капиталом","Kleine Geschäftsideen mit wenig Kapital"],
["Tips tidur nyenyak setiap malam","Tips for sleeping well every night","每晚睡个好觉的建议","نصائح لنوم هادئ كل ليلة","Советы, как хорошо спать каждую ночь","Tipps für guten Schlaf jede Nacht"],
["Ringkas artikel panjang jadi poin penting","Summarize a long article into key points","把长文章总结成要点","لخّص مقالًا طويلًا في نقاط رئيسية","Сократи длинную статью до главных пунктов","Fasse einen langen Artikel in Kernpunkten zusammen"],
["Latihan wawancara kerja bersama saya","Practice a job interview with me","和我一起练习求职面试","تدرّب معي على مقابلة عمل","Потренируй со мной собеседование","Übe mit mir ein Vorstellungsgespräch"],
["Hitung anggaran bulanan saya","Calculate my monthly budget","计算我的每月预算","احسب ميزانيتي الشهرية","Посчитай мой месячный бюджет","Berechne mein Monatsbudget"],
["Rekomendasi lagu untuk menemani kerja","Song recommendations to work to","适合工作时听的歌曲推荐","اقترح أغاني ترافقني أثناء العمل","Посоветуй музыку для работы","Songempfehlungen zum Arbeiten"],
["Jelaskan perbedaan Python dan JavaScript","Explain the difference between Python and JavaScript","解释 Python 和 JavaScript 的区别","اشرح الفرق بين بايثون وجافاسكريبت","Объясни разницу между Python и JavaScript","Erkläre den Unterschied zwischen Python und JavaScript"],
["Buatkan website portofolio sederhana","Build a simple portfolio website","做一个简单的作品集网站","أنشئ موقع معرض أعمال بسيط","Сделай простой сайт-портфолио","Erstelle eine einfache Portfolio-Website"],
["Jelaskan apa itu API dengan contoh","Explain what an API is with an example","举例说明什么是 API","اشرح ما هو API بمثال","Объясни, что такое API, на примере","Erkläre mit einem Beispiel, was eine API ist"],
["Buatkan query SQL untuk data penjualan","Write an SQL query for sales data","为销售数据写一条 SQL 查询","اكتب استعلام SQL لبيانات المبيعات","Напиши SQL-запрос для данных о продажах","Schreibe eine SQL-Abfrage für Verkaufsdaten"],
["Ubah kode saya agar lebih rapi","Clean up and refactor my code","帮我整理并重构代码","نظّف الكود الخاص بي وحسّنه","Приведи мой код в порядок","Räume meinen Code auf und refaktoriere ihn"],
["Cara belajar coding dari nol","How to learn coding from scratch","如何从零开始学编程","كيف أتعلم البرمجة من الصفر","Как выучить программирование с нуля","Wie lerne ich Programmieren von Grund auf"],
["Buatkan bot sederhana untuk Telegram","Build a simple Telegram bot","做一个简单的 Telegram 机器人","أنشئ بوت تيليجرام بسيطًا","Сделай простого Telegram-бота","Baue einen einfachen Telegram-Bot"],
["Jelaskan error ini dan solusinya","Explain this error and how to fix it","解释这个报错及解决办法","اشرح هذا الخطأ وكيفية حله","Объясни эту ошибку и как её исправить","Erkläre diesen Fehler und die Lösung"],
["Tulis caption Instagram yang menarik","Write a catchy Instagram caption","写一条吸引人的 Instagram 文案","اكتب تعليقًا جذابًا لإنستغرام","Напиши цепляющую подпись для Instagram","Schreibe eine einprägsame Instagram-Caption"],
["Buatkan surat lamaran kerja","Write a job application letter","写一封求职信","اكتب خطاب تقديم لوظيفة","Напиши сопроводительное письмо","Schreibe ein Bewerbungsschreiben"],
["Tulis puisi tentang hujan","Write a poem about rain","写一首关于雨的诗","اكتب قصيدة عن المطر","Напиши стихотворение о дожде","Schreibe ein Gedicht über den Regen"],
["Buatkan cerita pendek yang seru","Write an exciting short story","写一个精彩的短篇故事","اكتب قصة قصيرة مشوقة","Напиши увлекательный рассказ","Schreibe eine spannende Kurzgeschichte"],
["Perbaiki tata bahasa tulisan saya","Fix the grammar in my writing","帮我修改文章的语法","صحّح القواعد في كتابتي","Исправь грамматику в моём тексте","Korrigiere die Grammatik in meinem Text"],
["Buat pidato singkat untuk acara","Write a short speech for an event","为活动写一段简短演讲","اكتب خطابًا قصيرًا لمناسبة","Напиши короткую речь для мероприятия","Schreibe eine kurze Rede für eine Veranstaltung"],
["Tulis email resmi yang sopan","Write a polite formal email","写一封礼貌的正式邮件","اكتب بريدًا رسميًا مهذبًا","Напиши вежливое официальное письмо","Schreibe eine höfliche formelle E-Mail"],
["Buatkan judul menarik untuk artikel","Come up with catchy article titles","为文章想几个吸引人的标题","اقترح عناوين جذابة لمقال","Придумай цепляющие заголовки для статьи","Finde einprägsame Artikeltitel"],
["Tulis ucapan ulang tahun yang berkesan","Write a memorable birthday message","写一段难忘的生日祝福","اكتب تهنئة عيد ميلاد مميزة","Напиши запоминающееся поздравление с днём рождения","Schreibe einen unvergesslichen Geburtstagsgruß"],
["Buat deskripsi produk yang menjual","Write a product description that sells","写一段有吸引力的产品描述","اكتب وصف منتج يجذب المشترين","Напиши продающее описание товара","Schreibe eine überzeugende Produktbeschreibung"],
["Jelaskan teori relativitas dengan mudah","Explain relativity in simple terms","简单解释相对论","اشرح النسبية ببساطة","Объясни теорию относительности просто","Erkläre die Relativitätstheorie einfach"],
["Buatkan soal latihan matematika","Make math practice problems","出一些数学练习题","أنشئ تمارين رياضيات","Составь задачи по математике","Erstelle Mathe-Übungsaufgaben"],
["Ajari saya bahasa Inggris sehari-hari","Teach me everyday English","教我日常英语","علّمني الإنجليزية اليومية","Научи меня повседневному английскому","Bring mir Alltagsenglisch bei"],
["Ceritakan sejarah singkat Indonesia","Give me a brief history of Indonesia","简要讲讲印度尼西亚的历史","لخّص لي تاريخ إندونيسيا","Расскажи кратко историю Индонезии","Erzähl mir kurz die Geschichte Indonesiens"],
["Cara menghafal dengan cepat dan tahan lama","How to memorize fast and retain it","如何快速且长久地记忆","كيف أحفظ بسرعة وأتذكر طويلًا","Как быстро запоминать надолго","Wie merke ich mir Dinge schnell und dauerhaft"],
["Jelaskan cara kerja internet","Explain how the internet works","解释互联网是如何运作的","اشرح كيف يعمل الإنترنت","Объясни, как работает интернет","Erkläre, wie das Internet funktioniert"],
["Kuis saya tentang pengetahuan umum","Quiz me on general knowledge","考考我常识","اختبرني في الثقافة العامة","Проверь мои общие знания","Teste mein Allgemeinwissen"],
["Rangkum buku populer dalam 5 poin","Summarize a popular book in 5 points","用 5 点总结一本热门书","لخّص كتابًا شهيرًا في 5 نقاط","Перескажи популярную книгу в 5 пунктах","Fasse ein beliebtes Buch in 5 Punkten zusammen"],
["Bagaimana fotosintesis bekerja?","How does photosynthesis work?","光合作用是如何进行的？","كيف تعمل عملية التمثيل الضوئي؟","Как работает фотосинтез?","Wie funktioniert die Photosynthese?"],
["Ajari saya dasar-dasar investasi","Teach me the basics of investing","教我投资的基础知识","علّمني أساسيات الاستثمار","Научи меня основам инвестирования","Bring mir die Grundlagen des Investierens bei"],
["Menu makan sehat untuk seminggu","A healthy meal plan for the week","一周健康饮食计划","خطة وجبات صحية لأسبوع","Здоровое меню на неделю","Ein gesunder Wochenspeiseplan"],
["Latihan olahraga ringan di rumah","Light workout routine at home","在家做的轻度锻炼","تمارين خفيفة في المنزل","Лёгкая тренировка дома","Leichtes Workout für zuhause"],
["Cara mengurangi stres sehari-hari","Ways to reduce daily stress","缓解日常压力的方法","طرق لتقليل التوتر اليومي","Как снизить ежедневный стресс","Wie ich den Alltagsstress verringere"],
["Cara membangun kebiasaan baik","How to build good habits","如何养成好习惯","كيف أبني عادات جيدة","Как выработать полезные привычки","Wie baue ich gute Gewohnheiten auf"],
["Meditasi singkat 5 menit","A quick 5-minute meditation","5 分钟简短冥想","تأمل قصير لمدة 5 دقائق","Короткая медитация на 5 минут","Eine kurze 5-Minuten-Meditation"],
["Tips minum air cukup setiap hari","Tips for drinking enough water daily","每天喝够水的小技巧","نصائح لشرب كمية كافية من الماء","Советы, как пить достаточно воды","Tipps, um genug Wasser zu trinken"],
["Peregangan untuk sakit punggung","Stretches for back pain","缓解背痛的拉伸动作","تمارين إطالة لآلام الظهر","Растяжка при боли в спине","Dehnübungen bei Rückenschmerzen"],
["Cara tetap semangat saat lelah","How to stay motivated when tired","疲惫时如何保持动力","كيف أبقى متحمسًا عند التعب","Как сохранять мотивацию, когда устал","Wie bleibe ich motiviert, wenn ich müde bin"],
["Resep nasi goreng yang enak","A tasty fried rice recipe","好吃的炒饭食谱","وصفة أرز مقلي لذيذة","Рецепт вкусного жареного риса","Ein leckeres Bratreis-Rezept"],
["Ide bekal sekolah atau kantor","Packed lunch ideas for school or work","学校或办公室的便当创意","أفكار لوجبات الغداء للمدرسة أو العمل","Идеи ланча для школы или работы","Ideen für Lunchboxen"],
["Resep camilan sehat dan murah","Healthy and cheap snack recipes","健康又便宜的零食食谱","وصفات وجبات خفيفة صحية ورخيصة","Рецепты полезных и недорогих закусок","Gesunde und günstige Snack-Rezepte"],
["Cara membuat kopi enak di rumah","How to make great coffee at home","如何在家做好喝的咖啡","كيف أحضّر قهوة لذيذة في المنزل","Как приготовить вкусный кофе дома","Wie mache ich zuhause guten Kaffee"],
["Masak apa hari ini?","What should I cook today?","今天做什么菜？","ماذا أطبخ اليوم؟","Что приготовить сегодня?","Was soll ich heute kochen?"],
["Resep kue sederhana untuk pemula","A simple cake recipe for beginners","适合新手的简单蛋糕食谱","وصفة كيك بسيطة للمبتدئين","Простой рецепт торта для новичков","Ein einfaches Kuchenrezept für Anfänger"],
["Menu buka puasa yang praktis","Quick and easy iftar menu","简便的开斋饭菜单","قائمة إفطار عملية","Простое меню для ифтара","Ein praktisches Iftar-Menü"],
["Resep sambal yang pedas nikmat","A spicy, delicious sambal recipe","香辣可口的参巴酱食谱","وصفة صلصة سامبال حارة ولذيذة","Рецепт острого вкусного самбала","Ein scharfes, leckeres Sambal-Rezept"],
["Tempat wisata murah di Indonesia","Budget-friendly places to visit in Indonesia","印尼的平价旅游景点","أماكن سياحية رخيصة في إندونيسيا","Недорогие места для поездки в Индонезии","Günstige Reiseziele in Indonesien"],
["Rencana liburan 3 hari ke Bali","A 3-day itinerary for Bali","巴厘岛三日游行程","برنامج رحلة 3 أيام إلى بالي","План поездки на Бали на 3 дня","Ein 3-Tage-Plan für Bali"],
["Daftar barang yang wajib dibawa traveling","A packing list for traveling","旅行必带物品清单","قائمة أغراض السفر الأساسية","Список вещей для путешествия","Eine Packliste fürs Reisen"],
["Tips liburan hemat tanpa ribet","Easy tips for traveling on a budget","轻松省钱的旅行技巧","نصائح للسفر الموفّر بدون تعقيد","Советы по экономному путешествию","Tipps für entspanntes Sparreisen"],
["Kuliner khas yang wajib dicoba","Local dishes you must try","必尝的特色美食","أطباق محلية يجب تجربتها","Местные блюда, которые нужно попробовать","Lokale Gerichte, die man probieren muss"],
["Cara cari tiket kereta dan pesawat murah","How to find cheap train and flight tickets","如何买到便宜的火车票和机票","كيف أجد تذاكر قطار وطيران رخيصة","Как найти дешёвые билеты на поезд и самолёт","Wie finde ich günstige Zug- und Flugtickets"],
["Rekomendasi tempat nongkrong asyik","Cool places to hang out","适合聚会闲聊的好地方","أماكن رائعة للتسكع","Классные места, где можно потусоваться","Coole Orte zum Abhängen"],
["Persiapan umrah atau haji","Preparing for umrah or hajj","乌姆拉或朝觐的准备","التحضير للعمرة أو الحج","Подготовка к умре или хаджу","Vorbereitung auf Umra oder Hadsch"],
["Buatkan rencana bisnis sederhana","Draft a simple business plan","起草一份简单的商业计划","اكتب خطة عمل بسيطة","Составь простой бизнес-план","Entwirf einen einfachen Businessplan"],
["Tips jualan online agar laris","Tips to sell more online","让网店畅销的技巧","نصائح لزيادة المبيعات عبر الإنترنت","Советы, как лучше продавать онлайн","Tipps für mehr Online-Verkäufe"],
["Buat CV yang menarik untuk HRD","Create a CV that impresses recruiters","做一份打动招聘者的简历","أنشئ سيرة ذاتية تلفت انتباه المسؤولين","Составь резюме, которое заметят рекрутеры","Erstelle einen Lebenslauf, der Recruiter überzeugt"],
["Nama brand yang unik dan mudah diingat","Unique, memorable brand names","独特又好记的品牌名称","أسماء علامات تجارية فريدة وسهلة التذكر","Уникальные запоминающиеся названия для бренда","Einzigartige, einprägsame Markennamen"],
["Strategi konten media sosial","A social media content strategy","社交媒体内容策略","استراتيجية محتوى لوسائل التواصل","Контент-стратегия для соцсетей","Eine Social-Media-Content-Strategie"],
["Cara negosiasi gaji dengan percaya diri","How to negotiate a salary confidently","如何自信地谈薪资","كيف أتفاوض على الراتب بثقة","Как уверенно обсуждать зарплату","Wie verhandle ich selbstbewusst mein Gehalt"],
["Susun agenda rapat yang efisien","Plan an efficient meeting agenda","安排高效的会议议程","أعدّ جدول اجتماع فعّال","Составь эффективную повестку встречи","Erstelle eine effiziente Besprechungsagenda"],
["Cara jadi freelancer pemula","How to start as a freelancer","新手如何做自由职业者","كيف أبدأ كمستقل","Как начать работать фрилансером","Wie starte ich als Freelancer"],
["Cara menabung dengan gaji pas-pasan","How to save on a tight salary","工资不高也能存钱的方法","كيف أدّخر براتب محدود","Как копить при небольшой зарплате","Wie spare ich mit knappem Gehalt"],
["Bedanya reksadana dan saham","Mutual funds vs. stocks","基金和股票的区别","الفرق بين الصناديق المشتركة والأسهم","Чем паевые фонды отличаются от акций","Der Unterschied zwischen Fonds und Aktien"],
["Buat catatan keuangan pribadi","Set up a personal finance tracker","建立个人记账表","أنشئ سجلًا لمالي الشخصي","Создай таблицу личных финансов","Erstelle eine Übersicht meiner Finanzen"],
["Cara melunasi utang dengan cepat","How to pay off debt quickly","如何快速还清债务","كيف أسدد ديوني بسرعة","Как быстро погасить долги","Wie zahle ich Schulden schnell ab"],
["Hitung bunga pinjaman bank","Calculate bank loan interest","计算银行贷款利息","احسب فائدة قرض بنكي","Рассчитай проценты по банковскому кредиту","Berechne die Zinsen eines Bankkredits"],
["Dana darurat itu apa dan berapa idealnya?","What is an emergency fund and how much do I need?","什么是应急基金，存多少合适？","ما هو صندوق الطوارئ وكم يلزمني؟","Что такое резервный фонд и сколько нужно?","Was ist ein Notgroschen und wie viel brauche ich?"],
["Strategi belanja hemat bulanan","A monthly budget-shopping strategy","每月省钱购物的策略","استراتيجية تسوق شهرية موفّرة","Стратегия экономных покупок на месяц","Eine Strategie für sparsames Einkaufen"],
["Cara membandingkan harga sebelum beli","How to compare prices before buying","购买前如何比价","كيف أقارن الأسعار قبل الشراء","Как сравнивать цены перед покупкой","Wie vergleiche ich Preise vor dem Kauf"],
["Rekomendasi anime yang seru","Great anime recommendations","好看的动漫推荐","اقتراحات أنمي ممتعة","Посоветуй классные аниме","Tolle Anime-Empfehlungen"],
["Rekomendasi game untuk dimainkan bareng","Games to play with friends","适合和朋友一起玩的游戏","ألعاب للعب مع الأصدقاء","Игры, в которые можно играть с друзьями","Spiele für zusammen mit Freunden"],
["Tebak-tebakan lucu untuk teman","Funny riddles for friends","和朋友玩的搞笑谜语","ألغاز مضحكة للأصدقاء","Смешные загадки для друзей","Lustige Rätsel für Freunde"],
["Ide kegiatan seru di akhir pekan","Fun weekend activity ideas","周末有趣的活动点子","أفكار أنشطة ممتعة لنهاية الأسبوع","Идеи для весёлых выходных","Ideen für Wochenendaktivitäten"],
["Buatkan quiz seru tentang film","Make a fun movie quiz","出一套有趣的电影问答","أنشئ اختبارًا ممتعًا عن الأفلام","Сделай весёлую викторину о фильмах","Erstelle ein lustiges Filmquiz"],
["Rekomendasi buku yang mengubah hidup","Life-changing book recommendations","改变人生的好书推荐","كتب تغيّر الحياة","Книги, которые меняют жизнь","Lebensverändernde Buchempfehlungen"],
["Ceritakan fakta unik yang jarang diketahui","Tell me a little-known fun fact","讲一个鲜为人知的有趣冷知识","أخبرني بمعلومة غريبة قليلة المعرفة","Расскажи малоизвестный интересный факт","Erzähl mir einen kaum bekannten Fun Fact"],
["Ajak saya main tebak kata","Play a word guessing game with me","和我玩猜词游戏","العب معي لعبة تخمين الكلمات","Поиграй со мной в угадай слово","Spiel mit mir ein Worträtsel"],
["Cara mengatur waktu agar produktif","How to manage time productively","如何高效管理时间","كيف أنظّم وقتي بإنتاجية","Как управлять временем продуктивно","Wie manage ich meine Zeit produktiv"],
["Tips merawat baterai HP agar awet","Tips to make a phone battery last","延长手机电池寿命的技巧","نصائح لإطالة عمر بطارية الهاتف","Как продлить жизнь батареи телефона","Tipps für eine langlebige Handy-Batterie"],
["Cara mengamankan akun dari peretasan","How to protect accounts from hacking","如何保护账号免遭入侵","كيف أحمي حساباتي من الاختراق","Как защитить аккаунты от взлома","Wie schütze ich Konten vor Hackern"],
["Cara menata kamar agar rapi dan nyaman","How to tidy and arrange my room","如何把房间整理得整洁舒适","كيف أرتّب غرفتي لتكون مريحة","Как обустроить комнату уютно и аккуратно","Wie richte ich mein Zimmer ordentlich und gemütlich ein"],
["Ide hadiah untuk orang tersayang","Gift ideas for someone special","送给心爱之人的礼物创意","أفكار هدايا لمن أحب","Идеи подарков для близких","Geschenkideen für liebe Menschen"],
["Cara merawat tanaman hias","How to care for houseplants","如何养护观赏植物","كيف أعتني بنباتات الزينة","Как ухаживать за комнатными растениями","Wie pflege ich Zimmerpflanzen"],
["Bandingkan dua pilihan HP untuk saya","Compare two phone options for me","帮我比较两款手机","قارن لي بين خيارين من الهواتف","Сравни для меня два телефона","Vergleiche zwei Handy-Optionen für mich"],
["Buat daftar tugas harian yang realistis","Make a realistic daily to-do list","制定一份切合实际的每日待办清单","أنشئ قائمة مهام يومية واقعية","Составь реалистичный список дел на день","Erstelle eine realistische tägliche To-do-Liste"],
["Tips foto HP agar hasilnya bagus","Tips for taking great photos with a phone","用手机拍出好照片的技巧","نصائح لالتقاط صور رائعة بالهاتف","Советы для красивых фото на телефон","Tipps für tolle Handyfotos"],
["Ide konten video pendek yang viral","Ideas for viral short videos","爆款短视频内容创意","أفكار لمقاطع فيديو قصيرة رائجة","Идеи для вирусных коротких видео","Ideen für virale Kurzvideos"],
["Cara edit foto agar terlihat profesional","How to edit photos like a pro","如何把照片修得更专业","كيف أعدّل الصور باحترافية","Как обрабатывать фото как профессионал","Wie bearbeite ich Fotos wie ein Profi"],
["Ide pose foto untuk liburan","Photo pose ideas for vacations","旅行拍照姿势创意","أفكار وضعيات تصوير للإجازة","Идеи поз для фото в отпуске","Posen-Ideen für Urlaubsfotos"],
["Cara membuat thumbnail YouTube menarik","How to make an eye-catching YouTube thumbnail","如何制作吸睛的 YouTube 封面","كيف أصمم صورة مصغّرة جذابة ليوتيوب","Как сделать яркую обложку для YouTube","Wie erstelle ich ein auffälliges YouTube-Thumbnail"],
["Skrip video promosi 30 detik","A 30-second promo video script","30 秒宣传视频脚本","نص فيديو ترويجي مدته 30 ثانية","Сценарий рекламного ролика на 30 секунд","Ein 30-Sekunden-Werbevideo-Skript"],
["Tips mendekorasi rumah dengan budget kecil","Home decor tips on a small budget","小预算装饰家居的技巧","نصائح لتزيين المنزل بميزانية صغيرة","Советы по оформлению дома с малым бюджетом","Wohndeko-Tipps mit kleinem Budget"],
["Cara membersihkan rumah dengan cepat","How to clean the house quickly","如何快速打扫房子","كيف أنظّف المنزل بسرعة","Как быстро убраться в доме","Wie putze ich das Haus schnell"],
["Jadwal beres-beres rumah mingguan","A weekly house-cleaning schedule","每周家务清洁计划","جدول أسبوعي لتنظيف المنزل","Недельный график уборки","Ein wöchentlicher Putzplan"],
["Tips memilih rumah atau kontrakan","Tips for choosing a house or rental","选房或租房的建议","نصائح لاختيار منزل أو إيجار","Советы по выбору дома или аренды","Tipps zur Wahl von Haus oder Mietwohnung"],
["Cara menghilangkan bau tak sedap di rumah","How to get rid of bad smells at home","如何消除家里的异味","كيف أزيل الروائح الكريهة من المنزل","Как избавиться от неприятного запаха дома","Wie werde ich schlechte Gerüche im Haus los"],
["Cara memperbaiki keran bocor sendiri","How to fix a leaky tap yourself","如何自己修理漏水的水龙头","كيف أصلح صنبورًا يتسرب بنفسي","Как самому починить протекающий кран","Wie repariere ich einen tropfenden Hahn selbst"],
["Cara mengatasi teman yang menyebalkan","How to handle an annoying friend","如何应对令人烦恼的朋友","كيف أتعامل مع صديق مزعج","Как вести себя с неприятным другом","Wie gehe ich mit einem nervigen Freund um"],
["Tips parenting untuk anak usia dini","Parenting tips for young children","幼儿育儿建议","نصائح تربوية للأطفال الصغار","Советы по воспитанию маленьких детей","Erziehungstipps für kleine Kinder"],
["Cara berbicara di depan umum tanpa gugup","How to speak in public without nerves","如何在公众面前不紧张地讲话","كيف أتحدث أمام الجمهور دون توتر","Как выступать публично без волнения","Wie spreche ich ohne Nervosität vor Publikum"],
["Cara menolak ajakan dengan sopan","How to politely decline an invitation","如何礼貌地拒绝邀请","كيف أرفض دعوة بلباقة","Как вежливо отказаться от приглашения","Wie lehne ich eine Einladung höflich ab"],
["Tips membangun hubungan yang sehat","Tips for a healthy relationship","维持健康关系的建议","نصائح لعلاقة صحية","Советы для здоровых отношений","Tipps für eine gesunde Beziehung"],
["Cara meminta maaf yang tulus","How to apologize sincerely","如何真诚地道歉","كيف أعتذر بصدق","Как искренне извиниться","Wie entschuldige ich mich aufrichtig"],
["Jelaskan lubang hitam dengan sederhana","Explain black holes simply","简单解释黑洞","اشرح الثقوب السوداء ببساطة","Объясни чёрные дыры просто","Erkläre Schwarze Löcher einfach"],
["Kenapa langit berwarna biru?","Why is the sky blue?","天空为什么是蓝色的？","لماذا السماء زرقاء؟","Почему небо голубое?","Warum ist der Himmel blau?"],
["Percobaan sains seru yang mudah di rumah","Fun, easy science experiments at home","在家就能做的有趣科学实验","تجارب علمية ممتعة وسهلة في المنزل","Простые научные опыты дома","Einfache Wissenschaftsexperimente für zuhause"],
["Bagaimana vaksin bekerja?","How do vaccines work?","疫苗是如何起作用的？","كيف تعمل اللقاحات؟","Как работают вакцины?","Wie funktionieren Impfstoffe?"],
["Jelaskan perubahan iklim secara singkat","Briefly explain climate change","简要解释气候变化","اشرح تغيّر المناخ باختصار","Кратко объясни изменение климата","Erkläre kurz den Klimawandel"],
["Apa itu kecerdasan buatan sebenarnya?","What is artificial intelligence, really?","人工智能到底是什么？","ما هو الذكاء الاصطناعي حقًا؟","Что такое искусственный интеллект на самом деле?","Was ist künstliche Intelligenz eigentlich?"],
["Mengapa terjadi gempa bumi?","Why do earthquakes happen?","为什么会发生地震？","لماذا تحدث الزلازل؟","Почему происходят землетрясения?","Warum gibt es Erdbeben?"],
["Jelaskan tabel periodik unsur","Explain the periodic table","解释元素周期表","اشرح الجدول الدوري","Объясни периодическую таблицу","Erkläre das Periodensystem"],
["Cara memelihara kucing untuk pemula","Cat care for beginners","新手养猫指南","العناية بالقطط للمبتدئين","Уход за кошкой для новичков","Katzenpflege für Anfänger"],
["Tips melatih anjing agar patuh","Tips for training an obedient dog","训练听话狗狗的技巧","نصائح لتدريب كلب مطيع","Советы по дрессировке послушной собаки","Tipps für einen gehorsamen Hund"],
["Cara menanam sayur di lahan sempit","How to grow vegetables in a small space","如何在小空间种菜","كيف أزرع الخضروات في مساحة صغيرة","Как выращивать овощи на маленьком участке","Wie baue ich Gemüse auf kleinem Raum an"],
["Cara memilah sampah dan daur ulang","How to sort waste and recycle","如何垃圾分类和回收","كيف أفرز النفايات وأعيد تدويرها","Как сортировать мусор и перерабатывать","Wie trenne und recycle ich Müll"],
["Cara menghemat listrik di rumah","How to save electricity at home","如何在家节约用电","كيف أوفّر الكهرباء في المنزل","Как экономить электричество дома","Wie spare ich Strom zuhause"],
["Cara membuat kompos dari sisa dapur","How to make compost from kitchen scraps","如何用厨余制作堆肥","كيف أصنع سمادًا من بقايا المطبخ","Как сделать компост из остатков еды","Wie mache ich Kompost aus Küchenabfällen"],
["Cara memilih laptop yang sesuai kebutuhan","How to choose the right laptop","如何挑选合适的笔记本电脑","كيف أختار الحاسوب المحمول المناسب","Как выбрать подходящий ноутбук","Wie wähle ich den passenden Laptop"],
["Cara mempercepat laptop yang lemot","How to speed up a slow laptop","如何让卡顿的笔记本变快","كيف أسرّع حاسوبًا محمولًا بطيئًا","Как ускорить медленный ноутбук","Wie mache ich einen langsamen Laptop schneller"],
["Cara menghemat kuota internet","How to save mobile data","如何节省流量","كيف أوفّر باقة الإنترنت","Как экономить мобильный трафик","Wie spare ich mobiles Datenvolumen"],
["Cara membackup foto dan data penting","How to back up photos and important data","如何备份照片和重要数据","كيف أنسخ الصور والبيانات المهمة احتياطيًا","Как сделать резервную копию фото и данных","Wie sichere ich Fotos und wichtige Daten"],
["Aplikasi produktivitas terbaik untuk pelajar","Best productivity apps for students","适合学生的高效工具","أفضل تطبيقات الإنتاجية للطلاب","Лучшие приложения для продуктивности студентов","Die besten Produktivitäts-Apps für Studierende"],
["Cara mengenali pesan penipuan online","How to spot online scam messages","如何识别网络诈骗信息","كيف أتعرف على رسائل الاحتيال عبر الإنترنت","Как распознать мошеннические сообщения","Wie erkenne ich Betrugsnachrichten im Netz"],
["Persiapan ujian agar nilai bagus","How to prepare for exams and score well","如何备考取得好成绩","كيف أستعد للامتحانات لأحصل على درجات جيدة","Как подготовиться к экзаменам на отлично","Wie bereite ich mich auf Prüfungen vor"],
["Ide judul skripsi yang menarik","Interesting thesis topic ideas","有趣的毕业论文选题","أفكار لعناوين رسائل تخرج مثيرة","Интересные идеи тем для дипломной","Interessante Themenideen für die Abschlussarbeit"],
["Cara menulis karya ilmiah yang baik","How to write a good academic paper","如何写好学术论文","كيف أكتب بحثًا أكاديميًا جيدًا","Как написать хорошую научную работу","Wie schreibe ich eine gute wissenschaftliche Arbeit"],
["Beasiswa luar negeri dan cara daftarnya","Overseas scholarships and how to apply","出国奖学金及申请方式","منح دراسية في الخارج وطريقة التقديم","Зарубежные стипендии и как подать заявку","Auslandsstipendien und wie man sich bewirbt"],
["Pilihan karier untuk jurusan saya","Career options for my major","我所学专业的职业选择","خيارات وظيفية لتخصصي","Карьерные варианты для моей специальности","Karrieremöglichkeiten für mein Studienfach"],
["Cara fokus belajar tanpa terganggu HP","How to study without phone distractions","如何不被手机干扰地专心学习","كيف أركّز في الدراسة دون إلهاء الهاتف","Как учиться, не отвлекаясь на телефон","Wie lerne ich konzentriert ohne Handyablenkung"],
["Cara belajar gitar untuk pemula","How to learn guitar as a beginner","吉他入门学习方法","كيف أتعلم العزف على الجيتار للمبتدئين","Как научиться играть на гитаре с нуля","Wie lerne ich als Anfänger Gitarre"],
["Buat lirik lagu tentang persahabatan","Write song lyrics about friendship","写一首关于友情的歌词","اكتب كلمات أغنية عن الصداقة","Напиши текст песни о дружбе","Schreibe einen Songtext über Freundschaft"],
["Playlist lagu santai untuk belajar","A chill study playlist","适合学习的轻松歌单","قائمة أغانٍ هادئة للدراسة","Спокойный плейлист для учёбы","Eine entspannte Lern-Playlist"],
["Program lari untuk pemula 5K","A beginner 5K running plan","新手 5 公里跑步计划","خطة جري 5 كم للمبتدئين","План бега на 5 км для новичков","Ein 5-km-Laufplan für Anfänger"],
["Latihan untuk membentuk otot perut","Exercises for building core strength","锻炼腹肌的训练","تمارين لتقوية عضلات البطن","Упражнения для укрепления пресса","Übungen für einen starken Bauch"],
["Tips berenang untuk pemula","Swimming tips for beginners","新手游泳技巧","نصائح السباحة للمبتدئين","Советы по плаванию для новичков","Schwimmtipps für Anfänger"],
["Letakkan file di sini...","Drop your files here...","将文件拖放到此处...","أفلت ملفاتك هنا...","Перетащите файлы сюда...","Zieh deine Dateien hierher..."],
["Hapus semua obrolan?","Delete all chats?","删除所有对话？","حذف كل المحادثات؟","Удалить все чаты?","Alle Chats löschen?"],
["Tindakan ini tidak bisa dibatalkan. Semua obrolanmu di perangkat ini akan dihapus permanen.","This action cannot be undone. This will permanently delete all your chats from this device.","此操作无法撤销。这将永久删除此设备上的所有对话。","لا يمكن التراجع عن هذا الإجراء. سيتم حذف جميع محادثاتك من هذا الجهاز نهائيًا.","Это действие нельзя отменить. Все ваши чаты на этом устройстве будут удалены навсегда.","Diese Aktion kann nicht rückgängig gemacht werden. Alle deine Chats auf diesem Gerät werden dauerhaft gelöscht."],
["Batal","Cancel","取消","إلغاء","Отмена","Abbrechen"],
["Hapus Semua","Delete All","全部删除","حذف الكل","Удалить все","Alle löschen"],
["Hari ini","Today","今天","اليوم","Сегодня","Heute"],
["Kemarin","Yesterday","昨天","أمس","Вчера","Gestern"],
["7 hari terakhir","Previous 7 days","过去 7 天","آخر 7 أيام","Последние 7 дней","Letzte 7 Tage"],
["Lebih lama","Older","更早","أقدم","Ранее","Älter"],
["Disematkan","Pinned","已置顶","المثبتة","Закреплённые","Angeheftet"],
["Belum ada obrolan","No chats yet","暂无对话","لا توجد محادثات بعد","Чатов пока нет","Noch keine Chats"],
["Tidak ditemukan","Not found","未找到","لم يتم العثور","Не найдено","Nicht gefunden"],
["Buka sidebar","Open sidebar","打开侧边栏","افتح الشريط الجانبي","Открыть боковую панель","Seitenleiste öffnen"],
["Cari obrolan","Search chats","搜索对话","ابحث في المحادثات","Поиск по чатам","Chats durchsuchen"],
["Cari chat","Search chats","搜索对话","ابحث في المحادثات","Поиск по чатам","Chats durchsuchen"],
["Gelap","Dark","深色","داكن","Тёмная","Dunkel"],
["Terang","Light","浅色","فاتح","Светлая","Hell"],
["Sistem","System","系统","النظام","Система","System"],
["Siapa nama Anda?","What's your name?","你叫什么名字？","ما اسمك؟","Как вас зовут?","Wie heißen Sie?"],
["Bekki akan menggunakan nama ini untuk memanggil Anda","Bekki will use this name to address you","Bekki 将使用这个名字来称呼你","سيستخدم Bekki هذا الاسم لمناداتك","Bekki будет использовать это имя, чтобы обращаться к вам","Bekki verwendet diesen Namen, um Sie anzusprechen"],
["Lanjutkan","Continue","继续","متابعة","Продолжить","Weiter"],
["Email terverifikasi sebagai","Email verified as","邮箱已验证为","تم التحقق من البريد الإلكتروني باسم","Email подтверждён как","E-Mail bestätigt als"],
["Gunakan email lain","Use a different email","使用其他邮箱","استخدم بريدًا إلكترونيًا آخر","Использовать другой email","Andere E-Mail verwenden"],
["Tahu Bekki dari mana?","How did you hear about Bekki?","你是从哪里知道 Bekki 的？","كيف سمعت عن Bekki؟","Как вы узнали о Bekki?","Wie haben Sie von Bekki erfahren?"],
["Pilih satu, ini membantu kami berkembang","Pick one, it helps us grow","选一个，这能帮助我们成长","اختر واحدًا، فهذا يساعدنا على النمو","Выберите один вариант, это помогает нам расти","Wählen Sie eine Option, das hilft uns zu wachsen"],
["Lewati","Skip","跳过","تخطي","Пропустить","Überspringen"],
["Teman atau keluarga","Friends or family","朋友或家人","الأصدقاء أو العائلة","Друзья или семья","Freunde oder Familie"],
["Google / pencarian","Google / search","Google / 搜索","Google / بحث","Google / поиск","Google / Suche"],
["Berita atau artikel","News or articles","新闻或文章","أخبار أو مقالات","Новости или статьи","Nachrichten oder Artikel"],
["Lainnya","Other","其他","أخرى","Другое","Sonstiges"],
["Mau dipakai untuk apa?","What will you use it for?","你打算用它做什么？","فيمَ ستستخدمه؟","Для чего вы будете это использовать?","Wofür möchten Sie es nutzen?"],
["Boleh pilih lebih dari satu","You can pick more than one","可以多选","يمكنك اختيار أكثر من واحد","Можно выбрать несколько","Mehrfachauswahl möglich"],
["Belajar dan sekolah","Learning and school","学习和上学","التعلّم والدراسة","Учёба и школа","Lernen und Schule"],
["Coding","Coding","编程","البرمجة","Программирование","Programmieren"],
["Menulis","Writing","写作","الكتابة","Письмо","Schreiben"],
["Pekerjaan","Work","工作","العمل","Работа","Arbeit"],
["Riset","Research","研究","البحث","Исследования","Recherche"],
["Bisnis","Business","商业","الأعمال","Бизнес","Business"],
["Ngobrol santai","Casual chat","轻松聊天","دردشة عادية","Неформальное общение","Lockeres Plaudern"],
["Ide kreatif","Creative ideas","创意灵感","أفكار إبداعية","Творческие идеи","Kreative Ideen"],
["Mau mulai hari dengan apa?", "What shall we start the day with?", "今天从什么开始呢？", "بماذا نبدأ يومنا؟", "С чего начнём день?", "Womit starten wir in den Tag?"], ["Siap bantu rencanakan harimu.", "Ready to help plan your day.", "我来帮你规划今天。", "جاهز لمساعدتك في تخطيط يومك.", "Готов помочь спланировать день.", "Ich helfe dir gern bei der Tagesplanung."], ["Apa yang ingin dikerjakan pagi ini?", "What would you like to work on this morning?", "今早想做点什么？", "ماذا تريد أن تنجز هذا الصباح؟", "Над чем поработаем этим утром?", "Woran möchtest du heute Morgen arbeiten?"], ["Semangat pagi! Mau tanya apa?", "Good vibes this morning! What's on your mind?", "早上好！想问点什么？", "صباح النشاط! ماذا تريد أن تسأل؟", "Бодрого утра! Что хотите спросить?", "Guten Morgen! Was möchtest du fragen?"], ["Lagi butuh bantuan apa siang ini?", "What do you need help with today?", "今天中午需要什么帮助？", "بماذا تحتاج المساعدة هذا النهار؟", "Чем помочь в этот день?", "Wobei kann ich dir heute Mittag helfen?"], ["Mau lanjut kerja atau cari ide?", "Keep working or look for ideas?", "继续工作还是找点灵感？", "هل نواصل العمل أم نبحث عن أفكار؟", "Продолжим работу или поищем идеи?", "Weiterarbeiten oder Ideen suchen?"], ["Istirahat sebentar? Tanya apa saja.", "Taking a break? Ask me anything.", "休息一下？随便问我吧。", "استراحة قصيرة؟ اسألني أي شيء.", "Небольшой перерыв? Спрашивайте что угодно.", "Kurze Pause? Frag mich alles."], ["Bagaimana harimu sejauh ini?", "How has your day been so far?", "今天过得怎么样？", "كيف كان يومك حتى الآن؟", "Как проходит ваш день?", "Wie war dein Tag bisher?"], ["Mau bahas apa sore ini?", "What shall we talk about this afternoon?", "今天下午聊点什么？", "عمّ نتحدث هذا المساء؟", "О чём поговорим сегодня днём?", "Worüber sprechen wir heute Nachmittag?"], ["Sisa hari ini mau diisi apa?", "How would you like to spend the rest of the day?", "今天剩下的时间想做什么？", "كيف تريد قضاء ما تبقى من اليوم؟", "Чем займёмся до конца дня?", "Was machen wir mit dem Rest des Tages?"], ["Belum tidur? Mau ngobrol apa?", "Still up? What shall we chat about?", "还没睡？聊点什么？", "لم تنم بعد؟ عمّ نتحدث؟", "Ещё не спите? О чём поболтаем?", "Noch wach? Worüber wollen wir reden?"], ["Masih ada yang mengganjal malam ini?", "Anything still on your mind tonight?", "今晚还有什么心事吗？", "هل ما زال هناك ما يشغلك الليلة؟", "Что-то ещё тревожит этим вечером?", "Beschäftigt dich heute Abend noch etwas?"], ["Mau bahas apa sebelum istirahat?", "What shall we cover before you rest?", "睡前想聊点什么？", "ماذا نناقش قبل أن ترتاح؟", "Что обсудим перед сном?", "Was besprechen wir vor dem Schlafen?"], ["Malam ini mau belajar apa?", "What would you like to learn tonight?", "今晚想学点什么？", "ماذا تريد أن تتعلم الليلة؟", "Чему хотите научиться этим вечером?", "Was möchtest du heute Abend lernen?"], ["Terima kasih atas masukannya!", "Thanks for the feedback!", "感谢您的反馈！", "شكرًا على ملاحظاتك!", "Спасибо за отзыв!", "Danke für das Feedback!"], ["Pilih satu atau lebih", "Choose one or more", "可选择一项或多项", "اختر واحدًا أو أكثر", "Выберите один или несколько вариантов", "Wähle eine oder mehrere Optionen"], ["Mengedit foto...", "Editing photo...", "正在编辑照片...", "جارٍ تعديل الصورة...", "Редактирую фото...", "Foto wird bearbeitet..."], ["Ini hasil editnya.", "Here is your edited photo.", "这是编辑后的照片。", "هذه صورتك بعد التعديل.", "Вот отредактированное фото.", "Hier ist dein bearbeitetes Foto."], ["Unduh foto", "Download photo", "下载照片", "تنزيل الصورة", "Скачать фото", "Foto herunterladen"], ["Hasil edit foto", "Edited photo", "编辑后的照片", "الصورة بعد التعديل", "Отредактированное фото", "Bearbeitetes Foto"], ["Plugin", "Plugins", "插件", "الإضافات", "Плагины", "Plugins"], ["Tambahkan kemampuan baru untuk Bekki.", "Add new abilities to Bekki.", "为 Bekki 添加新功能。", "أضف قدرات جديدة إلى Bekki.", "Добавьте Bekki новые возможности.", "Gib Bekki neue Fähigkeiten."], ["Aktif", "Active", "已启用", "مفعّل", "Включён", "Aktiv"], ["Segera hadir", "Coming soon", "即将推出", "قريبًا", "Скоро", "Demnächst"], ["Edit Foto", "Photo Edit", "照片编辑", "تعديل الصور", "Редактор фото", "Foto bearbeiten"], ["Hapus objek, ganti latar, dan perbaiki foto lewat perintah.", "Remove objects, change backgrounds, and fix photos with a prompt.", "通过指令移除物体、更换背景并修复照片。", "أزل العناصر وغيّر الخلفية وحسّن الصور بأمر نصي.", "Удаляйте объекты, меняйте фон и исправляйте фото по команде.", "Entferne Objekte, ändere Hintergründe und verbessere Fotos per Befehl."], ["Pencarian Web", "Web Search", "网页搜索", "البحث على الويب", "Поиск в интернете", "Websuche"], ["Cari info terbaru dari internet lengkap dengan sumbernya.", "Find the latest info online, with sources.", "在网上查找最新信息并附上来源。", "ابحث عن أحدث المعلومات على الإنترنت مع المصادر.", "Находите свежую информацию в интернете с источниками.", "Finde aktuelle Infos im Netz, mit Quellen."], ["Pembuat Gambar", "Image Maker", "图像生成", "منشئ الصور", "Генератор изображений", "Bildgenerator"], ["Buat gambar baru dari deskripsi singkat.", "Create new images from a short description.", "根据简短描述生成新图像。", "أنشئ صورًا جديدة من وصف قصير.", "Создавайте новые изображения по короткому описанию.", "Erstelle neue Bilder aus einer kurzen Beschreibung."], ["Analisis File", "File Analysis", "文件分析", "تحليل الملفات", "Анализ файлов", "Dateianalyse"], ["Baca PDF, dokumen, dan tabel lalu ringkas isinya.", "Read PDFs, documents, and tables, then summarize them.", "阅读 PDF、文档和表格并总结内容。", "اقرأ ملفات PDF والمستندات والجداول ولخّص محتواها.", "Читайте PDF, документы и таблицы и получайте краткое содержание.", "Lies PDFs, Dokumente und Tabellen und fasse sie zusammen."], ["Kalender", "Calendar", "日历", "التقويم", "Календарь", "Kalender"], ["Atur jadwal dan pengingat langsung dari chat.", "Manage schedules and reminders right from chat.", "直接在聊天中管理日程和提醒。", "أدر الجداول والتذكيرات مباشرة من الدردشة.", "Управляйте расписанием и напоминаниями прямо из чата.", "Verwalte Termine und Erinnerungen direkt im Chat."], ["Penerjemah", "Translator", "翻译", "المترجم", "Переводчик", "Übersetzer"], ["Terjemahkan teks dan dokumen panjang dengan cepat.", "Quickly translate text and long documents.", "快速翻译文本和长文档。", "ترجم النصوص والمستندات الطويلة بسرعة.", "Быстро переводите тексты и длинные документы.", "Übersetze Texte und lange Dokumente schnell."], ["Hubungkan Bekki dengan layanan AI dan aplikasi lain.", "Connect Bekki with AI services and other apps.", "将 Bekki 与 AI 服务和其他应用连接。", "اربط Bekki بخدمات الذكاء الاصطناعي والتطبيقات الأخرى.", "Подключите Bekki к ИИ-сервисам и другим приложениям.", "Verbinde Bekki mit KI-Diensten und anderen Apps."], ["Cari plugin", "Search plugins", "搜索插件", "ابحث عن إضافة", "Поиск плагинов", "Plugins suchen"], ["Model AI", "AI models", "AI 模型", "نماذج الذكاء الاصطناعي", "Модели ИИ", "KI-Modelle"], ["Aplikasi", "Apps", "应用", "التطبيقات", "Приложения", "Apps"], ["Plugin tidak ditemukan", "No plugins found", "未找到插件", "لم يتم العثور على إضافات", "Плагины не найдены", "Keine Plugins gefunden"], ["Terhubung", "Connected", "已连接", "متصل", "Подключено", "Verbunden"], ["Hubungkan", "Connect", "连接", "اتصال", "Подключить", "Verbinden"], ["Pakai model OpenAI untuk edit foto dan jawaban tambahan.", "Use OpenAI models for photo editing and extra answers.", "使用 OpenAI 模型进行照片编辑和补充回答。", "استخدم نماذج OpenAI لتعديل الصور وإجابات إضافية.", "Используйте модели OpenAI для редактирования фото и дополнительных ответов.", "Nutze OpenAI-Modelle für Fotobearbeitung und zusätzliche Antworten."], ["Hubungkan Gemini untuk jawaban dan analisis gambar.", "Connect Gemini for answers and image analysis.", "连接 Gemini 获取回答和图像分析。", "اربط Gemini للإجابات وتحليل الصور.", "Подключите Gemini для ответов и анализа изображений.", "Verbinde Gemini für Antworten und Bildanalyse."], ["Hubungkan Claude untuk menulis dan menganalisis.", "Connect Claude for writing and analysis.", "连接 Claude 进行写作和分析。", "اربط Claude للكتابة والتحليل.", "Подключите Claude для письма и анализа.", "Verbinde Claude zum Schreiben und Analysieren."], ["Model hemat untuk coding dan penalaran.", "An affordable model for coding and reasoning.", "适合编程和推理的高性价比模型。", "نموذج اقتصادي للبرمجة والاستدلال.", "Недорогая модель для программирования и рассуждений.", "Ein günstiges Modell für Coding und Reasoning."], ["Model dengan info terkini dari X.", "A model with up-to-date info from X.", "可获取 X 上最新信息的模型。", "نموذج بمعلومات حديثة من X.", "Модель со свежей информацией из X.", "Ein Modell mit aktuellen Infos von X."], ["Baca dan simpan file dari Drive.", "Read and save files from Drive.", "从云端硬盘读取和保存文件。", "اقرأ الملفات واحفظها من Drive.", "Читайте и сохраняйте файлы на Диске.", "Dateien aus Drive lesen und speichern."], ["Telusuri repositori dan kode.", "Browse repositories and code.", "浏览代码仓库和代码。", "تصفّح المستودعات والأكواد.", "Просматривайте репозитории и код.", "Repositories und Code durchsuchen."], ["Cari dan catat halaman Notion.", "Search and write Notion pages.", "搜索和编写 Notion 页面。", "ابحث في صفحات Notion واكتب فيها.", "Ищите и записывайте страницы Notion.", "Notion-Seiten suchen und schreiben."], ["Buat proyek", "Create project", "创建项目", "إنشاء مشروع", "Создать проект", "Projekt erstellen"], ["Nama proyek", "Project name", "项目名称", "اسم المشروع", "Название проекта", "Projektname"], ["Buat", "Create", "创建", "إنشاء", "Создать", "Erstellen"], ["Pilih ikon", "Choose icon", "选择图标", "اختر أيقونة", "Выбрать значок", "Symbol wählen"], ["Kelompokkan obrolan dan catatan dalam satu tempat.", "Group chats and notes in one place.", "把对话和笔记集中在一处。", "اجمع الدردشات والملاحظات في مكان واحد.", "Собирайте чаты и заметки в одном месте.", "Bündle Chats und Notizen an einem Ort."], ["Hapus proyek", "Delete project", "删除项目", "حذف المشروع", "Удалить проект", "Projekt löschen"], ["Hubungkan ChatGPT", "Connect ChatGPT", "连接 ChatGPT", "ربط ChatGPT", "Подключить ChatGPT", "ChatGPT verbinden"],["Tempel kunci API OpenAI-mu. Kunci disimpan terenkripsi di server dan hanya dipakai untuk permintaanmu. Biaya ditagih OpenAI ke akunmu sendiri.", "Paste your OpenAI API key. It is stored encrypted on the server and only used for your own requests. OpenAI bills your own account.", "粘贴你的 OpenAI API 密钥。密钥在服务器上加密存储，仅用于你自己的请求。费用由 OpenAI 向你的账户收取。", "الصق مفتاح OpenAI API الخاص بك. يُخزَّن مشفرًا على الخادم ويُستخدم لطلباتك فقط. تُحاسَب حسابك لدى OpenAI.", "Вставьте свой ключ OpenAI API. Он хранится на сервере в зашифрованном виде и используется только для ваших запросов. Оплата списывается с вашего аккаунта OpenAI.", "Füge deinen OpenAI-API-Schlüssel ein. Er wird verschlüsselt auf dem Server gespeichert und nur für deine Anfragen genutzt. OpenAI berechnet dein eigenes Konto."],["Buat kunci API", "Create an API key", "创建 API 密钥", "إنشاء مفتاح API", "Создать ключ API", "API-Schlüssel erstellen"],["Hubungkan", "Connect", "连接", "ربط", "Подключить", "Verbinden"],["Putuskan", "Disconnect", "断开连接", "قطع الاتصال", "Отключить", "Trennen"],["Pakai kunci API OpenAI-mu untuk edit foto dan fitur lainnya.", "Use your OpenAI API key for photo editing and more.", "使用你的 OpenAI API 密钥进行照片编辑等功能。", "استخدم مفتاح OpenAI API الخاص بك لتحرير الصور وغيرها.", "Используйте свой ключ OpenAI API для редактирования фото и других функций.", "Nutze deinen OpenAI-API-Schlüssel für Fotobearbeitung und mehr."],["Terhubung", "Connected", "已连接", "متصل", "Подключено", "Verbunden"],["ChatGPT terhubung", "ChatGPT connected", "ChatGPT 已连接", "تم ربط ChatGPT", "ChatGPT подключен", "ChatGPT verbunden"],["ChatGPT diputuskan", "ChatGPT disconnected", "ChatGPT 已断开", "تم قطع ربط ChatGPT", "ChatGPT отключен", "ChatGPT getrennt"],["Kunci terpasang", "Key installed", "密钥已安装", "المفتاح مثبت", "Ключ установлен", "Schlüssel installiert"],["Tempel kunci API-mu. Kunci disimpan terenkripsi di server dan hanya dipakai untuk permintaanmu. Biaya ditagih penyedia layanan ke akunmu sendiri.", "Paste your API key. It is stored encrypted on the server and only used for your own requests. The provider bills your own account.", "粘贴你的 API 密钥。密钥在服务器上加密存储，仅用于你自己的请求。费用由服务提供商向你的账户收取。", "الصق مفتاح API الخاص بك. يُخزَّن مشفرًا على الخادم ويُستخدم لطلباتك فقط. يحاسب المزود حسابك الخاص.", "Вставьте свой ключ API. Он хранится на сервере в зашифрованном виде и используется только для ваших запросов. Оплата списывается с вашего аккаунта у провайдера.", "Füge deinen API-Schlüssel ein. Er wird verschlüsselt auf dem Server gespeichert und nur für deine Anfragen genutzt. Der Anbieter berechnet dein eigenes Konto."],["Hubungkan Gemini", "Connect Gemini", "连接 Gemini", "ربط Gemini", "Подключить Gemini", "Gemini verbinden"],["Gemini terhubung", "Gemini connected", "Gemini 已连接", "تم ربط Gemini", "Gemini подключен", "Gemini verbunden"],["Gemini diputuskan", "Gemini disconnected", "Gemini 已断开", "تم قطع ربط Gemini", "Gemini отключен", "Gemini getrennt"],["Pakai di chat", "Use in chat", "在聊天中使用", "استخدمه في الدردشة", "Использовать в чате", "Im Chat nutzen"],["Dipakai di chat", "Used in chat", "聊天中使用中", "مستخدم في الدردشة", "Используется в чате", "Im Chat aktiv"],["Chat memakai ChatGPT", "Chat now uses ChatGPT", "聊天现在使用 ChatGPT", "الدردشة تستخدم ChatGPT الآن", "Чат теперь использует ChatGPT", "Chat nutzt jetzt ChatGPT"],["Chat memakai Gemini", "Chat now uses Gemini", "聊天现在使用 Gemini", "الدردشة تستخدم Gemini الآن", "Чат теперь использует Gemini", "Chat nutzt jetzt Gemini"],["Chat kembali ke Bekki", "Chat is back to Bekki", "聊天已恢复为 Bekki", "عادت الدردشة إلى Bekki", "Чат снова использует Bekki", "Chat nutzt wieder Bekki"],["Hubungkan Claude", "Connect Claude", "连接 Claude", "ربط Claude", "Подключить Claude", "Claude verbinden"],["Claude terhubung", "Claude connected", "Claude 已连接", "تم ربط Claude", "Claude подключен", "Claude verbunden"],["Claude diputuskan", "Claude disconnected", "Claude 已断开", "تم قطع ربط Claude", "Claude отключен", "Claude getrennt"],["Chat memakai Claude", "Chat now uses Claude", "聊天现在使用 Claude", "الدردشة تستخدم Claude الآن", "Чат теперь использует Claude", "Chat nutzt jetzt Claude"],["Hubungkan DeepSeek", "Connect DeepSeek", "连接 DeepSeek", "ربط DeepSeek", "Подключить DeepSeek", "DeepSeek verbinden"],["DeepSeek terhubung", "DeepSeek connected", "DeepSeek 已连接", "تم ربط DeepSeek", "DeepSeek подключен", "DeepSeek verbunden"],["DeepSeek diputuskan", "DeepSeek disconnected", "DeepSeek 已断开", "تم قطع ربط DeepSeek", "DeepSeek отключен", "DeepSeek getrennt"],["Chat memakai DeepSeek", "Chat now uses DeepSeek", "聊天现在使用 DeepSeek", "الدردشة تستخدم DeepSeek الآن", "Чат теперь использует DeepSeek", "Chat nutzt jetzt DeepSeek"],["Hubungkan Grok", "Connect Grok", "连接 Grok", "ربط Grok", "Подключить Grok", "Grok verbinden"],["Grok terhubung", "Grok connected", "Grok 已连接", "تم ربط Grok", "Grok подключен", "Grok verbunden"],["Grok diputuskan", "Grok disconnected", "Grok 已断开", "تم قطع ربط Grok", "Grok отключен", "Grok getrennt"],["Chat memakai Grok", "Chat now uses Grok", "聊天现在使用 Grok", "الدردشة تستخدم Grok الآن", "Чат теперь использует Grok", "Chat nutzt jetzt Grok"],["Tentang", "About", "关于", "حول", "О сервисе", "Über"],["Yang bisa dilakukan", "What it can do", "可以做什么", "ما يمكنه فعله", "Что можно делать", "Was möglich ist"],["Yang akan bisa dilakukan", "What it will be able to do", "即将支持的功能", "ما سيتمكن من فعله", "Что станет возможно", "Was künftig möglich ist"],["Cara memasang", "How to set up", "设置方法", "طريقة الإعداد", "Как подключить", "Einrichtung"],["Belum terhubung", "Not connected", "未连接", "غير متصل", "Не подключено", "Nicht verbunden"],["Fitur ini sedang disiapkan.", "This feature is being prepared.", "此功能正在准备中。", "هذه الميزة قيد الإعداد.", "Эта функция в разработке.", "Diese Funktion wird vorbereitet."],["Buat kunci API di situs penyedia.", "Create an API key on the provider's site.", "在服务提供商网站上创建 API 密钥。", "أنشئ مفتاح API من موقع المزود.", "Создайте ключ API на сайте провайдера.", "Erstelle einen API-Schlüssel auf der Website des Anbieters."],["Salin kuncinya, lalu tempel di kolom di bawah.", "Copy the key, then paste it in the field below.", "复制密钥，然后粘贴到下方输入框。", "انسخ المفتاح ثم الصقه في الحقل أدناه.", "Скопируйте ключ и вставьте его в поле ниже.", "Kopiere den Schlüssel und füge ihn unten ein."],["Tekan Hubungkan. Bekki mengetes kuncinya otomatis.", "Press Connect. Bekki tests the key automatically.", "点击连接，Bekki 会自动测试密钥。", "اضغط ربط. يختبر Bekki المفتاح تلقائيًا.", "Нажмите «Подключить». Bekki проверит ключ автоматически.", "Tippe auf Verbinden. Bekki testet den Schlüssel automatisch."],["Menjawab chat memakai", "Answers chats using", "使用以下模型回答聊天", "يجيب على الدردشات باستخدام", "Отвечает в чате с помощью", "Beantwortet Chats mit"],["Membaca dan menjelaskan foto yang kamu lampirkan", "Reads and explains photos you attach", "读取并解释你附加的照片", "يقرأ ويشرح الصور التي ترفقها", "Читает и объясняет прикреплённые фото", "Liest und erklärt Fotos, die du anhängst"],["Mengedit foto (hapus objek, ganti latar, dan lainnya)", "Edits photos (remove objects, change backgrounds, and more)", "编辑照片（移除物体、更换背景等）", "تحرير الصور (إزالة الأشياء، تغيير الخلفية، والمزيد)", "Редактирует фото (удаление объектов, замена фона и др.)", "Bearbeitet Fotos (Objekte entfernen, Hintergrund ändern und mehr)"],["Membantu coding dan penalaran", "Helps with coding and reasoning", "协助编程与推理", "يساعد في البرمجة والاستدلال", "Помогает с кодом и рассуждениями", "Hilft bei Programmierung und logischem Denken"],["Kunci disimpan terenkripsi di server", "Key is stored encrypted on the server", "密钥在服务器上加密存储", "يُخزَّن المفتاح مشفرًا على الخادم", "Ключ хранится на сервере в зашифрованном виде", "Schlüssel wird verschlüsselt auf dem Server gespeichert"],["Biaya ditagih penyedia ke akunmu sendiri", "The provider bills your own account", "费用由服务提供商向你的账户收取", "يحاسب المزود حسابك الخاص", "Провайдер списывает оплату с вашего аккаунта", "Der Anbieter berechnet dein eigenes Konto"],["Membaca isi file dari Drive", "Read file contents from Drive", "读取云端硬盘中的文件内容", "قراءة محتوى الملفات من Drive", "Читать содержимое файлов из Drive", "Dateiinhalte aus Drive lesen"],["Menyimpan hasil chat ke Drive", "Save chat results to Drive", "将聊天结果保存到云端硬盘", "حفظ نتائج الدردشة في Drive", "Сохранять результаты чата в Drive", "Chat-Ergebnisse in Drive speichern"],["Menelusuri repositori", "Browse repositories", "浏览代码仓库", "تصفح المستودعات", "Просматривать репозитории", "Repositories durchsuchen"],["Membaca kode dan menjelaskannya", "Read code and explain it", "阅读并解释代码", "قراءة الكود وشرحه", "Читать код и объяснять его", "Code lesen und erklären"],["Mencari halaman Notion", "Search Notion pages", "搜索 Notion 页面", "البحث في صفحات Notion", "Искать страницы Notion", "Notion-Seiten durchsuchen"],["Mencatat hasil chat ke halaman", "Write chat results to a page", "将聊天结果记录到页面", "تدوين نتائج الدردشة في صفحة", "Записывать результаты чата на страницу", "Chat-Ergebnisse auf einer Seite festhalten"],["Melihat jadwalmu", "View your schedule", "查看你的日程", "عرض جدولك", "Просматривать ваше расписание", "Deinen Terminplan ansehen"],["Membuat acara dan pengingat dari chat", "Create events and reminders from chat", "从聊天创建日程和提醒", "إنشاء أحداث وتذكيرات من الدردشة", "Создавать события и напоминания из чата", "Termine und Erinnerungen aus dem Chat erstellen"],["ChatGPT adalah model AI dari OpenAI. Dengan kunci API milikmu, Bekki bisa memakainya untuk menjawab chat dan mengedit foto.", "ChatGPT is an AI model from OpenAI. With your own API key, Bekki can use it to answer chats and edit photos.", "ChatGPT 是 OpenAI 的 AI 模型。使用你自己的 API 密钥，Bekki 可以用它回答聊天并编辑照片。", "ChatGPT نموذج ذكاء اصطناعي من OpenAI. بمفتاح API الخاص بك يمكن لـ Bekki استخدامه للرد على الدردشات وتحرير الصور.", "ChatGPT — модель ИИ от OpenAI. С вашим ключом API Bekki сможет использовать её для ответов в чате и редактирования фото.", "ChatGPT ist ein KI-Modell von OpenAI. Mit deinem eigenen API-Schlüssel kann Bekki es nutzen, um Chats zu beantworten und Fotos zu bearbeiten."],["Gemini adalah model AI dari Google untuk percakapan dan membaca gambar. Kunci API bisa dibuat di Google AI Studio.", "Gemini is an AI model from Google for conversation and reading images. You can create an API key in Google AI Studio.", "Gemini 是 Google 的 AI 模型，擅长对话和读取图片。可在 Google AI Studio 创建 API 密钥。", "Gemini نموذج ذكاء اصطناعي من Google للمحادثة وقراءة الصور. يمكنك إنشاء مفتاح API في Google AI Studio.", "Gemini — модель ИИ от Google для общения и анализа изображений. Ключ API можно создать в Google AI Studio.", "Gemini ist ein KI-Modell von Google für Gespräche und das Lesen von Bildern. Einen API-Schlüssel erstellst du in Google AI Studio."],["Claude adalah model AI dari Anthropic yang kuat untuk menulis, menganalisis, dan membaca gambar.", "Claude is an AI model from Anthropic that is strong at writing, analysis, and reading images.", "Claude 是 Anthropic 的 AI 模型，擅长写作、分析和读取图片。", "Claude نموذج ذكاء اصطناعي من Anthropic قوي في الكتابة والتحليل وقراءة الصور.", "Claude — модель ИИ от Anthropic, сильная в письме, анализе и чтении изображений.", "Claude ist ein KI-Modell von Anthropic, stark im Schreiben, Analysieren und Lesen von Bildern."],["DeepSeek adalah model AI yang hemat biaya, banyak dipakai untuk coding dan penalaran.", "DeepSeek is a cost-efficient AI model, widely used for coding and reasoning.", "DeepSeek 是一款高性价比的 AI 模型，常用于编程和推理。", "DeepSeek نموذج ذكاء اصطناعي اقتصادي يُستخدم كثيرًا في البرمجة والاستدلال.", "DeepSeek — экономичная модель ИИ, часто используемая для кода и рассуждений.", "DeepSeek ist ein kostengünstiges KI-Modell, das oft für Programmierung und logisches Denken genutzt wird."],["Grok adalah model AI dari xAI. Hubungkan kunci API-mu untuk memakainya menjawab chat.", "Grok is an AI model from xAI. Connect your API key to use it for answering chats.", "Grok 是 xAI 的 AI 模型。连接你的 API 密钥即可用它回答聊天。", "Grok نموذج ذكاء اصطناعي من xAI. اربط مفتاح API الخاص بك لاستخدامه في الرد على الدردشات.", "Grok — модель ИИ от xAI. Подключите свой ключ API, чтобы использовать её для ответов в чате.", "Grok ist ein KI-Modell von xAI. Verbinde deinen API-Schlüssel, um es für Chat-Antworten zu nutzen."],["Hubungkan Google Drive supaya Bekki bisa membaca dan menyimpan file dari Drive-mu.", "Connect Google Drive so Bekki can read and save files from your Drive.", "连接 Google 云端硬盘，Bekki 即可读取和保存你云端硬盘中的文件。", "اربط Google Drive ليتمكن Bekki من قراءة الملفات وحفظها في Drive الخاص بك.", "Подключите Google Drive, чтобы Bekki мог читать и сохранять файлы в вашем Drive.", "Verbinde Google Drive, damit Bekki Dateien aus deinem Drive lesen und speichern kann."],["Hubungkan GitHub supaya Bekki bisa menelusuri repositori dan membaca kodemu.", "Connect GitHub so Bekki can browse repositories and read your code.", "连接 GitHub，Bekki 即可浏览仓库并阅读你的代码。", "اربط GitHub ليتمكن Bekki من تصفح المستودعات وقراءة الكود الخاص بك.", "Подключите GitHub, чтобы Bekki мог просматривать репозитории и читать ваш код.", "Verbinde GitHub, damit Bekki Repositories durchsuchen und deinen Code lesen kann."],["Hubungkan Notion supaya Bekki bisa mencari dan mencatat di halaman Notion-mu.", "Connect Notion so Bekki can search and write in your Notion pages.", "连接 Notion，Bekki 即可在你的 Notion 页面中搜索和记录。", "اربط Notion ليتمكن Bekki من البحث والكتابة في صفحات Notion الخاصة بك.", "Подключите Notion, чтобы Bekki мог искать и записывать в ваших страницах Notion.", "Verbinde Notion, damit Bekki in deinen Notion-Seiten suchen und schreiben kann."],["Hubungkan kalender supaya Bekki bisa mengatur jadwal dan pengingat langsung dari chat.", "Connect your calendar so Bekki can manage schedules and reminders right from chat.", "连接日历，Bekki 即可直接在聊天中管理日程和提醒。", "اربط التقويم ليتمكن Bekki من إدارة المواعيد والتذكيرات مباشرة من الدردشة.", "Подключите календарь, чтобы Bekki мог управлять расписанием и напоминаниями прямо из чата.", "Verbinde deinen Kalender, damit Bekki Termine und Erinnerungen direkt aus dem Chat verwalten kann."],["Pilih pesan untuk dibagikan", "Choose messages to share", "选择要分享的消息", "اختر الرسائل للمشاركة", "Выберите сообщения для отправки", "Nachrichten zum Teilen auswählen"],["Hanya pesan yang dicentang yang bisa dilihat penerima tautan.", "Only the checked messages can be seen by people with the link.", "只有勾选的消息才能被链接接收者看到。", "فقط الرسائل المحددة يمكن لمن لديه الرابط رؤيتها.", "Получатели ссылки увидят только отмеченные сообщения.", "Nur die markierten Nachrichten sind für Empfänger des Links sichtbar."],["Pilih semua", "Select all", "全选", "تحديد الكل", "Выбрать все", "Alle auswählen"],["Batal pilih semua", "Deselect all", "取消全选", "إلغاء تحديد الكل", "Снять выбор", "Alle abwählen"],["dipilih", "selected", "已选择", "محدد", "выбрано", "ausgewählt"],["Buat tautan", "Create link", "创建链接", "إنشاء رابط", "Создать ссылку", "Link erstellen"],["Membuat tautan...", "Creating link...", "正在创建链接...", "جارٍ إنشاء الرابط...", "Создание ссылки...", "Link wird erstellt..."],["Kamu", "You", "你", "أنت", "Вы", "Du"],["Siapa pun yang memiliki tautan dapat melihat pesan yang kamu pilih.", "Anyone with the link can see the messages you selected.", "任何拥有链接的人都可以看到你选择的消息。", "يمكن لأي شخص لديه الرابط رؤية الرسائل التي اخترتها.", "Любой, у кого есть ссылка, увидит выбранные вами сообщения.", "Jeder mit dem Link kann die ausgewählten Nachrichten sehen."],["Belum ada pesan untuk dibagikan", "No messages to share yet", "还没有可分享的消息", "لا توجد رسائل للمشاركة بعد", "Пока нет сообщений для отправки", "Noch keine Nachrichten zum Teilen"],["Masuk dulu untuk membagikan.", "Sign in first to share.", "请先登录再分享。", "سجّل الدخول أولاً للمشاركة.", "Войдите, чтобы поделиться.", "Melde dich zuerst an, um zu teilen."],["Gagal membuat tautan. Periksa koneksi lalu coba lagi.", "Could not create the link. Check your connection and try again.", "无法创建链接。请检查网络后重试。", "تعذر إنشاء الرابط. تحقق من الاتصال وحاول مرة أخرى.", "Не удалось создать ссылку. Проверьте соединение и повторите.", "Link konnte nicht erstellt werden. Prüfe die Verbindung und versuche es erneut."],["putaran percakapan dipilih", "conversation turns selected", "轮对话已选择", "جولات محادثة محددة", "выбрано обменов сообщениями", "Gesprächsrunden ausgewählt"],["Buat tautan publik", "Create public link", "创建公开链接", "إنشاء رابط عام", "Создать публичную ссылку", "Öffentlichen Link erstellen"],["Ikuti sistem","Follow system","跟随系统","اتبع النظام","Как в системе","Wie System"],
["Tema","Theme","主题","المظهر","Тема","Design"],
["Ganti tema","Change theme","切换主题","تغيير المظهر","Сменить тему","Design wechseln"],
["Judul obrolan","Chat title","对话标题","عنوان المحادثة","Название чата","Chat-Titel"],
["Kembali ke chat","Back to chat","返回对话","العودة إلى المحادثة","Назад в чат","Zurück zum Chat"],
["Lampirkan file atau foto","Attach a file or photo","附加文件或照片","أرفق ملفًا أو صورة","Прикрепить файл или фото","Datei oder Foto anhängen"],
["Lampirkan","Attach","附加","إرفاق","Прикрепить","Anhängen"],
["Menu obrolan","Chat menu","对话菜单","قائمة المحادثة","Меню чата","Chat-Menü"],
["Menu chat","Chat menu","对话菜单","قائمة المحادثة","Меню чата","Chat-Menü"],
["Menu proyek","Project menu","项目菜单","قائمة المشروع","Меню проекта","Projektmenü"],
["Proyek baru","New project","新建项目","مشروع جديد","Новый проект","Neues Projekt"],
["Paket Bekki","Bekki plans","Bekki 套餐","باقات Bekki","Тарифы Bekki","Bekki-Tarife"],
["Pilih paket AI yang pas untuk Anda","Choose the AI plan that fits you","选择适合您的 AI 套餐","اختر باقة الذكاء الاصطناعي المناسبة لك","Выберите подходящий тариф ИИ","Wähle den passenden KI-Tarif"],
["Kembali","Back","返回","رجوع","Назад","Zurück"],
["Gratis","Free","免费","مجاني","Бесплатно","Kostenlos"],
["Bulanan","Monthly","每月","شهريًا","Ежемесячно","Monatlich"],
["Tahunan","Yearly","每年","سنويًا","Ежегодно","Jährlich"],
["Terpopuler","Most popular","最受欢迎","الأكثر شعبية","Самый популярный","Am beliebtesten"],
["Tingkatkan paket","Upgrade plan","升级套餐","ترقية الباقة","Улучшить тариф","Tarif upgraden"],
["Mulai Gratis","Start free","免费开始","ابدأ مجانًا","Начать бесплатно","Kostenlos starten"],
["Pilih Pro","Choose Pro","选择 Pro","اختر Pro","Выбрать Pro","Pro wählen"],
["Pilih Pro Max","Choose Pro Max","选择 Pro Max","اختر Pro Max","Выбрать Pro Max","Pro Max wählen"],
["Upgrade atau batalkan kapan saja.","Upgrade or cancel anytime.","可随时升级或取消。","قم بالترقية أو الإلغاء في أي وقت.","Улучшайте или отменяйте в любое время.","Jederzeit upgraden oder kündigen."],
["Harga dalam Rupiah. Dapat berubah sewaktu-waktu.","Prices in Rupiah. Subject to change.","价格以印尼盾计，可能随时变动。","الأسعار بالروبية وقابلة للتغيير في أي وقت.","Цены указаны в рупиях и могут измениться.","Preise in Rupiah. Änderungen vorbehalten."],
["Untuk mencoba dan penggunaan ringan sehari-hari.","For trying out and light daily use.","适合试用和日常轻度使用。","للتجربة والاستخدام اليومي الخفيف.","Для знакомства и лёгкого повседневного использования.","Zum Ausprobieren und für leichte tägliche Nutzung."],
["Untuk profesional dan kreator yang butuh lebih banyak.","For professionals and creators who need more.","适合需要更多额度的专业人士和创作者。","للمحترفين وصنّاع المحتوى الذين يحتاجون المزيد.","Для профессионалов и авторов, которым нужно больше.","Für Profis und Kreative, die mehr brauchen."],
["Kekuatan penuh untuk tim dan kebutuhan berat.","Full power for teams and heavy workloads.","为团队和高强度需求提供全部性能。","قوة كاملة للفرق والاحتياجات الكبيرة.","Полная мощность для команд и больших нагрузок.","Volle Leistung für Teams und hohe Anforderungen."],
["Gratis selamanya, tanpa kartu kredit","Free forever, no credit card","永久免费，无需信用卡","مجاني للأبد، بدون بطاقة ائتمان","Бесплатно навсегда, без банковской карты","Für immer kostenlos, ohne Kreditkarte"],
["100 pesan per hari","100 messages per day","每天 100 条消息","100 رسالة يوميًا","100 сообщений в день","100 Nachrichten pro Tag"],
["Model AI standar","Standard AI model","标准 AI 模型","نموذج ذكاء اصطناعي قياسي","Стандартная модель ИИ","Standard-KI-Modell"],
["Riwayat chat 30 hari","30-day chat history","30 天对话历史","سجل محادثات لمدة 30 يومًا","История чатов за 30 дней","30 Tage Chatverlauf"],
["Dukungan via email","Email support","邮件支持","دعم عبر البريد الإلكتروني","Поддержка по email","E-Mail-Support"],
["Memori","Memory","记忆","الذاكرة","Память","Gedächtnis"],
["Instruksi umum","General instructions","通用指令","تعليمات عامة","Общие инструкции","Allgemeine Anweisungen"],
["Profil","Profile","个人资料","الملف الشخصي","Профиль","Profil"],
["Preferensi","Preferences","偏好设置","التفضيلات","Предпочтения","Einstellungen"],
["Keamanan & Akses","Security & Access","安全与访问","الأمان والوصول","Безопасность и доступ","Sicherheit & Zugriff"],
["Privasi","Privacy","隐私","الخصوصية","Конфиденциальность","Datenschutz"],
["Nama depan","First name","名","الاسم الأول","Имя","Vorname"],
["Nama belakang","Last name","姓","اسم العائلة","Фамилия","Nachname"],
["ID Pengguna","User ID","用户 ID","معرّف المستخدم","ID пользователя","Benutzer-ID"],
["Tanggal bergabung","Joined on","加入日期","تاريخ الانضمام","Дата регистрации","Beigetreten am"],
["Wilayah akun","Account region","账号地区","منطقة الحساب","Регион аккаунта","Kontoregion"],
["Inbox","Inbox","收件箱","صندوق الوارد","Входящие","Posteingang"],["Tandai semua dibaca","Mark all as read","全部标为已读","وضع علامة مقروء على الكل","Отметить все как прочитанные","Alle als gelesen markieren"],
["Belum ada pesan.","No messages yet.","暂无消息。","لا توجد رسائل بعد.","Сообщений пока нет.","Noch keine Nachrichten."],["Memuat...","Loading...","加载中...","جارٍ التحميل...","Загрузка...","Wird geladen..."],
["Pribadi","Personal","个人","شخصي","Личные","Persönlich"],["Global","Global","全体","عام","Общие","Allgemein"],
["Tandai belum dibaca","Mark as unread","标为未读","وضع علامة غير مقروء","Отметить как непрочитанное","Als ungelesen markieren"],
["Perbarui profil","Update profile","更新资料","تحديث الملف","Обновить профиль","Profil aktualisieren"],
["Ganti foto profil","Change profile photo","更换头像","تغيير صورة الملف","Сменить фото профиля","Profilfoto ändern"],
["Statistik Penggunaan","Usage Statistics","使用统计","إحصاءات الاستخدام","Статистика использования","Nutzungsstatistik"],
["Rata-rata/hari","Average/day","日均","المعدل اليومي","В среднем за день","Durchschnitt/Tag"],
["Tertinggi","Highest","最高","الأعلى","Максимум","Höchstwert"],
["7 hari","7 days","7 天","7 أيام","7 дней","7 Tage"],
["Dihitung dari pesan yang kamu kirim di akun ini selama 14 hari terakhir. Batas harian hanya sebagai panduan.","Counted from messages you sent on this account over the last 14 days. The daily limit is only a guide.","根据您在此账号过去 14 天发送的消息统计。每日上限仅供参考。","محسوبة من الرسائل التي أرسلتها في هذا الحساب خلال آخر 14 يومًا. الحد اليومي للإرشاد فقط.","Считается по сообщениям, отправленным с этого аккаунта за последние 14 дней. Дневной лимит носит ориентировочный характер.","Berechnet aus den Nachrichten, die du in den letzten 14 Tagen mit diesem Konto gesendet hast. Das Tageslimit dient nur als Richtwert."],
["Tema","Theme","主题","المظهر","Тема","Design"],
["Terang, gelap, atau ikuti sistem","Light, dark, or follow system","浅色、深色或跟随系统","فاتح أو داكن أو اتباع النظام","Светлая, тёмная или как в системе","Hell, dunkel oder wie das System"],
["Pratinjau","Preview","预览","معاينة","Предпросмотр","Vorschau"],
["Halo Bekki, tolong bantu saya","Hi Bekki, please help me","你好 Bekki，请帮帮我","مرحبًا Bekki، ساعدني من فضلك","Привет, Bekki, помоги мне, пожалуйста","Hallo Bekki, bitte hilf mir"],
["Tentu, dengan senang hati!","Of course, happy to help!","当然，很乐意！","بالتأكيد، يسعدني ذلك!","Конечно, с радостью помогу!","Natürlich, gerne!"],
["Warna gelembung chat","Chat bubble color","聊天气泡颜色","لون فقاعة المحادثة","Цвет пузыря чата","Farbe der Chat-Blase"],
["Warna pesan yang kamu kirim.","The color of messages you send.","你发送的消息的颜色。","لون الرسائل التي ترسلها.","Цвет отправляемых вами сообщений.","Die Farbe deiner gesendeten Nachrichten."],
["Warna gelembung","Bubble color","气泡颜色","لون الفقاعة","Цвет пузыря","Blasenfarbe"],
["Bawaan","Default","默认","افتراضي","По умолчанию","Standard"],
["Hitam / Putih","Black / White","黑 / 白","أسود / أبيض","Чёрный / Белый","Schwarz / Weiß"],
["Biru","Blue","蓝色","أزرق","Синий","Blau"],
["Ungu","Purple","紫色","بنفسجي","Фиолетовый","Lila"],
["Pink","Pink","粉色","وردي","Розовый","Pink"],
["Ukuran teks","Text size","文字大小","حجم النص","Размер текста","Textgröße"],
["Ukuran tulisan di dalam chat.","Text size inside the chat.","聊天中的文字大小。","حجم الكتابة داخل المحادثة.","Размер текста в чате.","Textgröße im Chat."],
["Kecil","Small","小","صغير","Малый","Klein"],
["Normal","Normal","正常","عادي","Обычный","Normal"],
["Besar","Large","大","كبير","Большой","Groß"],
["Sangat besar","Extra large","特大","كبير جدًا","Очень большой","Sehr groß"],
["Bahasa","Language","语言","اللغة","Язык","Sprache"],
["Bahasa tampilan dan jawaban Bekki.","Display language and Bekki's replies.","界面语言和 Bekki 回复所用的语言。","لغة العرض ولغة ردود Bekki.","Язык интерфейса и ответов Bekki.","Anzeigesprache und Antworten von Bekki."],
["Metode masuk","Sign-in method","登录方式","طريقة تسجيل الدخول","Способ входа","Anmeldemethode"],
["Kode lewat email","Email code","邮箱验证码","رمز عبر البريد","Код по email","E-Mail-Code"],
["Keluar dari perangkat ini","Log out of this device","退出此设备","تسجيل الخروج من هذا الجهاز","Выйти на этом устройстве","Von diesem Gerät abmelden"],
["Keluar dari semua perangkat","Log out of all devices","退出所有设备","تسجيل الخروج من جميع الأجهزة","Выйти на всех устройствах","Von allen Geräten abmelden"],
["Semua HP dan browser harus login lagi","All phones and browsers must sign in again","所有手机和浏览器需要重新登录","يجب تسجيل الدخول مجددًا على جميع الهواتف والمتصفحات","Все телефоны и браузеры должны войти снова","Alle Handys und Browser müssen sich erneut anmelden"],
["Keluar semua","Log out all","全部退出","خروج من الكل","Выйти везде","Überall abmelden"],
["Sesi aktif","Active sessions","活跃会话","الجلسات النشطة","Активные сеансы","Aktive Sitzungen"],
["Perangkat yang sedang masuk ke akunmu. Keluarkan yang tidak kamu kenal.","Devices currently signed in to your account. Sign out any you don't recognize.","当前登录您账号的设备。请移除不认识的设备。","الأجهزة المسجّلة حاليًا في حسابك. أخرج أي جهاز لا تعرفه.","Устройства, выполнившие вход в ваш аккаунт. Завершите сеансы незнакомых устройств.","Geräte, die gerade bei deinem Konto angemeldet sind. Melde unbekannte Geräte ab."],
["Keluarkan semua perangkat lain","Sign out all other devices","移除所有其他设备","إخراج جميع الأجهزة الأخرى","Завершить сеансы на всех других устройствах","Alle anderen Geräte abmelden"],
["Keluarkan","Sign out","移除","إخراج","Завершить","Abmelden"],
["Mengeluarkan...","Signing out...","正在移除...","جارٍ الإخراج...","Завершение...","Wird abgemeldet..."],
["Perangkat ini","This device","此设备","هذا الجهاز","Это устройство","Dieses Gerät"],
["Aktif sekarang","Active now","当前活跃","نشط الآن","Активно сейчас","Jetzt aktiv"],
["Belum tersedia.","Not available yet.","暂不可用。","غير متاح بعد.","Пока недоступно.","Noch nicht verfügbar."],
["Belum ada perangkat tercatat.","No devices recorded yet.","暂无已记录的设备。","لا توجد أجهزة مسجّلة بعد.","Устройств пока нет.","Noch keine Geräte erfasst."],
["Fitur ini belum diaktifkan.","This feature is not enabled yet.","此功能尚未启用。","هذه الميزة غير مفعّلة بعد.","Эта функция ещё не включена.","Diese Funktion ist noch nicht aktiviert."],
["Tidak bisa memuat perangkat.","Couldn't load devices.","无法加载设备。","تعذر تحميل الأجهزة.","Не удалось загрузить устройства.","Geräte konnten nicht geladen werden."],
["Download aplikasi","Download app","下载应用","تنزيل التطبيق","Скачать приложение","App herunterladen"],
["Pasang Bekki AI di layar utama seperti aplikasi biasa. Buka lebih cepat dan tampil layar penuh, tanpa toko aplikasi.","Install Bekki AI on your home screen like a regular app. Opens faster and runs full screen, no app store needed.","像普通应用一样把 Bekki AI 安装到主屏幕。打开更快、全屏显示，无需应用商店。","ثبّت Bekki AI على الشاشة الرئيسية كأي تطبيق عادي. يفتح أسرع ويعمل بملء الشاشة دون متجر تطبيقات.","Установите Bekki AI на главный экран как обычное приложение. Открывается быстрее и работает на весь экран, магазин приложений не нужен.","Installiere Bekki AI wie eine normale App auf deinem Startbildschirm. Startet schneller und läuft im Vollbild, ganz ohne App-Store."],
["Pasang aplikasi","Install app","安装应用","تثبيت التطبيق","Установить приложение","App installieren"],
["Sudah terpasang","Already installed","已安装","مثبّت بالفعل","Уже установлено","Bereits installiert"],
["Hapus semua obrolan","Delete all chats","删除所有对话","حذف كل المحادثات","Удалить все чаты","Alle Chats löschen"],
["Menghapus riwayat obrolan di perangkat ini","Deletes chat history on this device","删除此设备上的对话记录","يحذف سجل المحادثات على هذا الجهاز","Удаляет историю чатов на этом устройстве","Löscht den Chatverlauf auf diesem Gerät"],
["Hapus","Delete","删除","حذف","Удалить","Löschen"],
["Buka","Open","打开","فتح","Открыть","Öffnen"],
["Menyimpan...","Saving...","正在保存...","جارٍ الحفظ...","Сохранение...","Wird gespeichert..."],
["Tersimpan","Saved","已保存","تم الحفظ","Сохранено","Gespeichert"],
["Tersalin","Copied","已复制","تم النسخ","Скопировано","Kopiert"],
["Foto diperbarui","Photo updated","头像已更新","تم تحديث الصورة","Фото обновлено","Foto aktualisiert"]];
var M={},Z=["id","en","zh","ar","ru","de"];E.forEach(function(r){r.forEach(function(s){if(!M[s])M[s]=r})});
var UN={menit:["menit","min","分钟","دقيقة","мин.","Min."],jam:["jam","h","小时","ساعة","ч","Std."],hari:["hari","d","天","يوم","дн.","Tg."]};
var GR={pagi:["Selamat pagi","Good morning","早上好","صباح الخير","Доброе утро","Guten Morgen"],siang:["Selamat siang","Good afternoon","中午好","طاب يومك","Добрый день","Guten Tag"],sore:["Selamat sore","Good afternoon","下午好","مساء الخير","Добрый день","Guten Tag"],malam:["Selamat malam","Good evening","晚上好","مساء الخير","Добрый вечер","Guten Abend"]};
function rx(s,L){var m;
if(m=s.match(/^Selamat (pagi|siang|sore|malam), (.+)\.$/))return L===2?GR[m[1]][2]+"，"+m[2]+"。":GR[m[1]][L]+", "+m[2]+(L===3?"":".");
if(m=s.match(/^Aktif (\d+) (menit|jam|hari) lalu$/)){var u=UN[m[2]][L];return L===0?s:L===1?"Active "+m[1]+" "+u+" ago":L===2?m[1]+" "+u+"前活跃":L===3?"نشط منذ "+m[1]+" "+u:L===4?"Активно "+m[1]+" "+u+" назад":"Aktiv vor "+m[1]+" "+u}
if(m=s.match(/^Hari ini (\d+) \/ (\d+)$/))return[ "Hari ini ","Today ","今天 ","اليوم ","Сегодня ","Heute "][L]+m[1]+" / "+m[2];
if(m=s.match(/^(\d+)\/(\d+): (\d+) pesan$/))return m[1]+"/"+m[2]+": "+m[3]+" "+["pesan","messages","条消息","رسالة","сообщ.","Nachr."][L];
if(m=s.match(/^Batas (\d+)$/))return[ "Batas ","Limit ","上限 ","الحد ","Лимит ","Limit "][L]+m[1];
return null}
function tx(s,L){var k=s.trim();if(!k)return null;var r=M[k];var o=r?r[L]:rx(k,L);if(o==null||o===k)return null;return s.replace(k,o)}
var SKIP=".chat-inner .bubble,.hist-item,.ttl:not(.muted),.ttl-input,textarea,input,script,style,code,pre,.st-id,.dv-err";var ASK=".chat-inner .bubble,.hist-item,.ttl:not(.muted),.ttl-input";
var OR=new WeakMap(),OP=new WeakMap(),L=-1,busy=false;
function curL(){try{var l=(JSON.parse(localStorage.getItem("bekki_pref_v1")||"{}")||{}).l;var i=Z.indexOf(l);return i}catch(e){return -1}}
function doText(n){var t=n.nodeValue,o=OR.get(n);if(o===undefined||OP.get(n)!==t){o=t;OR.set(n,o)}
var out=L<0?o:(tx(o,L)||o);if(out!==t)n.nodeValue=out;OP.set(n,out)}
var AT=["aria-label","placeholder","title"];
function doAttr(e){AT.forEach(function(a){var v=e.getAttribute(a);if(v==null)return;var k="_bk_"+a;var st=e[k];if(!st||st.p!==v)st=e[k]={o:v,p:v};var out=L<0?st.o:(tx(st.o,L)||st.o);if(out!==v)e.setAttribute(a,out);st.p=out})}
function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){if(n.nodeType===1)return n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP;return NodeFilter.FILTER_ACCEPT}});var n,ts=[];while(n=w.nextNode())ts.push(n);ts.forEach(doText);
Array.prototype.forEach.call(root.querySelectorAll("[aria-label],[placeholder],[title]"),function(e){if(!e.closest(ASK))doAttr(e)})}
function run(){busy=true;try{walk(document.body)}catch(e){}busy=false}
var q=false;function sch(){if(q)return;q=true;requestAnimationFrame(function(){q=false;if(L>=0||hadL)run()})}
var hadL=false;
function sty(){var st=document.getElementById("bkLang");if(!st){st=document.createElement("style");st.id="bkLang";document.head.appendChild(st)}
st.textContent=L<0?"":".msg .bubble{unicode-bidi:plaintext;text-align:start}"+(L===3?".st-main,.dk-sheet,.pk-wrap{direction:rtl}.st-main .st-line small,.st-main p{text-align:start}":"")}
window.bkLang=function(){L=curL();if(L>=0)hadL=true;document.documentElement.lang=L>=0?Z[L]:"id";sty();run()};
new MutationObserver(function(ms){if(busy)return;if(L<0&&!hadL)return;for(var i=0;i<ms.length;i++){var t=ms[i].target,el=t.nodeType===1?t:t.parentElement;if(el&&el.closest&&el.closest(".chat-inner .bubble"))continue;sch();return}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
window.bkLang();
})();
;(function(){
var box=null,IC={success:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 9.5"/></svg>',error:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',warning:'<svg viewBox="0 0 24 24"><path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.2M12 17h.01"/></svg>',info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'};
function kind(t){if(/gagal|error|tidak bisa|periksa|salah|ditolak|terlambat|failed/i.test(t))return"error";if(/belum|harap|pilih dulu|kosong|minimal|maksimal|batas|limit/i.test(t))return"warning";if(/tersalin|disalin|terhubung|tersimpan|disimpan|dihapus|diperbarui|dibuat|berhasil|terima kasih|dikirim|ditambah|diputuskan|kembali|aktif|copied|saved|deleted/i.test(t))return"success";return"info"}
function host(){if(box&&box.isConnected)return box;box=document.createElement("div");box.id="bkToasts";box.setAttribute("aria-live","polite");document.body.appendChild(box);return box}
function show(text){text=String(text||"").trim();if(!text)return;var h=host(),i,o;for(i=0;i<h.children.length;i++){o=h.children[i];if(o.dataset.t===text&&!o.classList.contains("bye")){clearTimeout(o._tm);o._tm=setTimeout(o._bye,2800);return}}
var k=kind(text),e=document.createElement("div");e.className="bk-tst";e.dataset.kind=k;e.dataset.t=text;e.setAttribute("role","status");
e.innerHTML='<i class="bk-tst-i" aria-hidden="true">'+IC[k]+'</i><div class="bk-tst-t"></div><button class="bk-tst-x" type="button" aria-label="Tutup">\u00d7</button>';
e.querySelector(".bk-tst-t").textContent=text;
function bye(){if(e.classList.contains("bye"))return;e.classList.add("bye");setTimeout(function(){e.remove()},320)}
e._bye=bye;e.querySelector(".bk-tst-x").onclick=bye;h.insertBefore(e,h.firstChild);while(h.children.length>3)h.lastChild.remove();e._tm=setTimeout(bye,2800)}
function go(){new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&/(^|\s)(at-toast|tt-toast|pf-toast)(\s|$)/.test(n.className))show(n.textContent)})})}).observe(document.body,{childList:true})}
if(document.body)go();else document.addEventListener("DOMContentLoaded",go)
})();
