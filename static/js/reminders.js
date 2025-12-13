// Reminders functionality for MomEase Portal
// Provides soft, smooth reminder sounds and reminder management

// Audio context for playing sounds
let audioContext = null;
let audioContextInitialized = false;

// Function to initialize audio context on first user interaction
function initAudioContext() {
    if (!audioContextInitialized) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            audioContextInitialized = true;
            console.log('Audio context initialized');
            
            // Resume context if it's suspended
            if (audioContext.state === 'suspended') {
                audioContext.resume().then(() => {
                    console.log('Audio context resumed');
                }).catch(err => {
                    console.error('Error resuming audio context:', err);
                });
            }
        } catch (e) {
            console.error('Failed to initialize audio context:', e);
        }
    }
    return audioContext;
}

// Function to play a soft, smooth reminder sound
function playReminderSound() {
    try {
        // Initialize audio context if not already done
        initAudioContext();
        
        // Check if sound is enabled
        const soundEnabled = localStorage.getItem('reminderSoundEnabled') !== 'false';
        if (!soundEnabled) {
            console.log('Reminder sound is disabled');
            return;
        }
        
        // Try to use Web Audio API first
        if (audioContext) {
            // Small delay to ensure audio context is ready
            setTimeout(() => {
                try {
                    // Resume audio context if suspended (needed for some browsers)
                    if (audioContext.state === 'suspended') {
                        audioContext.resume();
                    }
                    
                    // Create a soft, pleasant sound using Web Audio API
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    // Configure oscillator for a soft chime sound
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5 note
                    
                    // Configure gain for a smooth fade in/out
                    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
                    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.05); // Fade in
                    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.45); // Sustain
                    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5); // Fade out
                    
                    // Connect nodes
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    // Play the sound
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.5); // Stop after 0.5 seconds
                    
                    console.log('Played soft reminder sound using Web Audio API');
                } catch (err) {
                    console.error('Error playing sound with Web Audio API:', err);
                    // Fallback to HTML5 Audio if Web Audio fails
                    console.log('Web Audio failed, using fallback');
                    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFd2xqZ2VjYF1bWVdVVFJQTkxKSERCPz07OTc1MzEwLi0rKSclIyEgHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEAAP79/Pv6+fj39vX08/Lx8O/u7ezr6uno5+bl5OPi4eDf3t3c29rZ2NfW1dTT0tHQz87NzMvKycjHxsXEw8LBwL++vby7urm4t7a1tLOysbCvrq2sq6qpqKempaSjoqGgn56dnJuamZiXlpWUk5KRkI+OjYyLiomIh4aFhIOCgYB/fn18e3p5eHd2dXRzcnFwb25tbGtqaWhnZmVkY2JhYF9eXVxbWllYV1ZVVFNSUVBPzk1MS0pJSEdGRURDQkFAPz49PDs6OTg3NjU0MzIxMC8uLSwrKikoJyYlJCMiISAfHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEA');
                    audio.play().catch(e => console.error('Fallback audio error:', e));
                }
            }, 10);
            return;
        }
        
        // Fallback to HTML5 Audio if Web Audio is not available
        console.log('Web Audio not available, using fallback');
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFd2xqZ2VjYF1bWVdVVFJQTkxKSERCPz07OTc1MzEwLi0rKSclIyEgHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEAAP79/Pv6+fj39vX08/Lx8O/u7ezr6uno5+bl5OPi4eDf3t3c29rZ2NfW1dTT0tHQz87NzMvKycjHxsXEw8LBwL++vby7urm4t7a1tLOysbCvrq2sq6qpqKempaSjoqGgn56dnJuamZiXlpWUk5KRkI+OjYyLiomIh4aFhIOCgYB/fn18e3p5eHd2dXRzcnFwb25tbGtqaWhnZmVkY2JhYF9eXVxbWllYV1ZVVFNSUVBPzk1MS0pJSEdGRURDQkFAPz49PDs6OTg3NjU0MzIxMC8uLSwrKikoJyYlJCMiISAfHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEA');
        audio.play().catch(e => console.error('Fallback audio error:', e));
    } catch (error) {
        console.error('Error playing reminder sound:', error);
    }
}

// Function to play a gentle notification sound
function playNotificationSound() {
    try {
        // Initialize audio context if not already done
        initAudioContext();
        
        // Check if sound is enabled
        const soundEnabled = localStorage.getItem('reminderSoundEnabled') !== 'false';
        if (!soundEnabled) {
            return;
        }
        
        // Try to use Web Audio API first
        if (audioContext) {
            // Small delay to ensure audio context is ready
            setTimeout(() => {
                try {
                    // Resume audio context if suspended (needed for some browsers)
                    if (audioContext.state === 'suspended') {
                        audioContext.resume();
                    }
                    
                    // Create a gentle "ping" sound
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    // Configure for a gentle ping
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // A5 note
                    
                    // Configure gain for a short, gentle sound
                    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
                    gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.01); // Quick fade in
                    gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1); // Very short sustain
                    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.15); // Quick fade out
                    
                    // Connect nodes
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    // Play the sound
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.15); // Stop after 0.15 seconds
                    
                    console.log('Played notification sound using Web Audio API');
                } catch (err) {
                    console.error('Error playing notification sound with Web Audio API:', err);
                    // Fallback to HTML5 Audio if Web Audio fails
                    console.log('Web Audio failed for notification, using fallback');
                    const audio = new Audio('data:audio/wav;base64,UklGRnwGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFd2xqZ2VjYF1bWVdVVFJQTkxKSERCPz07OTc1MzEwLi0rKSclIyEgHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEA');
                    audio.play().catch(e => console.error('Fallback notification audio error:', e));
                }
            }, 10);
            return;
        }
        
        // Fallback to HTML5 Audio if Web Audio is not available
        console.log('Web Audio not available for notification, using fallback');
        const audio = new Audio('data:audio/wav;base64,UklGRnwGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFd2xqZ2VjYF1bWVdVVFJQTkxKSERCPz07OTc1MzEwLi0rKSclIyEgHh0cGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEA');
        audio.play().catch(e => console.error('Fallback notification audio error:', e));
    } catch (error) {
        console.error('Error playing notification sound:', error);
    }
}

// Function to schedule a reminder
function scheduleReminder(reminder) {
    // Calculate time until reminder
    const reminderTime = new Date(reminder.datetime).getTime();
    const currentTime = new Date().getTime();
    const timeUntilReminder = reminderTime - currentTime;
    
    // Schedule the reminder if it's in the future
    if (timeUntilReminder > 0) {
        setTimeout(() => {
            showReminderNotification(reminder);
            playReminderSound();
        }, timeUntilReminder);
        
        console.log(`Scheduled reminder "${reminder.title}" for ${new Date(reminder.datetime)}`);
    }
}

// Function to show a reminder notification
function showReminderNotification(reminder) {
    // Check if browser supports notifications
    if ('Notification' in window) {
        // Request permission if not already granted
        if (Notification.permission === 'granted') {
            createNotification(reminder);
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    createNotification(reminder);
                }
            });
        }
    } else {
        // Fallback to alert if notifications aren't supported
        alert(`Reminder: ${reminder.title}\n${reminder.description || ''}`);
    }
}

// Function to create a browser notification
function createNotification(reminder) {
    const options = {
        body: reminder.description || 'Time for your reminder',
        icon: '../static/images/favicon.ico',
        badge: '../static/images/favicon.ico',
        tag: 'momease-reminder',
        renotify: true
    };
    
    const notification = new Notification(`Reminder: ${reminder.title}`, options);
    
    // Handle notification click
    notification.onclick = function() {
        window.focus();
        this.close();
    };
}

// Function for testing sounds
function testSounds() {
    console.log('Testing reminder sound...');
    playReminderSound();
    
    setTimeout(() => {
        console.log('Testing notification sound...');
        playNotificationSound();
    }, 1000);
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        playReminderSound,
        playNotificationSound,
        scheduleReminder,
        showReminderNotification,
        testSounds
    };
}

// Also make functions available globally for testing
window.playReminderSound = playReminderSound;
window.playNotificationSound = playNotificationSound;
window.testSounds = testSounds;