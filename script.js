// ===============================================
// Smooth Scrolling
// ===============================================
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

// ===============================================
// Sticky Navigation
// ===============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===============================================
// Course Carousel
// ===============================================
const coursesCarousel = document.getElementById('coursesCarousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let scrollAmount = 0;
const scrollStep = 350;

prevBtn.addEventListener('click', () => {
    coursesCarousel.scrollBy({
        left: -scrollStep,
        behavior: 'smooth'
    });
});

nextBtn.addEventListener('click', () => {
    coursesCarousel.scrollBy({
        left: scrollStep,
        behavior: 'smooth'
    });
});

// Auto-scroll courses (optional)
let courseAutoScroll = setInterval(() => {
    if (coursesCarousel.scrollLeft >= (coursesCarousel.scrollWidth - coursesCarousel.clientWidth)) {
        coursesCarousel.scrollTo({
            left: 0,
            behavior: 'smooth'
        });
    } else {
        coursesCarousel.scrollBy({
            left: scrollStep,
            behavior: 'smooth'
        });
    }
}, 5000);

// Pause auto-scroll on hover
coursesCarousel.addEventListener('mouseenter', () => {
    clearInterval(courseAutoScroll);
});

coursesCarousel.addEventListener('mouseleave', () => {
    courseAutoScroll = setInterval(() => {
        if (coursesCarousel.scrollLeft >= (coursesCarousel.scrollWidth - coursesCarousel.clientWidth)) {
            coursesCarousel.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else {
            coursesCarousel.scrollBy({
                left: scrollStep,
                behavior: 'smooth'
            });
        }
    }, 5000);
});

// ===============================================
// Testimonials Slider
// ===============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials
let testimonialInterval = setInterval(nextTestimonial, 5000);

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
    });
});

// ===============================================
// Pricing Toggle
// ===============================================
const pricingToggle = document.getElementById('pricingToggle');
const monthlyLabel = document.getElementById('monthlyLabel');
const yearlyLabel = document.getElementById('yearlyLabel');
const priceAmounts = document.querySelectorAll('.amount');

pricingToggle.addEventListener('change', () => {
    const isYearly = pricingToggle.checked;

    if (isYearly) {
        monthlyLabel.classList.remove('active');
        yearlyLabel.classList.add('active');
    } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
    }

    priceAmounts.forEach(amount => {
        const monthlyPrice = amount.getAttribute('data-monthly');
        const yearlyPrice = amount.getAttribute('data-yearly');

        if (isYearly) {
            animateValue(amount, parseInt(monthlyPrice), parseInt(yearlyPrice), 300);
        } else {
            animateValue(amount, parseInt(yearlyPrice), parseInt(monthlyPrice), 300);
        }
    });
});

// Helper function to animate price changes
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// ===============================================
// Scroll Animations (AOS - Animate On Scroll)
// ===============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.querySelectorAll('[data-aos]').forEach(element => {
    observer.observe(element);
});

// ===============================================
// Feature Card Hover Effects
// ===============================================
const featureCards = document.querySelectorAll('.feature-card');

featureCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) rotate(1deg)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// ===============================================
// Course Card View Details Buttons
// ===============================================
const viewDetailsButtons = document.querySelectorAll('.btn-view-details');

viewDetailsButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        // Add your navigation logic here
        console.log('View course details clicked');
    });
});

// ===============================================
// CTA Buttons Analytics (Optional)
// ===============================================
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');

ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        console.log(`CTA Button clicked: ${buttonText}`);
        // Add analytics tracking here if needed
    });
});

// ===============================================
// Initialize Monthly Pricing Label as Active
// ===============================================
monthlyLabel.classList.add('active');

// ===============================================
// Page Load Animation
// ===============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
