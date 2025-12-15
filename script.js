

// Function for smooth scrolling

function scrollToAboutme() {
    document.getElementById('About me').scrollIntoView({behavior: 'smooth'});

// Function to handle scroll effect
window.onscroll = function() {
    toggleNavbar();
};

function toggleNavbar() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Function to toggle a popup


// Function for active links highlight
const navLinks = document.querySelectorAll('.navbar nav ul li a');



navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(link => link.classList.remove('active'));
        this.classList.add('active');
    });
});
}
