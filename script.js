// 1. Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    // Smooth follow for the outer ring
    cursor.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    // Instant follow for the inner dot
    cursorDot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
});

// Add hover effect for all interactive elements (buttons, links, inputs, textareas)
const interactives = document.querySelectorAll('button, li, a, input, textarea');
interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '50px';
        cursor.style.height = '50px';
        cursor.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
        cursor.style.borderColor = 'rgba(59, 130, 246, 0.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '30px';
        cursor.style.height = '30px';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.borderColor = '#3b82f6';
    });
});


// 2. AI Neural Network Background (Canvas Particles)
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
setCanvasSize();

let particlesArray = [];
// Adjust particle count based on screen size for performance
const numberOfParticles = window.innerWidth < 768 ? 50 : 120;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1; // 1px to 3px
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    
    draw() {
        ctx.fillStyle = 'rgba(59, 130, 246, 0.8)'; // Blue nodes
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        // Draw connecting lines if nodes are close enough
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) {
                ctx.beginPath();
                // Line opacity depends on distance
                ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distance/120})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener('resize', () => {
    setCanvasSize();
    initParticles();
});


// 3. GSAP Entry Animations
// Nav drops down
gsap.from('.nav-animate', { 
    y: -100, 
    opacity: 0, 
    duration: 1, 
    ease: "power3.out", 
    delay: 0.2 
});

// Hero content staggers up
gsap.from('.hero-item', { 
    y: 40, 
    opacity: 0, 
    duration: 1, 
    stagger: 0.2, 
    ease: "power3.out", 
    delay: 0.5 
});

// 4. Seamless Form Submission Handling (AJAX)
const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');

if (contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop the default Formspree redirect
        
        // 1. Show loading state on button
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            // 2. Send data to Formspree silently
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // 3. Success! Show the toast notification
                toast.classList.remove('translate-y-24', 'opacity-0');
                contactForm.reset(); // Clear the form inputs
                
                // Hide toast automatically after 4 seconds
                setTimeout(() => {
                    toast.classList.add('translate-y-24', 'opacity-0');
                }, 4000);
            } else {
                alert("Oops! There was a problem submitting your form. Please try again.");
            }
        } catch (error) {
            alert("Network error. Please check your connection and try again.");
        } finally {
            // 4. Restore the button to its original state
            submitBtn.innerText = originalBtnText;
            submitBtn.style.opacity = '1';
            submitBtn.disabled = false;
        }
    });
}