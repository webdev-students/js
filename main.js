// JSON
const user = {
  name: 'John',
  role: 'Developer',
  accessCode: 193,
  accountTypes: ['USD', 'NGN', 'GBP'],
};

console.log(typeof user);

// convert Js value to JSON
const converted = JSON.stringify(user);

console.log(typeof converted);

// re-converting from JSON to JavaScript
const reConverted = JSON.parse(converted);

console.log(typeof reConverted);
console.log(reConverted);
console.log(reConverted.accountTypes[0]);

// storing a string
// localStorage.setItem('theme', 'dark');

// retrieving
// const theme = localStorage.getItem('theme');

// remove an item
// localStorage.removeItem('theme');
