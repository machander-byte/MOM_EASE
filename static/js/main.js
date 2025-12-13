// MomEase JavaScript Functions

// Language switching functionality
function switchLanguage(lang) {
    // In a real implementation, this would update the UI language
    const languageNames = {
        'en': 'English',
        'hi': 'हिंदी',
        'te': 'తెలుగు'
    };
    
    // Update the language dropdown text
    const langDropdown = document.getElementById('languageDropdown');
    if (langDropdown) {
        langDropdown.innerHTML = `<i class="fas fa-language"></i> ${languageNames[lang]}`;
    }
    
    // Show notification
    showNotification(`Language switched to ${languageNames[lang]}`, 'success');
    
    // In a real app, you would make an AJAX call to update the language preference
    // and reload content in the selected language
}

// Show notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Task completion toggle
function toggleTaskCompletion(checkbox) {
    const taskItem = checkbox.closest('.task-item');
    if (taskItem) {
        if (checkbox.checked) {
            taskItem.classList.add('completed');
        } else {
            taskItem.classList.remove('completed');
        }
    }
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners to task checkboxes
    const taskCheckboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            toggleTaskCompletion(this);
        });
    });
    
    // Initialize any charts if Chart.js is available
    if (typeof Chart !== 'undefined') {
        initializeCharts();
    }
});

// Initialize charts
function initializeCharts() {
    // Weekly progress chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Tasks Completed',
                    data: [5, 7, 6, 8, 4, 3, 6],
                    backgroundColor: 'rgba(78, 205, 196, 0.7)',
                    borderColor: 'rgba(78, 205, 196, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10
                    }
                }
            }
        });
    }
}

// Voice command simulation
function activateVoiceCommand() {
    showNotification('Voice command activated. Say your command...', 'info');
    
    // Simulate voice recognition
    setTimeout(() => {
        const commands = [
            "Show my kid's homework",
            "Generate bedtime story",
            "Switch to Telugu"
        ];
        
        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
        showNotification(`Voice command recognized: "${randomCommand}"`, 'success');
        
        // Process command
        if (randomCommand.includes('homework')) {
            window.location.href = '/routine/';
        } else if (randomCommand.includes('story')) {
            window.location.href = '/poems/';
        } else if (randomCommand.includes('Telugu')) {
            switchLanguage('te');
        }
    }, 2000);
}

// Export functions for global access
window.switchLanguage = switchLanguage;
window.showNotification = showNotification;
window.toggleTaskCompletion = toggleTaskCompletion;
window.activateVoiceCommand = activateVoiceCommand;