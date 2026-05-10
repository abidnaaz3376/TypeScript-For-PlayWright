//super()---used to invoke immediate parent class constructor.
//super--used tp invoke immediate parent class method.

class Parent
{
    num:number=10;

    constructor()
    {
        console.log("This is a Parent class constructor...");
    }
    display()
    {
        console.log("This is display method from parent class");
    }
}
class Child extends Parent
{
    num:number=20;

    constructor()
    {
        super() //this will call parent class constructor (must called)
        console.log("This is constructor from child class");
    }
    show()
    {
        console.log("This is show method from child class");
    }
    display()
    {
        console.log("This is display method from child class....");
    }
}
let child=new Child();
child.show(); //This is show method from child class //child class
child.display(); //This is display method from child class....
console.log(child.num); //20