console.log('Process 1');

const timeoutId = setTimeout(() => {
  console.log('Process 2');
}, 5000);

console.log('Process 3');

clearTimeout(timeoutId);

let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log(`Counter: ${count}`);
  if (count >= 5) {
    clearInterval(intervalId);
    console.log('Processing Done!');
  }
}, 1000);

async function loadUser(id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
    );

    // await pauses here until the HTTP response arrives
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const user = await response.json(); // await again — for JSON parsing
    return user;
  } catch (error) {
    console.error('Failed to load user:', error.message);
    throw error; // re-throw so callers know it failed
  }
}

// Calling an async function
async function main() {
  const user = await loadUser(2);
  console.log(user.name);
}
main();
