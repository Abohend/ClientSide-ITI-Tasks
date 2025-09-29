// 1. Create a module file called 'utils.js' that exports a function
// named 'greetUser' which takes a name parameter and returns "Hello, [name]!".
// Then import and use this function in another file.

// import { greetUser } from "./utils.js";
// console.log(greetUser("Abohend"));


// 2. Write a Promise that resolves after 2 seconds with the message
// "Task completed!". Use .then() to log the result to the console.

// const taskPormise = new Promise((resolve) =>
//     setTimeout(() => resolve("Task Completed!"), 2000));

// taskPormise.then((msg) => console.log(msg));


// 3. Create an async function called 'waitAndGreet'
// that uses setTimeout with a Promise to wait 1 second, then returns "Welcome!".

// async function waitAndGreet() {
//   return await new Promise((resolve) => setTimeout(resolve("Welcome!"), 1000));
// }
// waitAndGreet().then((resolve) => {
//   console.log(resolve);
// });


// 4. Write an async function that fetches user data from 
// 'https://jsonplaceholder.typicode.com/users/1' and logs the user's name and email 
// to the console.

// async function fetchAndLog() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users/1')
//     const data = await res.json();
//     console.log(`Name: ${data.name}, Email: ${data.email}`);
// }
// fetchAndLog();


// 5. Create a function that fetches the first 3 posts 
// from 'https://jsonplaceholder.typicode.com/posts' 
// and returns only their titles as an array.

// async function fetchTitles() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await res.json();
//     return data.slice(0, 3).map(post => post.title);
// }
// console.log(await fetchTitles());


// 6. Create a simple timer function using Promise that counts from 1 to 3, 
// logging each number after 1 second intervals.

// async function timerfun() {
//     for (let i = 1; i <= 3; i++) {
//         await new Promise(resolve => setTimeout(resolve, 1000));
//         console.log(i);
//     }
// }
// timerfun()


// 7. Write a function that safely parses JSON data with try/catch. 
// Test it with both valid JSON string '{"name": "Omar"}' 
// and invalid JSON '{name: Omar}'.

// function parseJson(str) {
//     try {
//         return JSON.parse(str);
//     } catch {
//         return null;
//     }
// }
// console.log(parseJson('{"name": "Omar"}')); 
// console.log(parseJson('{name: Omar}')); 


// 8. Create an async function that fetches data from 
// 'https://jsonplaceholder.typicode.com/users/1/todos', 
// converts it to JSON, and returns the count of completed todos.

// async function countToDo() {
//     const res = await fetch('https://jsonplaceholder.typicode.com/users/1/todos');
//     const data = await res.json();
//     return data.filter(todo => todo.completed).length;
// }
// console.log(await countToDo())


// 9. Build a simple module that exports a default class called 'DataFetcher'
// with a method 'getUser(id)' that fetches and returns user data from the 
// JSONPlaceholder API

import DataFetcher from './utils.js';
const fetcher = new DataFetcher();
fetcher.getUser(1).then((user) => {
  if (user) {
    console.log(`Name: ${user.name}`);
    console.log(`Email: ${user.email}`);
  } else {
    console.log("User not found or error occurred.");
  }
});

