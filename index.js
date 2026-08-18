/*
<<<<<<<<<<<<<<<<<<<<<<<<<< ASSIGMENT 1>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                      CODING QUESTIONS
*/

// Qusestion 1

// let x = "123";
// let y = Number(x);
// console.log(typeof y);
// y = y + 7;
// console.log(y);

///////////////////////////////////////////////////////

// Qusestion 2

// let value;
// switch (value) {
//   case 0:
//   case "undefined":
//   case null:
//   case false:
//   case NaN:
//   case "":
//     console.log("Invalied");
//     break;
//   default:
//     console.log("Valied");
// }

//OR
// if (
//   value === 0 ||
//   value === undefined ||
//   value === null ||
//   value === false ||
//   value === NaN ||
//   value === ""
// ) {
//   console.log("Invalied");
// } else {
//   console.log("Valied");
// }

///////////////////////////////////////////////

// Qusestion 3

// let result = [];
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 == 1) {
//     result.push(i);
//   }
// }
// console.log("Odd Numbers Is :" + result);

///////////////////////////////////////////////////////////////

// Qusestion 4

// let numbers = [1, 2, 3, 4, 5];
// let result = numbers.filter((number) => {
//   return number % 2 == 0;
// });
// console.log(result);

////////////////////////////////////////////////////////////////////

// Qusestion 5

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let result = [...arr1, ...arr2];
// console.log([...result]);

////////////////////////////////////////////////////

// Question 6

// let day = 2;
// switch (day) {
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;
//   case 3:
//     console.log("Tuesday");
//     break;
//   case 4:
//     console.log("Wednesday");
//     break;
//   case 5:
//     console.log("Thursday");
//     break;
//   case 6:
//     console.log("Friday");
//     break;
//   case 7:
//     console.log("Saturday");
//     break;
//   default:
//     console.log("Invalid day");
// }
///////////////////////////////////////////////////////////////////

// Question 7

// let values = ["a", "ab", "abc"];
// let result = values.map((value) => {
//   return value.length;
// });
// console.log(result);

///////////////////////////////////////////////////////////////////////

// Question 8

// let number = 15;
// if (number % 3 == 0 && number % 5 == 0) {
//   console.log("Divide by Both");
// }else {
//     console.log("Not Divide by Both");
// }

//////////////////////////////////////////////////////////////////

// Question 9

// let square = (num) => num ** 2;

// console.log(square(5));

//////////////////////////////////////////////////////////////////

// Question 10

// const user = {
//   name: "John",
//   age: 25,
// };

// const { name, age } = user;
// console.log(${name} is ${age} years old.`);

/////////////////////////////////////////////////////////////////

// Question 11

// function getSum(...numbers) {
//   let sum = 0;
//   for (let num of numbers) {
//     sum += num;
//   }
//   return sum;
// }

// let result = getSum(1, 2, 3, 4, 5);
// console.log(result);

/////////////////////////////////////////////////////////////////

// Question 12

// function getPrint() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// async function run() {
//   let result = await getPrint();
//   console.log(result);
// }
// run();

////////////////////////////////////////////////////////////////

// Question 13

// function findLarge(num) {
//   console.log(num.sort((a, b) => b - a));
//   console.log(`Large number is: ${num[0]}`);
// }
// findLarge([1, 3, 7, 2, 4]);
/////////////////////////////////////////////////////////////

// Question 14

// let user = {
//   name: "John",
//   age: 30,
// };
// let keys = [];
// for (let key in user) {
//   keys.push(key);
// }
// console.log(keys);
////////////////////////////////////////////////////////////

// Question 15

// let word = "The Quick Brown Fox";

// let z = word.split(" ");
// console.log(z);

/*
<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                                ESSAY QUESTIONS
*/

/////////////////////////////////////////// Question 1 ///////////////////////////////////////////////
/*
  
for of loops over the value, not the index. It will display all the values inside and has nothing to do with the index. I use it when I have logic code or data coming from a database that takes time and I need to wait for it.

Example:
numbers = [2, 6, 3, 8, 4, 23];

for (let num of numbers) {
  console.log(num);
}
It will display the values: 2, 6, 3, 8, 4, 23.

As for forEach, it is one of the array methods. It takes 2 parameters: e stands for value and i stands for index. I use it when I am not waiting for something that will take time to return to me because it does not wait.

Example:
number.forEach((e, i) => {
  console.log({ e, i });
});
This will display the value and the index.


/////////////////////////////////////////// Question 2 ///////////////////////////////////////////////

Hoisting means lifting, which means that when I make a declaration, it is moved to the top of the code, and this allows me to call it before I declare it.

Example:
console.log(a);
var a = 5;


It will return undefined because the variable a is hoisted to the top, but it has not been assigned a value yet.

This also happens with function declarations. I can call the function and then declare it, and it will be hoisted.

Example:
run();

function run() {
  console.log("Hello");
}


It will work normally. That's why if I put the function declaration after return, it will still work even though any code after return doesn't execute, because the function declaration is hoisted.

Example:
function getPrint() {
     run()
  return 5;

  function run() {
    console.log("Hello");
  }
}

let x = getPrint();
console.log(x);


TDZ means I cannot access the variable until I assign a value to it.

let / const only.

Example:
let x;


Any code written in between will be considered TDZ until I give the variable a value.

var returns undefined.

Example:
console.log(x);
let x;


It will not be able to return the value and will return a ReferenceError: Cannot access 'x' before initialization because it is in the TDZ.

//////////////////////////////////////// Queation 3 ////////////////////////////////////////////////////////////

== compares only the value, without considering the data type.

Example:
5 == "5" → true

Why? Because the value is the same, which is 5, even though the data types are different. The left side is a number, while the right side is a string.

=== is called strict equality. It checks both the data type and the value.

Example:
5 === "5" → false

Why? Because it checks both the data type and the value, not just the value.



//////////////////////////////////////// Queation 4 ////////////////////////////////////////////////////////////


Try and catch are used when I am not sure if a part of my code may cause an error, and I do not want the error to appear directly to the user.

I put the code that I am unsure about inside the `try` block. If an error occurs, the program does not stop because the `catch` block handles the error.

Inside `catch`, I can use the error message to know what the problem is.

Example:

try {
  if (fals) {
    console.log("rana");
  }
} catch (error) {
  console.log(error);
}


In this example, I wrote `fals` incorrectly. The `catch` block will catch the error and display the error message instead of causing the program to crash.

Why is try and catch important in async operations?

Because in async operations, the code does not execute completely one after another or all at the same time, so an error may occur during a specific operation, and I may not know where the error came from.



//////////////////////////////////////// Queation 5 ////////////////////////////////////////////////////////////


Type Conversion means that I convert the data type myself using a method or function from one type to another.

Example:


let x = "5";       // string
let y = Number(x); // convert from string into number

let z = 10;        // number
let q = String(z); // convert from number into string

console.log(typeof x);
console.log(typeof y);
console.log(typeof z);
console.log(typeof q);



Type Coercion means that JavaScript automatically converts the data type without explicitly using a conversion method or function.

Example:


let x = "5";

let y = 2; // JavaScript converts the number into a string

console.log(x + y); // "52"

console.log(typeof (x + y)); // string







*/
