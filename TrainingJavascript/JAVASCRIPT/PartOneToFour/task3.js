// Part 3 : Arrays

// 1. Rearranging with splice()
//     * Start with an array ["pen", "book", "eraser", "scale"].
//     * Remove "eraser" and insert "pencil" at the same place.
//     * Show the updated array.


let stationary = ["pen", "book", "eraser", "scale"];


stationary.splice('2','2','pencil');

console.log('Updated Stationary Array '+ stationary);



// 2. Finding the maximum
//     * Given [10, 45, 67, 23, 89, 12], find the largest number using Math.max.apply(null, array).


var givNumber = [10, 45, 67, 23, 89, 12];

var maxValue = Math.max.apply(Math,givNumber);
var minValue = Math.min.apply(Math,givNumber);
    
console.log('Maximum Value : '+maxValue);
    
console.log('Maximum Value : '+minValue);


// 3. String to Array & Back
//     * Take a string "apple,banana,orange".
//     * Convert it into an array using split().
//     * Then convert back into a string "apple | banana | orange" using join().

var fruits = "apple,banana,orange";

var spF = fruits.split(',');
var arrFruits = Array(spF);

console.log(arrFruits);

var strFruits = String(arrFruits);

console.log(strFruits);



// 3. Create an array of 5 colors. Show the 3rd color using its index.

let Arrcolors = ['blue','grey','yellow','black','green'];

let findIndex = Arrcolors.indexOf('black');
let findColor = Arrcolors[3];

console.log('3rd Colour : '+findColor +' & 3rd colur index : '+findIndex);


// 4. Make an array of numbers [10, 20, 30, 40, 50]. Find the position of 30 using


var gvNumber = [10,20,30,40,50];

var fIndex = gvNumber.indexOf(30);

console.log("the given value 30 Index :"+gvNumber.indexOf(30));

console.log("the given value 30 Index :"+fIndex);

// 5. Create an array of names ["Amit", "Rahul", "Sneha", "Priya"].
//     * Add one more name at the end using push().
//     * Remove the first name using shift().
//     * Show the final array in the console.

let arNames = ["Amit", "Rahul", "Sneha", "Priya"];

arNames.push("Narmadha");
arNames.shift("Amit");

console.log("Updated Array : "+arNames);




// 6. Make an array of numbers [100, 200, 300].
//     * Use concat() to add another array [400, 500].
//     * Show the new array in the console.


let arNumber = [100, 200, 300];

let arConcanateNum = [400, 500];

let fArray = arNumber.concat(arConcanateNum);

console.log("Initial time  Array : "+arNumber);
console.log("Concanated Array : "+fArray);



// 7. Create an array ["HTML", "CSS", "JavaScript"]. Use reverse() to reverse the order. Show it in an alert.

let proLang = ["HTML", "CSS", "JavaScript"];

let sortA = proLang.sort();

let reverseOr = proLang.reverse();

// for(proLang; proLang<        =proLang.length(); proLang++){

//     console.log("Before Reversing "+proLang);
//     console.log("After Reversing "+revOrder);
    
// }

console.log("Before Reversing "+proLang);

console.log("After Sort "+sortA);

console.log("After Sort "+reverseOr);




// 8. Create an array of numbers [2, 4, 6, 8, 10]. Use every() to check if all numbers are even.

var fewNumbers = [2,4,6,5,8,1,,7,10,33];


var checkEven = [];
for(var i = 0; i <= fewNumbers.length;i++)
{
  if(fewNumbers[i] % 2 == 0){
    
    checkEven.push(fewNumbers[i]);

console.log("Even number  "+checkEven);
}
else{
    console.log("not even number");
}

}

console.log("odd number");



// 9. Create an array of ages [12, 18, 16, 17, 20,10,25]. Use some() to check if there’s at least one person under 18. -->

var ageArray = [12, 18, 16, 17, 20,10,25];
var underAge = [];

for(var i =0; i<=ageArray.length; i++)
{
if(ageArray[i]< 18){

    
    underAge.push(ageArray[i]); 
    console.log('Checked under age people is availlable, Below 18 age peoples are =  '+underAge);
}
}
//console.log('Checked under age 18 people is availlable');
