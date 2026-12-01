fs = require("fs");
fs.readFile("01.txt",'utf8',(err,r)=>{
  let c = {}
  r.split('\n').forEach(n=>{
    if (n.length>1) c[n] = 1 + (c[n]||0);
  });
  [-1,1].forEach(q=>{
    let ss = Object.entries(c)
      .toSorted((a,b)=>q*(a[1]-b[1]))
      .filter((a,i)=>i<3)
      .reduce((acc,[s,v])=>acc*parseInt(s),1);
    console.log(ss);
  })
})
