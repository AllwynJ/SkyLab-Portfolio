document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Simple scroll reveal
    const revealElements = document.querySelectorAll('.section, .portfolio-category, .cta-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 1s cubic-bezier(0.2, 0.8, 0.2, 1), transform 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
        observer.observe(el);
    });

    // Custom Cursor Logic
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    // Interactive elements to trigger cursor expansion
    const interactables = document.querySelectorAll('a, button, .short-card, .video-card, .graphic-card, .play-btn, .play-btn-small');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = window.innerWidth / 2;
    let outlineY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth animation for outline
    const animateCursor = () => {
        let distX = mouseX - outlineX;
        let distY = mouseY - outlineY;

        // Easing / Lerp
        outlineX = outlineX + (distX * 0.15);
        outlineY = outlineY + (distY * 0.15);

        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    };

    animateCursor();

    // Hover states for interactive elements
    interactables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(255, 51, 102, 0.1)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });

        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Scroll state for custom cursor
    let isScrolling;
    window.addEventListener('scroll', () => {
        // Change cursor shape during scroll
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutline.style.borderColor = 'rgba(255, 51, 102, 0.8)'; // Brighter pink on scroll
        cursorOutline.style.background = 'rgba(255, 51, 102, 0.05)';
        cursorDot.style.opacity = '0.5';

        // Clear timeout globally
        window.clearTimeout(isScrolling);

        // Set a timeout to run after scrolling ends
        isScrolling = setTimeout(function () {
            // Revert to normal state when scroll stops
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.borderColor = 'rgba(255, 51, 102, 0.4)'; // Reset glow alpha
            cursorOutline.style.background = 'transparent';
            cursorDot.style.opacity = '1';
        }, 150); // 150ms after scroll stops
    }, false);
});
