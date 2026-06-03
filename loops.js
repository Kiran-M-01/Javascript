// For loop
// for (var i = 1; i <= 5 ; i++){
//     console.log(i)
// }
// console.log(i)

// cslculate sum of 1 to 5
// let sum = 0;
// for(let i = 1; i <=5; i++){
//     sum = sum + i;
// }
// console.log(sum);

// while Loop
// let i = 15;
// while(i <=10){
//     console.log(i)
//     i++;
// }

// Do while loop
// let i = 1;
// do{
//     console.log("i =",i);
//     i++;
// }while(i <= 5);

// for-of loop

// let str = "JavaScripting"
// let size = 0;
// for(let i of str){
//     console.log("i =",i);
//     size++;
// }
// console.log("size =",size);


// for-in loop
let student = {
    fullName : "Tejas Nayak",
    age : 21,
    cgpa : 7,
    isPass : true,
};
for(let key in student){
    console.log("key =",key,"value=",student[key]);
}