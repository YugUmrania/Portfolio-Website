document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    let lastScrollY = window.scrollY;
    let hideTimeout;

    // 1. Smart Navbar - Hide on scroll down, Show on scroll up (Samsung style)
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Clear any existing timeout
        clearTimeout(hideTimeout);

        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // Scrolling DOWN - hide navbar with transition
            navbar.style.transform = 'translateY(-100%)';
            navbar.style.opacity = '0';
        } else {
            // Scrolling UP - show navbar instantly
            navbar.style.transform = 'translateY(0)';
            navbar.style.opacity = '1';
        }

        lastScrollY = currentScrollY;

        // Add scrolled class for shadow effect when visible
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navAnchors.forEach(a => a.classList.remove('active'));
                const active = document.querySelector(
                    `.nav-links a[href="#${entry.target.id}"]`
                );
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: 0.4 });
    sections.forEach(s => sectionObserver.observe(s));

    // Also show navbar when page loads (initial state)
    navbar.style.transform = 'translateY(0)';
    navbar.style.opacity = '1';

    // 2. Mobile Menu Toggle
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active', isOpen);
            mobileMenu.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('is-active');
            mobileMenu.setAttribute('aria-expanded', 'false');
        });
    });

    // 3. Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);

    // Apply observer to elements with .fade-in class
    const fadeElements = document.querySelectorAll('.fade-in, .skill-card, .project-card, .cert-card, .edu-card-full, .info-item, .contact-form');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // 4. Smooth Scrolling for Safari/older browsers
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Contact Form Handling - Netlify Forms
    const contactForm = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const thankYouName = document.getElementById('thankYouName');
    const formError = document.getElementById('formError');
    const submitButton = document.getElementById('submitButton');

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            formError.hidden = true;
            submitButton.disabled = true;
            submitButton.textContent = 'Sending…';

            try {
                const formData = new FormData(contactForm);
                const response = await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                });
                if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);

                thankYouName.textContent = document.getElementById('name').value.trim();
                contactForm.style.display = 'none';
                thankYouMessage.style.display = 'block';
            } catch (error) {
                console.error('Contact form error:', error);
                formError.hidden = false;
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            }
        });
    }
});

// 6. Reset form to send another message
function resetForm() {
    document.getElementById('contactForm').reset();
    document.getElementById('contactForm').style.display = 'block';
    document.getElementById('thankYouMessage').style.display = 'none';
    document.getElementById('formError').hidden = true;
}
