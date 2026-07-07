document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault(); // stop the form from reloading the page

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const response = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();
    console.log('Server says:', data);

    if (response.status !== 200) {
        alert(data.message); // "Invalid username or password"
        return;
    }

    if (data.role === 'Admin') {
        window.location.href = 'admin_dashboard.html';
    } else {
        window.location.href = 'user_dashboard.html';
    }
});