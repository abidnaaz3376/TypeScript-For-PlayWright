//if condition

/*
if(condition)
{
statements

}
Example1: If age is greater then or equal to 18, the message "You are eligible to vote."
will be printed.

*/
/*
let age:number=30;

if(age>=18)
    {
        console.log("You are eligible to vote.");
    }

*/
//If else condition
/*
if(condition)
{
statements;
}
else
{
statments;
}

*/
//Example 2: Print the even or odd number
/*
let num:number=15;
if(num%2==0)
    {
        console.log(`${num} Even number`);
    }
else
    {
        console.log(`${num} Odd number`);
    }
*/

//Nested if else 
/*
if(condition1)
{
statements;
}
if(condition2)
{
statements;
}
if(condition3)
{
statements;
}
else
{
statements;
}

*/

//Example 3: distribute grade base on the marks.
/*
marks >= 80  Grade A
Marks >=70 && less then 80  Grade B
Marks >=60 && less then 70 Grade  C
other marks Grade D

*/
/*
let num:number=85;

if(num>=80 && num<100)
    {
        console.log("Grade A");
    }
else if(num>=70 && num<80)
    {
        console.log("Grade B");
    }
else if(num>=60 && num<=70)
    {
        console.log("Grade C");
    }
else
    {
        console.log("Grade D");
    }
*/
//Example 4: Browser Selection
/*
let Browser:String="chrome";
if(Browser=="chrome")
    {
        console.log("Browser is chrome");
    }
else if(Browser=="firefox")
    {
        console.log("Browser is firefox");
    }
else if(Browser=="edge")
    {
        console.log("Browser is edge");
    }
else
    {
        console.log("Other Browser");
    }
    */

//Switch statements

/*
switch(expression)
{
case 1: statements: break;
case 2: statements: break;
case 3: statements: break;
case 4: statements: break;
}
*/

//Example 5: Print the weekname, base on the given weekno
/*
let day:number=2;

switch(day)
{
case 1: console.log("Monday"); break;
case 2: console.log("Tuesday"); break;
case 3: console.log("Wednesday"); break;
case 4: console.log("Thursday"); break;
case 5: console.log("Friday"); break;
case 6: console.log("Saturday"); break;
case 7: console.log("Sunday"); break;
default: console.log("Invalid Day");
}
*/

//Example 6: Switch case can also use expression values as well.

let num1:number=10 , num2:number=5;

switch(num1-num2)
{
    case 0: console.log("Difference is zero"); 
    break;
    case 5: console.log("Difference is five"); 
    break;
    case 10: console.log("Difference is Ten"); 
    break;
    default: console.log("Something new in"); 

}