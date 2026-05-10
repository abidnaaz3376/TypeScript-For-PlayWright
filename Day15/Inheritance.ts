//Inheritance:
//A class can reuse the properties and methods of another class
//Inheritance is a mehanism where one class child can inherit the properties and methods of another class.
//Inheritance allows you to reuse the functionality of an existing class without reqeriting it.

//Method overriding
//A subclass/child class can provide a specific/implementation of a method that is already in the parent class.
//A method must have the same name, return type, and parameters

//A ------Properties + method
//B extends A------Properties + methods


class car
{
    name:string;
    color:string;
    model:string;

    constructor(name:string, color:string, model:string)
    {
        this.name=name;
        this.color=color;
        this.model=model;
    }

    start()
    {
        console.log("Car Started......");
    }
    stop()
    {
        console.log("Car stopped.........")
    }

    displayInformation()
    {
        console.log(`Name ${this.name} color ${this.color} and model is ${this.model}`);
    }

}
//child class--honda
class Honda extends car
{
    year:number;

    constructor(name:string, color:string, model:string,year:number)
    {
        super(name,color,model);
        this.year=year;
    }
    start()
    {
        console.log("Honda Started........");
    }

    yom()
    {
        console.log(`Name ${this.name} color ${this.color} and model is ${this.model} Yom ${this.year}`);
    }
}
//child class- Maruthi
class Maruthi extends car
{
    year:number;

    constructor(name:string, color:string, model:string,year:number)
    {
        super(name,color,model);
        this.year=year;
    }
    start()
    {
        console.log("maruthi Started........");
    }

    yom()
    {
        console.log(`Name ${this.name} color ${this.color} and model is ${this.model} Yom ${this.year}`);
    }
}

//Honda objects
let honda=new Honda("Honda","Red","Honda city",2026);
console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);
honda.start();  //Honda Started........ //method from child class.
honda.displayInformation(); //Name Honda color Red and model is Honda city //from parent class
honda.stop(); //Car stopped......... //from parent class
honda.yom(); //Name Honda color Red and model is Honda city Yom 2026 //from child classs

//child class maruthi object
let maruthi=new Maruthi("Maruthi","Blue","Suzuki",2024);
console.log(maruthi.name); //Maruthi
console.log(maruthi.color); //Blue
console.log(maruthi.model); //Suzuki
console.log(maruthi.year); //2024

maruthi.start(); //maruthi Started........ //method from child
maruthi.displayInformation(); //Name Maruthi color Blue and model is Suzuki//from parent
maruthi.stop(); //Car stopped......... // from parent
maruthi.yom(); //Name Maruthi color Blue and model is Suzuki Yom 2024 //from child

//Car object /parent class objct
let Car:car=new Honda("Honda","Red","Honda city",2026);
Car.displayInformation(); //Name Honda color Red and model is Honda city
Car.start(); //Honda Started........
Car.stop(); //Car stopped.........
//Car.yom(); //Not accessable becuase defined in child class not in parent class.

