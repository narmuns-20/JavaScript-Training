// Part 1: Variables, alert, prompt, confirm
// 1. Declare a variable name and assign your name to it. Show it using alert().

var name = 'Narmadha';
alert("Name is : "+name);


// 2. Ask the user for their age using prompt(). Store it in a variable and display it back using alert().


var ageValue = prompt('Enter the Age');
alert('Age is : '+ageValue);



// 3. Use confirm() to ask the user: "Do you like JavaScript?".
//  Store the result in a variable and display it in the console.


var value1 = confirm('Do you like JavaScript?');
if(value1){
console.log('User click the button is ok so result value is' +value1);
}
else{
    console.log('User click the button is cancel so result value is '+value1);
}

// 4. Write a script where you:
//     * Use prompt() to ask the user for two numbers.
//     * Store them in variables.
//     * Perform Arithmetic operations (Add Substract Divide Multiply and Modulo) and show the result in an alert.


var num1 = prompt('Enter the first num');

var num2 = prompt('Enter the second num');


var sum = Number(num1) + Number(num2);
var sub = num1 - num2;
var multiply = num1*num2;
var division = num1/num2;
var Modulo = num1%num2;

alert(sum);
alert(sub);
alert(multiply);
alert(division);
alert(Modulo);



