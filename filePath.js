const path = require('path');

console.log(path.sep)// returns platform specific path sep

const filePath = path.join('/content', 'test.txt');//returns the path segments joined together

const basePath = path.basename(filePath);//returns the last part of filename

const absolutePath = path.resolve(__dirname, 'content', 'test.txt');//returns abs path to file

console.log(filePath, basePath, absolutePath);