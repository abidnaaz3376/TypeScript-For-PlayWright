//Method overloading and constructor overloading in typescript

class Calculator
{
    //constructor overloading
    constructor(); //defaullt constructor
    constructor(a:number, b:number); //parameterized constructor

    constructor(a?:number, b?:number)
    {
        if(a!==undefined && b!==undefined)
            {
                console.log("sum of a and b is:", (a+b));
            }
        else
        {
            console.log("Default constructor called")
        }
    }
    //Method overloading
    add(a:number, b:number):number;
    add(a:number, b:number, c:number):number;

    add(a:number, b:number, c?:number):number
    {
    if(c!==undefined)
        {
            return a+b+c;
        }
        return a+b;
    }
}
//usage
let calc1=new Calculator(); //Default constructor called
let calc2=new Calculator(10,20); //sum of a and b is: 30

console.log(calc2.add(5,10));
console.log(calc2.add(5,10,20));


