// ============================
// Modern Tennis Club JavaScript
// SV Hohenfurch Interactive Effects
// ============================

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// ============================
// Main Initialization
// ============================
function initializeWebsite() {
    // Initialize all components
    initLoadingScreen();
    initNavigation();
    initHeroAnimations();
    initScrollEffects();
    initCounterAnimations();
    initFormValidation();
    initInteractiveElements();
    initMobileMenu();
    initSmoothScrolling();
    
    console.log('🎾 SV Hohenfurch Website loaded successfully!');
}

// ============================
// Loading Screen
// ============================
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    if (loadingScreen) {
        // Hide loading screen after page load
        window.addEventListener('load', function() {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1000); // Show loading for at least 1 second for effect
        });
    }
}

// ============================
// Navigation
// ============================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar) return;
    
    // Navbar scroll effect
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', throttle(handleScroll, 10));
    
    // Active link highlighting
    function updateActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');
            
            if (linkHref === currentPage || 
                (currentPage === '' && linkHref === 'index.html') ||
                (currentPage === 'index.html' && linkHref === '../index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    updateActiveLink();
    
    // Add hover effects to nav links
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ============================
// Mobile Menu
// ============================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ============================
// Hero Animations
// ============================
function initHeroAnimations() {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;
    
    // Parallax effect for floating balls
    const floatingBalls = document.querySelectorAll('.ball');
    
    function handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        floatingBalls.forEach((ball, index) => {
            const speed = parallaxSpeed * (index + 1);
            ball.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }
    
    window.addEventListener('scroll', throttle(handleParallax, 16));
    
    // Tennis ball logo rotation effect
    const logoIcon = document.querySelector('.nav-logo i');
    if (logoIcon) {
        let rotation = 0;
        
        function rotateLogo() {
            rotation += 1;
            logoIcon.style.transform = `rotate(${rotation}deg)`;
            requestAnimationFrame(rotateLogo);
        }
        
        rotateLogo();
    }
}

// ============================
// Scroll Effects
// ============================
function initScrollEffects() {
    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animations for grid items
                if (entry.target.parentElement.classList.contains('features-grid') ||
                    entry.target.parentElement.classList.contains('offers-grid') ||
                    entry.target.parentElement.classList.contains('board-grid')) {
                    
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animatedElements = document.querySelectorAll(`
        .feature-card,
        .offer-card,
        .trainer-card,
        .board-member,
        .event-card,
        .about-text,
        .about-image,
        .cta-content,
        .benefit-item,
        .philosophy-item
    `);
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
}

// ============================
// Counter Animations
// ============================
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50; // Animation duration control
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    }
    
    // Observer for counters
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ============================
// Form Validation
// ============================
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                handleFormSubmission(this);
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('invalid')) {
                    validateField(this);
                }
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Validate email fields
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !isValidEmail(field.value)) {
            showFieldError(field, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
            isValid = false;
        }
    });
    
    // Check required checkboxes
    const requiredCheckboxes = form.querySelectorAll('input[type="checkbox"][required]');
    requiredCheckboxes.forEach(checkbox => {
        if (!checkbox.checked) {
            showFieldError(checkbox, 'Dieses Feld ist erforderlich.');
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    
    // Remove previous error styling
    field.classList.remove('invalid');
    removeFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Dieses Feld ist erforderlich.');
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('invalid');
    
    // Create error message element
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = '#e74c3c';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '5px';
        field.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    
    // Add invalid styling
    field.style.borderColor = '#e74c3c';
}

function removeFieldError(field) {
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    field.style.borderColor = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleFormSubmission(form) {
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Wird gesendet...';
    submitButton.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        showSuccessMessage('Vielen Dank! Ihr Antrag wurde erfolgreich übermittelt. Wir melden uns bald bei Ihnen.');
        
        // Reset form
        form.reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 2000);
}

function showSuccessMessage(message) {
    // Create and show success modal
    const modal = document.createElement('div');
    modal.className = 'success-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 12px;
        text-align: center;
        max-width: 500px;
        margin: 20px;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    modalContent.innerHTML = `
        <div style="color: #2D5A27; font-size: 3rem; margin-bottom: 20px;">
            <i class="fas fa-check-circle"></i>
        </div>
        <h3 style="color: #2D5A27; margin-bottom: 15px;">Erfolgreich gesendet!</h3>
        <p style="color: #666; margin-bottom: 30px;">${message}</p>
        <button onclick="this.closest('.success-modal').remove()" 
                style="background: linear-gradient(135deg, #2D5A27 0%, #4A8B3D 100%); 
                       color: white; border: none; padding: 12px 24px; 
                       border-radius: 8px; cursor: pointer; font-weight: 600;">
            Schließen
        </button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        modal.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
    }, 5000);
}

// ============================
// Interactive Elements
// ============================
function initInteractiveElements() {
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Card hover effects
    const cards = document.querySelectorAll('.feature-card, .offer-card, .trainer-card, .board-member');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Calendar navigation (placeholder)
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const currentMonthSpan = document.getElementById('currentMonth');
    
    if (prevMonthBtn && nextMonthBtn && currentMonthSpan) {
        const months = [
            'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
            'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
        ];
        
        let currentMonth = 9; // October (0-indexed)
        let currentYear = 2024;
        
        function updateMonthDisplay() {
            currentMonthSpan.textContent = `${months[currentMonth]} ${currentYear}`;
        }
        
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            updateMonthDisplay();
            addButtonClickEffect(this);
        });
        
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            updateMonthDisplay();
            addButtonClickEffect(this);
        });
    }
    
    // Membership option selection
    const membershipOptions = document.querySelectorAll('input[name="membershipType"]');
    membershipOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Remove active class from all options
            document.querySelectorAll('.membership-option label').forEach(label => {
                label.style.transform = 'scale(1)';
            });
            
            // Add active effect to selected option
            if (this.checked) {
                this.closest('label').style.transform = 'scale(1.02)';
            }
        });
    });
}

function addButtonClickEffect(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// ============================
// Smooth Scrolling
// ============================
function initSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll to top button (if exists)
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #2D5A27 0%, #4A8B3D 100%);
        color: white;
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 20px rgba(45, 90, 39, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    function toggleScrollToTop() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    }
    
    window.addEventListener('scroll', throttle(toggleScrollToTop, 100));
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect for scroll to top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
}

// ============================
// Utility Functions
// ============================
function throttle(func, delay) {
    let timeoutId;
    let lastExecTime = 0;
    
    return function(...args) {
        const currentTime = Date.now();
        
        if (currentTime - lastExecTime > delay) {
            func.apply(this, args);
            lastExecTime = currentTime;
        } else {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
                lastExecTime = Date.now();
            }, delay - (currentTime - lastExecTime));
        }
    };
}

function debounce(func, delay) {
    let timeoutId;
    
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// ============================
// Performance Optimization
// ============================
function optimizePerformance() {
    // Lazy load images (if any are added later)
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Preload critical resources
    const criticalLinks = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];
    
    criticalLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = href;
        link.as = 'style';
        document.head.appendChild(link);
    });
}

// Initialize performance optimizations
optimizePerformance();

// ============================
// Easter Eggs & Fun Features
// ============================
function initEasterEggs() {
    // Konami code easter egg
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateTennisRain();
            konamiCode = [];
        }
    });
    
    // Double click logo for surprise
    const logo = document.querySelector('.nav-logo');
    if (logo) {
        let clickCount = 0;
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            clickCount++;
            
            if (clickCount === 5) {
                activateTennisRain();
                clickCount = 0;
            }
            
            setTimeout(() => {
                clickCount = 0;
            }, 2000);
        });
    }
}

function activateTennisRain() {
    // Create tennis ball rain effect
    const ballCount = 50;
    const balls = [];
    
    for (let i = 0; i < ballCount; i++) {
        const ball = document.createElement('div');
        ball.style.cssText = `
            position: fixed;
            width: 30px;
            height: 30px;
            background: white;
            border-radius: 50%;
            top: -30px;
            left: ${Math.random() * 100}vw;
            z-index: 10000;
            pointer-events: none;
            animation: tennisRain 3s linear forwards;
        `;
        
        // Add tennis ball pattern
        ball.innerHTML = `
            <div style="position: absolute; top: 50%; left: 0; right: 0; height: 2px; 
                        background: #2D5A27; transform: translateY(-50%);"></div>
            <div style="position: absolute; top: 25%; bottom: 25%; left: 50%; width: 2px; 
                        background: #2D5A27; transform: translateX(-50%) rotate(45deg);"></div>
        `;
        
        document.body.appendChild(ball);
        balls.push(ball);
        
        // Remove ball after animation
        setTimeout(() => {
            if (ball.parentNode) {
                ball.parentNode.removeChild(ball);
            }
        }, 3000);
    }
    
    // Add CSS animation if not exists
    if (!document.querySelector('#tennisRainStyle')) {
        const style = document.createElement('style');
        style.id = 'tennisRainStyle';
        style.textContent = `
            @keyframes tennisRain {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Show celebration message
    showSuccessMessage('🎾 TENNIS POWER AKTIVIERT! 🎾<br>Willkommen im SV Hohenfurch!');
}

// Initialize easter eggs
initEasterEggs();

// ============================
// Console Welcome Message
// ============================
function showConsoleWelcome() {
    const styles = [
        'color: #2D5A27',
        'background: #FFB800',
        'font-size: 16px',
        'font-weight: bold',
        'padding: 10px 20px',
        'border-radius: 10px'
    ].join(';');
    
    console.log('%c🎾 SV Hohenfurch Tennis Club 🎾', styles);
    console.log('Willkommen auf unserer modernen Tennis-Website!');
    console.log('Entwickelt mit ❤️ für den SV Hohenfurch');
    console.log('Versuchen Sie den Konami-Code für eine Überraschung! ↑↑↓↓←→←→BA');
}

showConsoleWelcome();
