/*
1) Premeitive data types
number
string
boolean
null
undefined
any
union type
void

2) non-premitive data types
array
class
function
interface
touple etc....
*/

// 1. Number type
// Represents both integers and floating points numbers

let age=25;
let price=25.5;
let big=21212121212;
 
console.log("age:",age);   //age: 25
console.log("price:",price);
console.log("big",big);

console.log(typeof(age)) //number

//2. String Types
//Represents textual data

/*
1. Single quote ('')
2. Double Quote("")
3. Backtick(``)
*/

let firstname:string="john";
let lastname:string='kenedy';

//console.log("Hello",firstname,lastname); //Hello john kenedy

let greeting:string=`Hello ${firstname} ${lastname}`;
console.log(greeting); //Hello john kenedy

//3. Boolean Type
//represents true/false values

let isstudent=true;
let hasjob=true;

console.log("is student?",isstudent); //is student? true
console.log("has student?", hasjob); //has student? true

//4. Null & undefined
//special types for absence of value
/*
let emptyvalue:null=null;
let notassigned: undefined=undefined;

console.log(emptyvalue);
console.log(notassigned);

let price:number;
console.log(price);
*/

// 5. Any type
//loses typescript benefits


let value:any="welcome";
console.log(typeof(value)); //string

value=100;
console.log(typeof(value));  //number

value=true;
console.log(typeof(value));  //boolean

console.log(value); //true

//6. Union Type - Combine multiple types

let id:number | string | boolean;

id="ABC123";
console.log(id)

id=12345;
console.log(id);

id=true;
console.log(id);

//7. Void type 
//used for functions that don't return anything
/*
function show():void
{
    console.log("Welcome");
}
show();
*/

function sum(x:number, y:number):number
{

    return x+y;
}

let res=sum(10, 20);
console.log(res)



