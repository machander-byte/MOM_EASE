// Animation Controls for MomEase Kids Portal

document.addEventListener('DOMContentLoaded', function() {
    // Animation state
    let animationsEnabled = true;
    
    // Get all animated elements
    const animatedElements = document.querySelectorAll('[class*="bounce"], [class*="float"], [class*="pulse"], [class*="spin"], [class*="rotate"], [class*="color-change"], [class*="heartbeat"], [class*="wiggle"], [class*="zoom-in"], [class*="shake"], [class*="swing"], [class*="jelly"]');
    
    // Function to toggle animations
    function toggleAnimations() {
        animationsEnabled = !animationsEnabled;
        
        if (animationsEnabled) {
            // Enable animations
            animatedElements.forEach(element => {
                const classes = element.className.split(' ');
                classes.forEach(className => {
                    if (animationClasses.includes(className)) {
                        element.style.animationPlayState = 'running';
                    }
                });
            });
            
            // Update toggle button
            const toggleBtn = document.getElementById('animationToggle');
            if (toggleBtn) {
                toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
                toggleBtn.title = 'Pause Animations';
            }
        } else {
            // Disable animations
            animatedElements.forEach(element => {
                const classes = element.className.split(' ');
                classes.forEach(className => {
                    if (animationClasses.includes(className)) {
                        element.style.animationPlayState = 'paused';
                    }
                });
            });
            
            // Update toggle button
            const toggleBtn = document.getElementById('animationToggle');
            if (toggleBtn) {
                toggleBtn.innerHTML = '<i class="fas fa-play"></i>';
                toggleBtn.title = 'Play Animations';
            }
        }
    }
    
    // List of animation classes
    const animationClasses = [
        'bounce', 'float', 'pulse', 'spin', 'rotate', 'color-change',
        'heartbeat', 'wiggle', 'zoom-in', 'shake', 'swing', 'jelly'
    ];
    
    // Add animation toggle button
    function addAnimationToggle() {
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'animationToggle';
        toggleBtn.className = 'animation-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
        toggleBtn.title = 'Pause Animations';
        toggleBtn.addEventListener('click', toggleAnimations);
        
        document.body.appendChild(toggleBtn);
    }
    
    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-animation-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('pulse');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('pulse');
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.add('jelly');
            setTimeout(() => {
                this.classList.remove('jelly');
            }, 800);
        });
    });
    
    // Add animation to hero section
    function animateHeroSection() {
        const heroIcons = document.querySelectorAll('.hero-animation i');
        heroIcons.forEach((icon, index) => {
            // Add different animations to each icon
            const animations = ['bounce', 'float', 'pulse', 'spin', 'rotate'];
            const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
            
            icon.classList.add(randomAnimation);
            icon.classList.add(`delay-${index % 5 + 1}`);
        });
    }
    
    // Add animation to feature icons
    function animateFeatureIcons() {
        const featureIcons = document.querySelectorAll('.animated-icon, .animated-icon-large, .animated-icon-extra-large');
        featureIcons.forEach((icon, index) => {
            // Add different animations to each icon
            const animations = ['wiggle', 'heartbeat', 'swing'];
            const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
            
            icon.classList.add(randomAnimation);
            icon.classList.add(`delay-${index % 5 + 1}`);
        });
    }
    
    // Initialize animations
    function initAnimations() {
        animateHeroSection();
        animateFeatureIcons();
        addAnimationToggle();
    }
    
    // Run initialization
    initAnimations();
    
    // Add animation controls to pages
    function addAnimationControls() {
        const controlsContainer = document.createElement('div');
        controlsContainer.className = 'animation-controls';
        controlsContainer.innerHTML = `
            <button id="playAllBtn"><i class="fas fa-play"></i> Play All</button>
            <button id="pauseAllBtn"><i class="fas fa-pause"></i> Pause All</button>
            <button id="speedUpBtn"><i class="fas fa-forward"></i> Speed Up</button>
            <button id="slowDownBtn"><i class="fas fa-backward"></i> Slow Down</button>
        `;
        
        // Add to dashboard and home page
        const dashboardContainer = document.querySelector('.dashboard-grid');
        const homeContainer = document.querySelector('.dashboard-grid');
        
        if (dashboardContainer) {
            dashboardContainer.parentNode.insertBefore(controlsContainer.cloneNode(true), dashboardContainer);
        }
        
        if (homeContainer && !dashboardContainer) {
            homeContainer.parentNode.insertBefore(controlsContainer, homeContainer);
        }
        
        // Add event listeners to control buttons
        document.addEventListener('click', function(e) {
            if (e.target.closest('#playAllBtn')) {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            } else if (e.target.closest('#pauseAllBtn')) {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'paused';
                });
            } else if (e.target.closest('#speedUpBtn')) {
                animatedElements.forEach(el => {
                    const currentDuration = parseFloat(getComputedStyle(el).animationDuration);
                    el.style.animationDuration = (currentDuration * 0.8) + 's';
                });
            } else if (e.target.closest('#slowDownBtn')) {
                animatedElements.forEach(el => {
                    const currentDuration = parseFloat(getComputedStyle(el).animationDuration);
                    el.style.animationDuration = (currentDuration * 1.2) + 's';
                });
            }
        });
    }
    
    // Add animation controls (optional)
    // addAnimationControls();
});

// Function to add animation to any element
function addAnimation(elementId, animationType, delay = 0) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add(animationType);
        if (delay > 0) {
            element.classList.add(`delay-${delay}`);
        }
    }
}

// Function to remove animation from any element
function removeAnimation(elementId, animationType) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove(animationType);
    }
}

// Function to trigger animation on click
function triggerAnimation(elementId, animationType, duration = 800) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add(animationType);
        setTimeout(() => {
            element.classList.remove(animationType);
        }, duration);
    }
}

// Function to create animated text
function createAnimatedText(text, containerId, animationType = 'fade-in') {
    const container = document.getElementById(containerId);
    if (container) {
        const words = text.split(' ');
        let html = '';
        
        words.forEach((word, index) => {
            html += `<span class="${animationType} delay-${index % 5 + 1}">${word}</span> `;
        });
        
        container.innerHTML = html;
    }
}

// Function to create animated counter
function createAnimatedCounter(elementId, start, end, duration = 2000) {
    const element = document.getElementById(elementId);
    if (element) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
}