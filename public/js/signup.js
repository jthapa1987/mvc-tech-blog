const signupForm = async (event) => {
  event.preventDefault();

  const username = document.querySelector('#username-signup').value.trim();
  const password = document.querySelector('#password-signup').value.trim();

  if (username && password) {
    if (password.length < 6) {
      alert('Password must be at least 6 characters.');
      return;
    }

    const response = await fetch('/api/signup', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (response.ok) {
      document.location.replace('/');
    } else {
      alert('Failed to sign up. Username may already exist.');
    }
  }
};

document.querySelector('.signup-form').addEventListener('submit', signupForm);