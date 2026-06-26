/**
 * YAHIA AZAB PORTFOLIO - CENTRAL ORCHESTRATOR
 * Loads data lists, triggers layout builders, binds active controllers, and initializes modules.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize UI Core & Module Engines
    initPreloader();
    initCustomCursor();
    initInteractiveTerminal();
    initScrollReveals();
    initProgressBars();
    initCountUps();
    initTypingAnimation();
    initMouseParallax();
    initContactForm();

    // 2. Render Injections
    renderProjectsGrid();
    renderCertificatesGrid();
    renderTestimonials();
    
    // 3. Bind Interactive Controllers
    setupProjectFilters();
    setupThemeToggler();
    setupActiveNavObserver();
    removeServiceWorkers();
});

/* ==========================================================================
   DYNAMIC PROJECT RENDERING & DETAIL MODAL
   ========================================================================== */
function renderProjectsGrid() {
    const grid = document.getElementById('project-grid-container');
    if (!grid) return;

    grid.innerHTML = PROJECTS_DATA.map(project => {
        // Find suitable background placeholder if images fail to load
        const fallbackId = Math.floor(Math.random() * 7) + 1;
        
        return `
            <div class="col-md-6 col-lg-4 project-item reveal" data-category="${project.category}" data-id="${project.id}">
                <div class="project-card glass-card h-100 d-flex flex-column overflow-hidden">
                    <div class="project-img-container position-relative">
                        <img src="${project.image}" alt="${project.title}" loading="lazy" class="w-100 h-100 object-fit-cover" 
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="project-img-placeholder bg-gradient-project-${fallbackId}" style="display:none;">
                            <i class="fa-solid fa-code project-placeholder-icon text-muted"></i>
                        </div>
                        <span class="badge bg-primary position-absolute top-3 end-3 rounded-pill py-2 px-3">${project.category.toUpperCase()}</span>
                    </div>
                    <div class="project-body p-4 d-flex flex-column flex-grow-1">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="project-client text-muted small"><i class="fa-solid fa-user me-1 text-primary"></i>${project.client}</span>
                        </div>
                        <h4 class="project-title fw-bold mb-2">${project.title}</h4>
                        <p class="project-desc text-muted mb-4 flex-grow-1">${project.description}</p>
                        
                        <div class="project-tech-badges mb-4">
                            ${project.technologies.slice(0, 4).map(tech => `<span class="badge bg-dark-glass text-muted me-1 mb-1">${tech}</span>`).join('')}
                        </div>
                        
                        <div class="project-actions d-flex gap-2">
                            <button class="btn btn-outline-custom btn-sm w-50 view-details-btn" data-id="${project.id}">
                                <i class="fa-solid fa-circle-info me-1"></i>Details
                            </button>
                            <a href="${project.github}" target="_blank" class="btn btn-gradient btn-sm w-50">
                                <i class="fa-brands fa-github me-1"></i>GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Bind Detail Modal Buttons
    const detailButtons = grid.querySelectorAll('.view-details-btn');
    detailButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-id');
            openProjectDetailsModal(projectId);
        });
    });
}

function openProjectDetailsModal(id) {
    const project = PROJECTS_DATA.find(p => p.id === id);
    if (!project) return;

    // Retrieve references
    const modalTitle = document.getElementById('projectModalLabel');
    const modalBody = document.getElementById('project-modal-body-content');
    
    if (!modalTitle || !modalBody) return;

    modalTitle.textContent = project.title;
    modalBody.innerHTML = `
        <div class="row g-4">
            <div class="col-lg-6">
                <div class="modal-img-container rounded-3 overflow-hidden border border-secondary border-opacity-10 mb-3" style="max-height: 350px;">
                    <img src="${project.image}" alt="${project.title}" class="img-fluid w-100 object-fit-cover" 
                         onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'800\\' height=\\'500\\' viewBox=\\'0 0 800 500\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23111\\'/><text x=\\'50%\\' y=\\'50%\\' font-family=\\'Outfit\\' font-size=\\'32\\' fill=\\'%23999\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\'>Yahia.Dev Showcase</text></svg>';">
                </div>
                <div class="d-flex flex-wrap gap-2 mb-3">
                    ${project.technologies.map(tech => `<span class="badge bg-primary-soft text-primary px-3 py-2 rounded">${tech}</span>`).join('')}
                </div>
                <div class="d-flex gap-3">
                    <a href="${project.github}" target="_blank" class="btn btn-gradient w-50 py-2"><i class="fa-brands fa-github me-2"></i>Source Code</a>
                    <a href="${project.demo}" class="btn btn-outline-custom w-50 py-2"><i class="fa-solid fa-arrow-up-right-from-square me-2"></i>Live Demo</a>
                </div>
            </div>
            
            <div class="col-lg-6">
                <div class="mb-4">
                    <h5 class="text-gradient fw-bold mb-2"><i class="fa-solid fa-circle-question me-2"></i>The Problem</h5>
                    <p class="text-muted">${project.problem}</p>
                </div>
                
                <div class="mb-4">
                    <h5 class="text-gradient fw-bold mb-2"><i class="fa-solid fa-square-check me-2"></i>The Solution</h5>
                    <p class="text-muted">${project.solution}</p>
                </div>
                
                <div>
                    <h5 class="text-gradient fw-bold mb-2"><i class="fa-solid fa-list-check me-2"></i>Key Features Implemented</h5>
                    <ul class="list-unstyled text-muted">
                        ${project.features.map(feat => `<li class="mb-2 d-flex align-items-start"><i class="fa-solid fa-circle-chevron-right text-neon me-2 mt-1"></i><span>${feat}</span></li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;

    // Show bootstrap modal instance
    const modalElement = document.getElementById('projectDetailsModal');
    if (modalElement) {
        const bsModal = new bootstrap.Modal(modalElement);
        bsModal.show();
    }
}

function setupProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    const searchInput = document.getElementById('project-search-input');

    function applyFilters() {
        const activeBtn = document.querySelector('.filter-btn.active');
        const filterVal = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
        const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';

        projectItems.forEach(item => {
            const cat = item.getAttribute('data-category');
            const projId = item.getAttribute('data-id');
            const project = PROJECTS_DATA.find(p => p.id === projId);

            const categoryMatch = filterVal === 'all' || cat === filterVal;
            const searchMatch = !searchVal ||
                (project && (project.title.toLowerCase().includes(searchVal) ||
                             project.description.toLowerCase().includes(searchVal) ||
                             project.technologies.some(t => t.toLowerCase().includes(searchVal))));

            const shouldShow = categoryMatch && searchMatch;

            if (shouldShow) {
                item.style.display = 'block';
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.85)';
                setTimeout(() => {
                    if (item.style.opacity === '0') item.style.display = 'none';
                }, 300);
            }
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
        // 👇 السطر الجديد اللي هيخلّي المشاريع تظهر فوراً
    applyFilters();

}

/* ==========================================================================
   DYNAMIC CERTIFICATES GRID & LIGHTBOX
   ========================================================================== */
function renderCertificatesGrid() {
    const grid = document.getElementById('certificates-grid-container');
    if (!grid) return;

    grid.innerHTML = CERTIFICATES_DATA.map(cert => `
        <div class="col-md-6 col-lg-4 reveal">
            <div class="cert-card glass-card p-4 h-100 d-flex flex-column justify-content-between position-relative overflow-hidden cert-trigger-card" 
                 data-image="${cert.image}" data-title="${cert.title}" data-issuer="${cert.issuer}">
                <div class="cert-icon-bg"><i class="fa-solid fa-certificate"></i></div>
                <div>
                    <div class="badge bg-primary-soft text-primary mb-3">${cert.category}</div>
                    <h4 class="cert-title fw-bold mb-2">${cert.title}</h4>
                    <p class="cert-issuer text-muted mb-4"><i class="fa-solid fa-certificate me-2 text-primary"></i>${cert.issuer}</p>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="cert-arrow text-primary"><i class="fa-solid fa-arrow-up-right-from-square"></i> Preview</span>
                    <span class="small text-muted">${cert.date}</span>
                </div>
            </div>
        </div>
    `).join('');

    setupCertificateLightbox();
}

function setupCertificateLightbox() {
    const triggers = document.querySelectorAll('.cert-trigger-card');
    const lightbox = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    triggers.forEach(card => {
        card.addEventListener('click', () => {
            const imgPath = card.getAttribute('data-image');
            const title = card.getAttribute('data-title');
            const issuer = card.getAttribute('data-issuer');

            lightboxImg.src = imgPath;
            lightboxCaption.innerHTML = `<strong>${title}</strong> - ${issuer}`;
            
            lightbox.style.display = 'flex';
            setTimeout(() => {
                lightbox.style.opacity = '1';
                lightbox.classList.add('active');
            }, 50);
        });
    });

    function closeLightbox() {
        lightbox.style.opacity = '0';
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightbox.style.display = 'none';
            lightboxImg.src = '';
        }, 400);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    
    // Support Escape key to close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

/* ==========================================================================
   DYNAMIC TESTIMONIALS Carousel
   ========================================================================== */
function renderTestimonials() {
    const container = document.getElementById('testimonials-slider-inner');
    const indicators = document.getElementById('testimonials-carousel-indicators');
    if (!container || !indicators) return;

    indicators.innerHTML = TESTIMONIALS_DATA.map((t, index) => `
        <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="${index}" 
                class="${index === 0 ? 'active' : ''}" aria-current="${index === 0 ? 'true' : 'false'}" aria-label="Slide ${index + 1}"></button>
    `).join('');

    container.innerHTML = TESTIMONIALS_DATA.map((t, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <div class="quote-icon mb-4">
                <i class="fa-solid fa-quote-left text-gradient display-4"></i>
            </div>
            <p class="testimonial-text fs-5 mb-4 px-md-4">
                "${t.content}"
            </p>
            <h5 class="client-name fw-bold mb-1">${t.name}</h5>
            <p class="client-role text-primary small mb-0">${t.role}</p>
        </div>
    `).join('');
}

/* ==========================================================================
   ACTIVE NAVIGATION MONITORS & THEME HANDLERS
   ========================================================================== */
function setupActiveNavObserver() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    if ('IntersectionObserver' in window && sections.length > 0) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.25,
            rootMargin: '-80px 0px -40% 0px' // Compensate navbar offset height
        });

        sections.forEach(sec => navObserver.observe(sec));
    }
}

function setupThemeToggler() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const toggleIcon = document.getElementById('theme-toggle-icon');
    const htmlElem = document.documentElement;
    const bodyElem = document.body;

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set theme
    if (savedTheme === 'light') {
        applyTheme('light');
    } else {
        applyTheme('dark'); // Default
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElem.getAttribute('data-bs-theme');
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    function applyTheme(theme) {
        htmlElem.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);

        if (theme === 'dark') {
            bodyElem.classList.add('dark-theme');
            bodyElem.classList.remove('light-theme');
            if (toggleIcon) toggleIcon.className = 'fa-solid fa-moon';
        } else {
            bodyElem.classList.add('light-theme');
            bodyElem.classList.remove('dark-theme');
            if (toggleIcon) toggleIcon.className = 'fa-solid fa-sun';
        }
    }
}

/* ==========================================================================
   SERVICE WORKER UNREGISTER (CLEANUP)
   ========================================================================== */
function removeServiceWorkers() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(registrations => {
            for (let registration of registrations) {
                registration.unregister().then(success => {
                    if (success) {
                        console.log('Active Service Worker successfully unregistered');
                    }
                });
            }
        });
    }
}
