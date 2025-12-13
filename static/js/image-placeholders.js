// Image Placeholder Generator for MomEase Portal
// This script creates colorful placeholders for images that don't exist yet

document.addEventListener('DOMContentLoaded', function() {
    // Function to create a colorful placeholder
    function createPlaceholder(width, height, text = 'Image') {
        // Create canvas
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        // Generate random vibrant colors
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFBE0B', '#FB5607',
            '#FF006E', '#8338EC', '#3A86FF', '#38B000', '#9EF01A'
        ];
        
        // Draw background with gradient
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, colors[Math.floor(Math.random() * colors.length)]);
        gradient.addColorStop(1, colors[Math.floor(Math.random() * colors.length)]);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // Draw border
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, width - 4, height - 4);
        
        // Draw text
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Adjust font size based on dimensions
        let fontSize = Math.min(width, height) / 8;
        ctx.font = `${fontSize}px Arial`;
        ctx.fillText(text, width / 2, height / 2);
        
        // Add smaller dimension text
        fontSize = Math.min(width, height) / 12;
        ctx.font = `bold ${fontSize}px Arial`;
        ctx.fillText(`${width}×${height}`, width / 2, height / 2 + fontSize * 1.5);
        
        return canvas.toDataURL();
    }
    
    // Replace missing images with placeholders
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Check if image failed to load
        img.addEventListener('error', function() {
            const width = this.width || 200;
            const height = this.height || 200;
            const altText = this.alt || 'Image';
            
            // Create placeholder
            this.src = createPlaceholder(width, height, altText);
            this.classList.add('placeholder-image');
        });
        
        // Also check immediately if image is already broken
        if (!img.complete || img.naturalHeight === 0) {
            const width = img.width || 200;
            const height = img.height || 200;
            const altText = img.alt || 'Image';
            
            // Create placeholder
            img.src = createPlaceholder(width, height, altText);
            img.classList.add('placeholder-image');
        }
    });
    
    // Add CSS for placeholder images
    const style = document.createElement('style');
    style.textContent = `
        .placeholder-image {
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
        }
        
        .placeholder-image:hover {
            transform: scale(1.02);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }
    `;
    document.head.appendChild(style);
});

// Function to generate multiple placeholders at once
function generatePlaceholders(imageConfigs) {
    /*
    imageConfigs should be an array of objects like:
    [
        { id: 'hero-image', width: 800, height: 400, text: 'Hero' },
        { id: 'icon-1', width: 100, height: 100, text: 'Icon' }
    ]
    */
    
    imageConfigs.forEach(config => {
        const element = document.getElementById(config.id);
        if (element && element.tagName === 'IMG') {
            element.src = createPlaceholder(config.width, config.height, config.text);
            element.classList.add('placeholder-image');
        }
    });
}