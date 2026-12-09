let fs = require('fs');
fs.readFile('09.txt', 'utf8', (err, data) => {
    const B = data.split('\n').map(s=>s.trim());
    function cornerKind(b,x,y){
        // Return TRBL - 0 No go, 1 Can go
        return [
            y>1             && new Set(['F','7','|']).has(b[y-1][x]),
            x<b[y].length-1 && new Set(['J','7','-']).has(b[y][x+1]),
            y<b.length-1    && new Set(['J','L','|']).has(b[y+1][x]),
            x>0             && new Set(['F','L','-']).has(b[y][x-1])
        ].map(a=>a?"1":"0").join('');
    }
    function passThrough(g){
        return g.map((r,y)=>r.split('').map((c,x)=>{
            if(new Set(['7','J','L','F','#','|','-']).has(c)){
                return c
            } else {
                return ({
                    '0011':'7',
                    '1001':'J',
                    '1100':'L',
                    '0110':'F',
                    '1010':'|',
                    '0101':'-',
                })[cornerKind(g,x,y)]||'.';
            }
        }).join(''))
    }
    const show = g=>g.join('\n');
    console.log(show(B),'\n');
    let x = [...B];
    let changed = true;
    while(changed){
        const newX = passThrough(x);
        changed = newX.join('')!==x.join('');
        x = newX;
    }
    console.log(show(x));
    console.log(cornerKind(x,1,0));
});

function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
