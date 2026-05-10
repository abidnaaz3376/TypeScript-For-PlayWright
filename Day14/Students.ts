/*
1. class
2) read only propeties
3) optional properties
4) static variables and methods.
     //Static variables are common and shared accross all the objects.
     //static properties/methods can be accessed through class name.
     //static properties/methods can be modified using any object.
*/

class students
{
    readonly studentId:number; //read only properties (can only be assigned once.)
    name:string; //Regular property
    email?:string; //Optional property (can be undefined)
    static schoolName:string="Government High school"; //static property shared common in all instances/objects
    
    constructor(sid:number,sname:string, email?:string)
    {
        this.studentId=sid;
        this.name=sname;
        this.email=email;
    }
    //Method
    displayInfo():void{
        console.log("Student ID:",this.studentId);
        console.log("Student Name:",this.name);
        if(this.email)
            {
                console.log("Email ID:", this.email);
            }
        else
            {
                console.log("Email not provided.");
            }
    
    }
    static changeSchoolName(newName:string):void
    {
    students.schoolName=newName;
    }
}

//usage
let s1=new students(101,"john");
let s2=new students(102,"Bob", "bob@gmail.com");

//display
s1.displayInfo(); //Student ID: 101
                  //Student Name: john
                  //Email not provided.

s2.displayInfo();  //Student ID: 102
                   //Student Name: Bob
                   //Email ID: bob@gmail.com
//try to mofdify the studentID of s1 object.
//s1.studentId=111;//cannot assign to student id becuase its read onlyo property

//changing the static school name
students.changeSchoolName("Sunrise Academy");
console.log(students.schoolName); //Sunrise Academy

