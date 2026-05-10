//String---Text or combination of different charachters called string
//Single quote--- string can be represent with single quote ''
//Double quote--- string can be represent with double quote ""
//backtick (``)---string template--- when we try to use a string variable inside another string value ${element}

//index in string starting with 0

//Declaration of strings
 /*let str1='This is a single quote string';
 let str2="This is a double quote string";
 let str3=`This is a backtick string`;

 console.log(str1);
 console.log(str2);
 console.log(str3);
*/
 //When to use backtick
  let num=10;

  console.log("Number is:", num); //Number is: 10

  console.log("Number is: ,num"); //not valid
  console.log('Number is: ,num'); //not valid
  console.log('Number is: ,${num}'); //not valid
  console.log(`Number is: ${num}`); //valid

  //String methods
  //1) Find the length of the string
  let str="Hello, Typescript!";

  console.log("length of string is:",str.length); //18

  //2) To lower case or two upper case
  console.log("Upper case string:", str.toUpperCase()); //HELLO, TYPESCRIPT!
  console.log("Lower case string is:", str.toLowerCase()); //hello, typescript!

  //3) charat(index) and indexof(string)
  console.log(str.charAt(4)); //0 
  console.log(str.indexOf("Type")); //7

  //4) Substring(starting index, ending index)
  //ending index is exclussive
  console.log(str.substring(0,5)); //Hello

  //5) Includes... always returns true or fasle boolean value.
  //strings is a case sensitive
console.log(str.includes("äbc")); //false
console.log(str.includes("Typescript")); //true
console.log(str.includes("!")); //true
console.log(str.includes("TYPESCRIPT")); //false

//6) Startswith() and endswith() --always returns true/false
console.log(str.startsWith("Hello")); //true
console.log(str.endsWith("!")); //true
console.log(str.endsWith("abc")); //false

//7) replace()
console.log(str.replace("Typescript","World")); //Hello, World!

//8) Split()--break the string into multiple parts base on the delimeter
console.log(str.split(" ")); //[ 'Hello,', 'Typescript!' ]

//Ex1
let mystring:string="abc@gmail.com, xyzabc";
let arr=mystring.split(",");
console.log("email:",arr[0]); // abc@gmail.com
console.log("password:",arr[1]); //xyzabc

//9) trim(), trimstart(), trimends()
mystring= "     welcome to typescript       ";
console.log(mystring); //     welcome to typescript
console.log(mystring.trim());//welcome to typescript
console.log(mystring.trimStart()); //welcome to typescript   
console.log(mystring.trimEnd()); //    welcome to typescript

//10) concat()---used to combine two strings
let str1="welcome";
let str2=" to typescript";
let str3=" and javascript";

console.log(str1.concat(str2)); //welcometo typescript
console.log("Welcome".concat(" to typescript")); //Welcome to typescript
console.log(str1.concat(str2).concat(str3)); //welcome to typescript and javascript

//11) Concept of imputability (String is imputable not changeable the original value)

//num=10
let res=num+5;
console.log("Original number value:", num); //10
console.log("Changed value:",res); //15

str1="welcome";
let modifiedstring=str1.concat("to typescript");
console.log("Modified string is:", modifiedstring); //welcometo typescript
console.log("Original string is imputable:", str1); //welcome

//12) Multiline string only possible throug backtick
let Multiline:string=`welcome
                         to typescript!`;

console.log("Multiline string is:",Multiline); //welcome
                  //       to typescript!






