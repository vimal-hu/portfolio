// Initialize Typed.js for typing animation
if (document.querySelector('.typed')) {
    const typed = new Typed('.typed', {
        strings: [
            'Java Developer',
            
            'Full Stack Developer'
        ],
        typeSpeed: 80,
        backSpeed: 60,
        loop: true,
        backDelay: 1500
    });
}

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Mobile hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Advanced Custom Cursor Effect with Rainbow Colors
const cursor = {
    // Main cursor
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    speed: 0.2,
    
    // Trail cursor (secondary circle with more delay)
    trailX: 0,
    trailY: 0,
    trailTargetX: 0,
    trailTargetY: 0,
    trailSpeed: 0.08,
    
    // Color cycling
    colorIndex: 0,
    colors: [
        { main: '#3b82f6', trail: '#0099ff', glow: 'rgba(59, 130, 246, 0.8)' },      // Blue
        { main: '#00ff9f', trail: '#00ff88', glow: 'rgba(0, 255, 159, 0.8)' },       // Green
        { main: '#ff006e', trail: '#ff0099', glow: 'rgba(255, 0, 110, 0.8)' },       // Pink
        { main: '#ffd600', trail: '#ffed4e', glow: 'rgba(255, 214, 0, 0.8)' },       // Gold
        { main: '#ff10f0', trail: '#ff00ff', glow: 'rgba(255, 16, 240, 0.8)' },      // Purple
        { main: '#00d9ff', trail: '#00ffff', glow: 'rgba(0, 217, 255, 0.8)' },       // Cyan
    ],
    currentColor: { main: '#3b82f6', trail: '#0099ff', glow: 'rgba(59, 130, 246, 0.8)' },
    
    // State tracking
    isHovering: false,
    isClicking: false
};

// Create main cursor element
const cursorElement = document.createElement('div');
cursorElement.className = 'cursor-main';
document.body.appendChild(cursorElement);

// Create trail cursor element
const trailElement = document.createElement('div');
trailElement.className = 'cursor-trail';
document.body.appendChild(trailElement);

// Create inner dot
const cursorDot = document.createElement('div');
cursorDot.className = 'cursor-dot';
cursorElement.appendChild(cursorDot);

// Track mouse position
document.addEventListener('mousemove', (e) => {
    cursor.targetX = e.clientX;
    cursor.targetY = e.clientY;
    cursor.trailTargetX = e.clientX;
    cursor.trailTargetY = e.clientY;
    
    // Show cursor elements
    cursorElement.style.opacity = '1';
    trailElement.style.opacity = '1';
    
    // Create colorful drop particles more frequently
    if (Math.random() > 0.5) {
        createCursorParticle(e.clientX, e.clientY);
    }
});

// Hide cursor when mouse leaves
document.addEventListener('mouseleave', () => {
    cursorElement.style.opacity = '0';
    trailElement.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    cursorElement.style.opacity = '1';
    trailElement.style.opacity = '1';
});

// Mouse down effect
document.addEventListener('mousedown', () => {
    cursor.isClicking = true;
    cursorElement.classList.add('cursor-click');
    trailElement.classList.add('cursor-click');
});

// Mouse up effect
document.addEventListener('mouseup', () => {
    cursor.isClicking = false;
    cursorElement.classList.remove('cursor-click');
    trailElement.classList.remove('cursor-click');
});

// Create colorful drop particles with random colors
function createCursorParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    
    // Larger drops
    const size = Math.random() * 12 + 6;
    
    // Generate truly random vibrant colors
    const generateRandomColor = () => {
        const hue = Math.random() * 360;
        const saturation = Math.random() * 40 + 60;  // 60-100%
        const lightness = Math.random() * 30 + 50;   // 50-80%
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    };
    
    const color = generateRandomColor();
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = color;
    particle.style.borderRadius = '50%';
    particle.style.boxShadow = `
        0 0 ${size * 2}px ${color},
        0 0 ${size * 4}px ${color}80,
        inset -2px -2px ${size}px rgba(255,255,255,0.4)
    `;
    
    document.body.appendChild(particle);
    
    let opacity = 1;
    const duration = Math.random() * 800 + 800;  // 800-1600ms for flowing effect
    const startTime = Date.now();
    
    // More falling/drooping motion with slight horizontal drift
    const horizontalDrift = (Math.random() - 0.5) * 60;
    const fallSpeed = Math.random() * 1.5 + 1;
    
    const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;
        opacity = Math.max(0, 1 - progress);
        
        // Falling motion (downward) with horizontal drift
        const offsetX = horizontalDrift * progress * 0.8;
        const offsetY = progress * 180 * fallSpeed;
        
        particle.style.opacity = opacity;
        particle.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    animate();
}

// Color cycling animation
function updateCursorColor() {
    cursor.currentColor = cursor.colors[cursor.colorIndex];
    cursor.colorIndex = (cursor.colorIndex + 1) % cursor.colors.length;
    
    // Update main cursor border color
    cursorElement.style.borderColor = cursor.currentColor.main;
    cursorElement.style.boxShadow = `
        0 0 15px ${cursor.currentColor.glow},
        0 0 30px ${cursor.currentColor.glow},
        inset 0 0 15px ${cursor.currentColor.glow.replace('0.8)', '0.2)')}`
        .replace(/\n\s+/g, ' ');
    
    // Update trail cursor color
    trailElement.style.borderColor = cursor.currentColor.trail;
    trailElement.style.boxShadow = `
        0 0 10px ${cursor.currentColor.glow.replace('0.8)', '0.5)')},
        0 0 20px ${cursor.currentColor.glow.replace('0.8)', '0.3)')}`
        .replace(/\n\s+/g, ' ');
    
    // Update inner dot gradient
    cursorDot.style.background = `radial-gradient(circle, ${cursor.currentColor.main}, ${cursor.currentColor.trail})`;
}

// Start color cycling
setInterval(updateCursorColor, 400);

// Smooth animation loop using requestAnimationFrame
function animateCursor() {
    // Main cursor smooth movement
    cursor.x += (cursor.targetX - cursor.x) * cursor.speed;
    cursor.y += (cursor.targetY - cursor.y) * cursor.speed;
    
    // Trail cursor with more delay
    cursor.trailX += (cursor.trailTargetX - cursor.trailX) * cursor.trailSpeed;
    cursor.trailY += (cursor.trailTargetY - cursor.trailY) * cursor.trailSpeed;
    
    // Apply transform for performance
    cursorElement.style.transform = `translate(${cursor.x}px, ${cursor.y}px) translate(-50%, -50%)`;
    trailElement.style.transform = `translate(${cursor.trailX}px, ${cursor.trailY}px) translate(-50%, -50%)`;
    
    requestAnimationFrame(animateCursor);
}

// Start animation
animateCursor();

// Interactive element detection
const interactiveElements = document.querySelectorAll(
    'a, button, .btn, .skill-card, .project-card, input, textarea, .nav-link'
);

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.isHovering = true;
        cursorElement.classList.add('cursor-hover');
        trailElement.classList.add('cursor-hover');
        
        // Add different class for different element types
        if (element.classList.contains('skill-card') || element.classList.contains('project-card')) {
            cursorElement.classList.add('cursor-card-hover');
        }
    });

    element.addEventListener('mouseleave', () => {
        cursor.isHovering = false;
        cursorElement.classList.remove('cursor-hover');
        cursorElement.classList.remove('cursor-card-hover');
        trailElement.classList.remove('cursor-hover');
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Floating particles effect
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.opacity = 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.01;
    }
}

let particles = [];

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) {
        particles.push(new Particle(e.clientX, e.clientY));
    }
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.borderBottom = '1px solid rgba(59, 130, 246, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.borderBottom = '1px solid var(--border-color)';
        }
    });
}

// Active nav link indicator
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Responsive breakpoint listener
const mediaQuery = window.matchMedia('(max-width: 768px)');

function handleMediaChange(e) {
    if (e.matches) {
        // Mobile view
        navMenu?.classList.remove('active');
    }
}

mediaQuery.addListener(handleMediaChange);

// Prevent default right-click on images (optional)
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully!');
});

// Smooth parallax effect on hero section
const hero = document.querySelector('.hero');

if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}