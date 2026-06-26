/**
 * YAHIA AZAB PORTFOLIO - ANIMATION MODULE
 * Manages scroll reveals, progress indicators, numeric count-ups, parallax, and typing loops.
 */

function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
    
    if ('IntersectionObserver' in window && reveals.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for compatibility
        reveals.forEach(el => el.classList.add('reveal-visible'));
    }
}

function initProgressBars() {
    const fills = document.querySelectorAll('.progress-bar-fill');
    
    if ('IntersectionObserver' in window && fills.length > 0) {
        const progressObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                    observer.unobserve(bar);
                }
            });
        }, {
            threshold: 0.1
        });

        fills.forEach(bar => progressObserver.observe(bar));
    } else {
        fills.forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
        });
    }
}

function initCountUps() {
    const stats = document.querySelectorAll('.stat-number');
    
    if ('IntersectionObserver' in window && stats.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const targetVal = parseInt(el.getAttribute('data-target'), 10);
                    runStatsCounter(el, targetVal);
                    observer.unobserve(el);
                }
            });
        }, {
            threshold: 0.5
        });

        stats.forEach(stat => statsObserver.observe(stat));
    } else {
        stats.forEach(stat => {
            stat.textContent = stat.getAttribute('data-target');
        });
    }

    function runStatsCounter(element, target) {
        let start = 0;
        const duration = 2000; // 2 seconds animation
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out quad
            const ease = progress * (2 - progress);
            const currentVal = Math.floor(ease * target);
            
            element.textContent = currentVal.toLocaleString() + '+';

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString() + '+';
            }
        }
        requestAnimationFrame(update);
    }
}

function initTypingAnimation() {
    const typingTextField = document.getElementById('typing-text-field');
    const roles = ["PHP Backend Developer", "Database Administrator", "Full Stack Engineer", "Web Applications Creator"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 100;

    function typeLoop() {
        if (!typingTextField) return;

        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingTextField.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            speed = 50; // Deletes faster
        } else {
            typingTextField.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            speed = 100; // Normal typing
        }

        // Switching states
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            speed = 1800; // Standby duration at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 600; // Wait before starting next role
        }

        setTimeout(typeLoop, speed);
    }

    if (typingTextField) {
        setTimeout(typeLoop, 1000);
    }
}

function initMouseParallax() {
    const wrapper = document.querySelector('.hero-img-wrapper');
    const widgets = document.querySelectorAll('.floating-widget');
    
    // Respect motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !wrapper) {
        return;
    }

    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // Offset percentage from center
        const percentX = (mouseX - centerX) / centerX;
        const percentY = (mouseY - centerY) / centerY;

        // Apply translations
        if (wrapper) {
            const frame = wrapper.querySelector('.photo-glow-border');
            if (frame) {
                frame.style.transform = `translate3d(${percentX * 10}px, ${percentY * 10}px, 0)`;
            }
        }

        widgets.forEach((widget, idx) => {
            const factor = (idx + 1) * 15;
            widget.style.transform = `translate3d(${percentX * factor}px, ${percentY * factor}px, 0)`;
        });
    });
}

window.initScrollReveals = initScrollReveals;
window.initProgressBars = initProgressBars;
window.initCountUps = initCountUps;
window.initTypingAnimation = initTypingAnimation;
window.initMouseParallax = initMouseParallax;
