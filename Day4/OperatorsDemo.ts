let a:number=10, b:number=20;

//Arthemtic operators
console.log("********Arthemtic Operators**********")
console.log(a+b);
console.log(b-a);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(5**2);

//Assignment operators
a=10; b=5;

console.log("********Assignment Operators**********")
console.log(a+=b); //a=a+b ----> 15
console.log(a-=b); //a=a-b ----> 10
console.log(a*=b); //a=a*b ----> 50
console.log(a/=b); //a=a/b ----> 10
console.log(a%=b); //a=a%b ----> 0

//Relational Operators
//Returns boolean - true/false
// > < >= <= == != ===(strict equality)
console.log("********Relational Operators**********")

a=10; b=20;
console.log(a>b); //false
console.log(a<b); //true
console.log(a>=b); //false
console.log(a<=b); //true
console.log(a==b); //false
console.log(a!=b); //true
console.log(a===b); //false

//Difference in between ==(equality)  and ===(strict equality)

console.log("********Difference in between == and ===**********")
let num1:any=10; //number
let num2:any="10"; //string

console.log(num1==num2); //true(only compares values)
console.log(num1===num2);//false(compares the values & type)

//Logical operators && || !
//Returns true/false (boolean)
//works between boolean variables

// b1         b2         &&         ||      !b1
//---------------------------------------------
// true       true       true       true     false
// true       false      false      true     true
// false      true       false      true     false
// false      false      false      false    true

console.log("********Logical Operators**********")

let b1:boolean=true;
let b2:boolean=false;

console.log(b1 && b2); //false
console.log(b1 || b2); //true
console.log(!b1); //false
console.log(!b2); //true

console.log("********mixing if logical and assignment Operators**********")

console.log(10>20 && 10<20); //false
console.log(10>20 || 10<20); //true
 

