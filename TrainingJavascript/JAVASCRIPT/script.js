
// // console.log("JavaScript is running!")

// // alert("Hi from alert messages..")

// // confirm('Do you agree with it ')

// // prompt('Sample Data','Default Value')

// // prompt('Enter YOur name','Narmadha')

// // console.log(prompt('Enter your age'))

// // console.log(confirm('Do you want to continue with it'))

// // //varaibles

// // //var let const

// // var name = 'Narmadha';

// // var a = 1;

// // a = 2;

// // let b = 10;

// // b=20;

// // const c = 3;

// // //c=30;

// // console.log(a);
// // console.log(b);
// // console.log(c);

// // //data types

// // var value1 = 'food';

// // value1 = 54218;

// // console.log("Value 1 "+value1);

// // let value2 = 'sleep';

// // value2 = 4245463;

// // console.log("Value 2 "+value2);

// // const value3 = 'happy';

// // //value3 = 5;

// // console.log("Value 3 "+value3);


// //data types 

// let name = 'Narmadha';
// let id = 10;
// let isStudent = false;
// let isEmployee = undefined;
// let sName = null;
// let person = {};

// console.log(typeof name);
// console.log(typeof id);
// console.log(typeof isStudent);
// console.log(typeof isEmployee);
// console.log(typeof sName);
// console.log(typeof person);

// var today = new Date();

// console.log(today);

// console.log("Today type is "+typeof today);


// let person = {
//     id : "101",
//     name :"Narmadha",
// department : "HR" ,address: "No50 Aam street",
//     state: "TN",
//     Country: "India",
//     Area: "Chennai" ,
//     phoneNO: "9655789561"
//  };
//  console.log(typeof person);
//  console.log("THis is JSON : "+person.address);


// //if else, if else if else if - ladder

// var selected = confirm('Do you want to continue with it');

// if(selected){

//     console.log("User Selected OK");
// }
// else{
//     console.log("User selected Cancel");
// }


//   console.log("Outside Conditional Block");


// let a = 5;

// if(a === '5'){

//     console.log('Let contains 5');

// }
// else{
//     console.log('it does not contains 5');
// }

// // == cehcks the value
// // === checks the data type and value

// let marks =55;

// if(marks >= 90)
// {
//     console.log('Grade is A');
// }
// else if(marks >= 80){
//  console.log('Grade is B');
// }
// else if(marks >= 60)
// {
//      console.log('Grade is C');
// }
// else{
//      console.log('Grade is D');
// }

// //Switch

// let day = 1;
// switch(day) {
// case 1:
//     console.log('Day is Monday')
   
// break;
//     case 2:
//        console.log('Day is Tuesday')
//       break;

//         case 3:
//           console.log('Day is Wednesday')
          

//             default:
//                  console.log('Day is NOthing')
           
// }
// //nested if
// let user = 'user1';
// let pwd = 'pwd1';

// let isAuthorized = true;

// if(pwd === 'pwd1')
// {
// console.log('valid User');
// console.log('User name is '+user);

// if(isAuthorized == true)
// {
//   console.log('Welcome user '+user);
// }
// else{
//     console.log("You are not authorized");
// }

// }else{
//     console.log("Incorrect password");
// }

//Ternary Operator

// let a = 5;

// (a === 5) ? console.log('IT contains 5'): (a === 6) ? console.log('It contain 6'): console.log("it does not contain 5 & 6");


// // AND  OR
// let user = 'user1';
// let pwd = 'pwd1';

// let isAuthorized = true;

// if(pwd === 'pwd1' && isAuthorized)
// {
//     console.log("Welcome User && AND operator "+user);
// }

// //T T = T
// // F T  =  F
// // T F = F
// // F F = F

// if(pwd === 'pwd1' || isAuthorized)
// {
//     console.log("Welcome User || OR operator "+user);
// }   
// // TT = T
// // F T = T
// // T F = T
// // F F = F

// let isAuthorized = false;

// if(!isAuthorized)
// {
//     console.log("Boolen value is false but still executing if condition but boolen value is = "+isAuthorized);
// }
// else{
//     console.log('If boolen false and not!');
// }


//Array

// let a =10;
// let b =20;
// let c =30;

// let name = 'Narmadha';

// let array = [10,20,30,40,'Narmadha',true,null];

//  array[1] = 'Vims';

//  let array1=[];
//  array1[0] ='Thilo';
//  array1[2] = 'Kiruba';

// console.log('1st element: '+array[0]);
// console.log('1st element: '+array[1]);
// console.log('1st element: '+array[2]);
// console.log('1st element: '+array[3]);
// console.log('1st element: '+array[4]);
// console.log('1st element: '+array[5]);
// console.log('1st element: '+array[6]);
// console.log('1st element: '+array[7]);

// console.log('1st element: '+array1[2]);

// let newar = new Array(1,2,3,4,5);
// console.log(newar);



//loop

// while
// do while
// for loop
//for in - obj
//for of - array
//for Each loop 

//while
// let i= 0;

// while(i<5)
// {
//     console.log('This is while loop '+i);
//     i++;
// }

//do while loop testing

// let i =6;

// do{
//     console.log('This is do while loop '+i);
//      i++;

// }while(i<8) 

// for loop 
// inti;condi;inc/dec
// debugger;
// for(var i=10; i>0; i--){


//     console.log('This is for loop '+i);
// }

//only for object it works for an array

// let obj = {name:'narmadha',age:'24',dept:'ABC'};  
// let obj1 = {name:'narmadha',age:'24',dept:'ABC'};  

// for(let key in obj){

// console.log('Key is '+key+', Value is '+obj[key]);
// console.log('Key is '+key+', Value is '+obj1[key]);

// }

// //for of loop - array

// let fruits = ['apple', 'watermelon', 'orange', 'banana', 'grapes']
// // for items in list of items

// for(let Avalue of fruits){
//     console.log(fruits);
// }

// //

// let data = [ {name:'narmadha',age:'24',dept:'ABC'},
// {name:'Thilo',age:'24',dept:'RDS'},
// {name:'Varsha',age:'24',dept:'RED'}
// ];

// for(let person of data)
// {
//     console.log(person.name, person.age, person.dept);
// }

// //for eachloop

// let fruits = ['apple', 'watermelon', 'orange', 'banana', 'grapes'];

// fruits.forEach(s => {
    
//     console.log(s) 

// })


//Functions

// two types of functions

/**
 * 1. inbuild functions / predefined functions
   2. user defined functions
 
 **/ 
// how to create a funcion

/**
 * () - Parenthesis
 * 
 * function functionsName(arguments){
 * 
 * 
 * }
 * 
 * nameoffunction(parameters)
 * 
 */

// function add()
// {
//  console.log("Addition of functions");
// }

// add();

// function sub(a,b){

//     let c = a-b;
//     console.log(c);
// }
// sub(10,50);


// //camel casing
// function getDataFromDataBase()
// {
//     console.log();
// }
// getDataFromDataBase();

//

// function multiply(a, b)
// {
//     return a*b;
// }
// let c = multiply(10,15);

// console.log(c);

//arrow functions


// function add (a, b){

//   let c = a+b
// return c;

// }
// let tValue = add(20,200)

// console.log(tValue);

//  var add = (a,b) =>
//   { return a+b;
// }

// var value = add(10,100)
// console.log(value);


function processingData(data)
{
  console.log('Processing Data : ',data);
  return data;
}

function showData(){
   console.log('Showing Data : ',data);
}

function getData(){

  return [
    {name:'narmadha',age:'24',dept:'ABC'},
    {name:'Thilo',age:'24',dept:'RDS'},
    {name:'Varsha',age:'24',dept:'RED'}
         ];

}
function feature(callback){
  callback();

}

feature(() => {

  let processed = processingData(getData())
  showData(processed);
})
