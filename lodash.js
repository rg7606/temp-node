const lo = require('lodash')
const array = [1,2,[4,5],7]
const newItems = lo.flattenDeep(array)

console.log(newItems)