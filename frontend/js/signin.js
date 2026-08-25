const API_BASE_URL = 'http://localhost:5000/api'; // Adjust to your Express port

const signinForm = document.getElementById('signin-form');
const alertBox = document.getElementById('alert-box');

signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Reset alert state
    alertBox.className = 'hidden p-3 rounded-lg text-sm mb-4 text-center';
    alertBox.textContent = '';

    try {
        const response = await fetch(`${API_BASE_URL}/signin`, { // Double-check if your route is /login or /signin
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Invalid username or password.');
        }

        // Save token to localStorage (adjust 'data.token' based on your backend JSON response key)
        if (data.token) {
            localStorage.setItem('token', data.token);
        } else {
            throw new Error('Authentication token missing from server response.');
        }

        // Show Success Alert
        alertBox.className = 'p-3 rounded-lg text-sm mb-4 text-center bg-green-100 text-green-700';
        alertBox.textContent = 'Login successful! Redirecting...';

        // Redirect to main dashboard
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);

    } catch (error) {
        // Show Error Alert
        alertBox.className = 'p-3 rounded-lg text-sm mb-4 text-center bg-red-100 text-red-700';
        alertBox.textContent = error.message;
    }
});