let loginButton = document.querySelector('#logIn');
let signupButton = document.querySelector('#logOut');
let infoBox = document.querySelector('#info-section');
let loginForm = document.querySelector('.login');
let signupForm = document.querySelector('.signup');

let welcomeMsg = document.querySelector('#msg-label');

loginButton.addEventListener('click', () => {
  infoBox.style.display = 'none';
  loginForm.style.display = 'flex';
  signupForm.style.display = 'none';
});

signupButton.addEventListener('click', () => {
  infoBox.style.display = 'none';
  loginForm.style.display = 'none';
  signupForm.style.display = 'flex';
});

const loginTrigger = (username, password, msg) => {
  username = document.getElementById('username').value;
  password = document.getElementById('password').value;

  if (username === 'john' && password === 'abcd') {
    loginForm.style.display = 'none';
    signupForm.style.display = 'none';
    infoBox.style.display = 'block';

    welcomeMsg.textContent = `Welcome, ${username}`;
  } else if (username === 'john' && password !== 'abcd') {
    window.alert('Wrong password');
  } else if (username !== 'john' && password === 'abcd') {
    window.alert('Wrong username');
  } else if (username !== 'john' && password !== 'abcd') {
    window.alert('Both username and password are incorrect!');
  } else {
    window.alert('Error loggin in!');
  }
};

// Ignore the mistakes from the user whether the username
// in small/capital letters

// when the user successfully logs in, the welcome message
// should capitalize the first word of the username4
