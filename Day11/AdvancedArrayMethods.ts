//==============for each(), map(), filters(), reduce(), same(), every()==========

//1) For each()---executes a function once for each array element.
//It takes function as parameters.

//Syntax: array.forEach(function(current value, index, array{}))
//index(optional)---The index of the current element being processed in the array.
//array(optional)---The array the current element belong to.


//Get index of all the fruites along with the values.

let fruits:string[]=['apple','banana','orange','mango','kiwi'];

//1
console.log("Printing frutis along with indexs using for loop....");

for(let i in fruits)
    {
        console.log(i, fruits[i]);
    }

//2
console.log("Printing frutis along with indexs using for each method....");

fruits.forEach(function(element, index)
{
    console.log(index, element);
})

//3
console.log("Printing frutis along with indexs using arrow function....");

fruits.forEach((element, index)=>{
    console.log(`${index}`, `${element}`);
})

//2)
// map()---create a new array with the result of calling the function on every element of an array
//It takes function as parameters.
//Return the same number of elements that we have in original array
//Syntax: array.map(function(current value, index, array{}))

//Ex1: Get square of all the numbers in an array [1,2,3] then result should be [1,4,9]

let number:number[]=[1,2,3,4,5];

let squarednumbers=number.map(function(element)
{
    return(element*element);
})
console.log("Squared numbers:",squarednumbers);
console.log("Array simple numbers:", number);

//Ex-2
//Double each number and here is array [1,2,3,4,5]

/*let doublenumbers=number.map(function(element)
{
    return(element*2);
})
console.log("Double numbers:", doublenumbers); //[ 2, 4, 6, 8, 10 ]
console.log("Original array:", number); // 1, 2, 3, 4, 5 ]
*/
//we can write function like this for code optimal
let doublenumbers=number.map((element)=>element*2); //if there is only on return statment then {} and return is optional

//3
//filter ()---Creates a new array with all the elements, that pass/satisfy the function
//It takes function as parameter.
//Return either same or fewer number of elements compared to original array.

//Syntax: array.filter(function(current value, index, array{}))

//Ex1: get all the even numbers from the array

let evennumbers=number.filter((num)=>
    {
        return(num%2==0);
    })
console.log("even numbers:", evennumbers); //[ 2, 4 ]

//EX2: Get all the numbers greater then 3
let greaternumber=number.filter((num)=>num>3);
console.log("Number greater then 3:",greaternumber); //[ 4, 5 ]

//4) Reduce()--Applies a function on every element of an array and return a single value.
//Syntax: array.reduce(function(acumaltor,currentvalue,index, array))

//Accumaltor--The acamulated value from previous iteration.
//Current value--- The current element will be processed.

//Get sum of all the elements

//using get reduce method

let resuceresult=number.reduce((total,element)=>
{
    return(total+element);
})
console.log("Sum of all elements:", resuceresult); //15

//5) some()--check if any element satisfies a condition 
//Return true if at least one element passes the condition else false
//Syntax: array.some(function(currentvalue, index, array{}))

//EX: check array contains a negative number or not?
let hasnegative=number.some((element)=>element<0);
console.log("Does array containts a negative number?",hasnegative); //false

//EX: check array contains a positive number or not?
let haspositive=number.some((element)=>element>0);
console.log("Does array containts a negative number?",haspositive); //true

//6) every()--check if all element satisfies a condition 
//Return true if  all element passes the condition else false
//Syntax: array.every(function(currentvalue, index, array{}))

//Ex1 check all the numbers are even or not?
let haseven=number.every((element)=>element%2==0);
console.log("Does all numbers are even:",haseven); //false

//Ex1 check all the numbers are greater then one?
let hasgreaterthenone=number.every((element)=>element>=1);
console.log("Does all numbers are greater then one:",hasgreaterthenone); //true


//Ex1 check all the numbers are equal to one?
let hasnumbersequaltoone=number.every((element)=>element==1);
console.log("Does all numbers are equal to one:",hasnumbersequaltoone); //false


