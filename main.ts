let{readdirSync:r,readFileSync:f,writeFileSync:w}=require('fs'),d='/input/',i=r(d)[0],p=f(d+i,'utf8').split(`
`),o='';for(let k=1,t=+p[0];k<=t;)o+=p[k++].replace(/(.)\1*/g,x=>x.length+x[0])+`
`;w('/output/'+i.replace('.in','.out'),o)