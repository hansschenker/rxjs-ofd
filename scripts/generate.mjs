import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(readFileSync(resolve(root,'data/families.json'),'utf8'));
function generate(data){
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
  const wrap=(s,n)=>{const a=[];let l="";for(const w of s.split(/\s+/)){if(l&&l.length+1+w.length>n){a.push(l);l=w}else l+=(l?" ":"")+w}if(l)a.push(l);return a};
  const palette={value:["#1d4ed8","#eff6ff"],count:["#6d28d9","#f5f3ff"],time:["#0f766e","#f0fdfa"],signal:["#a16207","#fffbeb"],execution:["#475569","#f1f5f9"]};
  const T=(x,y,s,size=17,weight=400,color="#172033",anchor="start")=>`<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${esc(s)}</text>`;
  const R=(x,y,w,h,fill="#ffffff",stroke="#d9e1ec",rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
  const P=(d,c="#9ba9bb")=>`<path d="${d}" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SVG=(title,desc,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc>${R(1,1,898,h-2,"#ffffff","#d9e1ec",14)}${body}</svg>\n`;
  const C=(x,y,w,h,title,sub,c="#475569",fill="#f8fafc")=>R(x,y,w,h,fill,c)+T(x+w/2,y+25,title,18,700,c,"middle")+(sub?T(x+w/2,y+46,sub,13,400,"#334155","middle"):"");
  const files={},ids=new Set();
  for(const f of data.families){
    if(!/^\d{2}-[a-z-]+$/.test(f.id)||ids.has(f.id)||!f.rows.length||!f.notes)throw Error("Invalid family: "+f.id);
    ids.add(f.id);
    let b=T(25,29,"RXJS OFD  /  "+f.id.slice(0,2),12,700,"#0f766e")+T(25,60,f.title,28,700)+T(25,83,f.shape,16,400,"#475569");
    b+=R(25,98,850,46,"#f8fafc")+T(450,126,f.question,17,700,"#172033","middle");
    let y=160,last=0;
    for(const r of f.rows){
      if(!palette[r.axis]||!r.policy||!r.operators||!r.behavior)throw Error("Invalid row: "+f.id);
      const ns=wrap(r.operators,59),ds=wrap(r.behavior,77),ps=wrap(r.policy,19);
      const h=Math.max(66,16+ns.length*20+ds.length*18+9,ps.length*18+20);
      const [c,fill]=palette[r.axis]; last=y+h/2;
      b+=P(`M37 ${last} H52`,c)+R(52,y,171,h,fill,c)+ps.map((v,i)=>T(137.5,last-(ps.length-1)*9+5+i*18,v,15,700,c,"middle")).join("");
      b+=P(`M223 ${last} H238`,c)+R(238,y,637,h,"#f8fafc");
      b+=ns.map((v,i)=>T(252,y+22+i*20,v,17,700)).join("");
      b+=ds.map((v,i)=>T(252,y+22+ns.length*20+i*18,v,15,400,"#334155")).join("");
      y+=h+10;
    }
    b=P(`M37 144 V${last}`)+b;
    const sum=wrap(f.summary,99);
    b+=R(25,y+1,850,sum.length*19+25,"#f0fdfa","#99d5cc")+sum.map((s,i)=>T(38,y+22+i*19,s,15,600,"#115e59")).join("");
    const foot=y+sum.length*19+44;
    b+=T(25,foot,"* Proposed/custom operator  ·  Teaching classification, RxJS "+data.rxjs,12,400,"#64748b");
    files["diagrams/"+f.id+".svg"]=SVG(f.title,f.question+" "+f.rows.map(r=>r.policy+": "+r.operators+" — "+r.behavior).join("; ")+". "+f.summary,foot+19,b);
  }
  let b=T(25,32,"OFD  /  ANATOMY",12,700,"#0f766e")+T(450,67,"Operator = Intention + Policy",28,700,"#172033","middle");
  b+=C(210,88,480,66,"Common intention","What remains the same?","#0f766e","#f0fdfa")+P("M450 154 V178 H123 V195 M450 178 H341 V195 M450 178 H559 V195 M450 178 H777 V195");
  [["Value","Predicate / projection","value"],["Count","Number / position","count"],["Time","Duration / recency","time"],["Signal","External notifier","signal"]].forEach(([label,sub,axis],i)=>{const x=25+i*218,[c,f]=palette[axis];b+=C(x,195,196,68,label,sub,c,f)+P(`M${x+98} 263 V280`,c)+C(x,280,196,55,"Operator","")});
  b+=T(450,365,"Same intention — different control policies",17,700,"#115e59","middle")+T(450,387,"Execution policies (concurrency, sharing, cancellation) also distinguish families.",14,400,"#475569","middle");
  files["diagrams/anatomy.svg"]=SVG("Anatomy of an OFD","A common intention branches into value, count, time and signal policies.",403,b);
  b=T(25,32,"OFD  /  SEMANTIC DIMENSIONS",12,700,"#0f766e")+C(240,54,420,64,"RxJS operator algebra","Primary semantic intentions")+P("M450 118 V140 H160 V156 M450 140 V156 M450 140 H740 V156");
  [["Value","What flows?","value",["Projection","Predication","Accumulation","Distinctness","Querying","Grouping"]],["Time","When does it flow?","time",["Gating","Buffering","Windowing","Rate regulation","Coordination","Timing"]],["Execution","How does it run?","execution",["Flattening","Sharing","Reiteration","Recovery","Scheduling","Lifecycle"]]].forEach(([label,sub,axis,items],i)=>{const x=25+i*290,[c,f]=palette[axis];b+=C(x,156,270,60,label,sub,c,f)+P(`M${x+14} 216 V422`,c);items.forEach((p,j)=>{b+=P(`M${x+14} ${252+j*34} H${x+30}`,c)+R(x+30,240+j*34,240,25,f,c,5)+T(x+150,258+j*34,p,14,400,"#172033","middle")})});
  b+=T(450,466,"Teaching categories overlap. Count and signal are additional control-policy perspectives.",14,400,"#475569","middle");
  files["diagrams/semantic-dimensions.svg"]=SVG("Value, Time and Execution","Three overlapping primary semantic perspectives.",482,b);
  b=T(25,32,"OFD  /  RATE REGULATION",12,700,"#0f766e")+T(450,68,"4 selection policies × 2 control forms",27,700,"#172033","middle")+T(450,92,"One family, eight operators",16,400,"#475569","middle");
  b+=C(25,112,262,60,"Selection policy","Which value survives?","#1d4ed8","#eff6ff")+C(312,112,262,60,"Duration","Clock / scheduler","#0f766e","#f0fdfa")+C(599,112,276,60,"Signal","Notifier / duration selector","#a16207","#fffbeb");
  [["Audit","auditTime","audit"],["Debounce","debounceTime","debounce"],["Throttle","throttleTime","throttle"],["Sample","sampleTime","sample"]].forEach((r,i)=>{const y=183+i*44;r.forEach((v,j)=>{const x=[25,312,599][j],w=[262,262,276][j];b+=R(x,y,w,35,"#f8fafc")+T(x+w/2,y+23,v,16,j===0?700:400,"#172033","middle")})});
  b+=T(450,388,"Signal forms differ in trigger and duration-selector mechanics.",14,400,"#475569","middle");
  files["diagrams/rate-regulation-matrix.svg"]=SVG("Rate regulation matrix","Audit, debounce, throttle and sample each have duration and signal forms.",405,b);
  b=T(25,32,"OFD  /  LEARNING METHOD",12,700,"#0f766e")+T(450,65,"From intuition to verification",27,700,"#172033","middle");
  const steps=[["01","Intention","Understand the general reactive relationship."],["02","OFD — Operator Family Diagram","Compare shared intention and differing policies."],["03","OSD — Operator Shape Diagram","Understand individual input/output stream shape."],["04","Marble diagram","Inspect behavior on a common time axis."],["05","Specification","Describe state transitions and action policies."],["06","Verification","Test the specification against observable behavior."]];
  steps.forEach(([n,name,desc],i)=>{const y=82+i*64;b+=R(25,y,54,52,i===1?"#f0fdfa":"#f8fafc",i===1?"#0f766e":"#d9e1ec")+T(52,y+32,n,19,700,i===1?"#0f766e":"#475569","middle")+R(92,y,783,52,i===1?"#f0fdfa":"#f8fafc",i===1?"#0f766e":"#d9e1ec")+T(106,y+20,name,17,700)+T(106,y+39,desc,14,400,"#475569");if(i<5)b+=P(`M52 ${y+52} V${y+64}`)});
  files["diagrams/learning-method.svg"]=SVG("OFD learning methodology",steps.map(s=>s[1]+": "+s[2]).join("; "),478,b);
  const sections=data.families.map(f=>`<article id="${f.id}" data-search="${esc([f.title,f.shape,f.question,f.notes,...f.rows.flatMap(r=>[r.policy,r.operators,r.behavior])].join(" ").toLowerCase())}">${files["diagrams/"+f.id+".svg"].replace('id="title"',`id="${f.id}-title"`).replace('id="desc"',`id="${f.id}-desc"`).replace('aria-labelledby="title desc"',`aria-labelledby="${f.id}-title ${f.id}-desc"`)}<details><summary>Semantic notes: ${esc(f.title)}</summary><p>${esc(f.notes)}</p></details></article>`).join("\n");
  files["index.html"]=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RxJS OFD — Family Explorer</title>
<style>
:root{color-scheme:light;font:16px/1.55 system-ui,sans-serif;color:#172033;background:#f5f7fa}*{box-sizing:border-box}body{max-width:950px;margin:auto;padding:24px}h1{line-height:1.15;margin:0 0 8px}header{margin-bottom:22px}label{display:block;font-weight:650;margin:12px 0 4px}input,select{font:inherit;padding:10px 12px;border:1px solid #8e9caf;border-radius:7px;background:white;color:inherit;width:100%}article{margin:18px 0;background:white;border-radius:14px;padding:12px}svg{width:100%;height:auto;display:block}summary{cursor:pointer;padding:8px 12px;color:#0f766e;font-weight:650}details p{padding:0 12px}a{color:#0f766e}footer,#count{color:#475569}footer{margin:24px 0}article[hidden]{display:none}@media print{body{max-width:none;padding:0;background:white}article{break-inside:avoid}input,select,label,#count{display:none}}
</style></head><body>
<header><p>RXJS ${data.rxjs} · OPERATOR FAMILY DIAGRAMS</p><h1>Learn RxJS through operator families</h1><p><strong>Operator = Intention + Policy</strong></p><p>Find a family by intention, operator name or policy. This document works offline.</p>
<label for="family">Family</label><select id="family"><option value="">All families</option>${data.families.map(f=>`<option value="${f.id}">${esc(f.title)}</option>`).join("")}</select>
<label for="query">Search operators and policies</label><input id="query" type="search" placeholder="e.g. debounce, cancellation, count"><p id="count" aria-live="polite">${data.families.length} families</p></header>
<main>${sections}</main>
<footer>Initiated by Hans Schenker · AI co-author and main contributor: ChatGPT (OpenAI GPT-6.2). * Proposed/custom operator. <a href="https://github.com/hansschenker/rxjs-ofd">Source repository</a>.</footer>
<script>
const query=document.querySelector('#query'), family=document.querySelector('#family'), articles=[...document.querySelectorAll('article')], count=document.querySelector('#count');
function update(){let visible=0;const term=query.value.trim().toLowerCase();for(const article of articles){const matches=(!family.value||article.id===family.value)&&article.dataset.search.includes(term);article.hidden=!matches;if(matches)visible++;}count.textContent=visible+' of '+articles.length+' families';}
query.addEventListener('input',update);family.addEventListener('change',update);
</script></body></html>\n`;
  files["ATLAS.md"]="# RxJS Operator Family Atlas\n\n**Learn the intention once. Understand the policies. Derive the individual operators.**\n\n"+data.notation+"\n\nAn asterisk marks a proposal or custom operator; families overlap. This is an initial teaching atlas, not an exhaustive API inventory.\n\n"+data.families.map(f=>`## ${f.id.slice(0,2)}. ${f.title}\n\n![${f.title}](diagrams/${f.id}.svg)\n\n${f.notes}\n`).join("\n")+"\n## Supporting diagrams\n\n![Semantic dimensions](diagrams/semantic-dimensions.svg)\n\n![Rate regulation matrix](diagrams/rate-regulation-matrix.svg)\n\n![Learning methodology](diagrams/learning-method.svg)\n";
  return files;
}
const files=generate(data);
const check=process.argv.includes('--check');
for(const [name,content] of Object.entries(files)){
  const target=resolve(root,name);
  if(check){if(readFileSync(target,'utf8')!==content)throw Error('Stale generated file: '+name);}
  else {mkdirSync(dirname(target),{recursive:true});writeFileSync(target,content,'utf8');}
}
console.log((check?'Verified ':'Generated ')+Object.keys(files).length+' files from '+data.families.length+' families.');
