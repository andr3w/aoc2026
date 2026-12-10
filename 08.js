let fs = require('fs');
fs.readFile('08.txt', 'utf8', (err, data) => {
    let [p,s,n] = data.split('\n').map(s=>s.split(': ')[1])
    s = Number(s);
    n = Number(n)
    console.log(p,s,n);
    let r = p;
    for(let i of range(2000)){
        r = r + (r.slice(i,2*i+1).split('').reverse().join(''));
        if (r.length > s+n){
            break;
        }
    }
    console.log(r.slice(s-1,s+n-1));
    //ca(p,100000000000000+s);
    console.log(range(n).map(i=>ca(p,100000000000000+s+i)).join(''))
});
/*
N   len(s)
0   b
1   b+1
2   b+1+2
3   b+1+2+3
...
N   b+N(N+1)/2
*/
function ca(b,n){
    //console.log(`ca(${b},${n})`)
    if (n<b.length+1) return b[n-1]
    let N = Math.floor(Math.sqrt(2*(n-b.length))) - 1;
    //console.log("N starts",N);
    while (N*(N+1)/2+b.length < n){
        N = N+1;
    }
    //console.log("N becomes",N);
    let q = b.length + (N-1)*N/2;
    if (n>=q && n<=b.length + N*(N+1)/2){

    }else{
        console.warn("****",b,N,q)
    }
    /*
    0...........................q..n
    bbbbbbb122333444455555 .... NNNN...N
    */
    let offset = n-q;
    //console.log(`grab ${offset}, ${(N-1) + (N-offset)}`)
    return ca(b,2*N-offset);
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);
