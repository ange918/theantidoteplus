// Gallery JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Burger menu functionality (shared with main page)
    const burgerMenu = document.getElementById('burger-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (burgerMenu && mobileMenu) {
        burgerMenu.addEventListener('click', function() {
            burgerMenu.classList.toggle('active');
            mobileMenu.classList.toggle('show');
        });

        // Close mobile menu when clicking on links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                mobileMenu.classList.remove('show');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!burgerMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
                burgerMenu.classList.remove('active');
                mobileMenu.classList.remove('show');
            }
        });
    }

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Gallery carousel functionality
    const carouselTrack = document.getElementById('carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    let currentSlide = 0;
    let autoSlideInterval;
    let isAutoSliding = true;

    // Function to show specific slide
    function showSlide(index) {
        // Ensure index is within bounds
        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }

        // Move carousel track
        const translateX = -currentSlide * 100;
        carouselTrack.style.transform = `translateX(${translateX}%)`;

        // Update indicators
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === currentSlide);
        });

        // Update slide active state
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });
    }

    // Next slide function
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Previous slide function
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto slide function
    function startAutoSlide() {
        if (isAutoSliding) {
            autoSlideInterval = setInterval(nextSlide, 4000);
        }
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    function restartAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
    }

    // Initialize carousel
    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();

        // Event listeners for navigation buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                restartAutoSlide();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                restartAutoSlide();
            });
        }

        // Event listeners for indicators
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                showSlide(index);
                restartAutoSlide();
            });
        });

        // Pause auto-slide on hover
        const carouselContainer = document.querySelector('.gallery-carousel');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', function() {
                isAutoSliding = false;
                stopAutoSlide();
            });

            carouselContainer.addEventListener('mouseleave', function() {
                isAutoSliding = true;
                startAutoSlide();
            });
        }

        // Touch/swipe support for mobile
        let startX = 0;
        let endX = 0;
        let startY = 0;
        let endY = 0;

        carouselTrack.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            stopAutoSlide();
        });

        carouselTrack.addEventListener('touchmove', function(e) {
            e.preventDefault(); // Prevent scrolling
        });

        carouselTrack.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            
            const deltaX = startX - endX;
            const deltaY = startY - endY;
            
            // Check if horizontal swipe is more significant than vertical
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    // Swipe left - next slide
                    nextSlide();
                } else {
                    // Swipe right - previous slide
                    prevSlide();
                }
            }
            
            restartAutoSlide();
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            switch(e.key) {
                case 'ArrowLeft':
                    prevSlide();
                    restartAutoSlide();
                    break;
                case 'ArrowRight':
                    nextSlide();
                    restartAutoSlide();
                    break;
                case 'Escape':
                    // Close mobile menu if open
                    if (mobileMenu && mobileMenu.classList.contains('show')) {
                        burgerMenu.classList.remove('active');
                        mobileMenu.classList.remove('show');
                    }
                    break;
            }
        });
    }

    // Image loading optimization
    const galleryImages = document.querySelectorAll('.gallery-img');
    
    // Preload images for better performance
    function preloadImages() {
        galleryImages.forEach((img, index) => {
            if (index <= 2) { // Preload first 3 images
                const imageObj = new Image();
                imageObj.src = img.src;
            }
        });
    }

    // Lazy load remaining images
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    galleryImages.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        imageObserver.observe(img);
    });

    // Initialize image preloading
    preloadImages();

    // Button hover effects
    const buttons = document.querySelectorAll('.btn, .carousel-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform += ' scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = this.style.transform.replace(' scale(1.05)', '');
        });
    });

    // Smooth entrance animation for gallery elements
    const galleryElements = document.querySelectorAll('.gallery-hero, .gallery, .gallery-cta');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    galleryElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });

    // Handle window resize for responsive carousel
    window.addEventListener('resize', function() {
        // Reset carousel position on resize
        showSlide(currentSlide);
    });

    // Accessibility improvements
    // Add ARIA labels and roles
    if (carouselTrack) {
        carouselTrack.setAttribute('role', 'region');
        carouselTrack.setAttribute('aria-label', 'Galerie de coiffures');
    }

    indicators.forEach((indicator, index) => {
        indicator.setAttribute('role', 'button');
        indicator.setAttribute('aria-label', `Voir l'image ${index + 1}`);
    });

    if (prevBtn) {
        prevBtn.setAttribute('aria-label', 'Image précédente');
    }

    if (nextBtn) {
        nextBtn.setAttribute('aria-label', 'Image suivante');
    }

    // Focus management for better keyboard navigation
    let focusableElements = [prevBtn, nextBtn, ...indicators].filter(el => el);
    
    focusableElements.forEach((element, index) => {
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab' && !e.shiftKey && index === focusableElements.length - 1) {
                // Last element, cycle back to first
                e.preventDefault();
                focusableElements[0].focus();
            } else if (e.key === 'Tab' && e.shiftKey && index === 0) {
                // First element, cycle to last
                e.preventDefault();
                focusableElements[focusableElements.length - 1].focus();
            }
        });
    });
});

// Utility functions for gallery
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

// Performance monitoring
function trackCarouselPerformance() {
    const performanceEntries = performance.getEntriesByType('navigation');
    if (performanceEntries.length > 0) {
        const loadTime = performanceEntries[0].loadEventEnd - performanceEntries[0].loadEventStart;
        console.log(`Gallery page load time: ${loadTime}ms`);
    }
}

// Call performance tracking after page load
window.addEventListener('load', trackCarouselPerformance);
