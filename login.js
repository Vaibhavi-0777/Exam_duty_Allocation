document.getElementById('loginForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const email = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  if (!email || !password) {
    message.style.color = 'red';
    message.textContent = 'Please enter both email and password.';
    return;
  }

  message.style.color = 'black';
  message.textContent = 'Checking credentials...';

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (!result.success) {
      message.style.color = 'red';
      message.textContent = result.message || 'Invalid email or password!';
      return;
    }

    message.style.color = 'green';
    message.textContent = 'Login successful! Redirecting...';
    setTimeout(() => {
      const redirectUrl = new URL(result.redirect || 'index.html', window.location.href);
      if (result.role === 'invigilator') {
        redirectUrl.searchParams.set('email', email.toLowerCase());
      }
      window.location.href = redirectUrl.toString();
    }, 800);
  } catch (error) {
    message.style.color = 'red';
    message.textContent = 'Unable to login. Please try again later.';
    console.error('Login error:', error);
  }
});
