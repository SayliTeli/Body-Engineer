document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close mobile menu when clicking on links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = mobileMenuBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // Gallery lightbox functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.getElementById('lightboxClose');

    if (galleryItems.length > 0 && lightbox && lightboxImage && lightboxClose) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img) {
                    lightboxImage.src = img.src;
                    lightboxImage.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Close lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        lightboxClose.addEventListener('click', closeLightbox);
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close lightbox with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // Smooth scrolling for navigation links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header background on scroll
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(0, 0, 0, 0.98)';
            } else {
                header.style.background = 'rgba(0, 0, 0, 0.95)';
            }
        });
    }

    // Animate elements on scroll (Intersection Observer)
    const animateOnScroll = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Elements to animate
        const animateElements = document.querySelectorAll('.facility-card, .trainer-card, .gallery-item, .login-container');
        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    };

    // Initialize animations
    animateOnScroll();

    // Counter animation for hero stats
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = counter.textContent;
            let current = 0;
            const increment = target.includes('+') ? parseInt(target) / 50 : 1;
            const timer = setInterval(() => {
                current += increment;
                if (target.includes('+')) {
                    counter.textContent = Math.floor(current) + '+';
                    if (current >= parseInt(target)) {
                        counter.textContent = target;
                        clearInterval(timer);
                    }
                } else if (target.includes('/')) {
                    counter.textContent = target; // For 24/7
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + '+';
                    if (current >= parseInt(target)) {
                        counter.textContent = target;
                        clearInterval(timer);
                    }
                }
            }, 50);
        });
    };

    // Trigger counter animation when hero section is visible
    const heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    });

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }

    // Form handling for buttons (placeholder functionality)
    const ctaButtons = document.querySelectorAll('.btn-hero, .btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (button.type !== 'submit') {
                e.preventDefault();
                alert('Thank you for your interest! In a real application, this would open a registration form or redirect to a signup page.');
            }
        });
    });

    // Form toggle functionality
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignupLink = document.getElementById('showSignup');
    const showLoginLink = document.getElementById('showLogin');

    if (showSignupLink && showLoginLink) {
        showSignupLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
        });

        showLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            signupForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }

    // Login form handling
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('login-email');
            const passwordInput = document.getElementById('login-password');
            let isValid = true;

            // Reset error states
            emailInput.parentElement.classList.remove('error');
            passwordInput.parentElement.classList.remove('error');

            // Validate email
            if (!emailInput.value || !emailInput.value.includes('@')) {
                emailInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate password
            if (!passwordInput.value) {
                passwordInput.parentElement.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                alert('Login successful! In a real application, this would authenticate the user and redirect to a dashboard.');
                loginForm.reset();
            }
        });
    }

    // Signup form handling
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nameInput = document.getElementById('signup-name');
            const emailInput = document.getElementById('signup-email');
            const passwordInput = document.getElementById('signup-password');
            const confirmPasswordInput = document.getElementById('signup-confirm-password');
            let isValid = true;

            // Reset error states
            nameInput.parentElement.classList.remove('error');
            emailInput.parentElement.classList.remove('error');
            passwordInput.parentElement.classList.remove('error');
            confirmPasswordInput.parentElement.classList.remove('error');

            // Validate name
            if (!nameInput.value.trim()) {
                nameInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate email
            if (!emailInput.value || !emailInput.value.includes('@')) {
                emailInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate password
            if (!passwordInput.value || passwordInput.value.length < 6) {
                passwordInput.parentElement.classList.add('error');
                isValid = false;
            }

            // Validate confirm password
            if (passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordInput.parentElement.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                alert('Account created successfully! In a real application, this would register the user and redirect to a login page or dashboard.');
                signupForm.reset();
                signupForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
            }
        });
    }

    // Add loading animation
    const addLoadingAnimation = () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    };

    addLoadingAnimation();

    // Parallax effect for hero background
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroBackground.style.transform = `translateY(${rate}px)`;
        });
    }

    // Add hover effects to cards
    const cards = document.querySelectorAll('.facility-card, .trainer-card, .login-container');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});