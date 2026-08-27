const prompt = require('prompt-sync')();


const inputname = prompt("what is your name?");
 
const clearname = inputname.trim();
const uppername = clearname.toUpperCase();

console.log(`welcome!\n HELLO${uppername}`);




