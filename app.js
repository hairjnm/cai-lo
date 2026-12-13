const P={home:'M3 10.5 12 3l9 7.5V21H3z',habits:'M4 22V4M4 4h13l-2 4 2 4H4',acts:'M22 12h-4l-3 9L9 3l-3 9H2',stats:'M12 20V10M18 20V4M6 20v-4',ach:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 23l5-3 5 3-1.2-9.1',prefs:'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',moon:'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',plus:'M12 5v14M5 12h14',check:'M20 6 9 17l-5-5',minus:'M5 12h14',trash:'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',edit:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',l:'M15 18l-6-6 6-6',r:'M9 18l6-6-6-6'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const KEY='cailo.v2',$=s=>document.querySelector(s);
const today=()=>new Date(Date.now()+252e5).toISOString().slice(0,10); // giờ Việt Nam UTC+7
const add=(d,n)=>{const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
const diff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS=['Physical Activity','Nutrition','Personal Development'];
function seed(){
 const t=today(),A=[['walk','Walking','bước',8000,1000,0],['gym','Gym','buổi',1,1,0],['exercise','Exercise','phút',30,15,0],['protein','Protein','g',100,20,1],['meat','Meat','g',150,50,1],['water','Water','ml',2000,250,1],['meals','Balanced Meals','bữa',3,1,1],['reading','Reading','phút',30,10,2],['learning','Learning','phút',45,15,2],['sleep','Sleep','giờ',8,1,2]];
 const acts=A.map(a=>({id:a[0],name:a[1],unit:a[2],goal:a[3],step:a[4],cat:CATS[a[5]]}));
 const log={},ci={};
 
 return{theme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',name:'',j:{name:'Hành trình của tôi',goal:'Sống lành mạnh hơn mỗi ngày',start:t},acts,log,ci}
}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const norm=s=>{s.theme=s.theme||'light';s.ci=s.ci||{};s.rest=s.rest||{};s.notes=s.notes||{};s.ev=s.ev||{};s.j.target=s.j.target||30;return s};S=norm(S||seed());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let cm=today().slice(0,7),ts,ob={freq:'',types:[],impact:0,steps:'',meat:''};const IM=['Hầu như không','Ít','Vừa phải','Nhiều','Rất nhiều'];const wk=()=>{const t=today();let s=0;for(let i=0;i<7;i++)s+=S.ev[add(t,-i)]||0;return s};const clr=t=>{const L=Object.keys(S.ev).filter(d=>S.ev[d]>0&&d<=t).sort().pop();return L?diff(L,t):(S.j.start<=t?diff(S.j.start,t)+1:0)};const cmp=()=>{const w=wk(),f=S.prof.freq;return w===f?`Bằng mức ban đầu (${f}/tuần)`:w<f?`Giảm ${Math.round((f-w)/f*100)}% so với mức ban đầu (${f}/tuần)`:'Cao hơn mức ban đầu. Không sao, hãy bắt đầu lại từ hôm nay.'};const rd=()=>[['of','freq'],['os','steps'],['om','meat']].forEach(([i,k])=>{const e=$('#'+i);if(e)ob[k]=e.value});const onb=()=>`<h1>Chào mừng đến với Cai Lọ</h1><p class="sub">Năm câu hỏi để thiết lập mức xuất phát của bạn. Không có đáp án đúng hay sai, và dữ liệu chỉ nằm trên thiết bị này.</p><div class="card mt"><h2>1. Bạn thủ dâm khoảng bao nhiêu lần mỗi tuần?</h2><input id="of" type="number" min="0" max="70" value="${ob.freq}" placeholder="Ví dụ: 5"></div><div class="card mt"><h2>2. Bạn thường xem loại nội dung nào?</h2><div class="row">${['Video','Ảnh','Truyện / văn bản','Livestream','Mạng xã hội','Khác','Không xem nội dung nào'].map(x=>`<button class="btn s ${ob.types.includes(x)?'p':''}" data-a="otype" data-id="${x}">${x}</button>`).join('')}</div></div><div class="card mt"><h2>3. Thói quen này ảnh hưởng đến chất lượng cuộc sống của bạn ở mức nào?</h2><div class="row">${IM.map((x,i)=>`<button class="btn s ${ob.impact===i+1?'p':''}" data-a="oimp" data-id="${i+1}">${x}</button>`).join('')}</div></div><div class="card mt"><h2>4. Mỗi ngày bạn đi bộ khoảng bao nhiêu bước?</h2><input id="os" type="number" min="0" value="${ob.steps}" placeholder="Ví dụ: 4000"></div><div class="card mt"><h2>5. Mỗi ngày bạn ăn khoảng bao nhiêu gram thịt?</h2><input id="om" type="number" min="0" value="${ob.meat}" placeholder="Ví dụ: 150"></div><div class="row" style="justify-content:flex-end;margin-top:24px"><button class="btn p" data-a="obs">${ic('check')}Bắt đầu hành trình</button></div>`;
const toast=m=>{const e=$('#ts');e.textContent=m;e.className='on';clearTimeout(ts);ts=setTimeout(()=>e.className='',2200)};
const val=(d,id)=>(S.log[d]||{})[id]||0;
const done=(d,a)=>val(d,a.id)>=a.goal;
const nDone=d=>S.acts.filter(a=>done(d,a)).length;
function runs(set){const k=Object.keys(set).sort();let best=0,c=0,p=null;k.forEach(d=>{c=p&&diff(p,d)===1?c+1:1;best=Math.max(best,c);p=d});return best}
function streak(){let d=today(),c=0;if(!S.ci[d])d=add(d,-1);while(S.ci[d]||S.rest[d]){if(S.ci[d])c++;d=add(d,-1)}return c}
function longest(){const k=Object.keys({...S.ci,...S.rest}).sort();let b=0,c=0,p=null;k.forEach(d=>{if(p&&diff(p,d)!==1)c=0;if(S.ci[d])c++;b=Math.max(b,c);p=d});return b}
function aS(a){let d=today(),c=0;if(!done(d,a))d=add(d,-1);while(done(d,a)){c++;d=add(d,-1)}return c}
const actDays=()=>{const o={};Object.keys(S.log).forEach(d=>{if(nDone(d))o[d]=1});return o};
const totDone=()=>Object.keys(S.log).reduce((s,d)=>s+nDone(d),0);
const sum=id=>Object.values(S.log).reduce((s,l)=>s+(l[id]||0),0);
const nf=n=>n.toLocaleString('vi-VN');
function greet(){const h=new Date(Date.now()+252e5).getUTCHours();return h<11?'Chào buổi sáng':h<14?'Chào buổi trưa':h<18?'Chào buổi chiều':'Chào buổi tối'}
function bars(vals,max){const n=vals.length,w=n*20;return`<svg class="chart" viewBox="0 0 ${w} 100" preserveAspectRatio="none" role="img">${vals.map((v,i)=>`<rect x="${i*20+4}" y="${100-v/max*96-2}" width="12" height="${v/max*96+2}" rx="2" fill="currentColor" opacity="${v?1:.15}"/>`).join('')}</svg>`}
const wd=d=>['CN','T2','T3','T4','T5','T6','T7'][new Date(d+'T00:00:00Z').getUTCDay()];

const pages={
home(){const t=today(),dm=clr(t),td=nDone(t),n=S.acts.length,on=S.ci[t];
 return`<h1>${greet()}${S.name?', '+esc(S.name):''}</h1><p class="sub">${new Date().toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Ho_Chi_Minh'})}</p>
<div class="card hero"><p class="sub">Your journey starts today.</p><div class="num">${dm}</div><p class="sub">ngày duy trì · ${esc(S.j.name)}</p><div style="margin-top:28px"><button class="btn p" data-a="ci">${ic('check')}${on?'Đã check-in hôm nay':'Quick Check-in'}</button> <button class="btn" data-a="rest">${S.rest[t]?'Đang nghỉ hôm nay':'Hôm nay nghỉ'}</button></div></div>
<div class="grid"><div class="card"><p class="sub">Current streak</p><div class="big">${streak()}</div></div><div class="card"><p class="sub">Longest streak</p><div class="big">${longest()}</div></div><div class="card"><p class="sub">Hoạt động tích cực đã hoàn thành</p><div class="big">${totDone()}</div></div><div class="card"><p class="sub">Hôm nay · ${td}/${n} hoạt động</p><div class="bar"><i style="width:${n?td/n*100:0}%"></i></div><a class="sub" href="#activities">Mở Activities</a></div><div class="card"><p class="sub">Thủ dâm · 7 ngày gần nhất</p><div class="big">${wk()} lần</div><p class="sub" style="font-size:13px">${cmp()}</p><div class="row" style="margin-top:10px"><button class="btn s" data-a="evm" aria-label="Giảm">${ic('minus')}</button><button class="btn s" data-a="ev">${ic('plus')}Ghi nhận hôm nay</button></div></div><div class="card"><p class="sub">Mục tiêu ${S.j.target} ngày</p><div class="big">${Math.min(100,Math.round(Object.keys(S.ci).length/S.j.target*100))}%</div><div class="bar"><i style="width:${Math.min(100,Object.keys(S.ci).length/S.j.target*100)}%"></i></div></div></div><div class="card mt"><h2>Ghi chú hôm nay</h2><textarea id="nt" placeholder="Hôm nay bạn cảm thấy thế nào? Điều gì đã giúp bạn?">${esc(S.notes[t]||'')}</textarea><div class="row" style="margin-top:10px"><button class="btn s" data-a="note">Lưu ghi chú</button></div></div>`},
habits(){const t=today(),[y,m]=cm.split('-').map(Number),w=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,dim=new Date(Date.UTC(y,m,0)).getUTCDate();
 let c=['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<b>${x}</b>`).join('')+'<span></span>'.repeat(w);
 for(let i=1;i<=dim;i++){const d=`${cm}-${String(i).padStart(2,'0')}`;c+=`<button data-a="cid" data-d="${d}" class="${S.ci[d]?'d':''} ${d===t?'t':''} ${S.rest[d]?'r':''}" ${d>t?'disabled':''}>${i}</button>`}
 return`<h1>Habit Tracker</h1><p class="sub">Tiến bộ dài hạn quan trọng hơn sự hoàn hảo. Bỏ lỡ một ngày không làm mất hành trình của bạn.</p>
<div class="card mt"><div class="row between"><div><h2>${esc(S.j.name)}</h2><p class="sub">Mục tiêu: ${esc(S.j.goal||'Chưa đặt')}<br>Bắt đầu: ${S.j.start.split('-').reverse().join('/')} · ${Object.keys(S.ci).length}/${S.j.target} ngày đã check-in</p></div><div class="row"><button class="btn s" data-a="jedit">${ic('edit')}Chỉnh sửa</button><button class="btn s" data-a="jnew">${ic('plus')}Hành trình mới</button></div></div></div>
<div class="card mt"><div class="row between"><h2>${y} · Tháng ${m}</h2><div><button class="ic" data-a="cp" aria-label="Tháng trước">${ic('l')}</button><button class="ic" data-a="cn" aria-label="Tháng sau">${ic('r')}</button></div></div><div class="cal">${c}</div><p class="sub" style="margin-top:12px;font-size:13px">Chạm một ngày để xoay vòng: hoàn thành, ngày nghỉ (nét đứt, vẫn giữ chuỗi), rồi bỏ trống.</p></div>`},
activities(){const t=today();
 return`<div class="row between"><div><h1>Healthy Habits</h1><p class="sub">Những hoạt động nhỏ, đều đặn mỗi ngày.</p></div><button class="btn p" data-a="aadd">${ic('plus')}Thêm hoạt động</button></div>`+CATS.map(c=>{const L=S.acts.filter(a=>a.cat===c);return L.length?`<h2 class="mt">${c}</h2><div class="grid">${L.map(a=>{const v=val(t,a.id);return`<div class="card"><div class="row between"><b style="font-weight:500">${esc(a.name)}</b><span><button class="ic" data-a="aedit" data-id="${a.id}" aria-label="Sửa">${ic('edit')}</button></span></div><p class="sub">${nf(v)} / ${nf(a.goal)} ${esc(a.unit)}${aS(a)?' · chuỗi '+aS(a)+' ngày':''}</p><div class="bar"><i style="width:${Math.min(100,v/a.goal*100)}%"></i></div><div class="row"><button class="btn s" data-a="dec" data-id="${a.id}" aria-label="Giảm">${ic('minus')}</button><button class="btn s" data-a="inc" data-id="${a.id}">${ic('plus')}${nf(a.step)}</button><button class="btn s p" data-a="fin" data-id="${a.id}">${ic('check')}Check-in</button></div><div class="dots" style="margin-top:14px" title="7 ngày gần nhất">${[6,5,4,3,2,1,0].map(i=>`<i class="${done(add(t,-i),a)?'d':''}"></i>`).join('')}</div></div>`}).join('')}</div>`:''}).join('')},
stats(){const t=today(),n=S.acts.length||1,w=[],mo=[];for(let i=6;i>=0;i--)w.push(add(t,-i));for(let i=29;i>=0;i--)mo.push(add(t,-i));
 const rate=Math.round(w.reduce((s,d)=>s+nDone(d),0)/(7*n)*100),T=[['Tổng buổi gym',sum('gym')+' buổi'],['Tổng thời gian đi bộ',nf(sum('walk'))+' bước'],['Tổng protein',nf(sum('protein'))+' g'],['Đọc sách và học tập',nf(sum('reading')+sum('learning'))+' phút']];
 return`<h1>Statistics</h1><p class="sub">Số hoạt động hoàn thành mục tiêu mỗi ngày.</p>
<div class="grid"><div class="card"><p class="sub">Tỷ lệ hoàn thành 7 ngày</p><div class="big">${rate}%</div><div class="bar"><i style="width:${rate}%"></i></div></div>${T.map(x=>`<div class="card"><p class="sub">${x[0]}</p><div class="big" style="font-size:28px">${x[1]}</div></div>`).join('')}</div>
<div class="card mt"><h2>Tiến độ so với ban đầu</h2><div class="cal" style="grid-template-columns:2fr 1fr 1fr;gap:10px 8px;margin-top:8px"><b style="text-align:left">Chỉ số</b><b>Ban đầu</b><b>7 ngày qua</b>${(()=>{const av=id=>Math.round(w.reduce((s,d)=>s+val(d,id),0)/7);return [['Thủ dâm (lần/tuần)',S.prof.freq,wk()],['Bước chân/ngày',nf(S.prof.steps),nf(av('walk'))],['Thịt/ngày (g)',nf(S.prof.meat),nf(av('meat'))],['Ảnh hưởng đến cuộc sống',IM[S.prof.impact-1],'Làm lại ở Settings']].map(r=>`<span>${r[0]}</span><span style="text-align:center">${r[1]}</span><span style="text-align:center">${r[2]}</span>`).join('')})()}</div></div><div class="card mt"><h2>Theo tuần</h2>${bars(w.map(nDone),n)}<div class="row between sub" style="font-size:12px">${w.map(d=>`<span>${wd(d)}</span>`).join('')}</div></div>
<div class="card mt"><h2>Theo tháng</h2>${bars(mo.map(nDone),n)}<div class="row between sub" style="font-size:12px"><span>30 ngày trước</span><span>Hôm nay</span></div></div><div class="card mt"><h2>12 tuần gần nhất</h2><div class="heat">${(()=>{const t=today(),N=S.acts.length||1,s=add(t,-((new Date(t+'T00:00:00Z').getUTCDay()+6)%7)-77);let h='';for(let i=0;i<84;i++){const d=add(s,i),n=nDone(d);h+=d>t?'<i style="opacity:0"></i>':`<i class="${n?'':'z'}" title="${d}" style="opacity:${n?.25+.75*n/N:1}"></i>`}return h})()}</div><p class="sub" style="font-size:12px;margin-top:10px">Càng đậm là càng nhiều hoạt động hoàn thành.</p></div>`},
achievements(){const l=longest(),c=Object.keys(S.ci).length,k=runs(actDays());
 const B=[['First Step','Hoàn thành ngày đầu tiên',c>=1],['7 Days','Duy trì mục tiêu 7 ngày',l>=7],['14 Days','Duy trì mục tiêu 14 ngày',l>=14],['30 Days','Duy trì mục tiêu 30 ngày',l>=30],['Consistency','Hoàn thành hoạt động tích cực 5 ngày liên tiếp',k>=5],['Full Day','Hoàn thành toàn bộ hoạt động trong một ngày',Object.keys(S.log).some(d=>S.acts.length&&nDone(d)===S.acts.length)],['Active 100','100 hoạt động tích cực đã hoàn thành',totDone()>=100],['60 Days','Duy trì mục tiêu 60 ngày',l>=60]];
 return`<h1>Achievements</h1><p class="sub">${B.filter(b=>b[2]).length}/${B.length} thành tựu đã mở khóa.</p><div class="grid">${B.map(b=>`<div class="card bdg ${b[2]?'on':''}"><div class="ring">${ic(b[2]?'ach':'minus')}</div><b style="font-weight:500">${b[0]}</b><p class="sub">${b[1]}</p></div>`).join('')}</div>`},
prefs(){return`<h1>Settings</h1><div class="card mt"><div class="row between"><div><h2>Giao diện</h2><p class="sub">Chuyển giữa chế độ sáng và tối.</p></div><button class="btn" data-a="theme">${ic(S.theme==='dark'?'sun':'moon')}${S.theme==='dark'?'Light mode':'Dark mode'}</button></div></div>
<div class="card mt"><h2>Tên của bạn</h2><div class="row"><input id="nm" value="${esc(S.name)}" placeholder="Tên hiển thị" style="max-width:260px"><button class="btn" data-a="name">Lưu</button></div></div>
<div class="card mt"><h2>Dữ liệu</h2><p class="sub">Dữ liệu chỉ nằm trên thiết bị này, không gửi đi đâu.</p><div class="row" style="margin-top:12px"><button class="btn" data-a="redo">Làm lại khảo sát</button><button class="btn" data-a="bk">Sao lưu / Khôi phục</button><button class="btn" data-a="reset">${ic('trash')}Xóa toàn bộ dữ liệu</button></div></div>`}};

const NAV=[['home','Dashboard'],['habits','Habits'],['activities','Activities'],['stats','Statistics'],['achievements','Achievements']];
function render(){document.documentElement.dataset.theme=S.theme;document.body.className=S.prof?'':'ob';if(!S.prof){$('#side').innerHTML='';$('#bot').innerHTML='';$('#m').innerHTML=onb();return}const r=pages[location.hash.slice(1)]?location.hash.slice(1):'home';
 const nv=(k,l,i)=>`<a class="nav ${r===k?'on':''}" href="#${k}">${ic(i||k==='home'?'home':{habits:'habits',activities:'acts',stats:'stats',achievements:'ach',prefs:'prefs'}[k])}${l}</a>`;
 const I={home:'home',habits:'habits',activities:'acts',stats:'stats',achievements:'ach',prefs:'prefs'};
 const a=(k,l)=>`<a class="nav ${r===k?'on':''}" href="#${k}">${ic(I[k])}<span>${l}</span></a>`;
 $('#side').innerHTML=`<div class="logo">Cai Lọ</div>`+NAV.map(n=>a(...n)).join('')+`<div class="sp"></div>`+a('prefs','Settings');
 $('#bot').innerHTML=NAV.map(n=>a(n[0],n[1].replace('Dashboard','Home').replace('Statistics','Stats').replace('Achievements','Badges'))).join('')+a('prefs','Cài đặt');
 const m=$('#m');m.innerHTML=pages[r]()+(r==='home'?'<p class="sub" style="text-align:center;margin-top:48px">Don’t just quit. Become better.</p>':'')}
function modal(h){$('#md').innerHTML=h;$('#ov').className='on';const i=$('#md input');i&&i.focus()}
const close=()=>$('#ov').className='';
const v=id=>$('#'+id).value.trim();
function actForm(a){a=a||{name:'',goal:'',unit:'',step:'',cat:CATS[0]};
 modal(`<h2>${a.id?'Sửa hoạt động':'Thêm hoạt động'}</h2><label>Tên</label><input id="fn" value="${esc(a.name)}"><label>Nhóm</label><select id="fc">${CATS.map(c=>`<option ${c===a.cat?'selected':''}>${c}</option>`).join('')}</select><div class="row" style="flex-wrap:nowrap;align-items:flex-end"><div><label>Mục tiêu/ngày</label><input id="fg" type="number" min="1" value="${a.goal}"></div><div><label>Đơn vị</label><input id="fu" value="${esc(a.unit)}"></div><div><label>Mỗi lần +</label><input id="fs" type="number" min="1" value="${a.step}"></div></div><div class="row between" style="margin-top:20px"><span>${a.id?`<button class="btn" data-a="adel" data-id="${a.id}">${ic('trash')}Xóa</button>`:''}</span><span class="row"><button class="btn" data-a="x">Hủy</button><button class="btn p" data-a="asave" data-id="${a.id||''}">Lưu</button></span></div>`)}
function jForm(nw){const j=nw?{name:'',goal:'',start:today()}:S.j;
 modal(`<h2>${nw?'Bắt đầu hành trình mới':'Chỉnh sửa hành trình'}</h2><label>Tên hành trình</label><input id="jn" value="${esc(j.name)}"><label>Mục tiêu cá nhân</label><input id="jg" value="${esc(j.goal)}"><label>Ngày bắt đầu</label><input id="js" type="date" value="${j.start}" max="${today()}"><label>Mục tiêu (số ngày)</label><input id="jt" type="number" min="1" value="${j.target||30}">${nw?'<p class="sub" style="margin-top:12px;font-size:13px">Lịch check-in của hành trình cũ sẽ được làm mới. Dữ liệu hoạt động vẫn được giữ.</p>':''}<div class="row" style="justify-content:flex-end;margin-top:20px"><button class="btn" data-a="x">Hủy</button><button class="btn p" data-a="jsave" data-n="${nw?1:0}">Lưu</button></div>`)}
const confirmM=(t,p,a,id)=>modal(`<h2>${t}</h2><p class="sub">${p}</p><div class="row" style="justify-content:flex-end;margin-top:20px"><button class="btn" data-a="x">Hủy</button><button class="btn p" data-a="${a}" data-id="${id||''}">Xác nhận</button></div>`);
document.addEventListener('click',e=>{if(e.target.id==='ov')return close();const b=e.target.closest('[data-a]');if(!b)return;
 const a=b.dataset.a,id=b.dataset.id,t=today(),A=S.acts.find(x=>x.id===id);
 const setv=n=>{(S.log[t]=S.log[t]||{})[id]=Math.max(0,n)};
 if(a==='x')return close();
 if(a==='ci'){if(S.ci[t]){delete S.ci[t];toast('Đã bỏ check-in hôm nay')}else{S.ci[t]=1;delete S.rest[t];toast('Đã check-in. Một ngày nữa trên hành trình.')}}
 else if(a==='cid'){const d=b.dataset.d;if(S.ci[d]){delete S.ci[d];S.rest[d]=1}else if(S.rest[d])delete S.rest[d];else S.ci[d]=1}
 else if(a==='ev'){S.ev[t]=(S.ev[t]||0)+1;toast('Đã ghi nhận. Mỗi ngày là một khởi đầu mới.')}
 else if(a==='evm')S.ev[t]=Math.max(0,(S.ev[t]||0)-1);
 else if(a==='otype'){rd();const i=ob.types.indexOf(id);if(i>=0)ob.types.splice(i,1);else ob.types=id==='Không xem nội dung nào'?[id]:[...ob.types.filter(x=>x!=='Không xem nội dung nào'),id]}
 else if(a==='oimp'){rd();ob.impact=+id}
 else if(a==='redo'){ob={freq:'',types:[],impact:0,steps:'',meat:''};S.prof=null;location.hash='home'}
 else if(a==='obs'){rd();if(ob.freq===''||ob.steps===''||ob.meat===''||!ob.impact||!ob.types.length)return toast('Hãy trả lời đủ 5 câu hỏi');const st=+ob.steps,me=+ob.meat;S.prof={freq:+ob.freq,types:ob.types,impact:ob.impact,steps:st,meat:me,date:t};const g=(k,x)=>{const q=S.acts.find(y=>y.id===k);if(q)q.goal=x};g('walk',Math.min(10000,Math.max(3000,Math.ceil(st*1.2/500)*500)));g('meat',Math.max(50,Math.round(me/10)*10));toast('Đã thiết lập. Chúc bạn một khởi đầu nhẹ nhàng.')}
 else if(a==='rest'){if(S.rest[t]){delete S.rest[t];toast('Đã bỏ ngày nghỉ')}else{S.rest[t]=1;delete S.ci[t];toast('Nghỉ ngơi cũng là một phần của hành trình. Chuỗi vẫn được giữ.')}}
 else if(a==='note'){const x=$('#nt').value.trim();x?S.notes[t]=x:delete S.notes[t];toast('Đã lưu ghi chú')}
 else if(a==='bk')return modal(`<h2>Sao lưu và khôi phục</h2><p class="sub">Sao chép nội dung bên dưới để lưu lại, hoặc dán bản sao lưu vào đây rồi khôi phục.</p><textarea id="bj" style="margin-top:12px;font-size:12px">${esc(JSON.stringify(S))}</textarea><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="bcp">Sao chép</button><button class="btn p" data-a="brs">Khôi phục</button></div>`);
 else if(a==='bcp'){const x=$('#bj');x.select();try{navigator.clipboard.writeText(x.value).then(()=>toast('Đã sao chép'),()=>{document.execCommand('copy');toast('Đã sao chép')})}catch(_){document.execCommand('copy');toast('Đã sao chép')}return}
 else if(a==='brs'){try{const o=JSON.parse($('#bj').value);if(!Array.isArray(o.acts)||typeof o.log!=='object'||!o.j)throw 0;S=norm(o);close();toast('Đã khôi phục dữ liệu')}catch(_){return toast('Bản sao lưu không hợp lệ')}}
 else if(a==='cp'||a==='cn'){const[y,m]=cm.split('-').map(Number),d=new Date(Date.UTC(y,m-1+(a==='cn'?1:-1),1));cm=d.toISOString().slice(0,7)}
 else if(a==='inc'){setv(val(t,id)+A.step);if(done(t,A)&&val(t,id)-A.step<A.goal)toast(A.name+': đã đạt mục tiêu')}
 else if(a==='dec')setv(val(t,id)-A.step);
 else if(a==='fin'){setv(Math.max(A.goal,val(t,id)));toast(A.name+': đã check-in')}
 else if(a==='aadd')return actForm();
 else if(a==='aedit')return actForm(A);
 else if(a==='asave'){const n=v('fn'),g=+v('fg'),s=+v('fs')||1;if(!n||!(g>0))return toast('Nhập tên và mục tiêu lớn hơn 0');
  const o={name:n,cat:v('fc'),goal:g,unit:v('fu'),step:s};if(id)Object.assign(A,o);else S.acts.push({id:uid(),...o});close();toast('Đã lưu hoạt động')}
 else if(a==='adel')return confirmM('Xóa hoạt động?','Lịch sử của hoạt động này cũng sẽ bị xóa.','adel2',id);
 else if(a==='adel2'){S.acts=S.acts.filter(x=>x.id!==id);close();toast('Đã xóa hoạt động')}
 else if(a==='jedit')return jForm(0);
 else if(a==='jnew')return jForm(1);
 else if(a==='jsave'){const n=v('jn'),s=v('js');if(!n||!s)return toast('Nhập tên và ngày bắt đầu');S.j={name:n,goal:v('jg'),start:s>t?t:s,target:+v('jt')||30};if(b.dataset.n==='1')S.ci={};close();toast('Đã lưu hành trình')}
 else if(a==='theme')S.theme=S.theme==='dark'?'light':'dark';
 else if(a==='name'){S.name=v('nm');toast('Đã lưu tên')}
 else if(a==='sample')return confirmM('Nạp dữ liệu mẫu?','Dữ liệu hiện tại sẽ được thay bằng dữ liệu mẫu.','sample2');
 else if(a==='sample2'){const th=S.theme;S=norm(seed());S.theme=th;close();toast('Đã nạp dữ liệu mẫu')}
 else if(a==='reset')return confirmM('Xóa toàn bộ dữ liệu?','Hành trình, hoạt động và lịch sử sẽ bị xóa khỏi thiết bị này. Không thể hoàn tác.','reset2');
 else if(a==='reset2'){const th=S.theme;S=norm(seed());S.theme=th;close();toast('Đã xóa dữ liệu')}
 save();render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();else if(!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&$('#ov').className!=='on'){const i='12345'.indexOf(e.key);if(i>=0)location.hash=NAV[i][0];else if(e.key==='t'){S.theme=S.theme==='dark'?'light':'dark';save();render()}}});
addEventListener('hashchange',()=>{scrollTo(0,0);render()});
render();
