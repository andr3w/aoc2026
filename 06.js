let fs = require('fs');
let j = {};
let con = {}
fs.readFile('06-1.txt', 'utf8', (err, data) => {
  for(let s of data.split('\n')){
    let [a,b] = s.split('-');
    if(!b) continue;
    for(let c of b.split(',')){
      con[a] ||= new Set();
      con[c] ||= new Set();
      con[a].add(c);
      con[c].add(a);
    }
  }
  while(Object.entries(con).length>2){
    con = reduce(con);
  }
  console.log(con)
});

function reduce(c){
  let edges = new Set(Object.entries(c).filter(([a,b])=>b.size < 4).map(([a,b])=>a));
  let mddle = new Set(Object.entries(c).filter(([a,b])=>b.size===4).map(([a,b])=>a));
  let ret = {};
  for(let m of mddle){
    ret[m] = c[m].intersection(mddle);
  }
  return ret;
}

function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
