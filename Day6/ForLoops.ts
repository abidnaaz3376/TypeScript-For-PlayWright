// For Loop: A for loop is typically used when the number of iterations is known beforehand.

/*
syntax

for(intilization; condition; inc/dec)
{
//statments
}
*/
//Example 1: Print 1 to 10 number using for loop
/*
for(let i:number=1; i<=10; i++)
    {
        console.log(i);
    }
*/
//Example 2: Print even number 1 to 10
//Method 1
/*
for(let i:number=2; i<=10; i+=2)
    {
        console.log(i);
    }
*/

//Method 2
/*
for(let i:number=1; i<=10; i++)
    {
        if(i%2==0)
            {
                console.log(i);
            }
    }
*/
//Example 3: print 10 to 1
/*
for(let i:number=10; i>=1; i--)
    {
        console.log(i);
    }
*/

//Example 4:
/* 
let i:number;

for(i=1; i<=5; i++)
    {
        console.log(i)
    }
console.log(i);
*/

//Example 5: 

let i:number;

for(i=1; i<=5; i++);

console.log(i); //it will print 6 because i value started from 1 and run loop till 5 and then incremented so i value is 6


