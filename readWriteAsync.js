const {readFile, writeFile }  = require('fs')

console.log('start task');

readFile('./contentFolder/first.txt', 'utf-8',  (err, res)=>{if(err){
    console.log(err);
    return;
}
const first = res;
readFile('./contentFolder/second.txt', 'utf-8', (err, res)=>{
    if(err){
    console.log(err);
    return;
    }
const second = res;
writeFile('./contentFolder/ resultFile.txt',`The result: ${first} ${second}`,(err, res)=>{if(err){return console.log(err)} console.log(res)});
console.log('task completed successfully')
})
})

console.log('starting next task')