//Variable: container which can hold data/store some data

//types of variables
//Var, let, const

//syntax: keyword variablename: data type(optional)=value
//EX: var age:number=30
//Ex: var age=30

//var age=30;
//console.log("age"); //it will print the string
//console.log(age)

//var vs let vs const
//---------------

/*
    1) Scope
    2) Declaration/Value Assignment
    3) Re-Declaration
    4) Re-initialization/ Re-Assignment
    5) Hosting
*/

//var- we do not use this in modern js/ts. Avoid var becuase it has function scope and can lead to unexpected
//let- use let when you need a variable that can change.
//const -  use const when the variable value should not change.

//1) Scope - Accessable area (Functional scope (var) & Block scope (let, const))

//Example2 1: Var (Functional Scope)
/*
function varscope()
{
    if(true)
        {
            var msg="Hello world";
            console.log(msg);
        }
        console.log(msg);
}

varscope();
*/

//Example 2: let and const (Block Scope)
/*function blockscope()
{
    if(true)
        {
            let msg="Hello World";
            const greet= "Hello const";
            console.log(msg);
            console.log(greet);
        }
       // console.log(msg); //cannot access outside the block
       // console.log(greet); //cannot access outsuide the block
}
blockscope();
*/
/*function blockdiff()
{
    if(true)
        {
            var num1="Hello World";
            let num2="Hello World";
            const num3="Hello World";
            //console.log(num1);
            //console.log(num2);
            //console.log(num3);
        }
            console.log(num1); //access - functional
            console.log(num2); //cannot access-block
            console.log(num3); //cannot access-block
}
blockdiff();
*/

// 2) Declaration/Value Assignment

//Example 1: Var can be declared without initalization
/*var x;
console.log(x); //undefined
x=30;
console.log(x); //print 30
*/

//Example 2: let can be declared without initalization
/*let y;
console.log(y); //undefined
y=30;
console.log(y); //print 30
*/

//Example 3: const must be declared with initalization
/*const z; //incorrect
const z=50; //correct
console.log(z); //print 50
*/

//3) Re-Declaration
//var - allows the Re-Declaration
//let and const - not allows the Re-Declaration(making code safer)

//Example 1: var allows the Re-Declaration
/*var city="New york";
var city="Los Angles";
console.log(city);
*/

//Example 2: let not allows the Re-Declaration
/*let country="India";
let country="Pakistan";
console.log(country);
*/

//Example 3: Const not allows the Re-Declaration
/*const country="India";
const country="Pakistan";
console.log(country);
*/

// 4) Re-initialization/ Re-Assignment

//var and let - Re - assignment allowed
//const - Re-assignment Not allowed (Only constants allowed - cannot change the value)

//Example 1: var allows re - assignment

/*var age = 25;
age=30;
console.log(age)
*/
//Example 2: let also allows re - assignment
/*let age = 25;
age=30;
console.log(age)
*/

//Example 3: Const not allows re - assignment
/*const age = 25;
age=30;
console.log(age)
*/

  //  5) Hosting - var(hoisted with undefined) , let and const (Not initialized)

  /*console.log(a); //undefined
  var a=10;
  console.log(a); //10
*/
/*console.log(a); //Not initialized
  let a=10;
  console.log(a);
  */

 /*console.log(a); //Not initialized
  const a=10;
  console.log(a);
  */ 

