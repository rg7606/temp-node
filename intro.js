//global scope, no windows
//require-function to call modules
//modulle- description of the using module
// __filename- name of the module 
//__pathname - directory path to the file
//process- info about the enviromnment where the module's code is being executed

console.log(__filename)
console.log(__dirname)
setInterval(()=>{console.log("hello world")}, 1000)