let fs = require('fs');
let h = {};
fs.readFile('05.txt', 'utf8', (err, data) => {
    let btns = data.split(' ')
        .map(s=>s.replace('[','').replace(']',''));
    let all = new Set([0]);
    for(let i in range(3)){
        let nall = new Set([...all]);
        for(let b of btns){
            for(let v of all){
                nall.add(app(b,v));
            }
        }
        all = nall;
    }
    console.log(sum([...all]))
    //24848 too low
    //24948 (typo)
    let done = new Set();
    let tobd = new Set([0]);
    while (tobd.size > 0){
        //console.log(tobd);
        let ntodb = new Set();
        for(let v of tobd){
            done.add(v);
            for(let btn of btns){
                let nv = app(btn,v);
                if (!done.has(nv)){
                    ntodb.add(nv);
                }
            }
        }
        tobd = ntodb;
    }
    console.log(sum([...done]));
});

function app(btn,v){
    let ret;
    if (btn >= '0' && btn<='9' && btn.length===1){
        ret = v===0?btn:v*10+Number(btn);
    }else if (btn.startsWith('*')){
        ret = v * Number(btn.slice(1))
    }else if (btn.startsWith('/')){
        ret = Math.floor(v / Number(btn.slice(1)))
    }else if (btn.startsWith('oct')){
        ret = v.toString(8)
    }else if (btn.startsWith('bksp')){
        ret = v<10?0:`${v}`.slice(0,-1);
    }else if (btn.indexOf('->')===1){
        let [a,b] = btn.split('->')
        ret = `${v}`.replaceAll(a,b);
    }else{
        console.error(`Unknown button ${btn}`)
    }
    if (`${ret}`.length>4){
        ret = v;
    }
    if (!h[ret]){
        h[ret] = [...(h[v]||[])]
        h[ret].push([btn,ret])
    }
    return Number(ret);
}
function range(n) {
  return [...Array(Math.floor(n))].map((_, i) => i);
}

const sum = l=>l.reduce((acc,v)=>acc+v,0);