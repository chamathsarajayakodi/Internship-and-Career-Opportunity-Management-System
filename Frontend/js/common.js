// Display the current year in the footer
document.addEventListener('DOMContentLoaded', () => {

    const yearElements = document.querySelectorAll('.current-year');

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

});