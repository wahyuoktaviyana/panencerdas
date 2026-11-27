const K={jagung:{s:14,p:5500},padi:{s:14,p:6500},kedelai:{s:12,p:10000},kopi:{s:12,p:45000}};
const $=id=>document.getElementById(id);
const rp=n=>"Rp "+Math.round(n).toLocaleString("id-ID");
const st={kon:0,cua:"cerah"};
// decorative stalks
$("g").innerHTML=Array.from({length:15},(_,i)=>{const x=50+i*21,h=70+(i*37%50);return `<g class="grain"><path d="M${x} 340 Q${x+6} ${340-h/2} ${x} ${340-h}" stroke="#2f7d4f" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${335-h}" rx="5" ry="13" fill="#E0A526"/><ellipse cx="${x-6}" cy="${345-h}" rx="4" ry="10" fill="#d99a18" transform="rotate(-25 ${x-6} ${345-h})"/><ellipse cx="${x+6}" cy="${345-h}" rx="4" ry="10" fill="#d99a18" transform="rotate(25 ${x+6} ${345-h})"/></g>`}).join("");
const timers={};
function count(el,to,fmt){const from=el._v||0;el._v=to;const t0=performance.now();cancelAnimationFrame(timers[el.id]);
const f=t=>{const k=Math.min(1,(t-t0)/800),e=1-Math.pow(1-k,3);el.textContent=fmt(from+(to-from)*e);if(k<1)timers[el.id]=requestAnimationFrame(f)};timers[el.id]=requestAnimationFrame(f)}
function calc(){
const c=K[$("kom").value],w=Math.max(1,+$("bobot").value||0),m=+$("air").value,T=+$("suhu").value,rh=+$("rh").value;
$("airv").textContent=m+"%";$("suhuv").textContent=T+"°C";$("rhv").textContent=rh+"%";
const over=Math.max(0,m-c.s);
const loss=Math.min(60,2+over*1.8+st.kon);
const after=Math.min(loss,2.5+st.kon*.15);
const kg=w*loss/100,val=kg*c.p,saved=w*(loss-after)/100*c.p;
count($("kg"),kg,v=>v.toFixed(1).replace(".",",")+" kg");
count($("rp"),val,rp);
$("pct").textContent="sekitar "+loss.toFixed(1).replace(".",",")+"% dari "+w.toLocaleString("id-ID")+" kg panen";
$("mt").style.width=Math.min(100,loss/60*100*1.6)+"%";
// drying
let r=[];
const rate=st.cua==="cerah"?0.55*(1-(rh-40)/140):st.cua==="berawan"?0.3:0.15;
const hrs=over>0?Math.ceil(over/Math.max(rate,.1)):0;
if(over===0)r.push(["✅","Kadar air sudah aman","Target "+c.s+"% tercapai. Langsung simpan di tempat kering."]);
else if(st.cua==="hujan"||rh>88)r.push(["🔥","Gunakan pengering mekanis","Suhu udara 45–50°C. Jangan dijemur, cuaca terlalu lembap. Perkiraan ±"+Math.ceil(over/1.2)+" jam."]);
else if(st.cua==="berawan")r.push(["⛅","Jemur dengan terpal, pantau cuaca","Balik tiap 45 menit dan tutup sebelum sore. Perkiraan ±"+hrs+" jam jemur."]);
else r.push(["☀️","Jemur sekarang di terpal","Mulai 09.00–15.00 dan balik tiap jam. Perkiraan ±"+hrs+" jam sampai "+c.s+"%."]);
if(st.kon>=10)r.push(["🧪","Pisahkan butir berjamur","Buang bagian bercak agar jamur tidak menyebar ke tumpukan sehat."]);
else if(st.kon>0)r.push(["🌬️","Sebar tipis dulu","Tebal tumpukan maksimal 3–4 cm agar uap air cepat keluar."]);
$("recs").innerHTML=r.map(x=>`<div class="rec"><div class="ic">${x[0]}</div><div><b>${x[1]}</b><span class="sub">${x[2]}</span></div></div>`).join("");
// storage
const sc=Math.max(0,Math.min(100,(rh-60)*1.6+(T-25)*2+over*5+st.kon*2));
const lv=sc<35?["Rendah","var(--brand)"]:sc<65?["Sedang","var(--gold)"]:["Tinggi","var(--alert)"];
$("nd").style.transform="rotate("+(-90+sc*1.8)+"deg)";
$("gl").textContent=lv[0];$("gl").style.color=lv[1];
$("gs").textContent=sc<35?"Simpan di karung bersih, jauhkan dari dinding.":sc<65?"Pakai alas palet dan cek kelembapan tiap minggu.":"Ada risiko jamur. Keringkan dulu sebelum disimpan.";
// sim
const base=w*c.p,max=base;
$("b1").style.height=((base-val)/max*100)+"%";$("b1").textContent=rp(base-val);
$("b2").style.height=((base-val+saved)/max*100)+"%";$("b2").textContent=rp(base-val+saved);
$("win").classList.remove("pulse");void $("win").offsetWidth;$("win").classList.add("pulse");
$("win").innerHTML="Potensi tambahan pendapatan<b>"+rp(saved)+"</b>"+(w*(loss-after)/100).toFixed(1).replace(".",",")+" kg bisa diselamatkan";
$("tg1").textContent="±"+loss.toFixed(0)+"%";$("tg2").textContent=rp(saved);cur={kom:$('kom').value,w,m,loss,val,saved,kgS:w*(loss-after)/100,t:Date.now()};
}
["kom","bobot","air","suhu","rh"].forEach(i=>$(i).addEventListener("input",calc));
[["kon","kon",true],["cua","cua",false]].forEach(([id,k,num])=>$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
$(id).querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));st[k]=num?+b.dataset.v:b.dataset.v;calc()}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
// ===== Auth (frontend only, localStorage) =====
const mem={};
const S={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}},del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}}};
const users=()=>{try{return JSON.parse(S.get("pc_users")||"[]")}catch(e){return[]}};
const sha=async s=>{const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("pc:"+s));return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("")};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const me=()=>users().find(u=>u.email===S.get("pc_session"));
let mode="masuk",tt;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),3200)}
function render(){
const u=me();
$("navr").innerHTML=u?`<span class="hi">Halo, ${esc(u.nama.split(" ")[0])}</span><a class="btn sm" href="#studio">Ruang hitung</a><button class="btn ghost sm" id="lo">Keluar</button>`:`<a class="btn ghost sm" href="#masuk">Masuk</a><a class="btn sm" href="#daftar">Daftar</a>`;
$("gate").classList.toggle("on",!u);$("stu").classList.toggle("locked",!u);
if(u)$("lo").onclick=()=>{S.del("pc_session");render();toast("Anda sudah keluar. Sampai jumpa!");location.hash="#beranda"};
}
function openAuth(t){
if(me()){location.hash="#studio";return}
mode=t;const d=t==="daftar";
$("at").textContent=d?"Buat akun baru":"Masuk ke akun";
$("as").textContent=d?"Gratis. Cukup satu menit.":"Lanjutkan menghitung susut panen Anda.";
$("sb").textContent=d?"Daftar akun":"Masuk";
$("nmw").classList.toggle("off",!d);$("cfw").classList.toggle("off",!d);
$("pw").autocomplete=d?"new-password":"current-password";
$("tm").setAttribute("aria-selected",!d);$("td").setAttribute("aria-selected",d);
$("er").textContent="";
$("auth").classList.add("open");document.body.style.overflow="hidden";
setTimeout(()=>$(d?"nm":"em").focus(),60);
}
function route(){const h=location.hash.slice(1);
if(h==='masuk'||h==='daftar'){authWas=true;if(!document.querySelector('.page.show'))showPage('beranda');openAuth(h);return}
$('auth').classList.remove('open');document.body.style.overflow='';
let p=alias[h]||h;
if(h==='beranda'&&authWas){p=curPg;history.replaceState(null,'','#'+(curPg==='hitung'?'studio':curPg))}
authWas=false;
if(h==='beda'){showPage('beranda');setTimeout(()=>$('beda').scrollIntoView({behavior:'smooth'}),80);return}
showPage(PG.includes(p)?p:'beranda')}
window.addEventListener("hashchange",route);
$("ax").onclick=()=>{location.hash="#beranda"};
$("auth").addEventListener("click",e=>{if(e.target===$("auth"))location.hash="#beranda"});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("auth").classList.contains("open"))location.hash="#beranda"});
["tm","td"].forEach(i=>$(i).onclick=()=>{location.hash="#"+$(i).dataset.t});
$("af").addEventListener("submit",async e=>{
e.preventDefault();
const nama=$("nm").value.trim(),em=$("em").value.trim().toLowerCase(),pw=$("pw").value,cf=$("cf").value,er=m=>{$("er").textContent=m};
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return er("Format email belum benar. Contoh: nama@email.com");
let h;try{h=await sha(pw)}catch(x){h=btoa(pw)}
const list=users();
if(mode==="daftar"){
if(nama.length<2)return er("Isi nama lengkap Anda.");
if(pw.length<6)return er("Kata sandi minimal 6 karakter.");
if(pw!==cf)return er("Kata sandi dan ulangannya tidak sama.");
if(list.some(u=>u.email===em))return er("Email ini sudah terdaftar. Silakan masuk.");
list.push({nama,email:em,h});S.set("pc_users",JSON.stringify(list));S.set("pc_session",em);
render();toast("Akun dibuat. Selamat datang, "+nama.split(" ")[0]+"!");
}else{
const u=list.find(x=>x.email===em&&x.h===h);
if(!u)return er("Email atau kata sandi salah.");
S.set("pc_session",em);render();toast("Selamat datang kembali, "+u.nama.split(" ")[0]+"!");
}
$("af").reset();location.hash="#studio";
});
// ===== Halaman & fitur cerdas =====
const PG=['beranda','hitung','pantau','asisten','riwayat','tentang'],NM={jagung:'Jagung',padi:'Gabah padi',kedelai:'Kedelai',kopi:'Kopi'},alias={studio:'hitung'};
let curPg='beranda',authWas=false,cur=null;
function showPage(p){curPg=p;document.querySelectorAll('.page').forEach(e=>e.classList.toggle('show',e.dataset.p===p));document.querySelectorAll('.menu a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));window.scrollTo(0,0);if(p==='riwayat')renderHist();if(p==='asisten'&&!$('chat').children.length)botSay('Halo! Saya asisten PanenCerdas. Tanya soal pengeringan, penyimpanan, jamur, atau minta ringkasan hasil hitung Anda.')}
const kgf=v=>v.toFixed(1).replace('.',',')+' kg',pc=v=>v.toFixed(1).replace('.',',')+'%';
// Riwayat
const hk=()=>'pc_hist_'+(S.get('pc_session')||''),hist=()=>{try{return JSON.parse(S.get(hk())||'[]')}catch(e){return[]}};
function renderHist(){const u=me(),L=u?hist():[];
$('hs').style.display=u?'':'none';
if(!u){$('hl').innerHTML=`<h3>🔒 Masuk untuk melihat riwayat</h3><p class='sub'>Riwayat disimpan per akun di browser ini.</p><div class='row'><a class='btn sm' href='#masuk'>Masuk</a><a class='btn ghost sm' href='#daftar'>Daftar</a></div>`;return}
count($('h1'),L.length,v=>Math.round(v)+'');count($('h2'),L.reduce((a,x)=>a+x.kgS,0),kgf);count($('h3'),L.reduce((a,x)=>a+x.saved,0),rp);
if(!L.length){$('hl').innerHTML=`<h3>📭 Belum ada riwayat</h3><p class='sub'>Hitung susut panen, lalu tekan Simpan ke riwayat.</p><div class='row'><a class='btn sm' href='#hitung'>Buka ruang hitung</a></div>`;return}
const mx=Math.max(...L.map(x=>x.saved))||1;
$('hl').innerHTML=`<div style='display:flex;justify-content:space-between;align-items:center'><h3 style='margin:0'>Hitungan tersimpan</h3><button class='del' id='hx'>Hapus semua</button></div>`+L.map((x,i)=>[x,i]).reverse().map(([x,i])=>`<div class='hrow'><div><b>${NM[x.kom]}</b>, ${x.w.toLocaleString('id-ID')} kg, air ${x.m}%<div class='sub'>${new Date(x.t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}. Susut ${pc(x.loss)}, terselamatkan ${rp(x.saved)}</div></div><button class='del' data-i='${i}'>Hapus</button><div class='mb'><i style='width:0' data-w='${x.saved/mx*100}'></i></div></div>`).join('');
setTimeout(()=>document.querySelectorAll('#hl .mb i').forEach(b=>b.style.width=b.dataset.w+'%'),60)}
$('hl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='hx'){S.set(hk(),'[]');toast('Semua riwayat dihapus')}else if(b.dataset.i!==undefined){const L=hist();L.splice(+b.dataset.i,1);S.set(hk(),JSON.stringify(L));toast('Riwayat dihapus')}renderHist()});
$('sv').onclick=()=>{if(!me()){toast('Masuk dulu untuk menyimpan riwayat.');location.hash='#masuk';return}if(!cur)return;const L=hist();L.push(cur);S.set(hk(),JSON.stringify(L));toast('Tersimpan di riwayat ('+L.length+' hitungan)')};
// Pemantau gudang
const N=40,R=Array(N).fill(68),Tm=Array(N).fill(29);let tg=68;
const pts=(a,lo,hi)=>a.map((v,i)=>(i/(N-1)*600).toFixed(1)+','+(170-(v-lo)/(hi-lo)*170).toFixed(1)).join(' ');
function tick(){if(curPg!=='pantau')return;
let r=R[N-1];r+=(tg-r)*.12+(Math.random()-.5)*1.4;r=Math.max(45,Math.min(98,r));R.push(r);R.shift();
let t=Tm[N-1];t+=(29+(r-68)*.08-t)*.15+(Math.random()-.5)*.3;Tm.push(t);Tm.shift();
$('lr').setAttribute('points',pts(R,40,100));$('lt').setAttribute('points',pts(Tm,20,40));
$('rhn').textContent=Math.round(r)+'%';$('tpn').textContent=t.toFixed(1).replace('.',',')+'°C';
const bad=r>75,d=Math.max(1,Math.round((100-r)/7));
$('gst').className='chip '+(bad?'bad':'ok');$('gst').textContent=bad?'Waspada':'Aman';
$('al').className='alert'+(bad?' bad':'');
$('al').textContent=bad?'⚠️ Peringatan dini: kelembapan '+Math.round(r)+'%. Jamur bisa muncul dalam ±'+d+' hari jika tidak ditangani. Nyalakan kipas dan buka ventilasi.':'✅ Kondisi gudang aman. Kelembapan di bawah batas 75%.'}
setInterval(tick,900);$('lr').setAttribute('points',pts(R,40,100));$('lt').setAttribute('points',pts(Tm,20,40));
const fan=on=>{$('fn').classList.toggle('spin',on);$('fs').textContent=on?'Kipas ventilasi menyala':'Kipas ventilasi mati'};
$('bsp').onclick=()=>{tg=93;fan(false)};$('bfan').onclick=()=>{tg=60;fan(true)};$('bnm').onclick=()=>{tg=68;fan(false)};
// Prakiraan
(function(){const H=['Min','Sen','Sel','Rab','Kam','Jum','Sab'],d0=new Date();let s=d0.getDate()*13+d0.getMonth()*5+7;const rn=()=>(s=(s*9301+49297)%233280)/233280;
const D=Array.from({length:5},(_,i)=>{const d=new Date(d0.getTime()+i*864e5),rain=Math.round(rn()*90),t=Math.round(27+rn()*7),rh=Math.round(55+rn()*35);return{n:i?H[d.getDay()]:'Hari ini',rain,t,rh,sc:100-rain*.8-(rh-50)*.6+(t-28)*1.5}});
const b=D.reduce((a,x)=>x.sc>a.sc?x:a),w=D.reduce((a,x)=>x.sc<a.sc?x:a);
$('fcs').textContent='Waktu terbaik menjemur: '+b.n+' (peluang hujan '+b.rain+'%). Hindari '+w.n+' karena peluang hujan '+w.rain+'%. Data simulasi, belum terhubung layanan cuaca.';
$('fc').innerHTML=D.map(x=>`<div class='card${x===b?' best':''}'><b>${x.n}</b><div class='ic'>${x.rain>60?'🌧️':x.rain>30?'⛅':'☀️'}</div><div>${x.t}°C, RH ${x.rh}%</div><div class='sub'>Hujan ${x.rain}%</div>${x===b?"<span class='chip ok'>Terbaik untuk jemur</span>":''}</div>`).join('')})();
// Asisten
const KB=[[/jamur/,'Pisahkan butir berjamur segera, keringkan sisanya sampai kadar air aman (jagung dan padi 14%, kedelai dan kopi 12%), lalu simpan di tempat berventilasi dengan kelembapan di bawah 70%.'],[/jagung/,'Jagung aman disimpan pada kadar air 14%. Jemur 2 sampai 3 hari, balik tiap jam, dan simpan dalam karung bersih di atas palet.'],[/padi|gabah/,'Gabah perlu dijemur sampai 14% sebelum digiling. Sebar tipis 3 sampai 4 cm dan balik tiap 45 sampai 60 menit.'],[/kedelai/,'Kedelai butuh kadar air sekitar 12%. Hindari terik berlebihan karena kulitnya mudah retak. Jemur pagi dan sore.'],[/kopi/,'Biji kopi ideal 12%. Jemur di rak atau para-para, bukan langsung di tanah, dan jaga lapisan tetap tipis agar kering merata.'],[/hujan|cuaca/,'Saat hujan atau kelembapan di atas 88%, jangan menjemur. Pakai pengering mekanis 45 sampai 50°C atau tutup panen dengan terpal. Lihat prakiraan 5 hari di tab Pantau gudang.'],[/simpan|gudang|karung/,'Simpan di tempat kering dan berventilasi, di atas palet, jauh dari dinding. Jaga kelembapan di bawah 70% dan cek tiap minggu.'],[/air|kering|jemur/,'Ukur kadar air dulu, lalu bandingkan dengan batas aman komoditas. Makin jauh di atas batas, makin besar susut. Coba di tab Hitung.'],[/rugi|harga|nilai|untung/,'Kerugian dihitung dari berat panen, persentase susut, dan harga per kilogram. Tab Hitung juga menampilkan tambahan pendapatan jika Anda mengikuti rekomendasi.'],[/^(halo|hai|hi)\b|selamat/,'Halo! Ada yang bisa saya bantu soal panen Anda?']];
function answer(q){q=q.toLowerCase();
if(/hasil|hitung|susut|ringkas/.test(q))return cur?'Hitungan terakhir Anda: '+NM[cur.kom]+' '+cur.w.toLocaleString('id-ID')+' kg, kadar air '+cur.m+'%. Perkiraan susut '+pc(cur.loss)+' atau '+rp(cur.val)+'. Jika mengikuti rekomendasi, sekitar '+rp(cur.saved)+' bisa diselamatkan.':'Anda belum menghitung apa pun. Buka tab Hitung dulu.';
const k=KB.find(x=>x[0].test(q));return k?k[1]:'Saya belum paham pertanyaan itu. Coba tanya tentang jagung, padi, kedelai, kopi, jamur, penyimpanan, cuaca, atau hasil hitung Anda.'}
function add(c,t){const m=document.createElement('div');m.className='msg '+c;m.textContent=t;$('chat').appendChild(m);$('chat').scrollTop=1e9;return m}
function botSay(t){const m=add('bot','');m.innerHTML="<span class='dots'><i></i><i></i><i></i></span>";setTimeout(()=>{m.textContent=t;$('chat').scrollTop=1e9},650)}
function ask(q){q=q.trim();if(!q)return;add('me',q);$('ci').value='';botSay(answer(q))}
$('cs').onclick=()=>ask($('ci').value);$('ci').addEventListener('keydown',e=>{if(e.key==='Enter')ask($('ci').value)});
$('chips').innerHTML=['Bagaimana mencegah jamur?','Cara simpan jagung','Ringkas hasil hitung saya','Kalau hujan bagaimana?'].map(x=>`<button>${x}</button>`).join('');
$('chips').onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)};
render();route();
setTimeout(calc,400);
