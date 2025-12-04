// ---------- HAMBURGER MENU TOGGLE ----------
function toggleNav() {
    const hamburger = document.querySelector('.hamburger');
    const navContainer = document.getElementById('navMenu');

    hamburger.classList.toggle('active');
    navContainer.classList.toggle('active');
}

// Close menu when clicking a link
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-container ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.hamburger').classList.remove('active');
            document.getElementById('navMenu').classList.remove('active');
        });
    });
});


// ---------- DARK MODE ----------
function toggleMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem('darkMode', document.body.classList.contains('dark'));
}

window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
    }
});


// ---------- OPEN GOOGLE FORM IN NEW TAB ----------
function openForm(url) {
    window.open(url, "_blank");   // <-- Opens Google Form in new tab
}
