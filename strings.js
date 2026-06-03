// Strings
let str = "Java script";
console.log(str.length);
console.log(str[5],str[0]);

// Tempate literals
let specialstr = `Java script`;
console.log(specialstr);

let obj = {
    item : "pen",
    price : 10,
}

console.log("the cost of ",obj.item,"is",obj.price,"Rupees.");
console.log(`the cost of ${obj.item} is ${obj.price} Rupees. ${1 + 2 + 3}`) //string interpolation

// escape charecters
console.log("Java \nScript")
console.log("Java \tScript")

// Methods in js
let newStr = ("   Shradha    Khapra    ");
console.log(newStr);
console.log(newStr.toUpperCase());
console.log(newStr.toLowerCase());
console.log(newStr.trim());


// slicing

// let str1 = "hello java";
// let str2 = str1.slice(6,9)
// console.log(str2);

// concatination

// let str1 = "hello";
// let str2 = "java";
// let res = str1.concat(str2);
// console.log(res);

// Replace
// let str1 = "Java Script";
// let str2 = str1.replace("J","N");
// let str3 = str1.replace("Java","New");
// console.log(str3);

// to display a perticular charecter
let str1 = "Java";
let str2 = str1.charAt("2");
console.log(str2);