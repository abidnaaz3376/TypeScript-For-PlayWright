
let numbers:number[]=[1,2,3,4,5];
let fruites: string[]=["apple","banana","orange","mango"];

console.log("Numbers array:", numbers);
console.log("Fruites array:", fruites);

//length -attribute (Not a method)
console.log("Size of number arrays:",numbers.length); //5
console.log("Size of fruites arrays:",fruites.length); //4


//1) Push()-Adds single/multiple elements to the end of an array
//syntax: array.push(element1,....,element)

numbers.push(6,7);
console.log("After push:", numbers); //1, 2, 3, 4, 5, 6, 7

//2) Pop()--Remove the last element from an array
//syntax: array.pop()

let lastfruites=fruites.pop();
console.log("After pop:", fruites);
console.log("Removed fruites:",lastfruites);

//shift()--Removes the first element from an array
//syntax array.shift();
let firstnumber=numbers.shift();
console.log("After shift()", numbers); //After shift() [ 2, 3, 4, 5, 6, 7 ]
console.log("First removed number:", firstnumber); //First removed number: 1

//Unshift()- Adds single/multiple elements to the beginning of an array
//Syntax: array.unshift(element1,....., element N);

fruites.unshift("kiwi","pear");
console.log("After unshift():", fruites); //[ 'kiwi', 'pear', 'apple', 'banana', 'orange' ]

//5) concat()- combines two or more arrays
//syntax: array-concat(array1, ---, arrayN);

let concatednumbers=numbers.concat([8,9], [10]);
console.log("Concatenated array:", concatednumbers);

//6) slice() - Exectues a section of an array
//starting Index start from zero
//Ending Index will be exclussive. Ex: if 3 is ending index it will consider 2(3-1=2)
//syntax: array.slice(start, end)

//let extractedArray=fruites.slice(1,3);
let extractedArray=fruites.slice(2,5);
console.log("After slice():", extractedArray);  // [ 'apple', 'banana', 'orange' ]


//7) splice()- adds/remove elements from an array (from everywhere)
//syntax: array.splice(start, deleteCount, item1, ....itemN);

console.log("current elements in fruites array:", fruites); //[ 'kiwi', 'pear', 'apple', 'banana', 'orange' ]

//Ex1:
let removedElements= fruites.splice(1,2); //here 1 is starting index, 2 is represent how many elements to be removed.
console.log("After slice(1,2)", fruites); // [ 'kiwi', 'banana', 'orange' ]
console.log("Removed Elements:", removedElements); // [ 'pear', 'apple' ]


//Ex2:
fruites.splice(1,0 ,'pineapple', 'grape');
console.log("After splice(1,0 ,'pineapple', 'grape'):", fruites); //[ 'kiwi', 'pineapple', 'grape', 'banana', 'orange' ] 

//Ex3:

fruites.splice(2,3, 'mango','cherry');
console.log("After splice(1,2, 'mango','cherry'):", fruites); //[ 'kiwi', 'pineapple', 'mango', 'cherry' ]

//8) indexof()- Finds the index of an element,  if elemement not found then return -1
//syntax: array.indexof(searchelement)  (or)  array.indexof(searchelement, starting index)

//[ 'kiwi', 'pineapple', 'mango', 'cherry' ]
//Ex1

let mangoelement=fruites.indexOf("mango");
console.log("Index of mango:", mangoelement); //2

//Ex2

let peerelement=fruites.indexOf("peer");
console.log("Index of peer:", peerelement); //-1

//Ex3
//if index is given with array element it will skip first numbers till that number and start searching from next
mangoelement=fruites.indexOf("mango",2);
console.log("Index of mango:", mangoelement); //2

//9) includes() - checks if an element inculdes or not
//Always returns true or false
//syntax: array.includes(searchelement, fromIndex)

//[ 'kiwi', 'pineapple', 'mango', 'cherry' ]

//Ex1
let isbananaexist=fruites.includes("banana");
console.log("Does fruites includes bananas?:",isbananaexist); //false

//Ex2
let isappleexist=fruites.includes("pineapple");
console.log("Does fruites includes pineapple?:",isappleexist); //true

//10) tostring() - converts array to string

//syntax: array.tostring()

console.log(numbers); //[ 2, 3, 4, 5, 6, 7 ]
let numberstring=numbers.toString();
console.log("converted array to string:", numberstring); //2,3,4,5,6,7

let array=['w','e','l','c','o','m','e'];
console.log("Array is:",array); //[ 'w', 'e', 'l','c', 'o', 'm','e']

let starray:string=array.toString();
console.log("Converter array to string:",starray); // w,e,l,c,o,m,e
