const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('soulvale-theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', function() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('soulvale-theme', newTheme);
    this.style.animation = 'none';
    setTimeout(() => {
        this.style.animation = '';
    }, 10);
});

// Модальное окно для увеличения картинки
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.getElementById('closeModal');

function openModal(imageSrc) {
    modalImage.src = imageSrc;
    modal.classList.add('active');
}
window.openModal = openModal;

closeModal.addEventListener('click', function() {
    modal.classList.remove('active');
});
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// Плавающие символы на фоне
(function() {
    const canvas = document.getElementById('floatingSymbolsCanvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const PARTICLE_COUNT = 35;
    const SYMBOL = '⯌';
    
    function getParticleColor() {
        return htmlElement.getAttribute('data-theme') === 'dark' 
            ? 'rgba(255, 255, 255, 0.7)' 
            : 'rgba(0, 0, 0, 0.5)';
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: 16 + Math.random() * 20,
                opacity: 0.2 + Math.random() * 0.5,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            });
        }
    }

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
    }

    function updateParticles() {
        for (let p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        const color = getParticleColor();
        for (let p of particles) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.font = `${p.size}px 'Courier New', Courier, monospace`;
            ctx.fillStyle = color;
            ctx.globalAlpha = p.opacity;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(SYMBOL, 0, 0);
            ctx.restore();
        }
    }

    function animate() {
        updateParticles();
        drawParticles();
        requestAnimationFrame(animate);
    }

    const observer = new MutationObserver(() => {
        requestAnimationFrame(() => {
            drawParticles();
        });
    });
    observer.observe(htmlElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
})();