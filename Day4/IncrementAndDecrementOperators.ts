//Increment ++
//Decrement --

let x:number=10;
 //Increment operators
/*
x++;  //x=x+1 //post increment
console.log(x);
*/
/*
++x; //x=1+x;
console.log(x);  //pre increment
*/
//console.log("********Difference in between post and pre increments**********")
/*
let result:number=x++;  //post decrement
console.log(result); //10 //first store the x value in variable
console.log(x) //11 
*/
/*
let result:number=++x;
console.log(result); //11 // first increment and then assign to variable
console.log(x);
*/

//Decrement operators
//Post Decrement
/*
x--; //x=x-1;
console.log(x); //9
*/

//Pre decrement
/*
--x;
console.log(x); //9
*/

console.log("********Difference in between post and pre decrements**********")
/*
//post decrement
let result:number=x--; //first assign the x value to variable then decrement
console.log(result); //10
console.log(x); //9
*/

//pre decrement
let result:number=--x; //first decrement and then assign the updated value to variable
console.log(result); //9
console.log(x); //9
