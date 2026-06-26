const lang = ['html', 'css', 'javascript', 'nodejs', 'laravel', 'python'];

console.log(lang.length);
console.log(lang[5]);
console.log(lang.at(-1));
console.log(lang[2]);
console.log(lang.at(-2));
console.log(lang[lang.length - 1]);

// change html to ExpressJs
lang[0] = 'ExpressJs';
console.log(lang);

// Check if it's an array
console.log(Array.isArray(lang));

const tech = ['cloud', 'web app', 'uiux', 'ai'];
// Adding to the end of the array
tech.push('project mgmt');
tech.push('product', 'GraphQL');

// Removing from the end of the array
tech.pop();

// Add from the beginning
tech.unshift('mobile dev');
// remove from the beginning
tech.shift();

console.log(tech);

const letters = ['a', 'b', 'c', 'e', 'g', 'h'];

// const spliceFormula = splice(spliceIndex, NumOfThingsYouWannaRemove, ...whatToInsert);
// spliceIndex: is the actual index of what you wanna remove in that array
// remove b and c
letters.splice(1, 2); // removes 2 items starting from index 1
letters.splice(-3, 2, `Y`, 'Z');
console.log(letters);

// Search through an array
// Check if letters-array has x in it
console.log(letters.includes('x'));

const points = [
  47, 12, 98, 3, 76, 55, 21, 89, 34, 61, 8, 73, 40, 95, 16, 67, 29, 84, 51, 10,
  92, 37, 64, 5, 79, 26, 58, 13, 87, 44, 71, 19, 100, 32, 63, 7, 90, 54, 25, 81,
  42, 96, 14, 68, 35, 59, 2, 77, 49, 22, 88, 11, 66, 39, 94, 18, 53, 30, 74, 6,
  97, 45, 82, 27, 60, 15, 91, 36, 69, 4, 80, 52, 23, 99, 41, 72, 17, 57, 31, 85,
  9, 62, 46, 93, 20, 75, 1, 83, 38, 70, 28, 56, 102, 43, 65, 104, 24, 78, 101,
  50, 86, 33, 105, 48, 103,
];
const greaterThanFive = points.find((n) => n > 5);

console.log(greaterThanFive);

// print out the index of the number that's greater than 51 in points-array
const greaterThanFiftyOne = points.findIndex((n) => n > 51);
console.log(greaterThanFiftyOne);

// some items in the array passing a certain condition
const greaterThanForty = points.some((n) => n > 40);
console.log(greaterThanForty);

// all items in the array passing a certain condition
const greaterThanTwo = points.every((n) => n > 2);
console.log(greaterThanTwo);

const numbers = [1, 2, 3, 4, 5, 6, 7];
console.log(numbers);

// map - transforms every element in an array and
// returns a new array of the same length
const multiplied = numbers.map((n) => n * 2);
console.log(multiplied);
