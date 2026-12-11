let fs = require('fs');
/*
GTHWTK is at 11786,10693
VCHHBB is -319,+133 from QTQKK
NHQPG is between GBP and JHCJ
*/
let defs = {}
let infs = {}
fs.readFile('07.txt', 'utf8', (err, data) => {
    let rules = data.split('\n').map(r=>r.split(' '));
    let rs = new Set(rules.map(r=>{
        if (r[2]==='at') return []
        if (r[3]==='from') return [{c:'from', v:[r[0],r[4]]}]
        if (r[2]==='between') return [{c:'between',v:[r[0],r[3],r[5]]}]
        console.log(`************* error ${r} ****************`)
    }).flat())
    let known = Object.fromEntries(rules.filter(r=>r[2]==='at').map(r=>{
        return [r[0],r[3].split(',').map(Number)]
    }));
    function unknownCount(lst){
        return lst.length - sum(lst.map(v=>known[v]?1:0))
    }
    while (!known['SHOVEL'] || !known['X']){
        console.log(rs.length)
        newunsed = [];
        for(let r of rs){
            if (unknownCount(r.v)===1){
                r.v.forEach(v=>known[v]=1)
            }else{
                newunsed.push(r);
            }
        }
        if (newunsed.length === rs.length){
            console.log('frozen',known);
            break;
        }
        rs = newunsed;
    }
    let ukp = {}
    for (let r of rs){
        let freev = r.v.filter(v=>!known[v]).toSorted();
        let k = freev.join(',');
        ukp[k] ||= [];
        ukp[k].push(r);
    }
    console.log(ukp)
    for(let [k,v] of Object.entries(ukp)){
        if (v.length===k.split(',').length){
            console.log('unknowns', k,v)
        }
    }

    console.log(known['SHOVEL']);
    console.log(known['X']);
});
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
