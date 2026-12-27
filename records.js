(function(global){
'use strict';
const choices={K:'Koru',R:'Revize et',E:'Ek kanıt iste',U:'Uygulanamaz',N:'Henüz incelenmedi'};
const proposals={K:'Koruma önerisi',R:'Revizyon önerisi',E:'Ek kanıt gerekli'};
const blank=()=>({decision:'',evidence:'',location:'',rationale:''});
const keys=['decision','evidence','location','rationale'];
function same(a,b){return keys.every(k=>a[k]===b[k])}
function empty(c){return same(c,blank())}
function state(c){return empty(c)?'blank':c.decision==='N'?'pending':c.decision&&c.evidence.trim()&&c.location.trim()&&c.rationale.trim()?'complete':'draft'}
function validateRecord(c){if(!c||typeof c!=='object'||Array.isArray(c)||Object.keys(c).length!==4||keys.some(k=>typeof c[k]!=='string'||c[k].length>10000)||!['',...Object.keys(choices)].includes(c.decision))throw Error('Geçersiz karar kaydı');return Object.fromEntries(keys.map(k=>[k,c[k]]))}
function newRecords(catalog){return Object.fromEntries(catalog.cells.map(c=>[c.id,blank()]))}
function payload(catalog,records){return {schema:'pgkt-ilke-kanit-karar-1',version:catalog.version,sourceFingerprint:catalog.sourceFingerprint,cells:catalog.cells.map(c=>({id:c.id,...validateRecord(records[c.id])}))}}
function read(catalog,input){
 if(!input||input.schema!=='pgkt-ilke-kanit-karar-1'||input.version!==catalog.version||input.sourceFingerprint!==catalog.sourceFingerprint||!Array.isArray(input.cells)||input.cells.length!==catalog.cells.length)throw Error('Şema, sürüm, kaynak izi veya hücre sayısı uyuşmuyor.');
 const records=newRecords(catalog), seen=new Set();
 for(const c of input.cells){if(!c||typeof c!=='object'||!Object.hasOwn(records,c.id)||seen.has(c.id))throw Error('Bilinmeyen veya tekrarlı hücre kimliği.');const {id,...rec}=c;records[id]=validateRecord(rec);seen.add(id)}
 return records
}
function merge(catalog,local,incoming){const records=newRecords(catalog);let added=0,sameCount=0,conflicts=0,skipped=0;for(const c of catalog.cells){let a=validateRecord(local[c.id]),b=validateRecord(incoming[c.id]);if(empty(b)){records[c.id]=a;skipped++}else if(same(a,b)){records[c.id]=a;sameCount++}else if(empty(a)){records[c.id]=b;added++}else{records[c.id]=a;conflicts++}}return{records,added,same:sameCount,conflicts,skipped}}
function filter(catalog,records,f){const tasks=new Map(catalog.tasks.map(t=>[t.id,t]));const q=(f.q||'').trim().toLocaleLowerCase('tr');return catalog.cells.filter(c=>{let t=tasks.get(c.task);return(!f.module||t.module===f.module)&&(!f.principle||c.principle===f.principle)&&(!f.proposal||c.proposal===f.proposal)&&(!f.state||state(records[c.id])===f.state)&&(!q||[t.id,t.title,c.rationale,c.check,...c.source.map(e=>e.excerpt)].some(v=>v.toLocaleLowerCase('tr').includes(q)))})}
function csvField(s){let v=String(s??'');if(/^\s*[=+\-@\t\r\n＝＋－＠]/u.test(v)||/^[\t\r\n]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'}
function csv(catalog,records){const tasks=new Map(catalog.tasks.map(t=>[t.id,t]));const lines=[['Görev','Modül','Başlık','İlke','Geliştirici önerisi','Kaynak dizisi','Kanıt alıntısı','Yorum','Kontrol sorusu','Bağımsız karar','Bağımsız kanıt','Bağımsız konum','Bağımsız gerekçe','Kayıt durumu','Kaynak izi']];
 for(const c of catalog.cells){let t=tasks.get(c.task),r=records[c.id];lines.push([c.task,t.module,t.title,c.principle,proposals[c.proposal],c.source.map(e=>e.path+' / '+e.location).join(' | '),c.source.map(e=>e.excerpt).join(' | '),c.rationale,c.check,choices[r.decision]||'',r.evidence,r.location,r.rationale,state(r),catalog.sourceFingerprint])}return '\ufeff'+lines.map(l=>l.map(csvField).join(';')).join('\r\n')+'\r\n'}
global.Ilke={choices,proposals,blank,state,newRecords,payload,read,merge,filter,csvField,csv};
if(typeof module==='object'&&module.exports)module.exports=global.Ilke;
})(typeof globalThis!=='undefined'?globalThis:this);
