let fs = require('fs');
fs.readFile('10.txt', 'utf8', (err, data) => {
    const ms = data.split(`\n\n`).map(m=>m.split('\n').map(l=>l.split('')));
    let tot = 1;
    for(let m of ms){
        let r = [];
        for(let i=0;i<m.length;i++){
            for(let j=0;j<m[i].length;j++){
                if (m[i][j]==='@'){
                    r.push([j,i])
                }
            }
        }
        console.log(r)
        tot *= sum(r.map(p=>front(m,...p)));
    }
    console.log(tot)
});
function front(m,x,y){
    //console.log(`front ${x} ${y}`)
    let wave = [[x,y]];
    let been = new Set([`${x},${y}`]);
    for(let moves = 0;moves<1E10;moves++){
        //console.log('wav',wave,wave.map(([x,y])=>m[y][x]))
        if (wave.some(([x,y])=>m[y][x]==='S')) return moves;
        let newWave = [];
        wave.forEach(([x,y])=>{
            for(let [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){
                let [u,v] = [x+dx,y+dy];
                if (v>=0 && v<m.length && u>=0 && u<m[v].length){
                    if (m[v][u]!=='#' && !been.has(`${u},${v}`)){
                        newWave.push([u,v]);
                        been.add(`${u},${v}`)
                    }
                }
            }
        })
        wave = newWave;
    }

}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+Number(v),0);
const vsum = l=>[sum(l.map(x=>x[0])),sum(l.map(x=>x[1]))]