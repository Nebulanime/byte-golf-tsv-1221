import f from"fs"
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=f.readdirSync(i)[0],r=(f.readFileSync(i+"/"+n)+"").split`\n`,k=s=>s.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0))
r.pop()
r=r.map(s=>[k(s),s]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]).map(a=>a[1])
f.mkdirSync(o,{recursive:!0})
f.writeFileSync(o+"/"+n.slice(0,-2)+"out",r.join`\n`+"\n")