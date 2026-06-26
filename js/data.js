/**
 * YAHIA AZAB PORTFOLIO - CORE DATA ENGINE
 * Contains detailed structured data for projects, certificates, and testimonials.
 */

window.PROJECTS_DATA = [
    {
        id: "coffee-shop",
        title: "Coffee Shop E-Commerce Website",
        category: "fullstack",
        image: "assets/projects/coffee.webp",
        client: "Freelance Client / Java Aroma Inc.",
        description: "A premium, fully responsive e-commerce web platform for coffee beans and artisanal beverages with secure online payment flow.",
        problem: "The client was losing 40% of their mobile visitors due to a slow, non-responsive legacy website. They also suffered from manual inventory processing issues, leading to out-of-stock ordering.",
        solution: "Engineered a high-performance custom storefront utilizing Bootstrap 5 responsive layout and a raw PHP MVC backend. Integrated a database lock system for stock allocation during checkout, resolving out-of-stock race conditions.",
        technologies: ["PHP OOP", "MySQL", "JavaScript ES6", "Bootstrap 5", "Sessions API"],
        features: [
            "Real-time database inventory monitoring",
            "Secure session-based shopping cart",
            "Optimized search & product sorting filters",
            "Interactive checkout flow with receipt generator"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "pizza-restaurant",
        title: "Pizza Restaurant Ordering Portal",
        category: "fullstack",
        image: "assets/projects/pizza.webp",
        client: "Local Business / Pizzeria Bella",
        description: "An interactive restaurant menu and live order routing application connecting customers to kitchen dispatchers in real time.",
        problem: "The client needed a digital dispatch solution to bypass high fees of food delivery aggregator apps and track driver delivery timeframes effectively.",
        solution: "Built a customized server-side dispatcher application in PHP with MySQL. Implemented AJAX long-polling for real-time order dispatch notifications in the kitchen monitor panel, bypassing heavy external socket costs.",
        technologies: ["PHP Backend", "MySQL", "JavaScript AJAX", "Bootstrap 5", "Grid System"],
        features: [
            "Dynamic pizza builder (size, crust, toppings)",
            "Kitchen monitoring dashboard with alerts",
            "Order tracking statuses (Prepared, Cooking, Dispatched)",
            "Address lookup and delivery fee engine"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "tebyan-eprescription",
        title: "Tebyan E-Prescription System",
        category: "php",
        image: "assets/projects/supermarket.webp", /* Reusing supermarket.webp or placeholder */
        client: "Healthcare Lab / Zagazig Research Group",
        description: "A highly secure clinical portal for doctors to issues digital prescriptions and for pharmacies to safely verify and dispense medication.",
        problem: "Handwritten medical prescriptions were causing interpretation errors. Unregulated refills of chronic prescriptions posed pharmaceutical safety risks.",
        solution: "Designed a centralized medical records portal with role-based access control (RBAC). Implemented cryptographically generated unique tracking IDs for each prescription, preventing duplications or illegal prescription reuse.",
        technologies: ["PHP OOP", "MySQL Security", "RBAC", "Cryptographic Signatures", "PDF Generator"],
        features: [
            "Doctor, Pharmacist, and Patient dashboards",
            "Secure authentication and validation mechanisms",
            "Single-use drug dispensing QR/tracking validator",
            "Patient allergy records search tool"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "hotel-booking",
        title: "Grand Horizon Hotel Website",
        category: "fullstack",
        image: "assets/projects/hotel.webp",
        client: "Grand Horizon Group",
        description: "A dynamic lodging portal featuring room customization, reservation scheduling, and room service logging systems.",
        problem: "Double-booking of premium suites during tourist high-season caused client complaints and required customer support refunds.",
        solution: "Created a transaction-safe hotel database schema in MySQL using InnoDB row-level locking. Engineered a PHP booking algorithm that validates room availability in a single database transaction block.",
        technologies: ["PHP Backend", "MySQL Transactions", "Bootstrap 5 Utilities", "Flatpickr JS", "CSS Animations"],
        features: [
            "Transaction-safe room availability calendar",
            "Suite filtering by price, views, and amenities",
            "Responsive administrative room management module",
            "Automated PDF reservation confirmation via email"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "bakery-store",
        title: "Le Petit Bakery E-Commerce",
        category: "fullstack",
        image: "assets/projects/bakery.webp",
        client: "Le Petit Paris",
        description: "A visually premium website showcasing gourmet pastries, offering online pre-ordering, and cataloging custom-designed event cakes.",
        problem: "Gourmet products decay quickly; the bakery suffered from overproduction. Traditional orders via call-in resulted in long queues.",
        solution: "Developed an online pre-order booking catalog requiring orders 24 hours in advance. This allowed the bakers to prepare exact ingredient quotas, reducing waste by 25%.",
        technologies: ["PHP OOP", "MySQL", "JavaScript ES6", "CSS Grid Layout", "Bootstrap 5"],
        features: [
            "Pre-order daily quota limiting system",
            "Custom event cake designer selector",
            "Client dashboard history and reward points logs",
            "Responsive orders overview dashboard for bakers"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "timbo-cafe",
        title: "Timbo Lounge & Cafe Website",
        category: "php",
        image: "assets/projects/timpo.webp",
        client: "Timbo Lounge",
        description: "A cyber-aesthetic luxury site representing an upscale coffee lounge, integrating digital table reservation and event booking.",
        problem: "The client wanted a luxurious digital image to attract corporate bookings, with an automated mechanism to manage VIP tables.",
        solution: "Crafted a beautiful dark luxury web portal using custom CSS glassmorphism. Built a PHP scheduling engine that maps out tables in a digital floor plan and highlights VIP occupancies.",
        technologies: ["PHP Backend", "SQL Queries", "Glassmorphism UI", "Custom CSS Variables", "JS Parallax"],
        features: [
            "Interactive table mapping dashboard",
            "VIP reservation scheduler with duration control",
            "Special events dynamic manager",
            "Premium glassmorphic CSS aesthetic with layout animations"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "ecommerce-platform",
        title: "Apex E-Commerce Platform",
        category: "fullstack",
        image: "assets/projects/supermarket.webp",
        client: "Apex Retail Co.",
        description: "A high-performance online storefront featuring product catalogs, cart state management, checkout validation, and invoice logs.",
        problem: "A generic template store crashed under heavy loads. Slow page loads (5+ seconds) reduced overall client checkout retention.",
        solution: "Refactored the application catalog to use a custom PHP database wrapper, implementing database caching on heavy queries and lazy loading image lists. Reduced page loading time to 1.2 seconds.",
        technologies: ["PHP OOP Backend", "MySQL Optimization", "AJAX Cart", "Bootstrap Grid", "CSS Variable Themes"],
        features: [
            "Advanced database indexing for lightning search",
            "Dynamically updating AJAX cart counter",
            "Secure admin control dashboard to edit products",
            "Secure user profile credentials workspace"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    },
    {
        id: "inventor-of-web",
        title: "Inventor Of Web Portfolio Hub",
        category: "fullstack",
        image: "assets/projects/tim.webp",
        client: "Professional Developer Hub",
        description: "A showcase platform focused on compiling web development assets, tools, and technical reference structures.",
        problem: "The client was looking to create an educational repository of common PHP design patterns (MVC, Singleton, Factory) for junior developers.",
        solution: "Built a structured PHP code-library showcase portal. Implemented direct code parsing with visual syntax highlighting and built-in execution examples for each code design block.",
        technologies: ["PHP Patterns", "JavaScript Core", "Bootstrap 5 Framework", "HighlightJS Integration", "Responsive Layout"],
        features: [
            "Syntax-highlighted code showcase wrapper",
            "Interactive sandbox examples running secure scripts",
            "Topic filtering by Backend, Database, and Security patterns",
            "Search bar querying detailed code scripts"
        ],
        github: "https://github.com/YahiaAzab111",
        demo: "#"
    }
];

window.CERTIFICATES_DATA = [
    {
        id: "cert-ai-fundamentals",
        title: "Artificial Intelligence Fundamentals",
        issuer: "Cisco Academy / Partner",
        date: "2024",
        category: "AI & Data Science",
        image: "assets/certificates/cer1.png",
        credentialLink: "https://www.credly.com"
    },
    {
        id: "cert-ai-for-everyone",
        title: "AI For Everyone",
        issuer: "DeepLearning.AI / Coursera",
        date: "2024",
        category: "AI & Data Science",
        image: "assets/certificates/cer2.png",
        credentialLink: "https://coursera.org"
    },
    {
        id: "cert-nvidia-ai",
        title: "NVIDIA AI Certification",
        issuer: "NVIDIA Deep Learning Institute",
        date: "2025",
        category: "AI & Data Science",
        image: "assets/certificates/cer3.png",
        credentialLink: "https://nvidia.com"
    },
    {
        id: "cert-prompt-eng",
        title: "Prompt Engineering Certification",
        issuer: "AI Developer Institute",
        date: "2025",
        category: "AI & Data Science",
        image: "assets/certificates/cer1.png", /* Reusing placeholders */
        credentialLink: "#"
    },
    {
        id: "cert-python-essentials",
        title: "Python Essentials",
        issuer: "Python Institute / Cisco",
        date: "2024",
        category: "Programming",
        image: "assets/certificates/cer2.png",
        credentialLink: "#"
    },
    {
        id: "cert-data-science",
        title: "Data Science Fundamentals",
        issuer: "Cognitive Class / IBM",
        date: "2024",
        category: "AI & Data Science",
        image: "assets/certificates/cer3.png",
        credentialLink: "#"
    },
    {
        id: "cert-cybersecurity-fundamentals",
        title: "Cybersecurity Fundamentals",
        issuer: "Cisco Network Academy",
        date: "2025",
        category: "Cybersecurity",
        image: "assets/certificates/cer1.png",
        credentialLink: "#"
    },
    {
        id: "cert-cybersecurity-intro",
        title: "Cybersecurity Introduction",
        issuer: "Cisco Academy",
        date: "2024",
        category: "Cybersecurity",
        image: "assets/certificates/cer2.png",
        credentialLink: "#"
    },
    {
        id: "cert-cpp-programming",
        title: "C++ Certificate",
        issuer: "C++ Programming Institute",
        date: "2023",
        category: "Programming",
        image: "assets/certificates/cer3.png",
        credentialLink: "#"
    },
    {
        id: "cert-soft-skills",
        title: "Soft Skills Certificate",
        issuer: "National Training Institute (NTI)",
        date: "2025",
        category: "Professional",
        image: "assets/certificates/cer1.png",
        credentialLink: "#"
    },
    {
        id: "cert-english-it",
        title: "English for IT Professional",
        issuer: "Cisco Academy / Partner",
        date: "2024",
        category: "Professional",
        image: "assets/certificates/cer2.png",
        credentialLink: "#"
    },
    {
        id: "cert-sql-databases",
        title: "SQL & Relational Databases",
        issuer: "Oracle / Partner Academy",
        date: "2024",
        category: "Databases",
        image: "assets/certificates/cer3.png",
        credentialLink: "#"
    },
    {
        id: "cert-php-advanced",
        title: "Advanced PHP Programming & MVC",
        issuer: "NTI Training Program",
        date: "2025",
        category: "Programming",
        image: "assets/certificates/cer1.png",
        credentialLink: "#"
    },
    {
        id: "cert-git-github",
        title: "Version Control with Git & GitHub",
        issuer: "GitHub Global Academy",
        date: "2024",
        category: "Professional",
        image: "assets/certificates/cer2.png",
        credentialLink: "#"
    },
    {
        id: "cert-owasp-websec",
        title: "OWASP Top 10 Web Security",
        issuer: "Cisco Partner Hub",
        date: "2025",
        category: "Cybersecurity",
        image: "assets/certificates/cer3.png",
        credentialLink: "#"
    }
];

window.TESTIMONIALS_DATA = [
    {
        name: "Marcus Thorne",
        role: "CTO, Roastery Co. Logistics",
        content: "Yahia was extremely professional in handling the development of our backend inventory tracker. His knowledge of database structure in PostgreSQL and secure PHP code saved us days of debugging."
    },
    {
        name: "Sarah Jenkins",
        role: "Founder, Java Aroma Inc.",
        content: "The coffee shop e-commerce platform Yahia built for our shop operates flawlessly. The site loads extremely fast, works perfectly on mobile phones, and database integrations run securely."
    },
    {
        name: "Eng. Tarek Salem",
        role: "Senior Solutions Architect",
        content: "Yahia understands the principles of software engineering very well. He is communicative, responsive, and delivers clean, documented code that is very easy to scale."
    }
];
