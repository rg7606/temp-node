const os = require('os');
//info about user
const user = os.userInfo();

console.log(user);

//uptime in seconds
console.log(`${os.uptime()} seconds`);

const currentOS = {
    name:os.type(),
    totalMemory: os.totalmem(),
    freeMemory: os.freemem(),
    release:os.release()
}

console.log(currentOS);