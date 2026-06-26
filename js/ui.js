/**
 * YAHIA AZAB PORTFOLIO - USER INTERFACE LOGIC
 * Manages custom cursor, preloader, and the interactive cyber terminal.
 */

function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const glow = document.getElementById('custom-cursor-glow');
    
    // Check if touch device - disable custom cursor
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice || !cursor || !glow) {
        if (cursor) cursor.style.display = 'none';
        if (glow) glow.style.display = 'none';
        return;
    }

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Custom animation frame loop for smooth lag effect
    function animateCursor() {
        // Linear interpolation for smooth lag
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
        glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;

        requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Hover triggers
    const hoverElements = 'a, button, input, textarea, select, .project-card, .cert-card, .theme-toggle-btn';
    
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverElements)) {
            document.body.classList.add('cursor-hovering');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverElements)) {
            document.body.classList.remove('cursor-hovering');
        }
    });
}

function initPreloader() {
    const preloader = document.getElementById('preloader');
    const bar = document.getElementById('preloader-bar');
    const percent = document.getElementById('preloader-percent');
    if (!preloader) return;

    // 👇 تأكد إن الصفحة في الأعلى من البداية
    window.scrollTo(0, 0);

    let width = 0;

    // Fake progress loading for visual effect
    const interval = setInterval(() => {
        width += Math.floor(Math.random() * 15) + 5;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(hidePreloader, 400);
        }
        if (bar) bar.style.width = width + '%';
        if (percent) percent.textContent = width + '%';
    }, 80);

    function hidePreloader() {
        // 👇 أرجع الصفحة لأعلى قبل إخفاء الـ preloader
        window.scrollTo(0, 0);
        
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        setTimeout(() => {
            preloader.remove();
        }, 600);
    }

    // Backup listener in case window loads slower
    window.addEventListener('load', () => {
        clearInterval(interval);
        if (bar) bar.style.width = '100%';
        if (percent) percent.textContent = '100%';
        
        // 👇 تأكد إن الصفحة في الأعلى
        window.scrollTo(0, 0);
        
        setTimeout(hidePreloader, 200);
    });
}

function initInteractiveTerminal() {
    const termBody = document.getElementById('terminal-body');
    const termInput = document.getElementById('terminal-command-input');
    
    if (!termInput || !termBody) return;

    const WELCOME_MSG = `Welcome to Yahia's Developer Terminal.
Type 'help' to see list of active commands.

Yahia@portfolio:~
> `;

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = termInput.value.trim().toLowerCase();
            termInput.value = '';
            
            // Log command in terminal
            appendTerminalLine(`Yahia@portfolio:~$ ${cmd}`, 'text-info');
            
            processCommand(cmd);
        }
    });

    function appendTerminalLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.textContent = text;
        termBody.appendChild(line);
        termBody.scrollTop = termBody.scrollHeight;
    }

    function processCommand(cmd) {
        switch (cmd) {
            case 'help':
                appendTerminalLine('Available Commands:');
                appendTerminalLine('  about      - Display Yahia\'s professional bio.');
                appendTerminalLine('  projects   - Output Yahia\'s project records.');
                appendTerminalLine('  skills     - Output the developer technical stack.');
                appendTerminalLine('  security   - Check secure backend architecture status.');
                appendTerminalLine('  clear      - Clear the console outputs.');
                appendTerminalLine('  contact    - Retrieve contact methods.');
                break;
                
            case 'about':
                appendTerminalLine('Name: Yahia Azab');
                appendTerminalLine('Role: Full Stack Web Developer & PHP Specialist');
                appendTerminalLine('Focus: Scalable backend logic, relational schemas, secure coding.');
                appendTerminalLine('Edu: Faculty of Science, Zagazig University (Computer Science).');
                break;
                
            case 'projects':
                appendTerminalLine('Retrieving portfolio repositories...');
                appendTerminalLine('  - Coffee Shop E-Commerce [PHP / MySQL]');
                appendTerminalLine('  - Pizza Restaurant Portal [PHP / AJAX]');
                appendTerminalLine('  - Tebyan Clinical E-Prescription [Secure PHP / RBAC]');
                appendTerminalLine('  - Grand Horizon Hotel Reservation [MySQL Transactions]');
                appendTerminalLine('  - Le Petit Bakery Catalog [PHP MVC]');
                appendTerminalLine('  - Timbo Lounge table planner [CSS Glassmorphism]');
                break;
                
            case 'skills':
                appendTerminalLine('Languages: PHP (OOP), Python, SQL, C++, JavaScript (ES6+), HTML5, CSS3.');
                appendTerminalLine('Engines: Django, Bootstrap 5, MySQL, PostgreSQL, XAMPP, Git/GitHub.');
                break;
                
            case 'security':
                appendTerminalLine('[SEC-CHECK] Scanning backend protocols...');
                appendTerminalLine('  - SQL Injection Prevention (PDO Prepared Statements): ACTIVE');
                appendTerminalLine('  - Cross-Site Request Forgery (CSRF Validation): ARMED');
                appendTerminalLine('  - Cross-Site Scripting (XSS Sanitization Filters): ENABLED');
                appendTerminalLine('  - Cryptographic Session Token Handling: ACTIVE');
                appendTerminalLine('  - Database Integrity constraints (InnoDB): SECURE');
                break;
                
            case 'contact':
                appendTerminalLine('Email: yahiaazab111@gmail.com');
                appendTerminalLine('GitHub: github.com/YahiaAzab111');
                appendTerminalLine('LinkedIn: linkedin.com/in/yahia-azab-b9977b347/');
                appendTerminalLine('WhatsApp: wa.me/+0201019318391');
                break;
                
            case 'clear':
                termBody.innerHTML = '';
                appendTerminalLine('Console cleared.');
                break;
                
            case '':
                break;
                
            default:
                appendTerminalLine(`Command not found: '${cmd}'. Type 'help' for options.`, 'text-danger');
        }
    }
}

window.initCustomCursor = initCustomCursor;
window.initPreloader = initPreloader;
window.initInteractiveTerminal = initInteractiveTerminal;
