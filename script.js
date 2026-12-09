// console.log("Hello World");
// var a;
// a=10;
//  var a="Nikitha";
// console.log(a);
// let b;
// b=20;
// b=25
// console.log(b);
// const c=30;
// console.log(c);
// var a=10;
// var b="10";
// console.log(a==b);
// console.log(a===b);
// console.log(a!=b);
// console.log(a!==b);
//  var mark=10;
//  var name='nikitha';
//  var present=true;
//  var bigInt=123456789n;
//  var sym=Symbol('h1');
//  var a;
//  var b=null;
//  console.log(typeof mark);
//  console.log(typeof name);
//  console.log(typeof present);
//  console.log(typeof bigInt);
//  console.log(typeof sym);
//  console.log(typeof a);
//  console.log(typeof b);
// var arr=[1,2,3,4];
// console.log(typeof arr);
// var obj={
//     name:"Nikitha",
//     dept:"mern"
// }
// console.log(obj);
// console.log(typeof obj);
//var-global scope,let and const-block scope
// var flag=false;

// if(flag){
//      const b=10;
//     console.log("if condition");
// }
// console.log(b);
// var num=9;
// if(num%2===0)
// {
//     console.log(`${num} is a even number`);
// }
// else{
//     console.log(`${num} is a odd number`);
// }
// var mark=98;
// if(mark>=90)
// {
//     console.log("O grade");
// }
// else if(mark>=70){
//     console.log("A grade");
// }
// else if(mark>=50)
// {
//     console.log("B grade");

// }
// else if(mark>=35)
// {
//     console.log("Pass");
// }
// else{
//     console.log("Fail");
// }

// let add=( a, b) =>{
//     console.log(a+b);
// }
// add(10,20);
// var sub=() => {
//     console.log(10-20)

// }
// sub();
// var day=2;
// switch(day)
// {
//     case 1:{
//         console.log("sunday");
//         break;
//     }
//     case 2:{
//         console.log("monday");
//         break;
//     }
//     case 3:{
//         console.log("tuesday");
//         break;
//     }
//     case 4:{
//         console.log("wednesday");
//         break;
//     }
//     case 5:{
//         console.log("thursday");
//         break;
//     }
//     case 6:{
//         console.log("friday");
//         break;
//     }
//     case 7:{
//         console.log("saturday");
//         break;
//     }
//     default:{
//         console.log("invalid");
//     }

// }
//array methods
// var arr=[1,2,3,4,5]
//  var multwo=arr.map((n)=>n*2);
//  console.log(multwo);

// var even=arr.filter((n)=>n%2===0);
// console.log(even);

// var sum=arr.reduce((tot,n)=>tot+n,0);
// console.log(sum);

// var evenSum = arr.filter((n)=>n%2===0)
//                   .reduce((tot,n)=>tot+n,0);
// console.log(evenSum);

// var eventotal=arr.map((ele)=> ele*2)
//                   .filter((ele)=>ele%2===0)
//                   .reduce((tot,ele)=>tot+ele,0);
// console.log(eventotal);

// //spread operator
// var arr=[1,2];
// var newArr=[...arr,3,4,5];
// console.log(newArr);

// var stud= [{
//     name:"Nikitha",
//      mark:99
// },
// {
//   name:"uma",
//   mark:89
// }
// ];
// var newStud=[...stud,{
//     name:"ela",
//     mark:98
// }]
// console.log(newStud);

// var [m1,m2,m3,m4,m5]=[91,92,93,94,95];
// console.log(m1);
// console.log(m2);
// console.log(m3);
// console.log(m4);
// console.log(m5);
// var {name,email,mobile,mark,present}={
//     name:"nikitha",
//     email:"niki@gamil.com",
//     mobile:9344544385,
//     mark:99,
//     present:true
// }
// console.log(name);
// console.log(email);
// console.log(mobile);
// console.log(mark);
// console.log(present);

// var arr=[1,2,3,4,5];
// for(let val of arr){
//     console.log(val);
// }
// var arr=[1,2,3,4,5];
// for(let ind in arr){
//     console.log(ind);
// }

//  var obj={
// name:"nikitha",
//      email:"niki@gamil.com",
//      mobile:9344544385,
//     mark:99,
//     present:true
//  }
//  for(let key in obj){
//     console.log(key+":"+obj[key])
//  }

//call back function
// const result=(message)=>{
//     console.log(message);

// }
// const add=(a,b,result)=>{
//     result(a+b);

// }
// add(10,20,result);

// const promise =new Promise((reject,resolve)=>{
//     var success=true;
//     if(success){
//         return resolve("API works");
//     }
//     else{
//         return reject("fetch failed");
//     }

// })
// const promise =new Promise((reject,resolve)=>{
//     setTimeout(()=>{
//         var success=false;
//         if(success){
//          return resolve("API works");
//      }
//     else{
//         return reject("fetch failed");
//         }

//  },3000)
//     })

//    setTimeout(()=>{
//        console.log("hello everyone!!!")
//    },5000) 
 

// promise.then((message)=>console.log(message))
//         .catch((err)=>console.log(err));

// const getData=()=>{
//     return fetch("https://jsonplaceholder.typicode.com/posts");
// }

// getData().then((res)=>res.json())
//          .then((data)=>console.log(data))
//          .catch((err)=>console.log(err))

const getData = async()=>{
    setTimeout(async()=>{
    try{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data  = await res.json();
    console.log(data);
}
    catch(err)
    {
        console.log(err);
    }
},5000) 
};

getData();