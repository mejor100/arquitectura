// ==================== GLOBAL VARIABLES ====================
let statsAnimated = false;
let projectsData = [
    {
        id: 0,
        title: 'Casa Moderna del Valle',
        category: 'Residencial',
        description: 'Una residencia contemporánea que combina diseño minimalista con funcionalidad excepcional. Este proyecto presenta líneas limpias, grandes ventanales que maximizan la luz natural y una integración perfecta con el paisaje circundante.',
        location: 'Valencia, España',
        year: '2023',
        area: '320 m²',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'
    },
    {
        id: 1,
        title: 'Torre Corporativa Central',
        category: 'Comercial',
        description: 'Un edificio de oficinas de 15 pisos que redefine el skyline urbano. Diseñado con criterios de sostenibilidad LEED Platinum, incorpora tecnologías verdes y espacios de trabajo colaborativos modernos.',
        location: 'Madrid, España',
        year: '2022',
        area: '12,000 m²',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80'
    },
    {
        id: 2,
        title: 'Loft Minimalista',
        category: 'Interiores',
        description: 'Un espacio interior transformado completamente utilizando principios de diseño minimalista. Paleta monocromática, mobiliario custom y soluciones de almacenamiento inteligentes crean un ambiente sereno y funcional.',
        location: 'Barcelona, España',
        year: '2023',
        area: '180 m²',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80'
    },
    {
        id: 3,
        title: 'Villa de Lujo Costera',
        category: 'Residencial',
        description: 'Una residencia premium frente al mar que combina lujo contemporáneo con diseño sostenible. Incluye piscina infinita, amplias terrazas y vistas panorámicas al océano desde cada habitación.',
        location: 'Marbella, España',
        year: '2023',
        area: '550 m²',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'
    },
    {
        id: 4,
        title: 'Renovación Histórica',
        category: 'Renovación',
        description: 'Restauración completa de una estructura histórica del siglo XIX, preservando elementos arquitectónicos originales mientras se moderniza con las últimas tecnologías y estándares de confort.',
        location: 'Sevilla, España',
        year: '2022',
        area: '280 m²',
        image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80'
    },
    {
        id: 5,
        title: 'Oficinas Tech Hub',
        category: 'Comercial',
        description: 'Espacio colaborativo diseñado para empresas tecnológicas. Áreas abiertas, salas de reunión acústicas, zonas de descanso creativas y una cafetería integrada que fomenta la innovación y la colaboración.',
        location: 'Bilbao, España',
        year: '2023',
        area: '800 m²',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80'
    },
    {
        id: 6,
        title: 'Penthouse Elegante',
        category: 'Interiores',
        description: 'Diseño de interiores de lujo para un ático con vistas a la ciudad. Materiales premium, iluminación arquitectónica personalizada y mobiliario de diseñador crean un ambiente de sofisticación incomparable.',
        location: 'Valencia, España',
        year: '2023',
        area: '240 m²',
        image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1200&q=80'
    },
    {
        id: 7,
        title: 'Casa Suburbana',
        category: 'Residencial',
        description: 'Residencia familiar diseñada para maximizar la convivencia y el confort. Incluye jardín paisajista, área de juegos, home office y espacios amplios que se adaptan a las necesidades de una familia moderna.',
        location: 'San Sebastián, España',
        year: '2022',
        area: '380 m²',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80'
    }
];

// ==================== PAGE LOADER ====================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        
        // Iniciar animaciones después de que el loader desaparezca
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 500);
    }, 1500);
});

// ==================== NAVBAR ====================
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');

function setActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ==================== STATS COUNTER ====================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Observer for stats animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
    statsObserver.observe(statsBar);
}

// ==================== BEFORE/AFTER COMPARISON SLIDER ====================
const comparisonSlider = document.getElementById('comparisonSlider');
const afterImage = document.querySelector('.after-image');
const comparisonContainer = document.querySelector('.comparison-container');

let isDragging = false;

function updateComparison(x) {
    const containerRect = comparisonContainer.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const position = Math.max(0, Math.min(x - containerRect.left, containerWidth));
    const percentage = (position / containerWidth) * 100;
    
    comparisonSlider.style.left = percentage + '%';
    afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
}

comparisonSlider.addEventListener('mousedown', () => {
    isDragging = true;
});

document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        updateComparison(e.clientX);
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Touch events for mobile
comparisonSlider.addEventListener('touchstart', () => {
    isDragging = true;
});

document.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches[0]) {
        updateComparison(e.touches[0].clientX);
    }
});

document.addEventListener('touchend', () => {
    isDragging = false;
});

// Click to position
comparisonContainer.addEventListener('click', (e) => {
    if (e.target !== comparisonSlider && !e.target.closest('.slider-button')) {
        updateComparison(e.clientX);
    }
});

// ==================== PROJECTS FILTER ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter projects
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.classList.remove('hide');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.classList.add('hide');
                }, 300);
            }
        });
    });
});

// ==================== PROJECT MODAL ====================
const projectModal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalLocation = document.getElementById('modalLocation');
const modalYear = document.getElementById('modalYear');
const modalArea = document.getElementById('modalArea');

function openProjectModal(projectId) {
    const project = projectsData[projectId];
    
    modalImage.src = project.image;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalLocation.textContent = project.location;
    modalYear.textContent = project.year;
    modalArea.textContent = project.area;
    
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
    
    console.log('Form submitted:', formData);
    
    // Show success toast
    showToast();
    
    // Reset form
    contactForm.reset();
});

function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== SCROLL ANIMATIONS (AOS) ====================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            
            // Opcional: dejar de observar después de animar
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos los elementos con data-aos
document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
});

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Hero parallax
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==================== NEWSLETTER FORM ====================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        console.log('Newsletter subscription:', email);
        
        // Show success message
        alert('¡Gracias por suscribirte! Recibirás nuestras últimas noticias.');
        e.target.reset();
    });
}

// ==================== VIDEO CONTROL ====================
const heroVideo = document.querySelector('.hero-video');

// Pause video when not in viewport to save resources
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            heroVideo.play();
        } else {
            heroVideo.pause();
        }
    });
}, { threshold: 0.5 });

if (heroVideo) {
    videoObserver.observe(heroVideo);
}

// ==================== SCROLL TO TOP BUTTON ====================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 55px;
    height: 55px;
    background: var(--accent);
    color: var(--primary);
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
});

// ==================== LAZY LOADING IMAGES ====================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ==================== PREVENT DEFAULT FORM SUBMIT ====================
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        if (!form.hasAttribute('data-allow-default')) {
            e.preventDefault();
        }
    });
});

// ==================== PAGE VISIBILITY API ====================
// Pause animations when page is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause video
        if (heroVideo) {
            heroVideo.pause();
        }
    } else {
        // Resume video
        if (heroVideo) {
            heroVideo.play();
        }
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(() => {
    setActiveLink();
}, 10));

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (e) => {
    // Close modal with ESC
    if (e.key === 'Escape') {
        if (projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    }
    
    // Navigate projects in modal with arrow keys
    if (projectModal.classList.contains('active')) {
        const currentTitle = modalTitle.textContent;
        const currentIndex = projectsData.findIndex(p => p.title === currentTitle);
        
        if (e.key === 'ArrowRight' && currentIndex < projectsData.length - 1) {
            openProjectModal(currentIndex + 1);
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            openProjectModal(currentIndex - 1);
        }
    }
});

// ==================== CONSOLE EASTER EGG ====================
console.log('%c🏛️ APEX ARCHITECTS', 'font-size: 24px; font-weight: bold; color: #c9a961;');
console.log('%cDiseñando el futuro, un proyecto a la vez.', 'font-size: 14px; color: #666;');
console.log('%c¿Te gusta este diseño? Contáctanos para tu proyecto.', 'font-size: 12px; color: #999;');

// ==================== DYNAMIC YEAR IN FOOTER ====================
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('.current-year');
yearElements.forEach(el => {
    el.textContent = currentYear;
});

// ==================== DETECT IF TOUCH DEVICE ====================
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

if (isTouchDevice()) {
    document.body.classList.add('touch-device');
}

// ==================== INITIALIZE ON DOM READY ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ APEX Architects - Página cargada correctamente');
    
    // Set initial states
    setActiveLink();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});

// ==================== PRELOAD CRITICAL IMAGES ====================
function preloadImages(urls) {
    urls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Preload first few project images
const criticalImages = projectsData.slice(0, 3).map(p => p.image);
preloadImages(criticalImages);

// ==================== SERVICE WORKER (Optional) ====================
// Uncomment to enable offline functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered:', registration))
            .catch(error => console.log('SW registration failed:', error));
    });
}
*/

// ==================== ANALYTICS (Placeholder) ====================
// Add your analytics code here
function trackEvent(category, action, label) {
    console.log('Event tracked:', category, action, label);
    // Google Analytics, Mixpanel, etc.
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Button', 'Click', btn.textContent.trim());
    });
});

// Track project views
function trackProjectView(projectId) {
    const project = projectsData[projectId];
    trackEvent('Project', 'View', project.title);
}

// ==================== ACCESSIBILITY IMPROVEMENTS ====================
// Add skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#main';
skipLink.className = 'skip-link';
skipLink.textContent = 'Saltar al contenido principal';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--accent);
    color: var(--primary);
    padding: 8px;
    text-decoration: none;
    z-index: 100;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});
document.body.insertBefore(skipLink, document.body.firstChild);

// ==================== PERFORMANCE MONITORING ====================
window.addEventListener('load', () => {
    // Performance metrics
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`⏱️ Tiempo de carga: ${pageLoadTime}ms`);
});