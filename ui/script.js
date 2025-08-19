// Get references to the main page containers
const loginPage = document.getElementById('login-page');
const registerPage = document.getElementById('register-page');
const dashboardContainer = document.getElementById('dashboard-container');

// Function to show the Login Page
function showLoginPage() {
    loginPage.style.display = 'flex';
    registerPage.style.display = 'none';
    dashboardContainer.style.display = 'none';
}

// Function to show the Registration Page
function showRegisterPage() {
    loginPage.style.display = 'none';
    registerPage.style.display = 'flex';
    dashboardContainer.style.display = 'none';
}

// Function to show the Dashboard
function showDashboard() {
    loginPage.style.display = 'none';
    registerPage.style.display = 'none';
    dashboardContainer.style.display = 'flex';
    // Show the 'home' section by default when dashboard loads
    showContentSection('home');
}

// Function to switch between content sections within the dashboard
function showContentSection(sectionId) {
    // Hide all content sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show the clicked section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    // Update the active state in the sidebar navigation
    const links = document.querySelectorAll('.sidebar .nav-link');
    links.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add 'active' class to the clicked link
    const activeLink = document.querySelector(`.nav-link[onclick="showContentSection('${sectionId}')"]`);
    if(activeLink) {
        activeLink.classList.add('active');
    }
}

// This event listener ensures that the login page is the first thing shown when the page loads.
document.addEventListener('DOMContentLoaded', showLoginPage);