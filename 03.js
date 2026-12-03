let fs = require('fs');

fs.readFile('03.txt', 'utf8', (err, data) => {
    const sq = data.split('\n').map((s,i)=>s.split('')
        .map((c,j)=>[c,j])
        .filter(([c,j])=>c==='#')
        .map(([c,j])=>`${j},${i}`).flat()).flat();
    //console.log('sq',sq)
    //console.log('rws',rws)
    function below(a){
        let [_,ay] = a.split(',').map(Number);
        return cls[a.split(',')[0]]
            .filter(b=>{
                let [x,y] = b.split(',');
                return Number(y) > ay;
            });
    }
    let sqh = new Set(sq);
    let count = 0;
    let counta = 0;
    for(let [[ax,ay],[bx,by]] of pairs(sq.map(s=>s.split(',').map(Number)))){
        let [dx,dy] = [bx-ax,by-ay];
        if (sqh.has(`${bx-dy},${by+dx}`) && sqh.has(`${ax-dy},${ay+dx}`)){
            counta++;
            if (dx===0 || dy===0){
                console.log(ax,ay,bx,by);
                count++;
            }
        }
    }
    console.log(count/2);
    console.log(counta/2);
});

function pairs(l){
    let ret = [];
    for(let i=0;i<l.length;i++){
        for(let j=i+1;j<l.length;j++){
            ret.push([l[i],l[j]]);
        }
    }
    return ret;
}