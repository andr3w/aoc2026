let fs = require('fs');
fs.readFile('02.txt', 'utf8', (err, data) => {
    console.log(data);
})