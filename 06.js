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
  console.log(con);
  console.log([1,2,3,2026].map(i=>grdh[i]));
  let lst = [1,2,3,2026].map(i=>grdh[i].split(',').map(Number));
  if (Math.abs(lst[0][0]-lst[1][0])!==47-29){
    lst = lst.map(([x,y])=>[y,x]);
  }
  console.log(lst);
  if (lst[0][0]<lst[1][0]){
    lst = lst.map(([x,y])=>[200-x,y])
  }
  console.log(lst);
  if (lst[0][1]>lst[1][1]){
    lst = lst.map(([x,y])=>[x,200-y])
  }
  console.log(lst);
  lst = lst.map(([x,y])=>[x+47-lst[0][0],y+30-lst[0][1]])
  console.log(lst);
});
let tl;
let nx;
let sz;
let grd;
let grdh = {};
function reduce(c){
  let crnrs = new Set(Object.entries(c).filter(([a,b])=>b.size===2).map(([a,b])=>a));
  if (!tl){
    tl = `${Math.min(...[...crnrs].map(Number))}`;
    console.log("tl",tl);
  }
  let edges = new Set(Object.entries(c).filter(([a,b])=>b.size===3).map(([a,b])=>a));
  let outside = edges.union(crnrs);
  if (!nx){
    console.log("con",con[tl]);
    nx = `${Math.min(...[...con[tl]].map(Number))}`
  }
  let perim = [tl,nx];
  let perims = new Set(perim);
  let p = nx;
  while (p){
    p = [...con[p].intersection(outside).difference(perims)][0];
    if (p){
      perim.push(p)
      perims.add(p)
    }
  }
  //console.log("perim",perim);
  if (!sz){
    sz = perim.length/4;
    grd = range(sz+1).map(_=>range(sz).map(_=>0));
  }
  let os = (grd.length - perim.length/4 - 1)/2;
  console.log('perim.length',perim.length, 'offset',os,'side',perim.length/4)
  for(let o of range(4)){
    let items = perim.slice(o*perim.length/4);
    //console.log('items',items)
    let [[xo,yo],[xd,yd]] = [
      [[os,os],[1,0]],
      [[sz-os,os],[0,1]],
      [[sz-os,sz-os],[-1,0]],
      [[os,sz-os],[0,-1]]
    ][o];
    console.log("xo,yo,xd,yd",xo,yo,xd,yd);
    for(let i of range(perim.length/4)){
      grd[yo+i*yd][xo+i*xd] = items[i];
      grdh[items[i]] = `${xo+i*xd},${yo+i*yd}`;
    }
  }
  console.log(grd.map(r=>r.map(a=>a?'*':' ').join('')).join('\n'));
  let mddle = new Set(Object.entries(c).filter(([a,b])=>b.size===4).map(([a,b])=>a));
  tl = [...con[perim[1]].intersection(mddle)][0];
  nx = [...con[perim[2]].intersection(mddle)][0];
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
