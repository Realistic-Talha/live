(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29228,a=>{"use strict";let b=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584],c={"€":128,"‘":145,"’":146,"“":147,"”":148,"•":149,"–":150,"—":151},d=a=>{let b=a.codePointAt(0);return c[a]?c[a]:b>=32&&b<=255&&!(b>126&&b<160)?b:63},e=(a,c)=>[...a].reduce((a,c)=>a+(b[d(c)-32]??556),0)*c/1e3,f=a=>[...a].map(a=>{let b=d(a);return 40===b||41===b||92===b?`\\${String.fromCharCode(b)}`:b>126?`\\${b.toString(8)}`:String.fromCharCode(b)}).join("");a.s(["f",0,function(a){let b=[[]],c=60,d=a=>{c+a>782&&(b.push([]),c=60)},g={gap:a=>(c+=a,g),para(a,f=10,h=!1){for(let g of function(a,b){let c=[];for(let d of a.split("\n")){let a="";for(let f of d.split(/\s+/)){let d=a?`${a} ${f}`:f;a&&e(d,b)>485?(c.push(a),a=f):a=d}c.push(a)}return c}(a,f))d(1.45*f),b.at(-1).push({kind:"text",x:55,y:c,size:f,text:g,bold:h}),c+=1.45*f;return g},row(a,e=!1,f=10){for(let[g,h,i]of(d(1.7*f),a))b.at(-1).push({kind:"text",x:h,y:c,size:f,text:g,bold:e,right:i});return c+=1.7*f,g},rule:()=>(b.at(-1).push({kind:"line",x1:55,y1:c-9,x2:540,y2:c-9}),c+=6,g),done:()=>{let c,d,g,h,i;return c=[],d=b.map((a,b)=>`${5+2*b} 0 R`).join(" "),c.push("<< /Type /Catalog /Pages 2 0 R >>"),c.push(`<< /Type /Pages /Kids [${d}] /Count ${b.length} >>`),c.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),c.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),b.forEach((a,b)=>{let d=a.map(a=>{if("line"===a.kind)return`0.6 w ${a.x1} ${842-a.y1} m ${a.x2} ${842-a.y2} l S`;let b=a.right?a.x-e(a.text,a.size)*(a.bold?1.06:1):a.x;return`BT /${a.bold?"B":"F"} ${a.size} Tf ${b.toFixed(2)} ${(842-a.y).toFixed(2)} Td (${f(a.text)}) Tj ET`}).join("\n");c.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 3 0 R /B 4 0 R >> >> /Contents ${6+2*b} 0 R >>`),c.push(`<< /Length ${d.length} >>
stream
${d}
endstream`)}),c.push(`<< /Title (${f(a)}) >>`),g="%PDF-1.4\n",h=c.map((a,b)=>{let c=g.length;return g+=`${b+1} 0 obj
${a}
endobj
`,c}),i=g.length,g+=`xref
0 ${c.length+1}
0000000000 65535 f 
${h.map(a=>`${String(a).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size ${c.length+1} /Root 1 0 R /Info ${c.length} 0 R >>
startxref
${i}
%%EOF`,Uint8Array.from(g,a=>a.charCodeAt(0))}};return g}])}]);