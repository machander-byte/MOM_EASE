// Image Effects for MomEase Portal

document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to images
    const images = document.querySelectorAll('img');
    
    images.forEach(image => {
        // Add loading effect
        image.classList.add('image-shadow-soft');
        
        // Add hover effect
        image.addEventListener('mouseenter', function() {
            this.classList.add('image-shadow-medium');
            this.classList.remove('image-shadow-soft');
        });
        
        image.addEventListener('mouseleave', function() {
            this.classList.add('image-shadow-soft');
            this.classList.remove('image-shadow-medium');
        });
    });
    
    // Add click effect to module icons
    const moduleIcons = document.querySelectorAll('.module-icon');
    
    moduleIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.classList.add('image-border-primary');
            setTimeout(() => {
                this.classList.remove('image-border-primary');
            }, 500);
        });
    });
    
    // Add random animation to hero images
    const heroImages = document.querySelectorAll('.hero-image');
    
    heroImages.forEach(image => {
        // Randomly add floating or pulse animation
        const animations = ['floating-image', 'pulse'];
        const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
        image.classList.add(randomAnimation);
    });
    
    // Add lazy loading to images
    if ('loading' in HTMLImageElement.prototype) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.loading = 'lazy';
        });
    }
    
    // Add image preloading for better performance
    const imageSources = [
        'static/images/hero-family.png',
        'static/images/hero-kids.png',
        'static/images/kids-characters.png',
        'static/images/daily-routine.png',
        'static/images/progress-chart.png',
        'static/images/morning-routine.png',
        'static/images/homework-time.png',
        'static/images/dinner-time.png',
        'static/images/progress-illustration.png',
        'static/images/tip-illustration.png',
        'static/images/routine-icon.png',
        'static/images/poems-stories.png',
        'static/images/learning-corner.png',
        'static/images/parenting-zone.png',
        'static/images/family-management.png',
        'static/images/safety-sos.png',
        'static/images/language-flags.png',
        'static/images/ai-robot.png'
    ];
    
    // Preload images
    imageSources.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Function to change image on click (for interactive elements)
function changeImage(elementId, newSrc) {
    const element = document.getElementById(elementId);
    if (element) {
        element.src = newSrc;
        element.classList.add('pulse');
        setTimeout(() => {
            element.classList.remove('pulse');
        }, 300);
    }
}

// Function to cycle through images
function cycleImages(imageContainerId, imageSources) {
    const container = document.getElementById(imageContainerId);
    if (!container) return;
    
    let currentIndex = 0;
    const img = container.querySelector('img');
    
    if (!img) return;
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % imageSources.length;
        img.src = imageSources[currentIndex];
        img.classList.add('fade-in');
        setTimeout(() => {
            img.classList.remove('fade-in');
        }, 300);
    }, 3000);
}

// Add fade-in animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .fade-in {
        animation: fadeIn 0.3s ease-in-out;
    }
    
    .pulse {
        animation: pulse 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);