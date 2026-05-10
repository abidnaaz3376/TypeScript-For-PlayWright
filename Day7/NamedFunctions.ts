//Named Fucntion: A function that is declared with a name.

/*
function functionName(parameter):returnType
{
//block of code
}
*/
//functionName(); //calling the function/invoking the function

//Example1: Named Function with no parameters and no return type
/*
function display():void
{
    console.log("Welcome to typescript");
}
display();
*/
//Example 2: Named Function with parameters and Return type
/*
function result(x:number, y:number):number
{
    return(x+y);
}
console.log(result(2,3)); //5
//console.log(result(1,2,3)); //Compile Error: Expected 2 arguments, but got 3.
//console.log(result(1)); //Compile Error: Expected 2 arguments,but got 1
*/

//Example 3: Named Function with rest parameters
// Rest parameters dont restrict the number of values that you can pass to a function.
/*
function addnumbers(...nums:number[])
{
    let i;
    let sum:number=0;
    for (i=0; i<nums.length; i++)
        {
            sum=sum+nums[i];
        }
    console.log("sum of the numbers",sum)
}
addnumbers(1,2);
addnumbers(1,2,3);
addnumbers(10,20,30,40,50);*/

//Example 5: Named function with OPtional Parameters
/*
function displayDetails(id:number, name:string, mailId?:string)
{
    console.log("ID",id);
    console.log("name", name);
    if(mailId !==undefined)
    {
    console.log("mail id",mailId);
    }
   

}
displayDetails(101, "Scott");
*/

//Example 6: Named function with default parameters
function calculateDiscount(price:number, rate:number=0.50):void
{
    let discount:number=price*rate;
    console.log("Discount Amount:",discount);
}
calculateDiscount(1000,0.30);
calculateDiscount(1000);
