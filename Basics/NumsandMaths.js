const balance = new Number(200)
// console.log(balance)
// console.log(balance.toString().length)
// console.log(balance.toFixed(3));

const num = 123.4565
// console.log(num.toPrecision(4));
const mrp = 1000000
// console.log(mrp.toLocaleString('en-IN'));


// ++++++++++++++++ Maths ++++++++++++++++++++

// console.log(Math);
// console.log(Math.floor(3.43));
// console.log(Math.round(4.43));
// console.log(Math.ceil(34.43));
// console.log(Math.abs(-34));
// console.log(Math.min(2,5,3,1));
// console.log(Math.max(2,5,3,1));

console.log(Math.random())
console.log(Math.random()*10)
console.log((Math.random()*10) + 1)
console.log(Math.floor((Math.random()*10 )+ 1))

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)