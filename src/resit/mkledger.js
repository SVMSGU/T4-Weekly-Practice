const fs=require('fs');
const L=JSON.parse(fs.readFileSync('/home/claude/final/ledger.json','utf8'));
for(const m of [1,2,3,4]){ for(const q of require(`/home/claude/final/q${m}.js`)) L.push({w:q.weeks[0],src:'final',lec:q.lec,ans:q.options[0],stem:q.stem.slice(0,110)}); }
for(const q of require('/home/claude/described/items.js')) L.push({w:0,src:'described',lec:q.t,ans:q.o[0],stem:q.stem.slice(0,110)});
for(const c of [1,2]){ const h=fs.readFileSync(`/home/claude/t4-practice-exams-/case-${c}.html`,'utf8');
  const re=/\{[^{}]*?"stem"\s*:\s*"((?:[^"\\]|\\.)*)"[^{}]*?"options"\s*:\s*\[((?:[^\]\\]|\\.)*)\][^{}]*?"correct"\s*:\s*(\d)/g; let m,n=0;
  while((m=re.exec(h))){ const opts=JSON.parse('['+m[2]+']'); L.push({w:0,src:'case-'+c,lec:'case',ans:opts[+m[3]],stem:JSON.parse('"'+m[1]+'"').slice(0,110)}); n++; }
  console.log('case',c,n); }
fs.writeFileSync('ledger.json',JSON.stringify(L));console.log('ledger',L.length);
