let fs = require('fs');
let defs = {}
let infs = {}
fs.readFile('07.txt', 'utf8', (err, data) => {
  for(let s of data.split('\n')){
    let a = s.split(' ')
    if (a[2]!=='between'){
        defs[a[0]] = a;
    }
  }
  function addinfs(k,v){
    infs[k] ||= [];
    infs[k].push(v);
  }
  for(let s of data.split('\n')){
    let a = s.split(' ');
    if (a[2]==='between'){
        if (!defs[a[0]]) addinfs(a[0], a);
        if (!defs[a[3]]) addinfs(a[3], [a[3],'is','before',a[0],'and',a[5]]);
        if (!defs[a[5]]) addinfs(a[5], [a[4],'is','before',a[3],'and',a[0]]);
    }
  }
  //console.log(evl('SHOVEL',new Set()));
  //[ 16465,19237 ]
  console.log(evl('X',new Set()));
});

function evl(s,stck){
    let r = defs[s];
    console.log('evl:',s,[...stck].join(','))
    if (stck.has(s)) {
        console.log('quitting',s)
        return;
    }
    let ss = new Set([s,...stck]);
    console.log(`eval: ${s} as ${JSON.stringify(r)}`)
    if (r) return evll(r,ss);
    if (!r){
        if (infs[s] && infs[s].length === 1){
            r = infs[s][0]
            console.log(` eval: ${s} as ${JSON.stringify(r)}`);
            return evll(r,ss)
        }else{
            for(let a of infs[s]){
                let v = evll(a,ss);
                if (v) return v;
            }
        }
    }
}

function evll(r,stck){
    try{
        if (r[2] === 'at'){
            return r[3].split(',').map(Number) 
        }
        if (r[3]==='from'){
            let [u,v] = r[2].split(',').map(Number);
            let [x,y] = evl(r[4],stck);
            return [x+u,y+v];
        }
        if (r[2] === 'between'){
            let [u,v] = evl(r[3],stck)
            let [x,y] = evl(r[5],stck)
            return [(u+x)/2,(v+y)/2]
        }
        if (r[2] === 'before'){
            let [u,v] = evl(r[3],stck)
            let [x,y] = evl(r[5],stck)
            return [2*u-x,2*v-y]
        }
        console.warn(`cannot do ${s} = ${r}`)
    }catch(e){
        return
    }
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
