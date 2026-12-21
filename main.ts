let F=require('fs'),f=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+f.slice(0,-3)+'.out',F.readFileSync('/input/'+f,'utf8').slice(0,-1).split('\n').map(r=>[r.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0)),r]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(p=>p[1]).join('\n')+'\n')
