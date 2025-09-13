// ===================================
// Part 1 & 2: Interactive Elements
// ===================================

// Feature 1: Light/Dark Mode Toggle
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});


// Feature 2: Collapsible FAQ Section
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    // Add a click event listener to each question
    question.addEventListener('click', () => {
        // Find the next sibling element (the answer)
        const answer = question.nextElementSibling;
        
        // Toggle the 'show' class to display/hide the answer
        answer.classList.toggle('show');
    });
});


// ===================================
// Part 3: Form Validation
// ===================================

const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const successMessage = document.getElementById('form-success');

form.addEventListener('submit', function(event) {
    // Prevent the form from submitting normally
    event.preventDefault();

    // Reset error and success messages
    clearMessages();
    
    // Perform validation checks
    let isValid = true;

    // Validate Name field
    if (nameInput.value.trim() === '') {
        displayError('name-error', 'Name is required.');
        isValid = false;
    }

    // Validate Email field using a simple regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        displayError('email-error', 'Please enter a valid email address.');
        isValid = false;
    }

    // Validate Password field (at least 6 characters)
    if (passwordInput.value.length < 6) {
        displayError('password-error', 'Password must be at least 6 characters.');
        isValid = false;
    }

    // If all fields are valid, show success message
    if (isValid) {
        successMessage.textContent = 'Form submitted successfully!';
        form.reset(); // Clear the form
    }
});


// Helper function to display error messages
function displayError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
}

// Helper function to clear all messages
function clearMessages() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(el => el.textContent = '');
    successMessage.textContent = '';
}