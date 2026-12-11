import{readFileSync,readdirSync,writeFileSync}from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
for(let f of readdirSync(I)){let o=readFileSync(I+"/"+f,"utf8").trim().split("\n").slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n");writeFileSync(O+"/"+f.slice(0,-3)+".out",o);writeFileSync(O+"/entry.txt",o)}
