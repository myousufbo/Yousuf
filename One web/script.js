document.addEventListener('DOMContentLoaded', () => {
    // 1. Set Current Year in Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Toggle functionality
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            
            // Toggle icon from bars to times (cross)
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                mobileToggle.setAttribute('aria-expanded', 'true');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target) && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileToggle.querySelector('i').classList.remove('fa-times');
                mobileToggle.querySelector('i').classList.add('fa-bars');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 3. Smooth scrolling for nav links and close menu on click
    const headerOffset = document.querySelector('header').offsetHeight;
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Determine Element Position relative to scroll
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }

            // Close mobile menu if active
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileToggle) {
                    mobileToggle.querySelector('i').classList.remove('fa-times');
                    mobileToggle.querySelector('i').classList.add('fa-bars');
                    mobileToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // 4. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before element is in view
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to prevent repeated animations
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Navbar appearance on scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            header.style.background = 'rgba(253, 251, 247, 0.98)'; // Less transparent
            header.querySelector('.navbar').style.height = '75px'; // Shrink navbar
        } else {
            header.style.boxShadow = '0 1px 1px rgba(0,0,0,0.02)';
            header.style.background = 'rgba(253, 251, 247, 0.85)';
            header.querySelector('.navbar').style.height = '90px'; // Original height
        }
    });

    // 6. Handle Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const btnSpan = submitBtn.querySelector('span');
            const btnIcon = submitBtn.querySelector('i');
            
            const originalText = btnSpan.textContent;
            
            // Interaction State
            btnSpan.textContent = 'Sending...';
            btnIcon.className = 'fas fa-spinner fa-spin';
            submitBtn.style.opacity = '0.8';
            submitBtn.style.cursor = 'not-allowed';
            submitBtn.disabled = true;

            // Simulate Network Request / API Call
            setTimeout(() => {
                // Success State
                btnSpan.textContent = 'Message Sent!';
                btnIcon.className = 'fas fa-check-circle';
                submitBtn.style.backgroundColor = '#004d40';
                submitBtn.style.color = '#fff';
                submitBtn.style.borderColor = '#004d40';
                submitBtn.style.boxShadow = '0 0 0 4px rgba(0, 77, 64, 0.2)';
                
                contactForm.reset(); // Clear form
                
                // Reset Button after Success
                setTimeout(() => {
                    btnSpan.textContent = originalText;
                    btnIcon.className = 'fas fa-paper-plane';
                    
                    // Clear inline styles to revert to CSS
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.style.borderColor = '';
                    submitBtn.style.boxShadow = '';
                    submitBtn.style.opacity = '1';
                    submitBtn.style.cursor = 'pointer';
                    submitBtn.disabled = false;
                }, 4000);
            }, 1800);
        });
    }
});
