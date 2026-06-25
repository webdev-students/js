const signIn = (loginForm, infoBox) => {
  loginForm = document.querySelector('.login');
  infoBox = document.querySelector('#info-section');

  loginForm.style.display = 'flex';
  infoBox.style.display = 'none';
};
