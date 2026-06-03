// USING ID
// let head = document.getElementById("header");
// console.log(head);
// USING CLASS
// let headings = document.getElementsByClassName("headings");
// console.log(headings);
// USING TAG
// let para = document.getElementsByTagName("p");
// console.log(para);

// USING QUERY
// returns first matching element
// let firstEl = document.querySelector("P");
// console.log(firstEl);
// returns all matching elements
// let allEl = document.querySelectorAll(".headings");
// console.log(allEl);

// div = document.querySelector("div");
// console.dir(div);

// h2 = document.querySelector("h2");
// h4 = document.querySelector("h4");

// GET ATTRIBUTE
// let div = document.querySelector("div");
// console.log(div);
// let clas = div.getAttribute("class");
// console.log(clas);

// let head = document.querySelector("h1");
// console.log(head);
// let id = head.getAttribute("id");
// console.log(id);

// let button = document.querySelector("button");
// console.log(button.getAttribute("class"));

// SET ATTRIBUTE
// let button = document.querySelector("button");
// console.log(button.setAttribute("class","tag"));

// let head = document.querySelector("h1");
// console.log(head.setAttribute("id","newheader"));

// let para = document.querySelector("p");

// let divs = document.querySelector("div");
// divs.style.textAlign = "center";
// div.style.backgroundColor = "black";
// div.style.visibility = "hidden";
// div.innerText = "kiran";

// INSERT ELEMENTS
// FIRST CREATING ELEMENT
let btn = document.createElement("button");
btn.innerText = "click here";
console.log(btn);

// let div = document.querySelector("div");
// INSIDE BOTTOM
// div.append(btn);
// // INSIDE TOP
// div.prepend(btn);
// // // OUTSIDE BOTTOM
// div.after(btn);
// // OUTSIDE TOP
// div.before(btn);

// div.remove();

let head = document.createElement("h1");
// head.innerText = "this is a h1 heading";
head.innerHTML = "<i>this is a h1 heading</i>";


let div = document.querySelector("div");
div.append(head)
div.prepend(head);
div.before(head);
div.after(head)
// head.remove()
