const http = require('http');

const server = http.createServer((req, res)=>{
    console.log(req);
if(req.url==='/') return  res.end('welcome to our home page')
    if(req.url==='/about') return res.end('here is our short history')
        
    return res.end('<p> could not find the page you were looking for...</p><a href="/">back home</a>')
})

server.listen(5000);

//npm helps us to reuse code for another project, use code written by other developers and share our own code with other devs
//npm i package_name -> installs packages locally
//npm i -g package_name -> installs packages globally which can be used in any code
//package.json -> holds important meta data about the project and all its dependencies