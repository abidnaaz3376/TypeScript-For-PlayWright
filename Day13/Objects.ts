//Objects---contains properties and behaviours.
//Objects contains methods and variables

//Object is collection of keys and value pairs

//Different Ways to create an object in js/ts
/*
1) using object type directly defines the values of the variables (js/ts)
2) Inline type object, we also define the data types of the keys (ts)
3) using type alias (js/ts)
4) using the classes
*/

//1) using object type directly defines the values of the variables (js/ts)
//The typescrip object type represents all values that are not in permitive types.
/*
let employee:object={
    name:"john",
    age:30,
    salary:5000,
    job:"Engineer"};
    */
let employee={
    name:"john",
    age:30,
    salary:5000,
    job:"Engineer",
    getDetails:function(){
        console.log(this.name,this.age,this.salary,this.job);
    }
};
console.log(typeof employee); //object
//Accessing object Approach 1 using (. notation)
console.log(employee.name, employee.age, employee.salary, employee.job); //john 30 5000 Engineer
console.log(employee.getDetails()); //john 30 5000 Engineer
//Accessing object Approach 2 (using bracket notations)
console.log(employee["name"],employee["age"],employee["salary"],employee["job"]); //john 30 5000 Engineer
console.log(employee["getDetails"]()); //john 30 5000 Engineer

//Modifiy the value
employee.job="Manager"; //employee["job"]="Manager";
console.log("Modified job value is:",employee.job); //Manager

//=======================================================================

//Inline Type Object - we also define the data types of the key (TS)
let student:{
    name:string,
    age:number,
    grade:string,
    getSummary:()=>string

}=
{
    name:"scott",
    age:15,
    grade:'A',
    getSummary:function(){
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
    }
}
console.log(student.getSummary()); //scott is 15 years old and scored grade A

//Problem with Inline Object: Every time object structre need to redeclare

let student1:{
    name:string,
    age:number,
    grade:string,
    getSummary:()=>string

}=
{
    name:"parry",
    age:16,
    grade:'B',
    getSummary:function(){
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
    }
}
console.log(student1.getSummary()); //parry is 16 years old and scored grade B

//================================================================
//3) Using Type Alias (TS) - Allows creating a new name for an existing type

type product={
    name:string;
    price:number;
    getInfo: ()=>string
};
let book1:product=
{
    name:"Learn java",
    price:300,
    getInfo: function(){
        return `${this.name} costs ${this.price}`; 
    }
}
let book2:product=
{
    name:"Learn paython",
    price:400,
    getInfo: function(){
        return `${this.name} costs ${this.price}`; 
    }
}
let book3:product=
{
    name:"Learn js",
    price:500,
    getInfo: function(){
        return `${this.name} costs ${this.price}`; 
    }
}
console.log(book1.getInfo()); //Learn java costs 300
console.log(book2.getInfo()); //Learn paython costs 400
console.log(book3.getInfo()); //Learn js costs 500

//===================================
//4) using the class

class Person{
    ssn:string;
    firstName:string;
    lastName:string;

constructor(ssn:string, firstName:string, lastName:string)
{
    this.ssn=ssn;
    this.firstName=firstName;
    this.lastName=lastName;
}

    getFullName():string{
        return `${this.firstName} ${this.lastName}`;
    }
    getDetails():string{
        return `${this.ssn} Name: ${this.getFullName()}`
    }


}
let person1=new Person("11111111","John","scott");
console.log(person1.getDetails()); //11111111 Name: John scott

let person2=new Person("22222222","parry","petter");
console.log(person2.getDetails()); //22222222 Name: parry petter

let person3=new Person("33333333","Abid","Naaz");
console.log(person3.getDetails()); //33333333 Name: Abid Naaz