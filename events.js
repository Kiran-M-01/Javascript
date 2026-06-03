let btn1 = document.querySelector("#btn1");

// btn1.onclick =  (evt)=> {
//     console.log(evt);
//     // let a = 25;
//     // a++;
//     // console.log(a);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
//     console.log(evt.clientY);
// }

btn1.addEventListener("click", () => {
    console.log("btn was clicked 1");
})
btn1.addEventListener("click", () => {
    console.log("btn was clicked 2");
})
const btn2 = () => {
    console.log("btn was clicked 3");
}
btn1.addEventListener("click",btn2);

btn1.addEventListener("click", () => {
    console.log("btn was clicked 4");
})

btn1.removeEventListener("click",btn2);


// let box = document.querySelector("#box");

// box.onmouseover = () => {
//     console.log("div box")
// }