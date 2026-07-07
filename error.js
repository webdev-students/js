try {
  // the code that might have an error
} catch (error) {
  // the error message if sth was passed in try
} finally {
  // the close of the circle (the end)
}

function calc(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both arguments must be numbers');
  }
  if (b === 0) {
    throw new RangeError('Cannot be divided to zero');
  }
  return a / b;
}

console.log(calc(10, 1));
