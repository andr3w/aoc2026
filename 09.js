let fs = require('fs');
fs.readFile('09.txt', 'utf8', (err, data) => {
    const B = data.split('\n').map(s=>s.trim());
    let x = fillIn([...B]);
    console.log(show(x));
    console.log(sum(cost(x).map(sum)))
    //7983854902
    r = fixABunch(x);
    while (r.changes > 0) {
        isConsistent(r.grid);
        console.log(show(r.grid));
        console.log(r.changes);
        r = fixABunch(r.grid);
    }
    console.log(show(r.grid));
    console.log('cost',sum(cost(r.grid).map(sum)))
    //8670954041 too high
    console.log('number dots',r.grid.map(r=>r.split('').filter(c=>c==='.').length).reduce((a,b)=>a+b,0))
});
function passThrough(g){
    return g.map((r,y)=>r.split('').map((c,x)=>{
        if(c!=='.'){
            return c
        } else {
            return kkHash[cornerKind(g,x,y)]||'.';
        }
    }).join(''))
}
const ch = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
}
function cost(g){
    return g.map((r,y)=>r.split('').map((c,x)=>(1000*x+y+1)*(ch[c]||0)))
}
function isConsistent(g){
    for(let y=0;y<g.length;y++){
        for(let x=0;x<g[y].length;x++){
            let ch = g[y][x]
            if(ch!=='.'){
                let rt = x<g[y].length-1 && g[y][x+1]!=='.' && g[y][x+1];
                // No right exit but rt has left exit
                if (rt && new Set(''.split('|LJ#')).has(ch) && new Set('JL-'.split).has(rt)){
                    console.log('inconsistent',x,y,ch,rt);
                    return false;
                }
                let bt = y<g.length-1 && g[y+1][x]!=='.' && g[y+1][x];
                // No bottom exit but bt has top exit
                if (bt && new Set(''.split('|F7#')).has(ch) && new Set('F7-'.split).has(bt)){
                    console.log('inconsistent',x,y,ch,bt);
                    return false;
                }
            }
        }
    }
    return true;
}
const show = g=>g.join('\n');
function fillIn(x){
    let changed = true;
    while(changed){
        const newX = passThrough(x);
        changed = newX.join('')!==x.join('');
        x = newX;
    }
    return x;
}

function fixABunch(x){
    let [a,b] = findNextDot([0,0],x);
    if ([a,b].some(x=>x===undefined)) return {changes: 0, grid: x};
    let knowns = {}
    for(let bb = 0; bb<5000;bb++){
        if ([a,b].some(x=>x===undefined)) break;
        let kk = cornerKind(x,a,b);
        //Should have ..01
        if (kk.split('').toSorted().join('')!=='..01') {
            [a,b] = findNextDot([a,b],x);
            continue;
        };
        let p = kk.indexOf('.');
        let opts = [0,1].map(z=>kkHash[kk.split('').map((c,i)=>i===p?z:c==='.'?(1-z):c).join('')]);
        if (opts.every(i=>i)){
            //console.log(bb,a,b)
            for(let o of opts){
                let w = fillIn(replace(x,a,b,o));
                if (!loop(w,a,b)){
                    knowns[[a,b]] = opts.find(e=>e!==o)
                }
            }
        }
        [a,b] = findNextDot([a,b],x);
    }
    console.log(knowns);
    let x2 = x.map((r,y)=>r.split('').map((c,x)=>{
        if (c==='.'){
            return knowns[[x,y]]||c;
        } else {
            return c;
        }}).join(''))
    return {changes: Object.keys(knowns).length, grid: fillIn(x2)};
};
function cornerKind(b,x,y){
    const [tp,rt,dn,lt] = 'F7|,J7-,JL|,FL-'.split(',').map(s=>{
        return c => c==='.'?'.':s.indexOf(c)>=0?'1':'0'
    })
    let ret = [
        y===0?'0'           : tp(b[y-1][x]),
        x>=b[y].length-1?'0': rt(b[y][x+1]),
        y>=b.length-1?'0'   : dn(b[y+1][x]),
        x===0?'0'           : lt(b[y][x-1])
    ];
    if (ret.filter(c=>c==='0').length === 2) ret = ret.map(c=>c==='.'?'1':c);
    if (ret.filter(c=>c==='1').length === 2) ret = ret.map(c=>c==='.'?'0':c);
    return ret.join('');
}
const kkHash = {
    '0011':'7',
    '1001':'J',
    '1100':'L',
    '0110':'F',
    '1010':'|',
    '0101':'-',
}
function diffs(a,b,label){
    let ret = {};
    for(let i=0;i<a.length;i++){
        for(let j=0;j<a[i].length;j++){
            if (a[i][j]!==b[i][j]){
                ret[[i,j]] = label;
            }
        }
    }
    return Object.keys(ret).length;
}
function replace(x,a,b,o){
    return [...x.slice(0,b),
        x[b].split('').map((c,i)=>i===a?o:c).join(''),
        ...x.slice(b+1)]
}
function findNextDot([a,b],g){
    for(let i=b;i<g.length;i++){
        let s = g[i];
        let p = s.indexOf('.',i!==b?0:a+1);
        if (p>=0) return [p,i];
    }
    return []
}
const [N,E,S,W] = [[0,-1],[1,0],[0,1],[-1,0]]
const exits = {
    'L': [N,E],
    'F': [E,S],
    'J': [W,N],
    '7': [W,S],
    '-': [E,W],
    '|': [N,S],
}
function loop(b,x,y){
    // Return true if this is still good - there is no loop
    let vec;
    let visited = new Set()
    while (!visited.has(`${x}${y}`)){
        visited.add(`${x}${y}`)
        let c = b[y][x];
        //console.log(`in loop x,y:${[x,y]} vec:${vec}, c:${c}, exits ${exits[c]}`)
        if (c==='.') return true;
        if (!vec){
            vec = exits[c][0]
        }else{
            vec = vsum([...exits[c],vec])
        }
        [x,y] = [x+vec[0],y+vec[1]];
    }
    if (visited.size === b.length * b[0].length){
        console.log("FINISHED!");
        return true;
    }
    return false;
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+Number(v),0);
const vsum = l=>[sum(l.map(x=>x[0])),sum(l.map(x=>x[1]))]