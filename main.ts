import{readFileSync,readdirSync,writeFileSync}from"fs"
let e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output"
for(let f of readdirSync(I)){let o=readFileSync(I+"/"+f,"utf8").trim().split("\n").slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join("\n");writeFileSync(O+"/"+f.slice(0,-3)+".out",o);writeFileSync(O+"/entry.txt",o)}
