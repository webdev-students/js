const num = 4.1;
const result = Math.round(num); // round to the nearest whole number
const roundDown = Math.floor(num); // round down
const roundUp = Math.ceil(num);

console.log(result);
console.log(Math.trunc(4.59)); // removed the decimal(s)
console.log(Math.trunc(-5.12)); // removed the decimal(s)

console.log(Math.pow(2, 3)); // to the power of...
console.log(Math.sqrt(16)); // Square root of
console.log(Math.cbrt(8)); // Cube root

console.log(Math.min(4, 1, 5, 9)); // Minimum value
console.log(Math.max(4, 1, 5, 9)); // Maximum value

const randomDec = Math.random(); // Random decimal from 0 - 1
console.log(randomDec);

// Generate a random number from 1 - 10
const randomInt = Math.floor(Math.random() * 10) + 1;
console.log(randomInt);

console.log(Math.abs(-4)); // absolute number (positive number)
console.log(Math.sign(-10)); // negative value - prints -1
console.log(Math.sign(10)); // positive value - prints 1
console.log(Math.sign(0));
console.log(Math.PI);
console.log(Math.E); // Euler's number

const amount = 1234.567;
console.log(amount.toFixed(2));
console.log(amount.toFixed(0));

const price = 123456789;
console.log(
  price.toLocaleString('en-NG', {
    style: 'currency',
    currency: 'NGN',
  }),
);
console.log(
  price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  }),
);

// removing letters from numbers
console.log(parseInt('32xyz'));
console.log(parseFloat('32.4xyz'));
console.log('   letters   ');
// remove white space
const whiteSpaceStr = '   hello   ';

console.log(whiteSpaceStr.trim());

const num2 = 'number';

console.log(Number.isInteger(num2));
console.log(isNaN(num2));
