const user = {
  name: 'John',
  age: 28,
  greet() {
    console.log(`I'm ${this.name}, and I'm ${this.age} years young`);
  },
};

user.greet();

const timer = {
  seconds: 0,
  counter() {
    setInterval(() => {
      this.seconds++;
      console.log(this.seconds);
    }, 1000);
  },
};

// timer.counter();
