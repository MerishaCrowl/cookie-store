// ==========================================
// NEONBYTE COOKIES - MAIN JAVASCRIPT
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMenuFilters();
    initCartFunctionality();
    initAnimations();
    initRewardsForm();
});
// ==========================================
// NAVBAR
// ==========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: position,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navLinks?.classList.toggle('mobile-open');
        });
    }
}
// ==========================================
// MENU FILTERS
// ==========================================
function initMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cookieCards = document.querySelectorAll('.cookie-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            // Filter cards
            cookieCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}
// ==========================================
// CART FUNCTIONALITY
// ==========================================
function initCartFunctionality() {
    const cartCountEl = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    let cartCount = 0;
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Increment cart
            cartCount++;
            cartCountEl.textContent = cartCount;
            
            // Visual feedback
            const originalText = this.querySelector('span').textContent;
            this.querySelector('span').textContent = 'Added! ✓';
            this.style.background = 'var(--neon-green)';
            this.style.borderColor = 'var(--neon-green)';
            this.style.color = 'black';
            
            // Create floating cookie animation
            const card = this.closest('.cookie-card');
            const emoji = card.querySelector('.cookie-emoji').textContent;
            createFloatingEmoji(this, emoji);
            
            setTimeout(() => {
                this.querySelector('span').textContent = originalText;
                this.style.background = '';
                this.style.borderColor = '';
                this.style.color = '';
            }, 1500);
        });
    });
    
    // Bundle buttons
    document.querySelectorAll('.bundle-card .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            cartCount += 1;
            cartCountEl.textContent = cartCount;
            
            const originalText = this.textContent;
            this.textContent = 'Added! ✓';
            
            setTimeout(() => {
                this.textContent = originalText;
            }, 1500);
        });
    });
}
function createFloatingEmoji(button, emoji) {
    const floater = document.createElement('div');
    floater.textContent = emoji;
    floater.style.cssText = `
        position: fixed;
        font-size: 2rem;
        pointer-events: none;
        z-index: 1000;
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    `;
    
    const rect = button.getBoundingClientRect();
    floater.style.left = `${rect.left + rect.width / 2}px`;
    floater.style.top = `${rect.top}px`;
    
    document.body.appendChild(floater);
    
    // Animate to cart
    const cart = document.querySelector('.cart-btn');
    const cartRect = cart.getBoundingClientRect();
    
    requestAnimationFrame(() => {
        floater.style.left = `${cartRect.left + cartRect.width / 2}px`;
        floater.style.top = `${cartRect.top}px`;
        floater.style.opacity = '0';
        floater.style.transform = 'scale(0.5)';
    });
    
    setTimeout(() => floater.remove(), 800);
}
// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.cookie-card, .bundle-card, .feature, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // Stagger grid animations
    document.querySelectorAll('.menu-grid, .bundles-grid, .testimonials-grid, .features-grid').forEach(grid => {
        const items = grid.children;
        Array.from(items).forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}
// ==========================================
// REWARDS FORM
// ==========================================
function initRewardsForm() {
    const form = document.querySelector('.rewards-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('button');
            const input = form.querySelector('input');
            const originalText = btn.textContent;
            
            btn.textContent = 'Joining...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = 'Welcome! 🎮';
                btn.style.background = 'var(--neon-green)';
                input.value = '';
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 2000);
            }, 1000);
        });
    }
}
// ==========================================
// SVG GRADIENT FOR XP RING
// ==========================================
// Add SVG gradient definition
const svgDefs = `
<svg style="position: absolute; width: 0; height: 0;">
    <defs>
        <linearGradient id="xpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #00d4ff" />
            <stop offset="100%" style="stop-color: #b14aff" />
        </linearGradient>
    </defs>
</svg>
`;
document.body.insertAdjacentHTML('afterbegin', svgDefs);
