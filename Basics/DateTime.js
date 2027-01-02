let myDate = new Date()
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleDateString());

let createDate = new Date(2046,4,5)// 0 for january
// let createDate = new Date("2027-01-01")// 1 for january
// console.log(createDate.toLocaleDateString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(myDate.getTime());
// console.log(Math.floor(Date.now()/1000));

// these returns milisecond

let newDate = new Date()
console.log(newDate.getDate());
console.log(newDate.getMonth());
console.log(newDate.getDay());
