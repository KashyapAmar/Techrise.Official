// ---- Mobile menu open/close ----
function showMenu(){
    var navLinks = document.getElementById("navLinks");
    if(navLinks) navLinks.style.right = "0";
}
function hideMenu(){
    var navLinks = document.getElementById("navLinks");
    if(navLinks) navLinks.style.right = "-230px";
}

document.addEventListener('DOMContentLoaded', function () {

    // ---- Dropdown (EVENT menu) hover for desktop, click for touch ----
    var dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(function (dropdown) {
        dropdown.addEventListener('mouseenter', function () {
            this.querySelector('.dropdown-content').style.display = 'block';
        });
        dropdown.addEventListener('mouseleave', function () {
            this.querySelector('.dropdown-content').style.display = 'none';
        });
        var trigger = dropdown.querySelector('a');
        if (trigger) {
            trigger.addEventListener('click', function (e) {
                if (window.innerWidth <= 700) {
                    e.preventDefault();
                    var content = dropdown.querySelector('.dropdown-content');
                    content.style.display = content.style.display === 'block' ? 'none' : 'block';
                }
            });
        }
    });

    // ---- Highlight the current page in the nav ----
    var here = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        var linkPage = link.getAttribute('href');
        if (linkPage === here) {
            link.style.color = '#f44336';
        }
    });

    // ---- Close mobile menu after picking a link ----
    document.querySelectorAll('.nav-links ul li a').forEach(function (link) {
        link.addEventListener('click', hideMenu);
    });

    // ---- Back-to-top button ----
    var backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- Contact form: friendly client-side confirmation (no backend wired up) ----
    document.querySelectorAll('.contactForm11 form, .contact-col form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert("Thanks for reaching out! This demo form isn't connected to a server yet — please email info@techrise.club directly for now.");
            form.reset();
        });
    });
    document.querySelectorAll('.glow-on-hover').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var form = btn.closest('form');
            if (form) form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit'));
        });
    });
});
