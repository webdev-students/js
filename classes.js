class person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greeting() {
    return `I'm ${this.name} and I'm ${this.age} years old`;
  }
  static isAdult() {
    return this.age >= 18;
  }
}

class role extends person {
  constructor(name, role) {
    super(name, 'Developer');
    this.role = role;
  }

  findRole() {
    return `${this.name}: ${this.role}`;
  }
}

const john = new person('John', 28);
const peter = new person('Peter', 17);
const mark = new role('Mark', 'Backend Developer');

console.log(john.name);
console.log(john.greeting());
// console.log(peter.isAdult());
console.log(mark.findRole());
