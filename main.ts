f=require('fs'),n=f.readdirSync(i='/input/')[0],r=(f.readFileSync(i+n)+'').split(`
`);r.pop();f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.map(x=>[x.split('	')[1].replace(/\d+/g,m=>(s=m.replace(/^0+/,''),s.length+100+s)),x]).sort(([a],[b])=>a<b?-1:a>b).map(x=>x[1]).join(`
`)+`
`)