let marks = [55,66,77,89,45];
console.log(marks)
console.log(marks[2]);
marks[1] = 69;
console.log(marks)

let heroes = ["batman","ironman","thor","captain amarica"];
//FOR LOOP
// for(idx = 0; idx < heroes.length; idx++){
//     console.log(heroes[idx]);
// }

// for of loop
for(let xya of heroes){
    console.log(xya.toUpperCase());
}


// Array methods
let fruits = ["apple","mango","banana"];
console.log(fruits);
// PUSH METHOD
// fruits.push("orange")
// console.log(fruits);

// POP METHOD
// let deleted = fruits.pop();
// console.log(fruits);
// console.log(deleted);

// TO STRING 

// console.log(fruits.toString());

// concat method
let marvelHeroes = ["spiderman","ironman","thor"];
let dcHeroes = ["batman","superman","wonder women"];
console.log(marvelHeroes);
// unshift method
let del = marvelHeroes.unshift("hulk");

console.log(del);

console.log(dcHeroes);
// // shift method
console.log(dcHeroes.shift());

console.log(marvelHeroes.concat(dcHeroes));

// SLICE METHOD
// let arr = [1,2,3,4,5,6,7];
// console.log(arr);

// console.log(arr.slice(2,4));

// SPLICE METHOD
let num = [1,2,3,4,5,6,7];
console.log(num);

// USING ACTUAL SYNTAX
num.splice(2,3,102);

// TO ADD ELEMENT
// num.splice(2,0,202);

// TO DELETE ELEMENT
// num.splice(2,1);

// TO REPLACE
// num.splice(2,1,202);

// TO DELETE REST OF THE ELEMENT
// num.splice(2);

console.log(num);




