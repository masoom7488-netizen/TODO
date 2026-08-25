const API_BASE_URL = 'http://localhost:5000/api'; // Adjust to your Express port

const signupForm = document.getElementById('signup-form');
const alertBox = document.getElementById('alert-box');

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Reset alert state
    alertBox.className = 'hidden p-3 rounded-lg text-sm mb-4 text-center';
    alertBox.textContent = '';

    try {
        const response = await fetch(`${API_BASE_URL}/signup`, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed. Please try again.');
        }

        // Show Success Alert
        alertBox.className = 'p-3 rounded-lg text-sm mb-4 text-center bg-green-100 text-green-700';
        alertBox.textContent = 'Account created successfully! Redirecting...';

        // Auto-redirect to login after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1500);

    } catch (error) {
        // Show Error Alert
        alertBox.className = 'p-3 rounded-lg text-sm mb-4 text-center bg-red-100 text-red-700';
        alertBox.textContent = error.message;
    }
});