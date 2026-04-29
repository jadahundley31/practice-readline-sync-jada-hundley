const readline = require('readline-sync');
const input = require('readline-sync');

let name = readline.question("What is your name?");
console.log("Hello, " + name + "!");

let firstAnswer = readline.question("What node module is used to pause program execution and wait for user input? ");
console.log(firstAnswer);

let num1 = input.questionInt("Enter a number: ");
let num2 = input.questionInt("Enter another number: ");
console.log(num1 + num2);

let thirdAnswer = readline.question("What function is used to convert strings into numbers? ");
console.log(thirdAnswer);

let fourthAnswer = readline.question("What method has a similar result as Number(): ");
console.log(fourthAnswer);

let fifthAnswer = readline.question("Name another .question() method. ");
console.log(fifthAnswer);