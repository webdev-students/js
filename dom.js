// queryselector
// const varName = document.querySelector('.className');
// const varName = document.querySelector('#idName');
// const varName = document.querySelector('tagName');

// queryselectorAll
// const varName = document.querySelectorAll('.class-name');

// get one element by ID
// const varName = document.getElementById('idname');

// change the text of an element
const title = document.querySelector('h2');
title.textContent = 'Vanilla JavaScript';
// title.innerHTML =
//   '<p>Vanilla JavaScript</p> <br> <h3>Fundamentals of JavaScript</h3>';

const bodyTag = document.querySelector('body');
bodyTag.style.background = 'black';

let loginBtn = document.querySelector('.login');
let msg = document.querySelector('#welcomeMsg');

loginBtn.addEventListener('click', () => {
  let name = document.querySelector('#user').value;
  let loginSection = document.querySelector('.login-section');
  let logoutBtn = document.querySelector('#logout');

  loginSection.classList.add('displayNone');
  msg.textContent = `Welcome, ${name}`;
  logoutBtn.style.display = 'block';
});
