//A callback function: A function passed as an argument to another function and executed later.

//Example1:

//Function that takes callback function as an parameter
/*
function greet(name:string, smg:(message:string)=>void)
{
    console.log(name);
    smg("Hello"); //executing the callback function
}

//callback function
function showMessage(message:string)
{
    console.log(message);
}
//calling the function by passing the callback function
greet("john", showMessage);
*/