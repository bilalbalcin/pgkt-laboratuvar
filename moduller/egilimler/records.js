/* PGKT V2.13.11 — yerel kayıt sözleşmeleri; tarayıcıdan bağımsız doğrulama. */
const PGKT=(()=>{
 const VERSION='2.13.11', PRIOR='2.13.10', VERSIONS=[PRIOR,VERSION], MAX_BYTES=5*1024*1024;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const text=x=>typeof x==='string';
 const str=x=>x===undefined?'':x;
 const fail=m=>{throw Error(m)};
 function jsonSafe(value,depth=0,budget={n:0}){
  if(++budget.n>150000||depth>24)fail('Kayıt boyutu veya iç içe yapı sınırı aşıldı.');
  if(value===null||typeof value==='boolean'||typeof value==='string')return value;
  if(typeof value==='number'&&Number.isFinite(value))return value;
  if(Array.isArray(value))return value.map(v=>jsonSafe(v,depth+1,budget));
  if(obj(value)){const out={};for(const [k,v] of Object.entries(value)){if(['__proto__','constructor','prototype'].includes(k))fail('İzin verilmeyen alan adı.');out[k]=jsonSafe(v,depth+1,budget)}return out}
  fail('JSON dışında bir değer var.');
 }
 function base(o,schema){if(!obj(o)||o.schema!==schema||!VERSIONS.includes(o.version))fail('Şema veya sürüm desteklenmiyor.');return o}
 async function readFile(file){if(!file||file.size>MAX_BYTES)fail('Dosya 5 MB sınırını aşıyor.');let raw=await file.text();if(raw.length>MAX_BYTES)fail('Dosya 5 MB sınırını aşıyor.');return jsonSafe(JSON.parse(raw))}
 function canonical(o){if(Array.isArray(o))return '['+o.map(canonical).join(',')+']';if(obj(o))return '{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+canonical(o[k])).join(',')+'}';return JSON.stringify(o)}
 function task(id){const t=TASKS.find(t=>t.id===id);if(!t)fail('Bilinmeyen görev.');return t}
 function cellKey(c){return c.task+'|'+c.dimension}
 function shapeStats(cells){if(!Array.isArray(cells)||cells.length>24||cells.some(i=>!Number.isInteger(i)||i<0||i>63)||new Set(cells).size!==cells.length)fail('Geçersiz kare seçimi.');let s=new Set(cells),q=cells.length?[cells[0]]:[],seen=new Set(),p=0;const adj=i=>[i>=8?i-8:-1,i<56?i+8:-1,i%8?i-1:-1,i%8<7?i+1:-1];for(let i of s)p+=adj(i).filter(j=>!s.has(j)).length;for(let k=0;k<q.length;k++){let i=q[k];if(seen.has(i))continue;seen.add(i);for(let j of adj(i))if(s.has(j)&&!seen.has(j))q.push(j)}return {perimeter:p,connected:s.size>0&&seen.size===s.size}}
 function shapeKey(cells){shapeStats(cells);if(!cells.length)return '';let pts=cells.map(i=>[i%8,Math.floor(i/8)]),keys=[];for(let swap of [false,true])for(let sx of [-1,1])for(let sy of [-1,1]){let a=pts.map(([x,y])=>[sx*(swap?y:x),sy*(swap?x:y)]),mx=Math.min(...a.map(p=>p[0])),my=Math.min(...a.map(p=>p[1]));keys.push(a.map(([x,y])=>(x-mx)+','+(y-my)).sort().join(';'))}return keys.sort()[0]}
 function game(g){
  if(!obj(g)||![15,20,21,25,30].includes(g.goal)||!['Rastgele','Stratejik'].includes(g.opponent)||!Array.isArray(g.moves)||g.moves.length>30)fail('Geçersiz oyun kaydı.');
  let total=0,last=null;
  g.moves.forEach((m,i)=>{let player=i%2?'Rakip':'Öğrenci';if(!obj(m)||m.player!==player||![1,2,3].includes(m.add)||total>=g.goal)fail('Geçersiz hamle.');total+=m.add;if(total>g.goal||m.total!==total)fail('Geçersiz hamle toplamı.');last=player});
  if(g.total!==total||g.winner!==(total===g.goal?last:null)||(!g.winner&&g.moves.length%2))fail('Tutarsız oyun durumu.');return g
 }
 function student(raw,expectedId){
  let o=base(jsonSafe(raw),'pgkt-egilim-gorev-1'),t=task(o.id);
  if((expectedId&&o.id!==expectedId)||t.code!==o.code||!obj(o.records)||!Object.keys(o.records).length)fail('Görev kimliği veya kayıt yapısı uyuşmuyor.');
  let allowed=t.n<=2?['A','B','C']:['standard'];
  for(let [mode,r] of Object.entries(o.records)){
   if(!allowed.includes(mode)||!obj(r)||!obj(r.fields)||!Array.isArray(r.experiments)||!Array.isArray(r.support)||!text(r.reflection)||typeof r.revealed!=='boolean'||(r.initial!==null&&(!obj(r.initial)||!text(r.initial.text)||!r.initial.text.trim()))||(r.draft!==undefined&&!text(r.draft)))fail('Geçersiz öğrenci çalışma durumu.');
   if(r.initial===null&&(r.revealed||r.experiments.length||r.support.length))fail('İlk düşünce olmadan araştırma kaydı olamaz.');
   if(r.initial?.pre!==undefined&&(!text(r.initial.pre)||!['Yanıtlamak istemiyorum','Henüz hazır hissetmiyorum','Kısmen hazır hissediyorum','Hazır hissediyorum'].includes(r.initial.pre)))fail('Geçersiz ön öz değerlendirme.');
   if(!r.experiments.every(obj)||!r.support.every(s=>obj(s)&&text(s.action)))fail('Geçersiz araştırma/destek kaydı.');
   const fieldsByTask={1:['x'],2:['method','r'],3:['x'],4:['eq1','eq2','eq3','post'],5:['a','b','h'],6:['c0','c1','c2','c3','c4','c5','c6','c7','c8','why'],7:['interpret','feedback'],8:['role','individual','group','completion'],9:['x','contribution','voice','peer'],10:['j0','j1','j2','jr0','jr1','jr2'],11:['goal','opponent','currentGame'],12:['k'],13:['x','y'],14:['gridDraft'],15:['baseline'],16:['compare'],17:['w','h','t'],18:['x'],19:['m','b','plan'],20:Array.from({length:6},(_,i)=>['step'+i,'stepR'+i]).flat(),21:['change','assumptions']};
   let permitted=['work','reason','reflection',...fieldsByTask[t.n]];
   for(let [k,v] of Object.entries(r.fields)){
    if(!permitted.includes(k))fail('Göreve ait olmayan çalışma alanı: '+k);
    if(k==='currentGame'||k==='gridDraft')continue;
    if(t.n===6&&/^c[0-8]$/.test(k)){if(typeof v!=='boolean')fail('Geçersiz seçim.');continue}
    if(!text(v))fail('Çalışma alanı metin olarak saklanmalıdır.');
   }
   if(r.preDraft!==undefined&&(t.n!==4||!['0','1','2','3'].includes(r.preDraft)))fail('Geçersiz ön değerlendirme taslağı.');
   if(r.originVersion!==undefined&&!VERSIONS.includes(r.originVersion))fail('Geçersiz kaynak sürüm.');
   if(r.fields.currentGame!==undefined){if(t.n!==11)fail('Oyun alanı yanlış göreve ait.');game(r.fields.currentGame)}
   if(r.fields.gridDraft!==undefined){if(t.n!==14)fail('Kare alanı yanlış göreve ait.');shapeStats(r.fields.gridDraft)}
   if(t.n===14)for(let x of r.experiments.filter(v=>v.type==='şekil')){let a=shapeStats(x.cells);if(x.cells.length!==24||!a.connected||x.perimeter!==a.perimeter||x.connected!==true)fail('Tutarsız şekil kaydı.')}
  }
  if(o.activeMode!==undefined&&(!allowed.includes(o.activeMode)||!own(o.records,o.activeMode)))fail('Geçersiz etkin düzen.');
  return o
 }
 function blankCells(){return TASKS.flatMap(t=>DIMS.map((name,i)=>({task:t.id,code:t.code,dimension:'T'+(i+1),name,theoretical:t.relations[i],rating:'',evidence:'',source:'',revision:'',sourceVersion:VERSION})))}
 function meaningful(c){return !!(c.rating||c.evidence||c.source||c.revision)}
 function ready(c){return ['0','1','2','3'].includes(c.rating)&&!!c.evidence.trim()&&!!c.source.trim()}
 function editor(raw){
  let o=jsonSafe(raw),single=o?.schema==='pgkt-egilim-editor-1';base(o,single?'pgkt-egilim-editor-1':'pgkt-egilim-matris-1');
  if(!Array.isArray(o.cells)||o.cells.length!==(single?8:168))fail('Hücre sayısı uyuşmuyor.');
  if(single){task(o.id);if(!text(str(o.source))||!text(str(o.revision)))fail('Geçersiz konum veya revizyon.')}
  const blanks=new Map(blankCells().map(c=>[cellKey(c),c])),seen=new Set();
  return o.cells.map(v=>{
   if(!obj(v))fail('Geçersiz hücre.');
   const id=single?o.id:v.task,k=id+'|'+v.dimension,c=blanks.get(k),rating=single?v.code:v.rating;
   if(!c||seen.has(k)||v.theoretical!==c.theoretical||(!single&&(v.code!==c.code||v.name!==c.name))||!['','0','1','2','3','N'].includes(rating)||!text(v.evidence))fail('Hücre kimliği, hipotezi veya kodu uyuşmuyor.');
   seen.add(k);
   let source=str(v.source),revision=str(v.revision),sourceVersion=v.sourceVersion??o.version;
   if(single){if(rating||v.evidence){source=v.source??str(o.source);revision=v.revision??str(o.revision)}}
   if(!text(source)||!text(revision)||!VERSIONS.includes(sourceVersion))fail('Geçersiz hücre kaynağı.');
   return {...c,rating,evidence:v.evidence,source,revision,sourceVersion}
  })
 }
 function merge(cells,incoming){
  const m=new Map(cells.map(c=>[cellKey(c),c]));let added=0,duplicates=0,conflicts=0,empty=0;
  for(const c of incoming){let old=m.get(cellKey(c));if(!old)fail('Bilinmeyen hücre.');if(!meaningful(c)){empty++;continue}
   if(!meaningful(old)){Object.assign(old,c);added++;continue}
   if(['rating','evidence','source','revision','sourceVersion'].every(k=>old[k]===c[k]))duplicates++;else conflicts++;
  }return {added,duplicates,conflicts,empty}
 }
 function csv(cells){const keys=['task','code','dimension','name','theoretical','rating','evidence','source','revision','sourceVersion'];const quote=x=>{let s=String(x??'');if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};return '\uFEFF'+keys.join(';')+'\r\n'+cells.map(c=>keys.map(k=>quote(c[k])).join(';')).join('\r\n')}
 return {VERSION,PRIOR,readFile,canonical,student,blankCells,editor,merge,ready,meaningful,csv,shapeStats,shapeKey,game}
})();
