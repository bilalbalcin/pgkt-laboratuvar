'use strict';
const $=id=>document.getElementById(id), C=CATALOG, U=Ilke;
let records=U.newRecords(C), selected=null, page=0, baseline=JSON.stringify(U.payload(C,records));
const taskMap=new Map(C.tasks.map(t=>[t.id,t])), pMap=new Map(C.principles.map(p=>[p.id,p]));
const statuses={blank:'Boş',draft:'Taslak',pending:'İncelenmedi',complete:'Alanları tamam'};
const esc=x=>String(x??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const badge=(klass,label)=>'<span class="tag-'+esc(klass)+'">'+esc(label)+'</span>';
function option(el,val,label){let o=document.createElement('option');o.value=val;o.textContent=label;el.append(o)}
for(const m of new Set(C.tasks.map(t=>t.module)))option($('module'),m,m);
for(const p of C.principles)option($('principle'),p.id,p.id+' · '+p.name);
for(const [k,v] of Object.entries(U.proposals))option($('proposal'),k,v);
for(const [k,v] of Object.entries(U.choices))option($('decision'),k,v);
const pageSize=20;
function getFilter(){return Object.fromEntries(['module','principle','proposal','state','q'].map(k=>[k,$(k).value]))}
function updateCounts(){let counts={blank:0,complete:0,draft:0,pending:0};for(let r of Object.values(records))counts[U.state(r)]++;$('nComplete').textContent=counts.complete;$('nDraft').textContent=counts.draft+counts.pending}
function render(){const list=U.filter(C,records,getFilter());const pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.min(page,pages-1);const body=$('grid').querySelector('tbody');body.innerHTML=list.slice(page*pageSize,(page+1)*pageSize).map(c=>{let t=taskMap.get(c.task),p=pMap.get(c.principle),s=U.state(records[c.id]);return '<tr><td><strong>'+esc(t.id)+'</strong><br>'+esc(t.title)+'<br><small>'+esc(t.module)+'</small></td><td>'+esc(p.id+' · '+p.name)+'</td><td>'+badge(c.proposal.toLowerCase(),U.proposals[c.proposal])+'</td><td>'+badge(s,statuses[s])+'</td><td><button data-id="'+esc(c.id)+'" aria-label="'+esc(t.id+' '+p.id+' hücresini incele')+'">Aç</button></td></tr>'}).join('')||'<tr><td colspan="5">Bu filtreyle eşleşen hücre yok.</td></tr>'; $('filtered').textContent=list.length+' / '+C.cells.length+' hücre';$('page').textContent=(page+1)+' / '+pages;$('prev').disabled=page===0;$('next').disabled=page>=pages-1;updateCounts()}
function uiRecord(){return Object.fromEntries(['decision','evidence','location','rationale'].map(k=>[k,$(k).value]))}
function store(){if(!selected)return;records[selected]=uiRecord();$('recordState').textContent='Çalışma belleği: '+statuses[U.state(records[selected])]+'. Dosyaya kaydetmek için JSON indirin.';updateCounts()}
function open(id){store();let c=C.cells.find(x=>x.id===id);if(!c)return;selected=id;let t=taskMap.get(c.task),p=pMap.get(c.principle);$('cellTitle').textContent=t.id+' · '+t.title+' / '+p.id+' — '+p.name;$('pQuestion').textContent=p.question;$('taskLink').href='../../'+t.path;$('sources').innerHTML=c.source.map(e=>'<div class="sourcebox"><code>'+esc(e.path+' / '+e.location)+'</code><blockquote>'+esc(e.excerpt)+'</blockquote></div>').join('');$('cellProposal').innerHTML=badge(c.proposal.toLowerCase(),U.proposals[c.proposal]);$('cellRationale').textContent=c.rationale;$('cellCheck').textContent=c.check;for(const [k,v] of Object.entries(records[id]))$(k).value=v;$('detail').hidden=false;$('recordState').textContent=statuses[U.state(records[id])];$('detail').focus();$('detail').scrollIntoView({block:'start'})}
$('grid').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b&&$('grid').contains(b))open(b.dataset.id)});
for(const k of ['module','principle','proposal','state','q'])$(k).addEventListener(k==='q'?'input':'change',()=>{store();page=0;render()});
for(const k of ['decision','evidence','location','rationale'])$(k).addEventListener(k==='decision'?'change':'input',store);
$('prev').onclick=()=>{store();page--;render()};$('next').onclick=()=>{store();page++;render()};$('save').onclick=()=>{store();render()};$('close').onclick=()=>{store();selected=null;$('detail').hidden=true;render();$('grid').focus()};
$('clear').onclick=()=>{if(!selected||!confirm('Bu hücrenin bağımsız kaydını temizlemek istiyor musunuz?'))return;for(const [k,v] of Object.entries(U.blank()))$(k).value=v;store();render()};
function download(name,data,type){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
$('exportJson').onclick=()=>{store();const data=U.payload(C,records);download('PGKT_ILKE_KARAR_V2.13.12.json',JSON.stringify(data,null,2),'application/json');$('ioStatus').textContent='JSON indirme başlatıldı. Cihazınızda kaydedildiğini doğrulayın.'};
$('exportCsv').onclick=()=>{store();download('PGKT_ILKE_KANIT_V2.13.12.csv',U.csv(C,records),'text/csv;charset=utf-8');$('ioStatus').textContent='CSV indirme başlatıldı. Yeniden açmak için ayrıca JSON saklayın.'};
$('importJson').onchange=async()=>{const f=$('importJson').files[0];if(!f)return;$('importJson').disabled=true;try{if(f.size>20*1024*1024)throw Error('Dosya 20 MB sınırını aşıyor.');const incoming=U.read(C,JSON.parse(await f.text()));store();let out=U.merge(C,records,incoming);records=out.records;if(selected){for(const [k,v] of Object.entries(records[selected]))$(k).value=v;$('recordState').textContent=statuses[U.state(records[selected])]}render();$('ioStatus').textContent='Eklendi: '+out.added+' · Özdeş: '+out.same+' · Çakışma (mevcut korundu): '+out.conflicts+' · Boş atlandı: '+out.skipped}catch(e){$('ioStatus').textContent='İçe aktarılmadı: '+e.message}finally{$('importJson').value='';$('importJson').disabled=false}};
window.addEventListener('beforeunload',e=>{store();if(JSON.stringify(U.payload(C,records))!==baseline){e.preventDefault();e.returnValue=''}});
render();
