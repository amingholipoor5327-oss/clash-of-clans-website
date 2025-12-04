 function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
    resetAutoPlay();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
    resetAutoPlay();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
    resetAutoPlay();
}

function updateActiveDot() {
    const dots = document.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function initSwipe() {
    let touchStartX = 0;
    let touchEndX = 0;
    const swipeThreshold = 50;
    
    sliderTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    });
    
    sliderTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
    });
    
    function handleSwipe() {
        const swipeDistance = touchStartX - touchEndX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

function handleKeyboardNavigation(e) {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
}

// ===== AUTOPLAY =====
function startAutoPlay() {
    if (slides.length <= 1) return;
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, SLIDE_INTERVAL);
}

function stopAutoPlay() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
}

function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}

// ===== TOUCH DROPDOWNS =====
function initTouchDropdowns() {
    if (window.innerWidth > 768) return;
    
    const navItems = document.querySelectorAll('.nav_item');
    
    navItems.forEach(item => {
        const link = item.querySelector('.nav_link');
        const dropdown = item.querySelector('.dropdown');
        
        if (!dropdown) return;
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // بستن دیگر dropdownها
            document.querySelectorAll('.dropdown.active').forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });
            
            // باز/بستن dropdown فعلی
            dropdown.classList.toggle('active');
        });
    });
    
    // بستن dropdownها با کلیک خارج
    document.addEventListener('click', () => {
        document.querySelectorAll('.dropdown.active').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const targetElement = document.querySelector(href);
            if (!targetElement) return;
            
            e.preventDefault();
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // آپدیت URL بدون رفرش
            history.pushState(null, null, href);
        });
    });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollToTopBtn);
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', toggleScrollToTop);
}

 // ===== GLOBAL VARIABLES =====
let mobileMenuOpen = false;
let currentSlide = 0;
let slideInterval;
const SLIDE_INTERVAL = 5000; // 5 seconds

// ===== DOM ELEMENTS =====
const mobileMenuBtn = document.querySelector('.mobile_menu_btn');
const mainNav = document.querySelector('.main_nav');
const sliderTrack = document.querySelector('.slider_track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev_btn');
const nextBtn = document.querySelector('.next_btn');
const scrollToTopBtn = document.createElement('div');

// ===== MOBILE MENU =====
function initMobileMenu() {
    if (!mobileMenuBtn || !mainNav) return;
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // بستن منو با کلیک روی لینک‌ها
    document.querySelectorAll('.nav_link, .dropdown a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
        });
    });
    
    // بستن منو با کلیک خارج
    document.addEventListener('click', (e) => {
        if (mobileMenuOpen && 
            !mainNav.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // بستن منو با کلید Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenuOpen) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    if (mobileMenuOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    mobileMenuOpen = true;
    mainNav.classList.add('mobile_menu_active');
    mobileMenuBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenuOpen = false;
    mainNav.classList.remove('mobile_menu_active');
    mobileMenuBtn.classList.remove('active');
    document.body.style.overflow = '';
    
    // بستن همه dropdownها
    document.querySelectorAll('.dropdown.active').forEach(dropdown => {
        dropdown.classList.remove('active');
    });
}

// ===== SLIDER =====
function initSlider() {
    if (!sliderTrack || slides.length === 0) return;
    
    // ایجاد دات‌های ناوبری
    createSliderDots();
    
    // تنظیم اسلاید اول
    updateSlider();
    
    // رویدادهای دکمه‌ها
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // سوایپ برای موبایل
    initSwipe();
    
    // کلیدهای کیبورد
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // اتوپلی
    startAutoPlay();
    
    // توقف اتوپلی با هاور
    sliderTrack.addEventListener('mouseenter', stopAutoPlay);
    sliderTrack.addEventListener('mouseleave', startAutoPlay);
    
    // بروزرسانی در تغییر سایز
    window.addEventListener('resize', updateSlider);
}

function createSliderDots() {
    if (slides.length <= 1) return;
    
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'slider-dots';
    
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    sliderTrack.parentElement.appendChild(dotsContainer);
}

function updateSlider() {
    const slideWidth = calculateSlideWidth();
    const translateX = currentSlide * (slideWidth + getGap());
    
    sliderTrack.style.transform = `translateX(-${translateX}px)`;
    updateActiveDot();
}

function calculateSlideWidth() {
    if (!sliderTrack) return 0;
    
    if (window.innerWidth <= 768) {
        return sliderTrack.parentElement.offsetWidth;
    } else {
        return sliderTrack.parentElement.offsetWidth / 2;
    }
}

function getGap() {
    return window.innerWidth <= 768 ? 0 : 32; // 2rem gap in pixels
}

 function toggleScrollToTop() {
    if (window.scrollY > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
}

// ===== LAZY LOAD IMAGES =====
function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.classList.add('loaded');
        });
    }
}

// ===== ACTIVE NAV LINK ON SCROLL =====
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav_link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current ) {
                link.classList.add('active');
            }
        });
    });
}

// ===== RESPONSIVE HANDLING =====
function handleResponsiveChanges() {
    let resizeTimeout;
    
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // بستن منوی موبایل در صفحه‌های بزرگ
            if (window.innerWidth > 768 && mobileMenuOpen) {
                closeMobileMenu();
            }
            
            // بروزرسانی اسلایدر
            if (sliderTrack) {
                updateSlider();
            }
            
            // ریست dropdownهای تاچ
            if (window.innerWidth <= 768) {
                initTouchDropdowns();
            }
        }, 250);
    });
}

// ===== INITIALIZE EVERYTHING =====
function init() {
    console.log('🚀 Clash of Clans Website Initializing...');
    
    // Initialize all features
    initMobileMenu();
    initSlider();
    initTouchDropdowns();
    initSmoothScroll();
    initScrollToTop();
    initLazyLoad();
    initScrollSpy();
    handleResponsiveChanges();
    
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Performance monitoring
    window.addEventListener('load', () => {
        console.log('✅ Website fully loaded');
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('❌ Error occurred:', e.error);
});

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        nextSlide,
        prevSlide,
        toggleMobileMenu
    };
}