//Arrow functions/lamda function

/*
Lambda refers to anonymous functions in programming.
lambda functions are a concise mechanism to represent anonymous functions.
These functions are also called as arrow functions.

There are 3 parts to a lambda function.

1. Parameters - A function may optionally have parameters
2. The fat arrow notation/lambda notation(=>) - It is also called as the "goes to operator"
3. statements - represent the function instruction set

Syntax:
let variable = (parameters) =>
{
//block of code
}

variable();
*/

//Example 1: Arrow Function with no parameters and no return type
/*
let greet=():void=>
{
    console.log("Hello Typescript");
}
greet();
*/
//Example 2: Arrow Function with  parameters and  return type
/*
let add=(a:number, b:number)=>
{
    return a+b;
}
console.log(add(10, 20));
*/
//Example 3: Arrow Function with  Implicit Return
/*
let adds=(a:number, b:number):number=>a+b;
let multiplies=(a:number, b:number):number=>a*b;

console.log(adds(10,20));
console.log(multiplies(10,20));
*/

//Example 4: Arrow functions with optional parameters
/*
let displayDetails=(id:number, name:string, mailId?:string):void=>
    {
        console.log("ID:",id);
        console.log("Name:", name);
        if(mailId !==undefined)
            {
                console.log("Email:", mailId);
            }
    }
displayDetails(101, "Scott","scott@gmail.com");
displayDetails(123,"scott");
*/

//Example 5: Arrow Function with default parameters
/*
let calculateDiscounts=(price:number, rate:number=0.50):void=>
{
    let discount:number=price*rate;
    console.log("Discount Amount:",discount);
}
calculateDiscounts(1000,0.30);
calculateDiscounts(1000);
*/

//Example 6: Arrow Function with Rest parameters
let findElements=(...elements:(number | string)[]):number=>
{
    return elements.length;
}
console.log(findElements(3,"john",2,1,"scott")); //5
console.log(findElements(10,20,30,40,50,60,70)); //7
console.log(findElements("abc","xyz")); //2