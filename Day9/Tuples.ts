//Tuples in typescript
/*
A tuples is a fixed length array where each element has a specific type.
it helps in storing multiple fields of different data types togther.
*/

//Example 1: tuple with 2 values
let person:[string,number]=["john", 101];
console.log(person[0]);
console.log(person[1]);
console.log(person);

//Example 2: Tuple with multiple values and data types

let user:[number,string,boolean,number,string]=[101,"john",true,102,"kendy"];

console.log(user[0]);
console.log(user[1]);
console.log(user[2]);
console.log(user[3]);
console.log(user[4]);
console.log(user);

//Example 3: Tuple with traditional for loop

for(let i=0; i<user.length; i++)
    {
        console.log(user[i]);
    }
//Example 4: Iterating using a for....in loop (index based iteration)

for(let i in user)
    {
        console.log(user[i]);
    }
//Example 5: Iterating using a for..of loop using (value based iteration)
for(let value of user)
    {
        console.log(value);
    }   
//Example 6: Tuple array(array of tuples)
let students: [number, string][]=[[101,"john"],[102,"peter"],[103,"Scott"]];
console.log(students.length); //3

console.log(students[0]); // [101, 'john' ]
console.log(students[1]); //[ 102, 'peter' ]
console.log(students[2]); //[ 103, 'Scott' ]

let tp=students[0];
console.log(tp[0]); //101
console.log(tp[1]); //john



