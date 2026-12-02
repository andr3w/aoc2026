let fs = require('fs');
const wp = "roygbv";
fs.readFile('02.txt', 'utf8', (err, data) => {
    //data = "vbgyor"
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
    // 3294 is too low
})