/*
//An interface in type script is a way to define the structure of an object
//It tells the compiler what properties and types an object should have.
//Its like a blue print for ojects.

Abastruct method: we only signature of the method (there is no implementation)

interface InterfaceName
{
Properties
abstract methods

}

1) Regular properties
2) Optional properties
3) Readonly properties & function types
4) Extending interface
5) Class implenments interface

*/

//Example 1 Basic Interface

interface Person
{
    name:string;
    age:number;
}
let student: Person=
{
    name:"john",
    age:20
}
console.log(student.name); //john
console.log(student.age); //20

//Example 2 Optional properties
interface Employees
{
    eid:number;
    ename:string;
    edeparmtents?:string;
}
let emps:Employees=
{
    eid:101,
    ename:"john",
   
}

let emps1:Employees=
{
    eid:102,
    ename:"Ibrahim",
    edeparmtents:"Accounts"
}
console.log(emps.eid,emps.ename,emps.edeparmtents);  //101 john undefined  
console.log(emps1.eid,emps1.ename, emps1.edeparmtents); //102 Ibrahim Accounts

//Example 3: Read only properties (readonly or prevent modifications) & function type

interface book
{
    title:string;
    readonly isbn:string;
    
    display():void //abstract method
}
let b1: book=
{
    title:"Learn Type script",
    isbn:"123-ABC",

    display()
    {
        console.log(b1.title, b1.isbn)
    }
}
console.log(b1.title); //Learn Type script
console.log(b1.isbn); //123-ABC
b1.display(); //Learn Type script 123-ABC

console.log("After changing values........")

b1.title="Learn playwright";
console.log("After changing title:",b1.title); //After changing title: Learn playwright
//b1.isbn="123-xyz"; //Cannot assign  becuase isbn is a read only properties

//Example 4 Extending Interface (Inheritance is applicable)

//Parent Interface
interface animal
{
    name:string;
}
//child interface
interface dog extends animal
{
    color:string;
}
let mydog:dog=
{
    name:"buddy",
    color:"black"
}
console.log(mydog.name, mydog.color); //buddy black

//Example 5
//class can extends another class
//Interface can extends another interface

//class can implements interface
interface Animal
{
    name:string,
    sound():void;
}
class Dog implements Animal
{
    name:string;

    constructor(name:string)
    {
        this.name=name;
    }
    sound()
    {
        console.log("bark......")    
    }
}
let pet=new Dog("Tommy");
console.log(pet.name); //Tommy
pet.sound(); //bark......


