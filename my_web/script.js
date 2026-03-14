// Intersection Observer for scroll animations
document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar style change on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Reveal on Scroll Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it has become visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const fadeElements = document.querySelectorAll('.fade-in, .fade-up');
    fadeElements.forEach(el => observer.observe(el));
    
    // 3. Trigger initial animations for Hero section immediately
    setTimeout(() => {
        const initialElements = document.querySelectorAll('#home .fade-in');
        initialElements.forEach(el => el.classList.add('visible'));
    }, 100);
});
