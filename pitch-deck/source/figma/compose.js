const fs=require('fs');const P=JSON.parse(fs.readFileSync(__dirname+'/payload.json','utf8'));const R=fs.readFileSync(__dirname+'/renderer.js','utf8');
const groups={A:[1,2,3,4,5],B:[6,7,8,9],C:[10,11,12,13],D:[14,15,16,17,18]};
for(const [g,ids] of Object.entries(groups)){const code=`const PAYLOAD=${JSON.stringify(P.filter(s=>ids.includes(s.i)))};\n${R}`;fs.writeFileSync(__dirname+`/call_${g}.js`,code);console.log(g,code.length);}
