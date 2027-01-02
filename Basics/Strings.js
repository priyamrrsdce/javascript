let naam = "Priyam"
let kaam = "student"

console.log(naam + kaam) // this is not good way to write
console.log(`his name is ${naam} and he is a ${kaam}`);

const gameName = new String(`Mario`)
console.log(gameName);
console.log(naam[4]);

console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('o'));
console.log(gameName.substring(0,3));
console.log(gameName.slice(-4,2));

const string = "     priyamhainhum     "
console.log(string.trim());// whitespace par kaam krta hai hata deta hai

const url = "https://priyam.com/priyam%20hain%20hum"
console.log(url.replace('%20', '-'))
console.log(url.replaceAll('%20', '-'))

console.log(url.includes('priyam'));
console.log(url.includes('maina'));

console.log(url.split(''));
