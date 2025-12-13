// Kids & AI Animated Elements for MomEase Portal
document.addEventListener('DOMContentLoaded', function() {
    // Additional animated elements for kids and AI themes
    const additionalElements = [
        // Kids-related elements
        {emoji: '🎨', color: '#FF9AA2', delay: 0.2},
        {emoji: '🎭', color: '#FFB7B2', delay: 1.2},
        {emoji: '🎪', color: '#FFDAC1', delay: 2.2},
        {emoji: '🎯', color: '#E2F0CB', delay: 3.2},
        {emoji: '🏆', color: '#B5EAD7', delay: 4.2},
        {emoji: '🎸', color: '#C7CEEA', delay: 0.7},
        {emoji: '🎺', color: '#F8B195', delay: 1.7},
        {emoji: '🎮', color: '#F67280', delay: 2.7},
        {emoji: '🎲', color: '#9C89B8', delay: 3.7},
        {emoji: '🎳', color: '#F0A6CA', delay: 4.7},
        {emoji: '🎠', color: '#A0D2EB', delay: 1.1},
        {emoji: '🎨', color: '#B8E0D2', delay: 2.1},
        {emoji: '🎤', color: '#FFC8DD', delay: 3.1},
        {emoji: '📷', color: '#E2F0CB', delay: 4.1},
        {emoji: '🚴', color: '#D2DAFF', delay: 0.6},
        {emoji: '🚀', color: '#FF9AA2', delay: 1.6},
        {emoji: '🦕', color: '#B5EAD7', delay: 2.6},
        {emoji: '🦋', color: '#C7CEEA', delay: 3.6},
        
        // AI-related elements
        {emoji: '🔮', color: '#EFC7C2', delay: 0.4},
        {emoji: '💡', color: '#A7D3A6', delay: 1.4},
        {emoji: '⚡', color: '#F3EAC2', delay: 2.4},
        {emoji: '🌐', color: '#9C89B8', delay: 3.4},
        {emoji: '📈', color: '#F0A6CA', delay: 4.4},
        {emoji: '❄️', color: '#A6CFFF', delay: 0.9},
        {emoji: '⚙️', color: '#FFD1DC', delay: 1.9},
        {emoji: '📊', color: '#B0EACD', delay: 2.9},
        {emoji: '🛰️', color: '#D1B3FF', delay: 3.9},
        {emoji: '💾', color: '#FFE5B4', delay: 4.9},
        {emoji: '🧮', color: '#C1F0F6', delay: 1.3},
        {emoji: '🌐', color: '#E6E6FA', delay: 2.3}
    ];
    
    // Function to create animated elements
    function createAnimatedElement(elementData, container) {
        const element = document.createElement('div');
        element.className = 'fun-element dynamic';
        element.textContent = elementData.emoji;
        element.style.color = elementData.color;
        element.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        element.style.opacity = Math.random() * 0.4 + 0.4;
        
        // Random positioning
        element.style.left = (Math.random() * 80 + 5) + '%';
        element.style.top = (Math.random() * 80 + 5) + '%';
        
        // Random animation delay
        element.style.animationDelay = elementData.delay + 's';
        
        container.appendChild(element);
    }
    
    // Add elements to dashboard and home pages
    const containers = document.querySelectorAll('.container');
    containers.forEach(container => {
        // Add 5 random elements to each page
        for (let i = 0; i < 5; i++) {
            const randomElement = additionalElements[Math.floor(Math.random() * additionalElements.length)];
            createAnimatedElement(randomElement, container);
        }
    });
    
    // Add continuous animation for existing elements
    const existingElements = document.querySelectorAll('.fun-element:not(.dynamic)');
    existingElements.forEach(element => {
        // Add slight variations to make animations more interesting
        const variation = Math.random() * 2 - 1; // -1 to 1
        element.style.animationDuration = (6 + variation) + 's';
    });
});

// Function to add celebration effects
function addCelebrationEffect() {
    const container = document.querySelector('.container') || document.body;
    
    // Create confetti elements
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'celebration-element';
        confetti.textContent = ['🎉', '🎊', '✨', '🌟', '💫'][Math.floor(Math.random() * 5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.fontSize = (Math.random() * 20 + 10) + 'px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.opacity = '0.8';
        
        container.appendChild(confetti);
        
        // Animate confetti falling
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
        });
        
        // Remove element after animation
        animation.onfinish = () => confetti.remove();
    }
}

// Function to trigger celebration on special events
function triggerCelebration() {
    addCelebrationEffect();
    
    // Add temporary glow effect to page elements
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.add('glow-celebration');
        setTimeout(() => {
            card.classList.remove('glow-celebration');
        }, 2000);
    });
}

// Add CSS for celebration effects
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrateGlow {
        0% { box-shadow: 0 0 5px #fff, 0 0 10px #fff; }
        50% { box-shadow: 0 0 20px #ff6b6b, 0 0 30px #4ecdc4; }
        100% { box-shadow: 0 0 5px #fff, 0 0 10px #fff; }
    }
    
    .glow-celebration {
        animation: celebrateGlow 2s ease-in-out;
    }
`;
document.head.appendChild(style);