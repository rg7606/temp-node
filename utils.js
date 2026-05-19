const name = require('./name');
const sayHi = require('./sayHi');
const data = require('./alternativeFlavour')
require('./addNumbers')

console.log(data);

console.log(name, sayHi);

console.log(name.name1);
console.log(name.name2);


sayHi(name.name1);
sayHi(name.name2);