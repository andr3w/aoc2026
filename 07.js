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
    let rs = rules.map(r=>{
        if (r[2]==='at') return []
        if (r[3]==='from') return r[0]<r[4]?
            [{c:'from', v:[r[0],r[4]], d:r[2].split(',').map(Number)}]:
            [{c:'from', v:[r[4],r[0]], d:r[2].split(',').map(Number).map(v=>-v)}]
        if (r[2]==='between') return [{c:'between',v:[r[0],...[r[3],r[5]].toSorted()]}]
        console.log(`************* error ${r} ****************`)
    }).flat()
    console.log(`Rules count 1st ${rs.length}`)
    let known = Object.fromEntries(rules.filter(r=>r[2]==='at').map(r=>{
        return [r[0],r[3].split(',').map(Number)]
    }));
    let identities = findIdentities(rs);
    while (Object.entries(identities).length>0){
        for(let [a,b] of Object.values(identities)){
            if (known[a])
                known[b] = known[a];
            else if (known[b])
                known[a] = known[b];
        }
        rs = collapseIdentities(rs,identities);
        identities = findIdentities(rs);
    }
    console.log(`Rules count 2nd ${rs.length}`)
    function unknownCount(lst){
        return lst.length - sum(lst.map(v=>known[v]?1:0))
    }
    //Find common two variables
    let twoV = {}
    for(let r of rs){
        if (r.c==='from'){// && r.v.filter(v=>unknownCount.has(v))){
            let k = r.v.toSorted().join(',');
            twoV[k] ||= [];
            twoV[k].push(r)
        }else{
            [[r.v[0],r.v[1]],[r.v[1],r.v[2]],[r.v[2],r.v[0]]].forEach(l=>{
                let k = l.toSorted().join(',');
                twoV[k] ||= []
                twoV[k].push(r)
            })
        }
    }
    for(let k in twoV){
        if (twoV[k].length>1){
            console.log('common ',k,twoV[k])
        }
    }

    while (!known['SHOVEL'] || !known['X']){
        newunsed = [];
        for(let r of rs){
            if (unknownCount(r.v)===1){
                if (r.c==='from'){
                    if (r.v[0]==='F')
                        console.log(42)
                    if (known[r.v[1]]){
                        known[r.v[0]] = [known[r.v[1]][0]+r.d[0],known[r.v[1]][1]+r.d[1],]
                    }else{
                        known[r.v[1]] = [known[r.v[0]][0]-r.d[0],known[r.v[0]][1]-r.d[1],]
                    }
                }else{
                    if(!known[r.v[0]]){
                        known[r.v[0]] = [0,1].map(i=>(known[r.v[1]][i]+known[r.v[2]][i])/2);
                    } else if(!known[r.v[1]]){
                        known[r.v[1]] = [0,1].map(i=>2*known[r.v[0]][i]-known[r.v[2]][i]);
                    } else if(!known[r.v[2]]){
                        known[r.v[2]] = [0,1].map(i=>2*known[r.v[0]][i]-known[r.v[1]][i]);
                    }
                }
                console.log('One unknown',JSON.stringify(r),
                    JSON.stringify(r.v.map(v=>`${v}=${known[v]}`)))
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
    console.log('Rule count 3rd ',rs.length)
    // Find eqn for each var
    let v2e = {}
    for(let r of rs){
        for(let v of r.v){
            v2e[v] ||= []
            v2e[v].push(r)
        }
    }
    let [sv,se] = [new Set(),new Set()]
    function expand(v){
        if (sv.has(v)) return;
        sv.add(v);
        for(let e of v2e[v]){
            se.add(JSON.stringify(e));
            for(let w of e.v){
                expand(w);
            }
        }
    }
    expand('X');
    console.log(se.size,sv.size);
    console.log('SHOVEL',known['SHOVEL']);
    console.log('X',known['X']);
})
function collapseIdentities(rs,identities){
    return [...new Set(rs
        .map(({c,v,d})=>({c,d,v:v.map(x=>identities[x]||x)}))
        .map(({c,v,d})=>({c,d,v:[v[0],...v.slice(1).toSorted()]}))
        .map(a=>JSON.stringify(a)))].map(a=>JSON.parse(a))
}
function findIdentities(rs){
    let bt = rs.filter(r=>r.c==='between');
    let identities = {};
    for(let i=0;i<bt.length;i++){
        for (let j=i+1;j<bt.length;j++){
            let common = new Set(bt[i].v).intersection(new Set(bt[j].v));
            if (common.size>1){
                // A between B and C
                // A between D and C
                // B=D
                // A between C and D
                // B=D
                // D between C and B
                // A=D
                if (bt[i].v[0]===bt[j].v[0] ||
                    new Set(bt[i].v.slice(1)).isSubsetOf(new Set(bt[j].v.slice(1)))
                ){
                    let [a,b] = [...new Set([...bt[i].v,...bt[j].v]).difference(common)]
                    if (a) identities[a] = b;
                }else{
                    console.log('What is... ',bt[i].v.join(),bt[j].v.join())
                }
            }
        }
    }
    return identities;
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
