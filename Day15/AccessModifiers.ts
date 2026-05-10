class person
{
    public name:string; //accessable anywhere in the project
    //protected age:number; //within the class and its sub class
    private ssn:number; //accessable only within the class.

    constructor(name:string, age:number, ssn:number)
    {
        this.name=name;
        //this.age=age;
        this.ssn=ssn;
    }
    displayInfo()
    {
        console.log("Name:",this.name);
        //console.log("age:",this.age);
        console.log("SSN:",this.ssn);
    }
}
//child class

class Employee extends person
{
    private EmployeeID:number;

    constructor(name:string, age:number, ssn:number, EmployeeID:number)
    {
        super(name,age,ssn);
        this.EmployeeID=EmployeeID;
    }
    showEmployeeDetails()
    {
        console.log(this.name);
       // console.log(this.age);
        //console.log(this.ssn) //Can not access becuase ssn is private only accessable within the class
        console.log(this.EmployeeID); //accessable becuase calling within the class
    }

}

let emp=new Employee("John",25, 123456789, 101);
emp.displayInfo(); //Name: John age: 25 SSN: 123456789
emp.showEmployeeDetails(); //John 25 101
console.log(emp.name); //John //it is public accessable anywhere
//console.log(emp.age); //Not accessable only accessable within class/sub class
//console.log(emp.ssn); //Not accessable due to private