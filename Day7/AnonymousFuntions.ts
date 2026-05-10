////Anonymous function(unnamed funciton/nameless function)

/*
an anonymous function is a function that does not have a name.
instead, it is assigned to a variable, which acts as its name.

syntax:

let variable=function(parameters)
{
//function body
}
variable(); //calling the function

*/
//Example 1: Anonymous function
/*
let msg=function():string
{
    return "Hello TypeScript ";
}
console.log(msg());

*/

//Example 2: Anonymous function with parameters

let multiply=function(a:number, b:number)
{
    return a*b;
}
console.log(multiply(10, 20));
