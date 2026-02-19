// // //Arrow functions
// // //Arithematic operators
// // const add=(a,b)=>a+b;
// // console.log(add(3,6));

// // const sub=(b,u)=>b-u;
// // console.log(sub(2,2));

// // const mul=(n,h)=>n*h;
// // console.log(mul(4,4));

// // const div=(j,k)=>j/k;
// // console.log(div(8,4));

// // const rem=(o,p)=>o%p;
// // console.log(rem(4,2));

// const readline = require('readline');

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// rl.question("Enter the age: ", function(input) {
//   const age = Number(input);

//   if (age >= 18) {
//     console.log("Eligible to vote in elections");
//   } else if (age >= 0 && age < 18) {
//     console.log("Not eligible to vote in elections.");
//   } else {
//     console.log("Invalid data");
//   }

//   rl.close();
// });
const age = Number(prompt("Enter the age:"));

if (!isNaN(age) && age >= 0) {
  if (age >= 18) {
    console.log("Eligible to vote in elections");
  } else {
    console.log("Not eligible to vote in elections.");
  }
} else {
  console.log("Invalid data");
}


