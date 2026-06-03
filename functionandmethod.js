// FUNCTION DEFINITION
// function myFunction(msg){
    // console.log("this is my function");
    // console.log("learning js")
//     console.log(msg);
// }

// FUNCTION CALL
// myFunction("js");

// fonction to calculate sum of 2 numbers 
// function sum(x,y){
//     console.log(x + y);
    
// }


// Arrow function

// const arrowSum = (a, b) => {
//     console.log(a + b);
// };

// FOR EACH LOOP

let arr = ["bengaluru","MYsuru","Mandya"];

arr.forEach((val,idx) => {
    console.log(val.toUpperCase(),idx);
});

// OTHER ARRAY METHODS
// MAP
let nums = [22,33,44];

let newNums = nums.map((item) => {
    return item * 2;
});
console.log(newNums);
// 

// FILTER
let num = [1,2,3,4,5,6,7,8,9,10];
let newNum = num.filter((val) => {
    return val%2 === 0;
});
console.log(newNum);

// REDUCE
// sum
// largest number
let array = [1,2,23,43,554,67,786,34];
let output = array.reduce((res,cur) => {
    // return res + cur;
    return res > cur ? res :cur ;
});
console.log(output);