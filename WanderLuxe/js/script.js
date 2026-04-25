// ============================================
// WanderLuxe - Premium Travel Agency Website
// Vanilla JavaScript - All Functionality
// ============================================

// DOM Elements
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('theme-toggle');
const loader = document.getElementById('loader');
const navLinks = document.querySelectorAll('.nav-link');
const scrollIndicator = document.querySelector('.scroll-indicator');

// ===== LOADER ANIMATION =====
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.style.display = 'none';
    }, 2000);
});

// ===== HAMBURGER MENU =====
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            
            const pageSection = section.getAttribute('id');
            if (pageSection === 'destinations') {
                document.querySelector('a[href="destinations.html"]').classList.add('active');
            }
        }
    });
}

// ===== DARK MODE TOGGLE =====
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcon();
}

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});

function updateThemeIcon() {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `revealIn 0.8s ease forwards`;
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(element => revealOnScroll.observe(element));

// ===== NUMBER COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-number');
const countSpeed = 200;

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-count'));
            let current = 0;

            const increment = () => {
                const increment = target / countSpeed;
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    setTimeout(increment, 1);
                } else {
                    counter.textContent = target;
                }
            };

            increment();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.1 });

counters.forEach(counter => counterObserver.observe(counter));

// ===== DESTINATION FILTERING =====
const filterBtns = document.querySelectorAll('.filter-btn');
const destCards = document.querySelectorAll('.dest-card');
const searchInput = document.getElementById('search-destinations');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            destCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-region') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.animation = 'revealIn 0.8s ease forwards';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Search functionality
if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        const searchValue = e.target.value.toLowerCase();
        
        destCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.dest-description').textContent.toLowerCase();
            
            if (title.includes(searchValue) || description.includes(searchValue)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ===== FORM VALIDATION =====
const bookingForm = document.getElementById('booking-form');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(bookingForm);
        const name = formData.get('name') || bookingForm.querySelectorAll('input')[0].value;
        const email = formData.get('email') || bookingForm.querySelectorAll('input')[1].value;
        
        if (name.trim() === '' || email.trim() === '') {
            alert('Please fill in all required fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        showSuccessMessage('Booking request submitted successfully! We\'ll contact you soon.');
        bookingForm.reset();
        document.getElementById('bookModal').style.display = 'none';
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[name="name"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        const message = contactForm.querySelector('textarea[name="message"]').value;
        
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            alert('Please fill in all required fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        showSuccessMessage('Message sent successfully! We\'ll get back to you within 24 hours.');
        contactForm.reset();
    });
}

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        showSuccessMessage('Successfully subscribed to our newsletter!');
        newsletterForm.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage(message) {
    const alertBox = document.createElement('div');
    alertBox.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4af37;
        color: #1a3a52;
        padding: 20px 30px;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideUp 0.3s ease;
        font-weight: 600;
    `;
    alertBox.textContent = message;
    document.body.appendChild(alertBox);
    
    setTimeout(() => {
        alertBox.remove();
    }, 3000);
}

// ===== MODAL FUNCTIONALITY =====
const bookModal = document.getElementById('bookModal');
const modals = document.querySelectorAll('.modal');

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// ===== FAQ ACCORDION =====
const faqHeaders = document.querySelectorAll('.faq-header');

faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const faqItem = header.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQs
        faqHeaders.forEach(h => {
            if (h !== header) {
                h.parentElement.classList.remove('active');
            }
        });
        
        // Toggle current FAQ
        faqItem.classList.toggle('active');
    });
});

// Reassign toggleFaq function for onclick handlers
function toggleFaq(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// ===== SMOOTH SCROLL FOR INTERNAL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SCROLL INDICATOR ANIMATION =====
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > window.innerHeight) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
}

// ===== IMAGE LAZY LOADING =====
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.animation = 'fadeIn 0.5s ease';
            observer.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ===== PARALLAX EFFECT FOR HERO SECTIONS =====
const heroSection = document.querySelector('.hero');
if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (heroSection.contains(document.elementFromPoint(100, 100)) || scrollY < window.innerHeight) {
            heroSection.style.backgroundPosition = `center ${scrollY * 0.5}px`;
        }
    });
}

// ===== MOBILE MENU CLOSE ON ESC =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        modals.forEach(modal => modal.style.display = 'none');
    }
});

// ===== PAGE READY ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes
    const animatedElements = document.querySelectorAll('.hero-content');
    animatedElements.forEach(el => {
        el.style.animation = 'slideUpReveal 1s ease-out';
    });
});

// ===== SCROLL TO TOP BUTTON (Optional) =====
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #d4af37;
    color: #1a3a52;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    z-index: 998;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
    font-size: 20px;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.style.alignItems = 'center';
        scrollToTopBtn.style.justifyContent = 'center';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});

// ===== TOUCH/SWIPE DETECTION FOR MOBILE =====
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left
        navMenu.classList.remove('active');
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScroll);

// ===== NETWORK STATUS CHECK =====
window.addEventListener('online', () => {
    console.log('You are back online!');
});

window.addEventListener('offline', () => {
    console.log('You are offline!');
    alert('No internet connection. Some features may not work.');
});

// ===== CONSOLE EASTER EGG =====
console.log('%cWelcome to WanderLuxe! 🌍', 'font-size: 20px; color: #d4af37; font-weight: bold;');
console.log('%cYour gateway to luxury travel experiences', 'font-size: 14px; color: #00a8e8;');
