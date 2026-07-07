const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 28,
  isStudent: false,
  hobbies: ['swimming', 'reading'],
  address: {
    city: 'Port Harcourt',
    country: 'Nigeria',
  },
};

console.log(person);
console.log(person.firstName);
console.log(person.hobbies);
console.log(person.hobbies[0]);
console.log(person.address.city);
console.log(person.isStudent);
person.isStudent = true;
console.log(person.isStudent);
console.log(person.address.country);
person.email = 'email@gmail.com';
console.log(person.email);
delete person.age;

console.log(person);
// check for a particular data/info in an object
console.log('age' in person);
