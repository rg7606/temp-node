const {readFileSync, writeFileSync} = require('fs');

const firstFile = readFileSync('./contentFolder/first.txt', 'utf-8')
const secondFile = readFileSync('./contentFolder/second.txt', 'utf-8');

console.log(firstFile, secondFile);

writeFileSync('./contentFolder/result.txt', `The result : ${firstFile} ${secondFile}`, flag('a'));