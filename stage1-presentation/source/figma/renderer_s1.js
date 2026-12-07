const NM=['Hook: the empty Tuesday','Title','Problem statement','Why now','Idea and opportunity','Immerse, observe, engage','Empathy map','Personas','Problem tree and ladder','Re-hook: need vs pay','Hypotheses','Discovery results','Validation experiments','Market sizing','Competitors','Segment, position, communicate','Value proposition canvas','Probable solutions','PESTLE and five forces','Competencies and value chain','Re-hook: 30 hours','Value creation and capture','Financial projections I','Cash flow and funding','PoC demo','Intellectual property','Future vision','Close','A1 Survey method','A2 Hypothesis table','A3 Venues','A4 Financial assumptions','A5 TAM SAM SOM','A6 Sources'];
const rgb=(h)=>({r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255});
function paint(f){if(f==null||f==='none')return[];if(typeof f==='string')return[{type:'SOLID',color:rgb(f)}];if(f.c)return[{type:'SOLID',color:rgb(f.c),opacity:f.a==null?1:f.a}];
const st=f.stops.map(([p,c,a])=>({position:f.rad?Math.min(1,p*1.414):p,color:Object.assign(rgb(c),{a:a==null?1:a})}));
if(f.rad)return[{type:'GRADIENT_RADIAL',gradientTransform:[[1,0,0],[0,1,0]],gradientStops:st}];
const t=(f.lin||0)*Math.PI/180,c=Math.cos(t),s=Math.sin(t);return[{type:'GRADIENT_LINEAR',gradientTransform:[[c,s,0.5-0.5*c-0.5*s],[-s,c,0.5+0.5*s-0.5*c]],gradientStops:st}];}
const SH={card:[48,12,.08],soft:[28,6,.07],float:[90,30,.18],phone:[110,40,.22],glow:[40,0,.35,'00B4E6']};
const fx=(sh)=>{if(!sh)return[];const[b,d,a,c]=SH[sh];return[{type:'DROP_SHADOW',color:Object.assign(rgb(c||'0B1A2B'),{a}),offset:{x:0,y:d},radius:b,spread:0,visible:true,blendMode:'NORMAL'}];};
let FN;
async function fonts(){FN={disp:{family:'Inter',style:'Bold'},bold:{family:'Inter',style:'Bold'},semi:{family:'Inter',style:'Semi Bold'},body:{family:'Inter',style:'Regular'}};
for(const f of Object.values(FN))await figma.loadFontAsync(f);try{await figma.loadFontAsync({family:'Inter Display',style:'Bold'});FN.disp={family:'Inter Display',style:'Bold'};}catch(e){}}
function txt(e,P){const runs=typeof e.t==='string'||typeof e.t==='number'?[{t:String(e.t)}]:e.t;const n=figma.createText();n.name=e.name;n.fontName=FN.body;
n.characters=runs.map(r=>r.t).join('');P.appendChild(n);n.textAutoResize='NONE';n.resize(Math.max(1,e.w),Math.max(1,e.h));n.x=e.x;n.y=e.y;
n.textAlignHorizontal={l:'LEFT',c:'CENTER',r:'RIGHT'}[e.align||'l'];n.textAlignVertical={t:'TOP',m:'CENTER',b:'BOTTOM'}[e.va||'t'];if(e.pGap)n.paragraphSpacing=e.pGap;
let i=0;for(const r of runs){const L=r.t.length;if(!L)continue;const sz=r.sz||e.sz||18,ls=r.ls!=null?r.ls:e.ls||0;
n.setRangeFontName(i,i+L,FN[r.f||e.f||'body']);n.setRangeFontSize(i,i+L,sz);n.setRangeFills(i,i+L,[{type:'SOLID',color:rgb(r.c||e.c||'0B1A2B')}]);
if(ls)n.setRangeLetterSpacing(i,i+L,{unit:'PERCENT',value:ls*100});n.setRangeLineHeight(i,i+L,e.lhPx?{unit:'PIXELS',value:e.lhPx}:{unit:'PERCENT',value:(e.lh||1.2)*100});i+=L;}return n;}
function svgNode(svg,e,P,x,y){const n=figma.createNodeFromSvg(svg);n.name=e.name;P.appendChild(n);n.x=x;n.y=y;n.fills=[];n.clipsContent=false;return n;}
function arc(cx,cy,r0,r1,a0,a1){const p=(r,a)=>{const t=(a-90)*Math.PI/180;return[cx+r*Math.cos(t),cy+r*Math.sin(t)];};const lg=a1-a0>180?1:0;
const[x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);return`M${x0} ${y0}A${r1} ${r1} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${lg} 0 ${x3} ${y3}Z`;}
const IMGS=[];
function el(e,P,ic){
if(e.k==='group'){const kids=e.kids.map(k=>el(k,P,ic)).filter(Boolean);const g=figma.group(kids,P);g.name=e.name;return g;}
if(e.k==='text')return txt(e,P);
if(e.k==='icon'){const n=svgNode(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#${e.c}" stroke-width="${e.sw||2}" stroke-linecap="round" stroke-linejoin="round">${ic[e.icon]}</svg>`,e,P,e.x,e.y);n.rescale(e.s/24);n.x=e.x;n.y=e.y;return n;}
if(e.k==='line'){const p=6,x=Math.min(e.x1,e.x2),y=Math.min(e.y1,e.y2),w=Math.abs(e.x2-e.x1),h=Math.abs(e.y2-e.y1);
const n=svgNode(`<svg xmlns="http://www.w3.org/2000/svg" width="${w+2*p}" height="${h+2*p}"><line x1="${e.x1-x+p}" y1="${e.y1-y+p}" x2="${e.x2-x+p}" y2="${e.y2-y+p}" stroke="#${e.c}" stroke-width="${e.w||1}" stroke-linecap="round"/></svg>`,e,P,x-p,y-p);
if(e.dash)n.findAll(v=>v.type==='VECTOR').forEach(v=>{v.dashPattern=e.dash==='sysDot'?[0.5,(e.w||1)*2.2]:[(e.w||1)*4,(e.w||1)*3];});return n;}
if(e.geom==='custom'||e.geom==='blockArc'){const ln=e.line;let body,vb=e.vb;
if(e.geom==='blockArc'){const R=Math.min(e.w,e.h)/2,th=e.donut.t*Math.min(e.w,e.h);vb=[e.w,e.h];body=`<path d="${arc(e.w/2,e.h/2,R-th,R,e.donut.a0,e.donut.a1)}" fill="#000000"/>`;}
else body=e.paths.map(q=>`<path d="${q.d}" fill="${q.fill===false?'none':'#000000'}" stroke="${q.stroke===false||!ln?'none':'#'+ln.c}" stroke-width="${ln?ln.w:0}" stroke-linecap="${ln&&ln.round?'round':'butt'}" stroke-linejoin="round"/>`).join('');
const n=svgNode(`<svg xmlns="http://www.w3.org/2000/svg" width="${e.w}" height="${e.h}" viewBox="0 0 ${vb[0]} ${vb[1]}">${body}</svg>`,e,P,e.x,e.y);
n.findAll(v=>v.type==='VECTOR').forEach(v=>{if(v.fills&&v.fills.length)v.fills=paint(e.fill);});if(e.sh)n.effects=fx(e.sh);return n;}
if(e.k==='img'){const n=figma.createRectangle();n.name='screen · '+e.img;P.appendChild(n);n.x=e.x;n.y=e.y;n.resize(e.w,e.h);n.cornerRadius=e.r||0;n.fills=paint('EEF3F7');IMGS.push([e.img,n.id]);return n;}
const n=e.k==='oval'?figma.createEllipse():figma.createRectangle();n.name=e.name;P.appendChild(n);n.x=e.x;n.y=e.y;n.resize(Math.max(.01,e.w),Math.max(.01,e.h));
if(e.k!=='oval'&&e.r)n.cornerRadius=Math.min(e.r,e.w/2,e.h/2);n.fills=paint(e.fill);
if(e.line){n.strokes=paint(e.line.c);n.strokeWeight=e.line.w||1;n.strokeAlign='CENTER';if(e.line.dash)n.dashPattern=[e.line.w*4,e.line.w*3];}else n.strokes=[];
n.effects=fx(e.sh);if(e.t!=null){const I=e.inset||[0,0,0,0];const t=txt(Object.assign({},e,{name:e.name+' · text',x:e.x+I[3],y:e.y+I[0],w:e.w-I[1]-I[3],h:e.h-I[0]-I[2]}),P);return figma.group([n,t],P);}return n;}
async function slide(s){const name=(s.i<=28?String(s.i).padStart(2,'0')+' · ':'')+NM[s.i-1];
for(const c of figma.currentPage.children.filter(c=>c.name===name))c.remove();
const fr=figma.createFrame();fr.name=name;fr.resize(1920,1080);fr.x=((s.i-1)%4)*2040;fr.y=Math.floor((s.i-1)/4)*1200;fr.fills=paint(s.bg||'FFFFFF');fr.clipsContent=true;
for(const e of s.els)el(e,fr,s.ic);return fr.id;}
let PG=figma.root.children.find(p=>p.name==='Stage 1 deck');if(!PG){PG=figma.createPage();PG.name='Stage 1 deck';}await figma.setCurrentPageAsync(PG);
await fonts();const out=[];for(const s of PAYLOAD)out.push([s.i,await slide(s)]);
return {frames:out,imgs:IMGS,dispFont:FN.disp.family};
