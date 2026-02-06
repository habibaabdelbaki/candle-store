// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const header1 = document.querySelector('.header1');
    const header1Sec2 = document.querySelector('.header1-sec2');
    
    // Create hamburger button
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger-menu';
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    hamburger.style.display = 'none';
    hamburger.style.background = 'none';
    hamburger.style.border = 'none';
    hamburger.style.color = 'rgba(229, 239, 235, 0.747)';
    hamburger.style.fontSize = '24px';
    hamburger.style.cursor = 'pointer';
    hamburger.style.marginRight = '10px';
    hamburger.style.padding = '0';
    
    // Insert hamburger before nav
    header1.insertBefore(hamburger, header1Sec2);
    
    // Show hamburger on mobile
    function updateHamburgerVisibility() {
        if (window.innerWidth <= 1023) {
            hamburger.style.display = 'block';
        } else {
            hamburger.style.display = 'none';
            header1Sec2.classList.remove('active');
        }
    }
    
    // Toggle menu
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        header1Sec2.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = header1Sec2.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            header1Sec2.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.header1')) {
            header1Sec2.classList.remove('active');
        }
    });
    
    // Update on resize
    window.addEventListener('resize', updateHamburgerVisibility);
    updateHamburgerVisibility();
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const element = document.querySelector(href);
                const headerHeight = document.querySelector('.header1')?.offsetHeight || 0;
                const scrollTop = element.offsetTop - headerHeight;
                window.scrollTo({
                    top: scrollTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Touch support for better mobile experience
(function() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchStartX - touchEndX > swipeThreshold) {
            // Swiped left - close menu
            const menu = document.querySelector('.header1-sec2');
            if (menu) menu.classList.remove('active');
        }
    }
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
})();
