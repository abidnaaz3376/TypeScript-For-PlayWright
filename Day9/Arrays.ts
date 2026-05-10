/*
//Arrays in TypeScript
1) An array is a special type of variable that stores multiple values.
2) The value can be of the same data types or different data types.
3) Arrays are declared using [] or the genric Array<T> type.
4) Indexing starts from 0.
5) Arrays are an ordered collection of elements.

*/

//Approach 1: using letral
//let names:string[]=[]; //Declaration

//Initialization/assigning values
/*
names[0]="john";
names[1]="smith";
names[2]="peter";
names[3]="scott";
*/
//let names:string[]=["jhon","smith","peter","scott"]; //declaration+initilization

//console.log(names);

//Approach 2: using genric Array<T> 
let empnames:Array <string> = ["john","smith","peter","scott"];
let empIds: Array<number>=[101,102,103,104];
let data: Array<string | number>= ["john",101, "smith", 102,"peter","scott"];
let mixedData: Array<any>=[1,"john",true,null];

//console.log(empnames);
//console.log(empnames[1]);

//Example 1: Iterative over an  array using a traditional for loop
console.log("Size of an array:" ,empnames.length);

console.log("Employee Names.......");

for(let i=0; i<=empnames.length-1; i++)
    {
        console.log(empnames[i]);
    }
//Example 2: Iterating using the for....in loop (indexes)

console.log("Employee IDS.....");

for(let i in empIds)
    {
        console.log(empIds[i]);
    }
//Example 3: Iterating using the for...of loop(values)
console.log("Mixed Data......");
for(let value of data)
    {
        console.log(value);
    }
//Example 4: Passing an array to the function
//search an element in a array using function

function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++)
        {
            if(arr[i]===ele)
                {
                    return true;  //elememt found
                }
        }
        return false;
}
let arr:number[]=[10,20,30,40,50];

console.log(search(30,arr)); //true
console.log(search(100,arr)); //false

//Example 5: A function takes an array and returns an array

function capitalizewords(arr:string []):string[]
{
    let result:string[]=[];

    for(let i=0; i<arr.length; i++)
        {
            result[i]=arr[i].toUpperCase();
        }
        return result;

}
let words:string[]=["hello","world","TypeScript"];

console.log(capitalizewords(words));