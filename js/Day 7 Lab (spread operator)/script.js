// 1- Write a function that greets a user, using a default parameter for the name.
function greet(name = "user") {
    console.log(`Hello ${name}`);
}
// greet();
// greet("Abohend");


// 2- Write a function that calculates the total price with a default tax rate parameter.
function calcPrice(price, taxRate = 0.1) {
    console.log(price*taxRate + price);
}
// calcPrice(20);

// 3- Write a function that creates a user object, using a default role parameter.
function createUser(name, age, role="emp") {
    return {
        name, age, role
    }
}
// console.log(createUser("abohend", 12));

// 4- Write a function that multiplies any number of arguments using the rest operator.
function multiplier(...nums) {
    return nums.reduce((pre, cur) => pre *= cur);
}
//console.log(multiplier(2, 3, 4))

// 5- Write a function that multiplies the first argument by the sum 
// of all the rest using the rest operator.
function weirdMath(first, ...nums) {
    return first * nums.reduce((pre, cur) => pre += cur);
}
// console.log(weirdMath(3, 1, 2, 3));

// 6- Write a function that takes a variable number of strings and 
// returns them as a single array using the rest operator.
function toArray(...strs) {
    return strs
}
// console.log(toArray("Mohamed", "Ashraf", "Abohend"));

// 7- Create a new array by combining two arrays using the spread operator.
function CreateArray(arr1, arr2) {
    return [...arr1, ...arr2];
}
// console.log(CreateArray([1, 2, 3], [4, 5]));

// 8- Copy an array using the spread operator.
function copyArr(arr) {
    return [...arr];
}

let arr = [1, 2, 3]
// console.log(copyArr(arr) == arr);

// 9- Merge two objects into one using the spread operator.
let obj1 = {
    name: "mohame", 
    lastName: "abohend"
}
let obj2 = {
    age: 24
}

let obj = {...obj1, ...obj2}
// console.log(obj);

// 10- Update a property in an object using the spread operator to create a new object.
let newObj = {...obj1, name:"saeed"}
//console.log(newObj);

// 11- Destructure an array to get the first and second elements into variables.
const arrr = [1, 2, 3, 4, 5]
let [first, second] = arrr;
// console.log(first, second);

// 12- Destructure an array to get the first element and the rest into another array.
let [f, ...r] = arrr;
// console.log(f, r);

// 13- Destructure an object to extract two properties into variables.
let {name, lastName} = obj1;
// console.log(name, lastName);

// 14- Destructure an object and rename the extracted properties.
let {name:uname, lastName:ulast} = obj1;
// console.log(uname, ulast);

// 15- Write a function that takes an object as a parameter and uses destructuring in the parameter list to extract specific properties.
function lastQuestion({age, name, lastName})
{
    console.log(`age: ${age}`);
    console.log(`name: ${name}`);
    console.log(`last name: ${lastName}`);
}

console.log(lastQuestion(obj));