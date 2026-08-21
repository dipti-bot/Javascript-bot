"use strict";

let name='Dipti Singh'  // string 
let age = 20
let isbool = false 
console.table([name,age,isbool])

console.table([typeof age,typeof null,typeof undefined,typeof name,typeof isbool])

// Type Conversion 

let x = '657JH' 
//  if interger then value like let x = 4 or 9.5 | o/p => 4 or 9.5
//  if string then value NaN like above example
//  if null then  value like let x = null | o/p => 0
//  if undefined then  value like let x = undefined | o/p => NaN
//  if bool then  value like let x = true or false | o/p => 1 or 0

console.log(x)

let num = Number(x);
console.log(num)
console.log(typeof num);

let num2 = Boolean(x)
console.log(num2)
console.log(typeof num2);
 
// // // // // // // // // // Operation// // // // // // // // // // // // // // // 

// Arithmetic   = +, -, *, /, %
// Bitwise      = &, |, ^, ~, <<, >>
// Logical      = &&, ||, !
// Relational   = >, <, >=, <=, ==, !=
// Assignment   = =, +=, -=, *=, /=, %=


console.log('1'+1+1)
console.log(1+1+'1' + 3+1)

//postfix 
let number = 3;
const y = number++;

console.log(`x:${number}, y:${y}`);
// prefix 
let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
