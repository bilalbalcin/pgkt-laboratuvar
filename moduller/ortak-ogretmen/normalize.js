const IDS=["PGKT-018", "PGKT-019", "PGKT-020", "PGKT-021", "PGKT-022", "PGKT-023", "PGKT-024", "PGKT-025", "PGKT-026", "PGKT-027", "PGKT-028", "PGKT-029", "PGKT-030", "PGKT-031", "PGKT-032", "PGKT-033", "PGKT-034", "MBA-01", "MBA-02", "MBA-03", "MBA-04", "MBA-05", "MBA-06", "MBA-07", "MBA-08", "MBA-09", "MBA-10", "MBA-11", "MBA-12", "MBA-13", "MBA-14", "MBA-15", "EGT-01", "EGT-02", "EGT-03", "EGT-04", "EGT-05", "EGT-06", "EGT-07", "EGT-08", "EGT-09", "EGT-10", "EGT-11", "EGT-12", "EGT-13", "EGT-14", "EGT-15", "EGT-16", "EGT-17", "EGT-18", "EGT-19", "EGT-20", "EGT-21", "SDL-01", "SDL-02", "SDL-03", "SDL-04", "SDL-05", "SDL-06", "SDL-07", "SDL-08", "SDL-09", "DEG-01", "DEG-02", "DEG-03", "DEG-04", "DEG-05", "DEG-06", "DEG-07", "DEG-08", "DEG-09", "DEG-10", "DEG-11", "DEG-12", "DEG-13", "DEG-14", "DEG-15", "DEG-16", "DEG-17", "DEG-18", "DEG-19", "DEG-20", "OKU-01", "OKU-02", "OKU-03", "OKU-04", "OKU-05", "OKU-06", "OKU-07", "OKU-08", "OKU-09", "BTG-01", "BTG-02", "BTG-03", "BTG-04"];
function canonical(v){return Array.isArray(v)?'['+v.map(canonical).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':JSON.stringify(v)}
function normalize(o){
 if(!o||typeof o!=='object'||Array.isArray(o))throw Error('Tek görev nesnesi gerekli');
 const id=o.id||o.task;if(!IDS.includes(id)||o.id&&o.task&&o.id!==o.task)throw Error('Bilinmeyen veya çelişkili görev kimliği');
 if(o.schema!=null&&typeof o.schema!=='string')throw Error('Geçersiz şema');
 if(o.schema?.includes('editor')||o.view||o.cells||(!o.records&&!o.history&&!o.experiments&&!o.trials))throw Error('Öğrenci süreç kaydı değil');
 for(const key of ['trials','experiments','history','records'])if(o[key]!=null&&(typeof o[key]!=='object'))throw Error('Geçersiz süreç alanı: '+key);
 return {id,initial:o.initial??o.initialPrediction??null,trials:o.trials??o.experiments??o.history??null,reason:o.reason??o.work??null,revision:o.revision??o.reflection??null,records:o.records??null,decision:o.decision??o.stages?.decision??null,stages:o.stages??null,sourceComparison:o.sourceComparison??null,feedbackExposure:o.feedbackExposure??null,batches:o.batches??null,raw:o};
}
if(typeof module!=='undefined')module.exports={normalize,canonical,IDS};

const DIM=['dogruluk','gerekce','temsil','karar','revizyon'];
function rubric(v={}){return Object.fromEntries(DIM.map(k=>[k,['N','NA','0','1','2'].includes(v?.[k])?v[k]:'N']))}
function restore(o){if(!o||!['pgkt-panel-1','pgkt-panel-2'].includes(o.schema)||!Array.isArray(o.rows))throw Error('Geçersiz arşiv');const result=[],seen=new Set();for(const r of o.rows){if(typeof r.code!=='string'||!r.code.trim()||r.code.length>80||typeof r.note!=='string')throw Error('Geçersiz arşiv satırı');const data=normalize(r.data?.raw),key=JSON.stringify([r.code,canonical(data.raw)]);if(seen.has(key))throw Error('Arşivde tekrar kayıt');seen.add(key);result.push({code:r.code,data,note:r.note,rubric:rubric(r.rubric)})}return result}
function missing(d){return ['initial','trials','reason','revision'].filter(k=>d[k]==null||d[k]===''||Array.isArray(d[k])&&!d[k].length)}
if(typeof module!=='undefined')Object.assign(module.exports,{restore,rubric,missing,DIM});
