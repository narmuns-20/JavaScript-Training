// Part 2: Conditional Statements
// 1. Ask the user for a number using prompt(). Check if it’s even or odd, and show the result in an alert.

var number = prompt('Enter the Number will check that even or not');
var multiplyNumber = number%2;
if(multiplyNumber == 0){
console.log('User enter the number is Even');
}
else if(!multiplyNumber == 0){
console.log('User enter the number is Odd');
}
else{
    console.log('User doesnot provide the number, Please enter the number');
}

// 2. Write a script that asks the user for their marks (out of 100).
//     * If marks ≥ 90 → Show "Grade A"
//     * If marks ≥ 75 → Show "Grade B"
//     * If marks ≥ 50 → Show "Grade C"
//     * Otherwise → Show "Fail"


var userMarks = prompt("Please provide your marks out of 100");
if(userMarks >=90)
{
    console.log("Grade A");
}
else if(userMarks >= 75)
{
     console.log("Grade B");
}
else if(userMarks >= 50)
{
     console.log("Grade C");
}
else{
    console.log("Fail, Please give me some attedention to this");
}

// 3. Use prompt() to ask the user for a day number (1–7). 
// Use a switch statement to print the day name (e.g., 1 → Monday).


var dayNumber = prompt('Enter the Number for Day')

//typeof
console.log(typeof dayNumber);

switch(dayNumber) {
case '1': 

    console.log('Day 1 is Monday');
break;
case '2': 
    console.log('Day 2 is Tuesday');
break;
case '3': 

    console.log('Day 3 is Wednesday');
break;
case '4': 

    console.log('Day 4 is Thursday');
break;
case '5': 

    console.log('Day 5 is Friday');
break;
default: 
   
console.log('Day is nothing');
}


// 4. Use a ternary operator to ask the user for their age.
//     * If age ≥ 18 → "You are an adult"
//     * Else → "You are a minor"



var askAge = prompt('Provide your Age for checking whether adult or minor ');

askAge >=18? console.log('You are an adult'): console.log('You are a minor');


// 5. Ask the user to enter a password.
//     * If the password matches "12345", show "Login Successful".
//     * Otherwise show "Wrong Password".


var askPassword = prompt('Provide your Password for checking whether login or wrong');

if(askPassword == '12345'){

    console.log('Login Successful');
}
else{
    console.log('Wrong Password');
}



// 6. Ask the user for a number.
//     * If the number is positive
//         * Check if it’s also even or odd.
//     * Else if the number is negative
//         * Show "Negative number".
//     * Else show "Number is zero".


var askNumber = prompt('Enter the number to check positive or not ');

var intNumber = parseInt(askNumber);

var evenornot = intNumber%2;

if(intNumber > 0){

    console.log('The number is Positive');

    if(evenornot == 0){

        console.log('The enter number is Even also');
    }
    else{
        console.log('The enter number is Odd also');
    }
}

else if(intNumber = 0){
console.log('The enter number is Zero');
}
else{
    console.log('The number is Negative');
}



// 7. Ask the user for their age and whether they have a driving license (yes/no).
// * If age ≥ 18
//     * If license is "yes" → Show "You can drive"
//     * Else → Show "You are eligible by age but don’t have a license"
//     * Else → Show "You are underage"

var askAgeDL = prompt('Provide your Age will check the eligibility for driving license ');

var checkLicense = confirm('Do you have license');

if(askAgeDL >= 18){ 
    
    if(checkLicense) {
   
         console.log('You can drive');
} 
else{
    console.log('You are eligible by age but don’t have a license');
}

}
else{
    console.log('You are underagee');
}


// 8. Ask the user to enter username and password.
//     * If username = "admin"
//         * If password = "1234" → Show "Welcome Admin"
//         * Else → Show "Wrong password"
//     * Else → Show "Invalid username"

let userName = prompt('Enter your UserName');
let passWord = prompt('Enter your Password');
if(userName == 'admin')
{
    if(passWord == '1234')
    {
        alert('Welcome Admin');
    }
    else{
    alert('Wrong Password');
}
}
else{
    alert('Invalid username');
}


