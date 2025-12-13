// Creative & Interactive Elements for MomEase Kids Portal

document.addEventListener('DOMContentLoaded', function() {
    // Add interactive effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Add click effect
        card.addEventListener('click', function() {
            this.classList.add('pulse-icon');
            setTimeout(() => {
                this.classList.remove('pulse-icon');
            }, 1000);
        });
    });
    
    // Add interactive effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('click', function() {
            this.classList.add('spin-icon');
            setTimeout(() => {
                this.classList.remove('spin-icon');
            }, 500);
        });
    });
    
    // Add fun elements dynamically
    function addFunElements() {
        const elements = ['★', '❤', '🌙', '☁', '⭐', '🌈', '🦄', '🎈', '🎉', '🎊'];
        const container = document.querySelector('.dashboard-grid') || document.body;
        
        // Create 5 random fun elements
        for (let i = 0; i < 5; i++) {
            const element = document.createElement('div');
            element.className = 'fun-element';
            element.textContent = elements[Math.floor(Math.random() * elements.length)];
            element.style.left = Math.random() * 100 + '%';
            element.style.top = Math.random() * 100 + '%';
            element.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            element.style.animationDelay = Math.random() * 5 + 's';
            container.appendChild(element);
        }
    }
    
    // Add fun elements to the page
    addFunElements();
    
    // Add interactive greeting
    function interactiveGreeting() {
        const welcomeName = document.getElementById('welcomeName');
        if (welcomeName) {
            const greetings = [
                'Awesome', 'Super', 'Fantastic', 'Amazing', 'Wonderful', 
                'Brilliant', 'Incredible', 'Marvelous', 'Spectacular', 'Outstanding'
            ];
            
            setInterval(() => {
                const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
                welcomeName.textContent = randomGreeting + ' User';
                welcomeName.classList.add('rainbow-text');
                setTimeout(() => {
                    welcomeName.classList.remove('rainbow-text');
                }, 1000);
            }, 5000);
        }
    }
    
    // Start interactive greeting
    interactiveGreeting();
    
    // Add confetti effect on special actions
    function addConfetti() {
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        confettiContainer.style.position = 'fixed';
        confettiContainer.style.top = '0';
        confettiContainer.style.left = '0';
        confettiContainer.style.width = '100%';
        confettiContainer.style.height = '100%';
        confettiContainer.style.pointerEvents = 'none';
        confettiContainer.style.zIndex = '9999';
        document.body.appendChild(confettiContainer);
        
        const colors = ['#ff6b6b', '#4ecdc4', '#ffd166', '#9b5de5', '#f15bb5', '#00bbf9', '#00f5d4'];
        
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.position = 'absolute';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.opacity = Math.random() * 0.5 + 0.5;
            confettiContainer.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0,0.9,0.57,1)'
            });
            
            animation.onfinish = () => {
                confetti.remove();
            };
        }
        
        // Remove container after animation
        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }
    
    // Add confetti on special events
    const specialButtons = document.querySelectorAll('.btn-primary, .btn-success');
    specialButtons.forEach(button => {
        button.addEventListener('click', function() {
            addConfetti();
        });
    });
    
    // Add interactive progress bars
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            this.style.width = '100%';
        });
        
        bar.addEventListener('mouseleave', function() {
            // Reset to original width
            const originalWidth = this.style.width;
            this.style.width = originalWidth;
        });
    });
    
    // Add magic wand effect
    function addMagicWand() {
        const wand = document.createElement('div');
        wand.className = 'magic-wand';
        wand.innerHTML = '🪄';
        wand.style.position = 'fixed';
        wand.style.fontSize = '2rem';
        wand.style.pointerEvents = 'none';
        wand.style.zIndex = '10000';
        wand.style.transition = 'all 0.1s ease';
        document.body.appendChild(wand);
        
        document.addEventListener('mousemove', function(e) {
            wand.style.left = e.pageX + 'px';
            wand.style.top = e.pageY + 'px';
        });
        
        // Remove wand after 5 seconds
        setTimeout(() => {
            wand.remove();
        }, 5000);
    }
    
    // Add magic wand on special key press
    document.addEventListener('keydown', function(e) {
        if (e.key === 'm' || e.key === 'M') {
            addMagicWand();
        }
    });
    
    // Add interactive icons
    const icons = document.querySelectorAll('i[class*="fa-"]');
    icons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.classList.toggle('spin-icon');
            setTimeout(() => {
                this.classList.toggle('spin-icon');
            }, 1000);
        });
    });
});

// Function to trigger celebration effect
function celebrate() {
    // Add confetti
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    document.body.appendChild(confettiContainer);
    
    const colors = ['#ff6b6b', '#4ecdc4', '#ffd166', '#9b5de5', '#f15bb5', '#00bbf9', '#00f5d4'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confettiContainer.appendChild(confetti);
        
        // Animate confetti
        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0,0.9,0.57,1)'
        });
    }
    
    // Remove container after animation
    setTimeout(() => {
        confettiContainer.remove();
    }, 5000);
}

// Function to change theme
function changeTheme() {
    const root = document.documentElement;
    const themes = [
        { '--primary-color': '#ff6b6b', '--secondary-color': '#4ecdc4', '--accent-color': '#ffd166' },
        { '--primary-color': '#9b5de5', '--secondary-color': '#f15bb5', '--accent-color': '#fee440' },
        { '--primary-color': '#00bbf9', '--secondary-color': '#00f5d4', '--accent-color': '#9b5de5' },
        { '--primary-color': '#f15bb5', '--secondary-color': '#fee440', '--accent-color': '#00bbf9' }
    ];
    
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    
    for (const [property, value] of Object.entries(randomTheme)) {
        root.style.setProperty(property, value);
    }
}

// Function to add interactive speech bubble
function addSpeechBubble(text, element) {
    const bubble = document.createElement('div');
    bubble.className = 'speech-bubble';
    bubble.textContent = text;
    bubble.style.position = 'absolute';
    bubble.style.backgroundColor = '#fff';
    bubble.style.border = '2px solid #ff6b6b';
    bubble.style.borderRadius = '10px';
    bubble.style.padding = '10px';
    bubble.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    bubble.style.zIndex = '1000';
    bubble.style.maxWidth = '200px';
    bubble.style.fontSize = '0.9rem';
    
    // Position bubble near element
    const rect = element.getBoundingClientRect();
    bubble.style.left = rect.left + 'px';
    bubble.style.top = (rect.top - 50) + 'px';
    
    document.body.appendChild(bubble);
    
    // Remove bubble after 3 seconds
    setTimeout(() => {
        bubble.remove();
    }, 3000);
}