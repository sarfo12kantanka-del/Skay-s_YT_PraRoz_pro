document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-links li a');
    const navbar = document.querySelector('.navbar');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const loginFormElement = document.getElementById('loginFormElement');
    const signupLink = document.getElementById('signupLink');
    const loginTitle = document.querySelector('.login_title');
    const toast = document.getElementById('toast');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (window.scrollY > lastScrollTop && window.scrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            showToast(`Searching for: ${query}`);
            searchInput.value = '';
        } else {
            searchInput.focus();
            searchInput.style.borderColor = '#ff4444';
            setTimeout(() => {
                searchInput.style.borderColor = '#ff7200';
            }, 1500);
        }
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    loginFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!email || !password) {
            showToast('Please fill in all fields');
            return;
        }

        if (!isValidEmail(email)) {
            showToast('Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters');
            return;
        }

        showToast('Login successful! Welcome to PraRoz');
        loginFormElement.reset();
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    signupLink.addEventListener('click', function(e) {
        e.preventDefault();
        showToast('Sign up feature coming soon!');
    });

    loginTitle.addEventListener('click', function() {
        this.style.transform = this.style.transform === 'scale(1.1)' ? 'scale(1)' : 'scale(1.1)';
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const inputs = this.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
            } else {
                input.style.borderColor = '';
            }
        });

        if (!isValid) {
            showToast('Please fill in all fields');
            return;
        }

        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput && !isValidEmail(emailInput.value.trim())) {
            showToast('Please enter a valid email address');
            return;
        }

        showToast('Message sent successfully! We will get back to you soon.');
        contactForm.reset();
    });

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        
        if (!emailInput.value.trim()) {
            showToast('Please enter your email address');
            return;
        }

        if (!isValidEmail(emailInput.value.trim())) {
            showToast('Please enter a valid email address');
            return;
        }

        showToast('Thank you for subscribing to our newsletter!');
        newsletterForm.reset();
    });

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    const developmentText = document.querySelector('.development');
    if (developmentText) {
        developmentText.addEventListener('mouseenter', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.1)';
        });
        developmentText.addEventListener('mouseleave', function() {
            this.style.animation = '';
            this.style.transform = 'scale(1)';
        });
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    const animateCounters = function() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const rect = stat.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target + '+';
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + '+';
                    }
                }, 30);
            }
        });
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});
