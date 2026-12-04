let fs = require('fs');

fs.readFile('04.txt', 'utf8', (err, data) => {
    let ret = 0;
    for(let bc of data.split('\n')){
        for(let i=1;i<=bc.length;i++){
            if (canItBeDoneIn(bc,i)){
                ret+=i;
                break;
            }
        }
    }
    // 7004 too low
    // 7754 is right
    console.log(ret);
    ret = 0;
    let bc = data.split(`\n`).join('');
    for(let i=1;i<=bc.length;i++){
        if (canItBeDoneIn(bc,i)){
            ret+=i;
            break;
        }
    }
    console.log(ret);
});

function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}
function canItBeDoneIn(s,i){
    let bucket = range(i).map(i=>new Set())
    for(let j=0;j<s.length;j++){
        let k = j % i;
        if (s[j]!=='?'){
            bucket[k].add(s[j])
        }
        if (bucket[k].size > 1){
            return false;
        }
    }
    let t = bucket.map(c=>[...c][0]||'.').join('');
    // console.log(`${t} ${i}`);
    // console.log(s);
    // console.log(t.repeat(Math.ceil(s.length/t.length)))
    // console.log()
    return true;
}

