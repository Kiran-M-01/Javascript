const URL = "https://meowfacts.herokuapp.com/";
const fact = document.querySelector("#fct");
const button = document.querySelector("#btn");
// USING ASYNC AWAIT
const getFact = async () => {
    console.log("getting Facts....");
    let response = await fetch(URL);
    console.log(response.status);
    let data = await response.json();
    fact.innerText = data.data[0];
}


// USING PROMISE
// function getFact() {
//     fetch(URL)
//     .then((response) => {
//         return response.json();
//     }) 
//     .then((data) => {
//         fact.innerText = data.data[0];
//     })
// }
  
// button.addEventListener("click", getFact);