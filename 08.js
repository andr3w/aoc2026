let fs = require('fs');
fs.readFile('08.txt', 'utf8', (err, data) => {
    let [p,s,n] = data.split('\n').map(s=>s.split(': ')[1])
    s = Number(s);
    n = Number(n)
    console.log(p,s,n);
    let r = p;
    for(let i of range(2000)){
        r = r + (r.slice(i,2*i+1).split('').reverse().join(''));
        console.log(r)
        if (r.length > s+n){
            break;
        }
    }
    console.log(r.slice(s-1,s+n-1))
});

function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
