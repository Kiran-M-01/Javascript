// function sum(a,b) {
//     console.log(a + b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(1,2,sum);

//  PROMISE CHAIN
// function asyncFunction1() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("Data is 1");
//             resolve("success");
//         },4000);
//     });
// }
// function asyncFunction2() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("Data is 2");
//             resolve("success");
//         },4000);
//     });
// }
// console.log("fetching data 1");
// asyncFunction1().then((res) => {
// console.log("fetching data 2");
// asyncFunction2().then((res) => {});
// });




function getData(dataId) {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("data",dataId);
            resolve("success");
            },3000);
    });
}
// PROMISE CHAIN to grt Data
// getData(1).then((res) => {
//    return getData(2);
// })
// .then(() => {
//     return getData(3);
// })
// .then((res) => {
//     console.log(res)
// })

// ASYNC CHAIN to get data
 async function getAllData() {
    console.log("fetching data 1");
    await getData(1);
    console.log("fetching data 2");
    await getData(2);
    console.log("fetching data 3");
    await getData(3);
    console.log("fetching data 4");
    await getData(4);

 }
 p = getAllData()
// const getPromise = () => {
//     return new Promise((resolve,reject) => {
//     console.log("this is promise");
//     resolve("success");
// });
// }

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise done",res);
// });
// promise.catch((err) => {
//     console.log("promise rejected");
// });