const it=require('./items.js');const D=/[‐-―−→]/;let bad=0;const c={};
it.forEach((q,i)=>{c[q.t]=(c[q.t]||0)+1;
 if(q.o.length!==5||q.w.length!==4){console.log('count',i+1);bad++}
 const L=q.o.map(x=>x.length),mx=Math.max(...L.slice(1));if(L[0]>mx){console.log('longest',i+1,q.o[0]);bad++}
 if(new Set(q.o).size!==5){console.log('dup opt',i+1);bad++}
 const all=JSON.stringify(q);if(D.test(all)||/claude|anthropic/i.test(all)){console.log('dash/forbidden',i+1);bad++}
 if(i>0&&it[i-1].t===q.t){console.log('consec',i+1);bad++}
 const ws=q.stem.split(/\s+/).length; if(ws>95) console.log('long stem',i+1,ws);
});
console.log(it.length,c,'bad',bad);
