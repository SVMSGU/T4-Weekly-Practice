const fs=require('fs');const m=process.argv[2];
const qs=require(`/home/claude/resit/q${m}.js`);
fs.writeFileSync(`/home/claude/resit/blind-${m}.json`,JSON.stringify(qs.map(q=>({id:q.id,stem:q.stem,options:q.options.slice().sort()})),null,1));
console.log('blind',m,qs.length);
