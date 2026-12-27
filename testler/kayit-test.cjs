/* Node ile çalıştırın: node testler/kayit-test.cjs
   Bu testler kayıt sözleşmesini ve görev JS etkileşim mantığını taklit DOM ile sınar.
   Gerçek tarayıcı, ekran ve dosya sistemi kabul testi değildir. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'../moduller/egilimler');
const src=n=>fs.readFileSync(path.join(dir,n),'utf8');
let checks=[],errors=[],store,downloads;
function assert(x,msg){(x?checks:errors).push(msg)}
function attempt(fn,msg){try{fn();errors.push(msg+' (reddedilmedi)')}catch(e){checks.push(msg)}}
class Node{
 constructor(id,tag='div',attrs={}){this.id=id;this.tagName=tag.toUpperCase();this.attrs=attrs;this.hidden='hidden'in attrs;this.disabled='disabled'in attrs;this.readOnly=false;this.checked='checked'in attrs;this.type=attrs.type||'';this.value=attrs.value||'';this.textContent='';this._html='';this.options=[];this.children=[];this.onclick=null;this.dataset={};this.files=[]}
 set innerHTML(html){this._html=html;this.children=[];let re=/<(textarea|select|input|button|div|p|section|output|table|tbody|details|span|pre|main|h1)\b([^>]*?)>/gi,m;while((m=re.exec(html))){let a={},k;let ar=/([\w:-]+)(?:="([^"]*)"|='([^']*)'|=([^\s>]+))?/g;while((k=ar.exec(m[2])))a[k[1]]=k[2]??k[3]??k[4]??'';if(a.id){let e=new Node(a.id,m[1],a);store.set(a.id,e);this.children.push(e);if(m[1]==='select'){let end=html.indexOf('</select>',re.lastIndex);let body=html.slice(re.lastIndex,end);let opt=/<option(?:\s+value="([^"]*)")?[^>]*>([^<]*)<\/option>/g,o;while((o=opt.exec(body)))e.options.push({value:o[1]??o[2],text:o[2]});e.value=e.options[0]?.value||''}}}}
 get innerHTML(){return this._html}
 get selectedOptions(){return [this.options.find(x=>x.value===this.value)||this.options[0]||{text:this.value}]}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]}
 querySelectorAll(q){if(this.id==='research')return [...store.values()].filter(e=>['TEXTAREA','SELECT','INPUT'].includes(e.tagName)&&!['mode','initial','pre','resume','edresume'].includes(e.id)&&!/^ed|^ev/.test(e.id));return this.children.filter(e=>q==='input[type=range]'?e.type==='range':q==='details'?e.tagName==='DETAILS':false)}
 querySelector(){return null}
 addEventListener(){}
 focus(){this.focused=true}
 click(){return this.onclick?.()}
}
function context(){let blobs=new Map(),serial=0;return {console,document:{getElementById:id=>store.get(id)||null,createElement:()=>({click(){downloads.push({name:this.download,blob:blobs.get(this.href)})}})},window:{addEventListener(){}},URL:{createObjectURL:b=>{let id='blob'+(++serial);blobs.set(id,b);return id},revokeObjectURL(){}},Blob,confirm:()=>true,setTimeout:()=>{},Math,JSON,Set,Map}}
function load(i){store=new Map();downloads=[];store.set('app',new Node('app'));let ctx=context();vm.createContext(ctx);vm.runInContext(src('data.js')+src('records.js')+src('task.js')+'\ninitTask('+i+');',ctx);return {ctx,$:id=>store.get(id)}}
function loadPanel(name){store=new Map();downloads=[];let root=new Node('root');let html=src(name);root.innerHTML=html;let ctx=context();vm.createContext(ctx);let inline=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];vm.runInContext(src('data.js')+src('records.js')+inline,ctx);return id=>store.get(id)}
function pure(){let ctx=context();vm.createContext(ctx);vm.runInContext(src('data.js')+src('records.js')+'\nthis.P=PGKT;this.T=TASKS;',ctx);return ctx}
const clone=x=>JSON.parse(JSON.stringify(x));const file=(o,name='test.json')=>{let raw=JSON.stringify(o);return {name,size:Buffer.byteLength(raw),text:async()=>raw}};
async function downloaded(){return JSON.parse(await downloads.at(-1).blob.text())}
(async()=>{
 const {P,T}=pure();
 const blank=P.blankCells();assert(blank.length===168&&blank.every(c=>c.rating===''&&!P.ready(c)),'168 boş kod');
 let sample={schema:'pgkt-egilim-editor-1',version:P.VERSION,id:'EGT-01',source:'Görev EGT-01, ilk düşünce alanı',revision:'Revizyon',cells:blank.slice(0,8).map(c=>({dimension:c.dimension,theoretical:c.theoretical,code:'',evidence:''}))};sample.cells[0].code='0';sample.cells[0].evidence='İncelenen alanda fırsat yok';
 let incoming=P.editor(sample),r=P.merge(blank,incoming);assert(r.added===1&&r.empty===7&&P.ready(blank[0]),'0 kodu ve kanıt/konum');
 assert(P.merge(blank,incoming).duplicates===1,'özdeş kayıt tekrar eklenmez');
 let conflict=clone(sample);conflict.cells[0].code='3';assert(P.merge(blank,P.editor(conflict)).conflicts===1&&blank[0].rating==='0','çakışmada mevcut kod korunur');
 let empty=clone(sample);empty.cells[0].code='';empty.cells[0].evidence='';assert(P.merge(blank,P.editor(empty)).empty===8&&blank[0].rating==='0','boş hücre mevcut kodu silmez');
 let missing=clone(sample);missing.source='';missing.cells[0].evidence='';assert(!P.ready(P.editor(missing)[0]),'kanıtsız kod tamamlanmış sayılmaz');
 let old=clone(sample);old.version='2.13.10';assert(P.editor(old)[0].sourceVersion==='2.13.10','eski editör kaydı kaynak sürümü korunur');
 let full={schema:'pgkt-egilim-matris-1',version:P.VERSION,cells:blank};assert(P.editor(full).length===168,'matris tam tur');
 for(let [mut,label] of [[o=>o.cells.pop(),'eksik hücre'],[o=>o.cells[1]=o.cells[0],'tekrarlı hücre'],[o=>o.cells[0].theoretical=99,'yanlış hipotez'],[o=>o.cells[0].rating='7','yanlış kod'],[o=>o.cells[0].code='E9','yanlış görev kodu'],[o=>o.version='9.0','desteklenmeyen sürüm']]){let a=clone(full);mut(a);attempt(()=>P.editor(a),label)}
 let formula=clone(blank);formula[0].evidence='   =2+2';assert(P.csv(formula).includes('"\'   =2+2"'),'CSV formül önleme');formula[0].evidence='çift "tırnak"; satır\nsonu';assert(P.csv(formula).includes('"çift ""tırnak""; satır\nsonu"'),'CSV tırnak / satır sonu');
 assert(P.canonical({b:2,a:1})===P.canonical({a:1,b:2}),'anahtar sırasından bağımsız içerik karşılaştırması');attempt(()=>P.student(JSON.parse('{"__proto__":{}}')),'güvensiz anahtar reddi');
 let rect=[];for(let y=0;y<4;y++)for(let x=0;x<6;x++)rect.push(y*8+x);assert(P.shapeStats(rect).perimeter===20,'4x6 çevre 20');assert(P.shapeKey(rect)===P.shapeKey(rect.map(i=>i+8)),'öteleme aynı şekil');assert(P.shapeKey(rect)===P.shapeKey(rect.map(i=>(i%8)*8+Math.floor(i/8))),'döndürme aynı şekil');assert(!P.shapeStats([0,9]).connected,'köşe bağlantısı yeterli değil');attempt(()=>P.shapeStats([0,0]),'yinelenen hücre reddi');
 attempt(()=>P.game({goal:15,opponent:'Stratejik',moves:[{player:'Öğrenci',add:4,total:4}],total:4,winner:null}),'geçersiz hamle reddi');
 for(let i=1;i<=21;i++){try{let {$}=load(i),id='EGT-'+String(i).padStart(2,'0');assert($('initial')&&$('research').hidden,id+' başlangıç');$('start').click();assert($('research').hidden,id+' boş başlangıç engeli');$('initial').value='İlk düşünce taslağı';$('export').click();let draft=await downloaded();assert(P.student(draft,id).records[draft.activeMode].draft==='İlk düşünce taslağı',id+' taslak indirme');
 $('start').click();assert(!$('research').hidden&&$('initial').readOnly,id+' ilk düşünce korunuyor');if($('record'))$('record').click();
 if(i===1){$('x').value='10';$('record').click();assert($('result').textContent.includes('100'),id+' maksimum alan')}
 if(i===2){$('r').value='8';$('record').click();assert($('result').textContent.includes('56')&&$('result').textContent.includes('12 tavuk'),id+' tavuk/tavşan')}
 if(i===3){$('x').value='8';$('record').click();assert($('result').textContent.includes('80'),id+' 80 cm²')}
 if(i===4){[6,11,7].forEach((v,j)=>$('eq'+(j+1)).value=String(v));$('checkeq').click();assert(!$('eqresult').textContent.includes('henüz'),id+' denklemler')}
 if(i===5){assert($('result').textContent.includes('6.708'),id+' eş köşegen karşı örneği');$('a').value='8';$('run').click();assert($('result').textContent.includes('özel durumda dikdörtgen'),id+' özel durum')}
 if(i===11){$('newgame').click();$('move1').click();$('export').click();let d=await downloaded();let g=P.student(d,id).records.standard.fields.currentGame;assert(g.moves.length===2,id+' süren oyun kayıtlı')}
 if(i===14){for(let y=0;y<4;y++)for(let x=0;x<6;x++)$('g'+(y*8+x)).click();assert($('shapeinfo').textContent.includes('Çevre: 20'),id+' çevre');$('shapeSave').click();let before=$('log').innerHTML;$('shapeSave').click();assert($('log').innerHTML===before,id+' aynı şekil tekrar eklenmez')}
 if(i===17)assert($('result').textContent.includes('96 m²'),id+' yol alanı');
 if(i===18){$('x').value='5';$('record').click();assert($('result').textContent.includes('tam bölmez'),id+' bölen olmayan kenar')}
 $('work').value='Çözüm';$('reason').value='Kanıt';$('attempt').click();$('hint').click();$('reveal').click();assert(!$('solution').hidden,id+' çözüm karşılaştırması');let before=$('log').innerHTML;$('reveal').click();assert($('log').innerHTML===before,id+' tekrar açma kayıt çoğaltmaz');$('export').click();let o=await downloaded();assert(P.student(o,id).records[o.activeMode].initial.text==='İlk düşünce taslağı',id+' JSON sözleşmesi');
 if(i===1){$('mode').value='2';$('mode').onchange();assert($('initial').value==='',id+' C düzeni bağımsız');$('mode').value='1';$('mode').onchange();assert($('initial').value==='İlk düşünce taslağı',id+' B düzeni geri geldi')}
 let newPage=load(i);$=newPage.$;$('resume').files=[file(o)];await $('resume').onchange();assert($('filestatus').textContent.startsWith('Kayıt açıldı')&&$('work').value==='Çözüm'&&$('reason').value==='Kanıt',id+' geri yükleme');
 if(i===11)assert($('gamemoves').textContent.includes('Öğrenci'),id+' oyun geri yükleme');
 if(i===14){assert($('shapeinfo').textContent.includes('24/24'),id+' kareli taslak geri yükleme');let before=$('log').innerHTML;$('shapeSave').click();assert($('log').innerHTML===before,id+' geri yüklenen şekil tekilleştirme')}
 for(let j=1;j<4;j++){$('tab'+j).click();assert(!$('pane'+j).hidden,id+' görünüm '+j)}$('tab3').onkeydown({key:'Home',preventDefault(){}});assert(!$('pane0').hidden&&$('tab0').focused,id+' klavye Home');
 $('edexport').click();let ed=await downloaded();assert(P.editor(ed).every(c=>c.rating===''),id+' editör kodları boş');
 $('ed0').value='2';$('ev0').value='İz';$('edsource').value='Konum';$('edexport').click();let coded=await downloaded();assert(P.ready(P.editor(coded)[0]),id+' editör kanıt/konum');
 let last=load(i).$;last('edresume').files=[file(coded)];await last('edresume').onchange();assert(last('ed0').value==='2'&&last('ev0').value==='İz'&&last('edsource').value==='Konum',id+' editör geri yükleme');
 }catch(e){errors.push('EGT-'+i+': '+e.stack)}}
 let good=load(1).$;good('initial').value='İlk düşünce';good('start').click();good('export').click();let o=await downloaded();let o10=clone(o);o10.version='2.13.10';delete o10.activeMode;delete o10.records.B.originVersion;assert(P.student(o10,'EGT-01').version==='2.13.10','önceki öğrenci şeması okunuyor');attempt(()=>P.student(o,'EGT-02'),'yanlış görev reddi');let bad=clone(o);bad.records.B.fields.evil='x';attempt(()=>P.student(bad),'bilinmeyen çalışma alanı reddi');bad=clone(o);bad.records.B.fields=null;attempt(()=>P.student(bad),'null fields reddi');bad=clone(o);bad.records.B.initial=null;bad.records.B.revealed=true;attempt(()=>P.student(bad),'ilk düşüncesiz çözüm açma reddi');
 let panel=loadPanel('matris.html');assert(panel('progress').textContent.includes('168 boş'),'matris paneli boş açılır');panel('import').files=[file(sample)];await panel('import').onchange();assert(panel('progress').textContent.includes('1 / 168')&&panel('status').textContent.includes('1 yeni'),'matris paneli editör içe aktarımı');panel('import').files=[file(sample),file(conflict)];await panel('import').onchange();assert(panel('status').textContent.includes('1 özdeş')&&panel('status').textContent.includes('1 çakışma'),'matris paneli tekrar/çakışma');panel('json').click();let exported=await downloaded();assert(P.editor(exported)[0].rating==='0','matris JSON içeriği');panel('csv').click();assert((await downloads.at(-1).blob.text()).includes('sourceVersion'),'matris CSV içeriği');
 let teacher=loadPanel('ogretmen.html');teacher('files').files=[file(o),file(o)];await teacher('files').onchange();assert(teacher('status').textContent.includes('1 kayıt açıldı')&&teacher('status').textContent.includes('aynı içerik'), 'öğretmen paneli aynı kayıt tekilleştirmesi');teacher('files').files=[{name:'bozuk.json',size:1,text:async()=>'{'}];await teacher('files').onchange();assert(teacher('out').innerHTML.includes('İlk düşünce')&&teacher('status').textContent.includes('0 kayıt açıldı'),'öğretmen paneli bozuk dosyada eski kayıt korunuyor');teacher('clear').click();assert(teacher('out').innerHTML.includes('Henüz kayıt açılmadı'),'öğretmen paneli temizleme');
 console.log(JSON.stringify({checks:checks.length,errors},null,2));fs.writeFileSync(path.join(__dirname,'SONUC.json'),JSON.stringify({checks:checks.length,errors,details:checks},null,2));if(errors.length)process.exitCode=1
})().catch(e=>{console.error(e);process.exitCode=1})
