// MASIX Common JS - Navigation, Modals, Smooth Scroll, Animations

// Smooth scrolling for nav links
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initWhatsApp();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScroll);
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        document.querySelector('.header')?.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Active nav link on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function smoothScroll(e) {
    e.preventDefault();
    // Resolve URL & hash portion to support links like index.html#services
    try {
        const url = new URL(this.href, window.location.href);
        const hash = url.hash; // includes leading '#'

        if (hash) {
            // If the link points to the current page, smooth scroll to the section
            if (url.pathname === window.location.pathname || url.pathname === '') {
                const target = document.querySelector(hash);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    return;
                }
            }
            // Otherwise navigate (different page)
            window.location.href = this.href;
            return;
        }

        // If href is a simple fragment (e.g. '#services') this.getAttribute works too
        if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                return;
            }
        }

        // Fallback: navigate to the href
        window.location.href = this.href;
    } catch (err) {
        // If URL parsing fails, fallback to default navigation
        window.location.href = this.href;
    }
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const el = entry.target;
            if (entry.isIntersecting) {
                // add visible class
                el.classList.add('in-view');
                // run counters if present
                el.querySelectorAll && el.querySelectorAll('.stat-number').forEach(runCountUp);
            } else {
                // remove so animation can replay when re-entering
                el.classList.remove('in-view');
                // reset numbers to 0 for replay
                el.querySelectorAll && el.querySelectorAll('.stat-number').forEach(resetNumber);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .stat-card, .team-card').forEach(el => {
        observer.observe(el);
    });
}

// Count-up animation for numeric stat elements
function runCountUp(el) {
    // el may contain suffix span; extract numeric target
    const numEl = el.querySelector ? el : el;
    const target = parseFloat(numEl.getAttribute('data-target')) || 0;
    const suffix = numEl.querySelector('.stat-suffix') ? numEl.querySelector('.stat-suffix').textContent : '';

    // don't run if already animating
    if (numEl.dataset.animating === 'true') return;
    numEl.dataset.animating = 'true';

    const duration = 1400;
    const start = performance.now();
    const initial = 0;

    function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const current = Math.floor(progress * (target - initial) + initial);
        // set text but avoid removing suffix spans
        if (numEl.querySelector && numEl.querySelector('.stat-suffix')) {
            // place number before suffix
            numEl.childNodes[0] && (numEl.childNodes[0].nodeValue = current);
        } else {
            numEl.textContent = current + (suffix || '');
        }
        if (progress < 1) requestAnimationFrame(step);
        else { numEl.dataset.animating = 'false'; }
    }
    // initialize display
    if (numEl.querySelector && numEl.querySelector('.stat-suffix')) {
        // ensure numeric text node exists
        if (!numEl.childNodes[0]) numEl.insertBefore(document.createTextNode('0'), numEl.firstChild);
    }
    requestAnimationFrame(step);
}

function resetNumber(el) {
    // reset displayed number to 0
    if (el.querySelector && el.querySelector('.stat-suffix')) {
        if (!el.childNodes[0]) el.insertBefore(document.createTextNode('0'), el.firstChild);
        else el.childNodes[0].nodeValue = '0';
    } else {
        el.textContent = '0';
    }
    el.dataset.animating = 'false';
}

// WhatsApp floating button
function initWhatsApp() {
    const whatsappBtn = document.querySelector('.whatsapp-link');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            window.open('https://wa.me/254793587867?text=Hello%20MASIX%20Team!', '_blank');
        });
    }
}

// Mobile nav toggle: inject button and wire up toggle
function ensureMobileToggle() {
    const header = document.querySelector('.header');
    if (!header) return;

    if (header.querySelector('.mobile-toggle')) return; // already added

    const btn = document.createElement('button');
    btn.className = 'mobile-toggle';
    btn.setAttribute('aria-label', 'Toggle navigation');
    btn.innerHTML = '<i class="fas fa-bars"></i>';
    btn.addEventListener('click', toggleMobileNav);

    const headerIcons = header.querySelector('.header-icons');
    header.insertBefore(btn, headerIcons || header.firstChild);
}

function closeMobileNav() {
    const nav = document.querySelector('.nav-links');
    if (nav) nav.classList.remove('mobile-active');
}

// Extend initNavigation to ensure toggle exists + close on navigation
const _initNavigation = initNavigation;
initNavigation = function() {
    _initNavigation();
    ensureMobileToggle();

    // Close mobile menu on nav link click (mobile UX)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });
};


// Modal functionality
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// Contact form submission (demo)
function submitContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const name = (form.elements['name'] && form.elements['name'].value) || '';
    const email = (form.elements['email'] && form.elements['email'].value) || '';
    const phone = (form.elements['phone'] && form.elements['phone'].value) || '';
    const message = (form.elements['message'] && form.elements['message'].value) || '';


    // Build a structured WhatsApp message (plain text) and encode once
    let plain = 'MASIX Contact Form Submission\n';
    if (name) plain += `Name: ${name}\n`;
    if (email) plain += `Email: ${email}\n`;
    if (phone) plain += `Phone: ${phone}\n`;
    if (message) plain += `\nMessage:\n${message}\n`;

    // Recipient WhatsApp number in international format without plus sign
    const waNumber = '254793587867';
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(plain)}`;

    // Open WhatsApp (web or app) with the prefilled message
    window.open(waUrl, '_blank');

    // Optional: give user a small confirmation and reset the form
    try { form.reset(); } catch (e) { /* ignore */ }
}

// Navbar mobile toggle (if needed)
function toggleMobileNav() {
    document.querySelector('.nav-links').classList.toggle('mobile-active');
}
