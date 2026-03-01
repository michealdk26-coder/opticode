let scrollPosition = 0;

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        scrollPosition = window.scrollY;

        if (scrollPosition > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initActiveLinks() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;

        if (currentPath === '/' || currentPath.endsWith('index.html')) {
            if (linkPath.endsWith('index.html') || linkPath === '/') {
                link.classList.add('active');
            }
        } else if (currentPath.includes(linkPath) && linkPath !== '/') {
            link.classList.add('active');
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initScrollToTop() {
    let scrollBtn = document.querySelector('.scroll-to-top');

    if (!scrollBtn) {
        scrollBtn = document.createElement('button');
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.innerHTML = '↑';
        scrollBtn.setAttribute('aria-label', 'Scroll to top');
        document.body.appendChild(scrollBtn);
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

function initProductFiltering() {
    const filterButtons = document.querySelectorAll('.btn-filter');
    const productItems = document.querySelectorAll('.product-item');
    const productCount = document.getElementById('productCount');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');
                let visibleCount = 0;

                productItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        visibleCount++;
                    } else {
                        item.style.display = 'none';
                    }
                });

                if (productCount) {
                    productCount.textContent = visibleCount;
                }
            });
        });
    }

    const sortSelect = document.getElementById('sortProducts');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        const productGrid = document.getElementById('productGrid');
        if (!productGrid) return;

        const products = Array.from(productGrid.querySelectorAll('.product-item'));

        products.sort((a, b) => {
            const priceA = parseFloat(a.getAttribute('data-price'));
            const priceB = parseFloat(b.getAttribute('data-price'));
            const nameA = a.getAttribute('data-name');
            const nameB = b.getAttribute('data-name');

            switch(sortValue) {
                case 'price-low':
                    return priceA - priceB;
                case 'price-high':
                    return priceB - priceA;
                case 'name':
                    return nameA.localeCompare(nameB);
                case 'popular':
                default:
                    return 0;
            }
        });

        products.forEach(product => productGrid.appendChild(product));
    });
}

function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        let isValid = true;
        let errorMessage = '';

        if (!name.value.trim()) {
            isValid = false;
            errorMessage += 'Please enter your name.\n';
            name.classList.add('is-invalid');
        } else {
            name.classList.remove('is-invalid');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            isValid = false;
            errorMessage += 'Please enter a valid email address.\n';
            email.classList.add('is-invalid');
        } else {
            email.classList.remove('is-invalid');
        }

        if (!subject.value) {
            isValid = false;
            errorMessage += 'Please select a subject.\n';
            subject.classList.add('is-invalid');
        } else {
            subject.classList.remove('is-invalid');
        }

        if (!message.value.trim() || message.value.trim().length < 10) {
            isValid = false;
            errorMessage += 'Please enter a message (at least 10 characters).\n';
            message.classList.add('is-invalid');
        } else {
            message.classList.remove('is-invalid');
        }

        if (isValid) {
            alert('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        } else {
            alert(errorMessage);
        }
    });
}

function initProductImageZoom() {
    const productImage = document.querySelector('.product-detail-image img');
    if (!productImage) return;

    productImage.style.cursor = 'zoom-in';

    productImage.addEventListener('click', function() {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            cursor: zoom-out;
        `;

        const zoomedImg = document.createElement('img');
        zoomedImg.src = this.src;
        zoomedImg.alt = this.alt;
        zoomedImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
        `;

        overlay.appendChild(zoomedImg);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', function() {
            document.body.removeChild(overlay);
        });
    });
}

function initAccordionAnimation() {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const accordionBody = this.nextElementSibling;
            if (accordionBody) {
                accordionBody.style.transition = 'all 0.3s ease';
            }
        });
    });
}

function initMobileMenuAutoClose() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
}

function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('[data-action="add-to-cart"]');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const productContainer = this.closest('.product-card, .product-detail-info, .container');

            let productName = productContainer?.querySelector('.product-name')?.textContent || 
                            productContainer?.querySelector('h1')?.textContent ||
                            productContainer?.querySelector('h5')?.textContent ||
                            'Product';

            let productPrice = productContainer?.querySelector('.product-price .price')?.textContent ||
                             productContainer?.querySelector('.text-primary')?.textContent ||
                             button.textContent.match(/₦[\d,]+/)?.[0] ||
                             '';

            productName = productName.trim();
            productPrice = productPrice.trim();

            const message = `Hi! I'm interested in ordering the *${productName}* ${productPrice ? `(${productPrice})` : ''} from OptiCode. Can you provide more details?`;

            const phoneNumber = '2348149355727';

            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
        });
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#10b981' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function initSocialProof() {
    const notifications = [
        { name: 'Chioma from UNILAG', product: 'StudyShield Lite', time: '5 minutes ago' },
        { name: 'Tunde from OAU', product: 'CodeMaster Pro', time: '12 minutes ago' },
        { name: 'Blessing from UniAbuja', product: 'GamerGuard Elite', time: '18 minutes ago' },
        { name: 'Ahmed from UI', product: 'ExamFocus Plus', time: '25 minutes ago' },
        { name: 'Amaka from LASU', product: 'Budget Scholar', time: '32 minutes ago' },
        { name: 'Kola from FUTA', product: 'All-Nighter Pro', time: '40 minutes ago' }
    ];

    let currentIndex = 0;
    let notificationElement = null;

    function createNotification() {
        if (!notificationElement) {
            notificationElement = document.createElement('div');
            notificationElement.className = 'social-proof-notification';
            notificationElement.innerHTML = `
                <div class="social-proof-icon">🛒</div>
                <div class="social-proof-content">
                    <strong class="notification-name"></strong>
                    <small class="notification-details"></small>
                </div>
                <button class="social-proof-close" aria-label="Close notification">×</button>
            `;
            document.body.appendChild(notificationElement);

            notificationElement.querySelector('.social-proof-close').addEventListener('click', () => {
                hideNotification();
            });
        }

        return notificationElement;
    }

    function showNotification() {
        const notification = notifications[currentIndex];
        const element = createNotification();

        element.querySelector('.notification-name').textContent = notification.name;
        element.querySelector('.notification-details').textContent = `Just ordered ${notification.product} • ${notification.time}`;

        setTimeout(() => {
            element.classList.add('show');
        }, 100);

        setTimeout(() => {
            hideNotification();
        }, 5000);

        currentIndex = (currentIndex + 1) % notifications.length;
    }

    function hideNotification() {
        if (notificationElement) {
            notificationElement.classList.remove('show');
        }
    }

    setTimeout(showNotification, 5000);

    setInterval(() => {
        showNotification();
    }, 15000);
}

function initNewsletter() {
    const newsletterForms = document.querySelectorAll('#newsletterForm');

    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.disabled = true;
            submitBtn.textContent = 'Subscribing...';

            setTimeout(() => {
                submitBtn.textContent = '✓ Subscribed!';
                submitBtn.classList.remove('btn-primary');
                submitBtn.classList.add('btn-success');

                showCustomNotification('🎉 Welcome! Check your email for your 10% discount code.', 'success');

                emailInput.value = '';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.classList.remove('btn-success');
                    submitBtn.classList.add('btn-primary');
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    });
}

function showCustomNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#10b981' : '#2563eb'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        max-width: 350px;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

if (!document.querySelector('#notificationAnimations')) {
    const style = document.createElement('style');
    style.id = 'notificationAnimations';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

function initAccordionScroll() {
    const accordionButtons = document.querySelectorAll('.accordion-button');

    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            setTimeout(() => {
                const accordion = this.closest('.accordion-item');
                const rect = accordion.getBoundingClientRect();
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;

                if (rect.top < navbarHeight) {
                    window.scrollTo({
                        top: window.scrollY + rect.top - navbarHeight - 20,
                        behavior: 'smooth'
                    });
                }
            }, 350);
        });
    });
}

function initAnalyticsTracking() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            const buttonHref = this.getAttribute('href');

            console.log('Button Click:', {
                text: buttonText,
                href: buttonHref,
                timestamp: new Date().toISOString()
            });
        });
    });

    const filterButtons = document.querySelectorAll('.btn-filter');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Filter Used:', this.dataset.filter);
        });
    });
}

function initLazyLoading() {
    const images = document.querySelectorAll('img[src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

function initKeyboardNav() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const socialProof = document.querySelector('.social-proof-notification.show');
            if (socialProof) {
                socialProof.classList.remove('show');
            }
        }

        if (e.key === '/' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            const searchInput = document.querySelector('input[type="search"], input[type="text"]');
            if (searchInput) searchInput.focus();
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initNavbarScroll();
    initActiveLinks();
    initSmoothScroll();
    initScrollToTop();
    initScrollAnimations();
    initFormValidation();
    initProductFiltering();
    initAddToCart();

    initSocialProof();
    initNewsletter();
    initAccordionScroll();
    initAnalyticsTracking();
    initLazyLoading();
    initKeyboardNav();
    initProductImageZoom();
    initAccordionAnimation();
    initMobileMenuAutoClose();

    console.log('✅ OptiCode: All features initialized successfully!');
});
