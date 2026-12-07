const fs=require('fs');const P=JSON.parse(fs.readFileSync(__dirname+'/payload_s1.json','utf8'));const R=fs.readFileSync(__dirname+'/renderer_s1.js','utf8');
const LIM=Number(process.argv[2]||46000);
const ser=(s)=>`{"i":${s.i},"bg":${JSON.stringify(s.bg)},"ic":{\n${Object.entries(s.ic).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')}},\n"els":[\n${s.els.map(e=>JSON.stringify(e)).join(',\n')}]}`;
const code=(ids)=>`const PAYLOAD=[\n${P.filter(s=>ids.includes(s.i)).map(ser).join(',\n')}];\n${R}`;
let groups=[],cur=[];
for(const s of P){if(cur.length&&code([...cur,s.i]).length>LIM){groups.push(cur);cur=[];}cur.push(s.i);}if(cur.length)groups.push(cur);
groups.forEach((ids,g)=>{const c=code(ids);fs.writeFileSync(__dirname+`/s1call_${g}.js`,c);const ml=Math.max(...c.split('\n').map(l=>l.length));console.log(g,ids.join(','),c.length,'maxline',ml);});
