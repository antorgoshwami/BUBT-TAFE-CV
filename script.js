const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEC=[
 {k:'education',t:'Education',n:'Add education',f:[['school','Institution'],['period','Period'],['degree','Degree','w'],['details','Details (one per line)','t']]},
 {k:'experience',t:'Experience',n:'Add experience',f:[['role','Role'],['period','Period'],['org','Organization','w'],['details','What you did (one per line)','t']]},
 {k:'publications',t:'Publications & projects',n:'Add item',f:[['title','Title','w'],['venue','Venue or link'],['status','Status']]},
 {k:'certs',t:'Certifications',n:'Add certification',f:[['title','Certificate','w'],['issuer','Issuer'],['year','Year']]},
 {k:'skills',t:'Skills',n:'Add skill group',f:[['label','Group (e.g. Languages)'],['items','Skills, comma separated']]},
 {k:'activities',t:'Activities',n:'Add activity',f:[['title','Activity'],['org','Organization'],['details','Details (one per line)','t']]}
];
const blank=()=>({p:{name:'',email:'',phone:'',address:'',links:'',objective:''},education:[{school:'',period:'',degree:'',details:''}],experience:[{role:'',period:'',org:'',details:''}],publications:[{title:'',venue:'',status:''}],certs:[{title:'',issuer:'',year:''}],skills:[{label:'',items:''}],activities:[{title:'',org:'',details:''}],tpl:'classic',ac:'#0b2545'});
let S;
try{S=JSON.parse(localStorage.getItem('tafe-cv-v2')||'null')}catch(e){S=null}
if(!S||!S.p)S=blank();
const save=()=>{try{localStorage.setItem('tafe-cv-v2',JSON.stringify(S))}catch(e){}};

const placeholders={name:'Rahim Uddin',email:'name@email.com',phone:'+880 1XXX-XXXXXX',address:'Dhaka, Bangladesh',links:'linkedin.com/in/yourname',objective:'Briefly describe your goals and experience',school:'Bangladesh University of Business & Technology',degree:'B.Sc in Computer Science',period:'2021 – 2025',details:'Add relevant details',role:'Job title',org:'Organization name',title:'Title or activity',venue:'Venue or link',status:'Published, accepted, etc.',issuer:'Issuing organization',year:'2025',label:'e.g. Languages',items:'Python, JavaScript'};
const fld=(attr,lab,val,kind,key='')=>`<div class="f ${kind==='w'||kind==='t'?'w':''}"><label>${lab}</label>${kind==='t'?`<textarea ${attr} placeholder="${esc(placeholders[key]||'Add details')}">${esc(val)}</textarea>`:`<input ${attr} value="${esc(val)}" placeholder="${esc(placeholders[key]||'')}">`}</div>`;
function editor(){
 const P=S.p;
 let h=`<details class="card" open><summary>Personal details</summary><div class="grid">
 ${fld('data-p="name"','Full name',P.name,'w','name')}${fld('data-p="email"','Email',P.email,'','email')}${fld('data-p="phone"','Phone',P.phone,'','phone')}
 ${fld('data-p="address"','Address',P.address,'w','address')}${fld('data-p="links"','Links (one per line: LinkedIn, GitHub, portfolio)',P.links,'t','links')}
 ${fld('data-p="objective"','Objective or summary',P.objective,'t','objective')}</div></details>`;
 SEC.forEach(s=>{
  const L=S[s.k];
  h+=`<details class="card" ${L.length?'open':''}><summary>${s.t}<small>${L.filter(it=>Object.values(it).some(v=>String(v).trim())).length} added</small></summary>`;
  L.forEach((it,i)=>{
   h+=`<div class="ent"><div class="grid">${s.f.map(([f,lab,kd])=>fld(`data-s="${s.k}" data-i="${i}" data-f="${f}"`,lab,it[f],kd,f)).join('')}</div>
   <div class="tools"><button data-a="up" data-s="${s.k}" data-i="${i}" aria-label="Move up">↑</button><button data-a="dn" data-s="${s.k}" data-i="${i}" aria-label="Move down">↓</button><button data-a="rm" data-s="${s.k}" data-i="${i}">Remove</button></div></div>`;
  });
  h+=`<button class="add" data-a="add" data-s="${s.k}">+ ${s.n}</button></details>`;
 });
 $('#editor').innerHTML=h;
}
const bul=t=>{const l=String(t||'').split('\n').filter(x=>x.trim());return l.length?`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''};
const row=(a,b)=>`<div class="row"><b>${esc(a)}</b><span>${esc(b)}</span></div>`;
const R={
 education:i=>`<div class="it">${row(i.school,i.period)}${i.degree?`<div class="sub">${esc(i.degree)}</div>`:''}${bul(i.details)}</div>`,
 experience:i=>`<div class="it">${row(i.role,i.period)}${i.org?`<div class="sub">${esc(i.org)}</div>`:''}${bul(i.details)}</div>`,
 publications:i=>`<div class="it"><b>${esc(i.title)}</b><div class="sub">${esc([i.venue,i.status].filter(Boolean).join(' · '))}</div></div>`,
 certs:i=>`<div>• <b>${esc(i.title)}</b>${i.issuer||i.year?' — '+esc([i.issuer,i.year].filter(Boolean).join(', ')):''}</div>`,
 skills:i=>`<div><b>${esc(i.label)}${i.label?':':''}</b> ${esc(i.items)}</div>`,
 activities:i=>`<div class="it">${row(i.title,i.org)}${bul(i.details)}</div>`
};
function preview(){
 const P=S.p,pp=$('#paper');
 pp.className='paper '+S.tpl;pp.style.setProperty('--ac',S.ac);
 const links=String(P.links||'').split('\n').map(x=>x.trim()).filter(Boolean);
 const ct=[P.address,P.email,P.phone,...links].filter(Boolean).map(esc).join(' · ');
 if(!P.name&&!ct&&!P.objective&&!SEC.some(s=>S[s.k].some(it=>Object.values(it).some(v=>String(v).trim())))){pp.innerHTML='<div class="empty">Start typing on the left. Your CV appears here.</div>';return}
 let o=`<header><h1>${esc(P.name)||'Your name'}</h1><div class="ct">${ct}</div></header>`;
 if(P.objective)o+=`<h2>Objective</h2><p>${esc(P.objective)}</p>`;
 SEC.forEach(s=>{
  const L=S[s.k].filter(it=>Object.values(it).some(v=>String(v).trim()));
  if(L.length)o+=`<h2>${s.t}</h2>`+L.map(it=>`<div class="it">${R[s.k](it)}</div>`).join('');
 });
 pp.innerHTML=o;
}
const ed=$('#editor');
ed.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset.p)S.p[t.dataset.p]=t.value;
 else if(t.dataset.s)S[t.dataset.s][+t.dataset.i][t.dataset.f]=t.value;
 else return;
 save();preview();
});
ed.addEventListener('click',e=>{
 const b=e.target.closest('button[data-a]');if(!b)return;
 const s=SEC.find(x=>x.k===b.dataset.s),L=S[b.dataset.s],i=+b.dataset.i,a=b.dataset.a;
 if(a==='add')L.push(Object.fromEntries(s.f.map(f=>[f[0],''])));
 if(a==='rm')L.splice(i,1);
 if(a==='up'&&i>0)[L[i-1],L[i]]=[L[i],L[i-1]];
 if(a==='dn'&&i<L.length-1)[L[i+1],L[i]]=[L[i],L[i+1]];
 save();editor();preview();
 ed.querySelectorAll('details.card').forEach(d=>{if(d.querySelector(`[data-s="${b.dataset.s}"]`)||d.textContent.includes(s.t))if(d.querySelector('summary').firstChild.textContent===s.t)d.open=true});
});
$('#tpl').onchange=e=>{S.tpl=e.target.value;save();preview()};
$('#ac').oninput=e=>{S.ac=e.target.value;save();preview()};
$('#clear').onclick=()=>{if(confirm('Remove everything from this CV?')){S=blank();sync()}};
const originalTitle=document.title;
$('#print').onclick=()=>{document.title=(S.p.name.trim()?S.p.name.trim()+' - CV':'CV');window.print()};
document.addEventListener('afterprint',()=>{document.title=originalTitle});
function sync(){save();$('#tpl').value=S.tpl;$('#ac').value=S.ac;editor();preview()}
sync();
