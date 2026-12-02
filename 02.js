let fs = require('fs');
const wp = "roygbv";

function rearrange(s){
    // Part two - count colours
    let counts = {};
    for(let c of s){
        counts[c] = 1 + (counts[c]||0);
    }
    console.log(counts);
    let ret = "";
    for (let c of wp[0] +  wp.slice(1).split('').reverse().join('')){
        ret += c.repeat(counts[c]||0);
    }
    return ret;
}

fs.readFile('02.txt', 'utf8', (err, data) => {
    for (let part = 0; part < 2; part++){
        //data = "vrvbvg";
        console.log(`Part ${part+1}`);
        if (part == 1){
            data = rearrange(data);
        }
        let p = 0;
        for(let i=0;i<data.length;i++){
            let delta = 0;
            const c = data[i];
            let np = wp.indexOf(c);
            if (np > (p % wp.length)){
                delta = (np - (p % wp.length));
            }else{
                delta = (np + wp.length - (p % wp.length));
            }
            p += delta;
        }
        console.log(p);
    }
})