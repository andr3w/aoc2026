let fs = require('fs');
fs.readFile('11.txt', 'utf8', (err, data) => {
    const B = data.split('\n').map(s=>s.trim().split(' ').slice(2));
    let acc = 2026
    for(let l of B){
        console.log(acc,l.join(' '));
        if (cond(l.slice(-4),acc)){
            if (l[1] === '+'){
                acc += Number(l[2]);
            }else{
                acc = Number(l[0]) - acc;
            }
        }
    }
    console.log('acc',acc)
})
/*
acc + -376
acc + -4388376601288 if acc < -2891355855198
-32972910762088 - acc if acc < -16405914384269
*/
function cond(l,acc){
    //console.log('cond',l,acc)
    if (l[0] === 'acc'){
        return true;
    }
    if (l[0] !== 'if'){
        return true;
    }
    if (l[2] === '<' && acc < Number(l[3])){
        return true;
    }
    if (l[2] === '>' && acc > Number(l[3])){
        return true;
    }
    return false;
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+Number(v),0);
const vsum = l=>[sum(l.map(x=>x[0])),sum(l.map(x=>x[1]))]