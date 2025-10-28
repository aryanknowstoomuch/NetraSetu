// Login page functionality
const loginForm = document.getElementById('loginForm');
const submitButton = loginForm.querySelector('.btn-signin');

// Handle form submission
loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Get form values
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Basic validation
    if (!username || !password) {
        showError('Please enter both username and password');
        return;
    }
    
    // Show loading state
    submitButton.textContent = 'Signing in...';
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Simulate authentication delay (since no real auth)
    setTimeout(() => {
        // Store user info in sessionStorage (optional)
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('username', username);
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    }, 800);
});

// Function to show error messages
function showError(message) {
    // Check if error message element exists, if not create it
    let errorDiv = document.querySelector('.error-message');
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        loginForm.insertBefore(errorDiv, loginForm.firstChild);
    }
    
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
    
    // Hide error after 3 seconds
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 3000);
}

// Allow Enter key to submit form
document.getElementById('username').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('password').focus();
    }
});

document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        loginForm.requestSubmit();
    }
});

