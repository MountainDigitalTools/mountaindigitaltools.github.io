'use strict';
function parseRow(text){
  const s=text.replace(/^\uFEFF/,'').replace(/\r?\n$/,'');
  if(!s || /[\n\r]/.test(s) || s.length>12000) throw Error('Enter one header row per box, up to 12,000 characters.');
  let names=[],value='',quoted=false,closed=false;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(quoted){
      if(c!=='"') value+=c;
      else if(s[i+1]==='"'){value+='"';i++;}
      else {closed=true;quoted=false;}
    }else if(c===','){names.push(value);value='';closed=false;}
    else if(closed || (c==='"' && value)) throw Error('Check the quotation marks around a column name.');
    else if(c==='"') quoted=true;
    else value+=c;
  }
  if(quoted) throw Error('Close the quoted column name.');
  return names.concat(value);
}
function compareRows(template,actual){
  const a=parseRow(template),b=parseRow(actual),notes=[];
  function inspect(row,source){
    const seen=new Set();
    row.forEach((v,i)=>{
      if(!v.trim())notes.push(source+' blank column '+(i+1));
      else if(seen.has(v))notes.push(source+' duplicate '+JSON.stringify(v));
      seen.add(v);
    });
    return seen;
  }
  const x=inspect(a,'Template'),y=inspect(b,'Export');
  for(const v of x) if(v.trim()&&!y.has(v))notes.push('Missing '+JSON.stringify(v));
  for(const v of y) if(v.trim()&&!x.has(v))notes.push('Unexpected '+JSON.stringify(v));
  if(!notes.length && a.some((v,i)=>b[i]!==v))notes.push('Same names, different order.');
  return notes.join('\n')||'Exact match across '+a.length+' columns.';
}
if(typeof document!=='undefined'){
  const el=id=>document.getElementById(id),a=el('target'),b=el('actual'),out=el('result');
  el('run').onclick=()=>{try{out.textContent=compareRows(a.value,b.value);}catch(e){out.textContent=e.message;}};
  el('sample').onclick=()=>{a.value='sku,product,price';b.value='sku,product,product,cost';el('run').click();};
  el('reset').onclick=()=>{a.value=b.value='';out.textContent='Ready for two comma-separated rows.';a.focus();};
  a.oninput=b.oninput=()=>{out.textContent='Compare to refresh results.';};
}
if(typeof module!=='undefined') module.exports={parseRow,compareRows};
