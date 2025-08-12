document.addEventListener('DOMContentLoaded', (event) => {
    // Find the button by its ID
    const alertButton = document.getElementById('alertButton');

    // Add a click event listener to the button
    alertButton.addEventListener('click', () => {
        // Show an alert message when the button is clicked
        alert('Task 1 complete! This demonstrates basic JavaScript interactivity.');
    });
});