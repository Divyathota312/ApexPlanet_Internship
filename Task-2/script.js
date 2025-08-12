document.addEventListener('DOMContentLoaded', () => {

    // --- To-Do List Functionality ---
    const taskInput = document.getElementById('todo-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            taskList.removeChild(listItem);
        });

        listItem.appendChild(deleteBtn);
        taskList.appendChild(listItem);

        taskInput.value = '';
    }

    // --- Sign Up Form Validation ---
    const form = document.getElementById('contact-form');
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const successMessage = document.getElementById('form-success-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = validateForm();

        if (isValid) {
            successMessage.classList.add('show');
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 4000);
            
            form.reset();
            clearErrors();
        }
    });

    function validateForm() {
        let success = true;
        clearErrors();

        // Validate Full Name
        if (fullNameInput.value.trim() === '') {
            showError(fullNameInput, 'Full Name is required.');
            success = false;
        }

        // Validate Email
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email Address is required.');
            success = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email address.');
            success = false;
        }
        
        // Validate Password
        if (passwordInput.value.trim() === '') {
            showError(passwordInput, 'Password is required.');
            success = false;
        } else if (passwordInput.value.length < 8) {
            showError(passwordInput, 'Password must be at least 8 characters long.');
            success = false;
        }

        // Validate Confirm Password
        if (confirmPasswordInput.value.trim() === '') {
            showError(confirmPasswordInput, 'Please confirm your password.');
            success = false;
        } else if (passwordInput.value !== confirmPasswordInput.value) {
            showError(confirmPasswordInput, 'Passwords do not match.');
            success = false;
        }

        return success;
    }

    function showError(inputElement, message) {
        inputElement.classList.add('error');
        const errorContainer = inputElement.nextElementSibling;
        errorContainer.textContent = message;
    }

    function clearErrors() {
        const errorInputs = form.querySelectorAll('.error');
        errorInputs.forEach(input => input.classList.remove('error'));

        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.textContent = '');
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});