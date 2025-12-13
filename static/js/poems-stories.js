// Poems & Stories functionality for MomEase
// Preload voices when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Preload voices for text-to-speech
    if ('speechSynthesis' in window) {
        // Trigger voice loading
        window.speechSynthesis.getVoices();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Store generated content in localStorage for demo purposes
    let poems = JSON.parse(localStorage.getItem('poems')) || [];
    let stories = JSON.parse(localStorage.getItem('stories')) || [];
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    // Check if we're running in a browser with file:// protocol
    const isLocalFile = window.location.protocol === 'file:';
    
    // Current speech utterance for control
    let currentUtterance = null;
    
    // DOM Elements
    const poemForm = document.getElementById('poemForm');
    const storyForm = document.getElementById('storyForm');
    const poemsList = document.getElementById('poemsList');
    const storiesList = document.getElementById('storiesList');
    const favoritesList = document.getElementById('favoritesList');
    const sidebarFavorites = document.getElementById('sidebarFavorites');
    const poemModal = document.getElementById('poemModal');
    const storyModal = document.getElementById('storyModal');
    const modalPoemContent = document.getElementById('modalPoemContent');
    const modalStoryContent = document.getElementById('modalStoryContent');
    const poemModalLabel = document.getElementById('poemModalLabel');
    const storyModalLabel = document.getElementById('storyModalLabel');
    const audioPlayer = document.getElementById('audioPlayer');
    const playButton = document.getElementById('playButton');
    const pauseButton = document.getElementById('pauseButton');
    const stopButton = document.getElementById('stopButton');
    const currentPoem = document.getElementById('currentPoem');
    
    // Initialize the page
    function init() {
        renderPoems();
        renderStories();
        renderFavorites();
        renderSidebarFavorites();
        
        // Event listeners
        if (poemForm) poemForm.addEventListener('submit', generatePoem);
        if (storyForm) storyForm.addEventListener('submit', generateStory);
        
        // Audio controls
        if (playButton) playButton.addEventListener('click', playAudio);
        if (pauseButton) pauseButton.addEventListener('click', pauseAudio);
        if (stopButton) stopButton.addEventListener('click', stopAudio);
        
        // Show warning if running locally without server
        if (isLocalFile) {
            showNotification('Note: For full functionality, please run this with a web server. Some features may be limited.', 'info');
        }
        
        // Check if speech synthesis is supported
        if (!('speechSynthesis' in window)) {
            showNotification('Text-to-speech is not supported in your browser. For full audio functionality, please use Chrome, Firefox, or Edge.', 'warning');
        }
    }
    
    // Generate a story using the AI API
    async function generateStory(e) {
        e.preventDefault();
        
        const formData = new FormData(storyForm);
        const childName = formData.get('childName') || 'Little One';
        const age = parseInt(formData.get('age')) || 5;
        const theme = formData.get('theme') || '';
        const language = formData.get('language') || 'English';
        
        try {
            // Show loading indicator
            const submitButton = storyForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            submitButton.disabled = true;
            
            // If running locally without server, show demo content
            if (isLocalFile) {
                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Create demo story based on selected language
                const demoStory = createDemoStory(childName, age, theme, language);
                
                // Add to stories array
                const story = {
                    id: Date.now(),
                    title: demoStory.title,
                    content: demoStory.content,
                    theme: demoStory.theme,
                    age: demoStory.age_group,
                    language: demoStory.language,
                    childName: childName,
                    createdAt: new Date().toISOString()
                };
                
                stories.unshift(story);
                localStorage.setItem('stories', JSON.stringify(stories));
                renderStories();
                renderSidebarFavorites();
                
                // Show success message
                showNotification('Demo story generated successfully!', 'success');
            } else {
                // Call the AI API
                const response = await fetch('/api/story', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        childName: childName,
                        age: age,
                        theme: theme,
                        language: language
                    })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Add to stories array
                    const story = {
                        id: Date.now(),
                        title: result.data.title,
                        content: result.data.content,
                        theme: result.data.theme,
                        age: result.data.age_group,
                        language: result.data.language,
                        childName: childName,
                        createdAt: new Date().toISOString()
                    };
                    
                    stories.unshift(story);
                    localStorage.setItem('stories', JSON.stringify(stories));
                    renderStories();
                    renderSidebarFavorites();
                    
                    // Show success message
                    showNotification('Story generated successfully!', 'success');
                } else {
                    showNotification('Error generating story: ' + result.message, 'error');
                }
            }
        } catch (error) {
            // Handle offline/demo mode
            if (isLocalFile) {
                showNotification('Running in demo mode. Features are limited but you can see how it works!', 'info');
                
                // Create demo story based on selected language
                const demoStory = createDemoStory(childName, age, theme, language);
                
                // Add to stories array
                const story = {
                    id: Date.now(),
                    title: demoStory.title,
                    content: demoStory.content,
                    theme: demoStory.theme,
                    age: demoStory.age_group,
                    language: demoStory.language,
                    childName: childName,
                    createdAt: new Date().toISOString()
                };
                
                stories.unshift(story);
                localStorage.setItem('stories', JSON.stringify(stories));
                renderStories();
                renderSidebarFavorites();
            } else {
                showNotification('Network error. Please try again.', 'error');
                console.error('Error generating story:', error);
            }
        } finally {
            // Reset button
            const submitButton = storyForm.querySelector('button[type="submit"]');
            submitButton.innerHTML = '<i class="fas fa-book"></i> Generate Story';
            submitButton.disabled = false;
        }
    }
    
    // Generate a poem using the AI API
    async function generatePoem(e) {
        e.preventDefault();
        
        const formData = new FormData(poemForm);
        const childName = formData.get('childName') || 'Little One';
        const age = parseInt(formData.get('age')) || 5;
        const theme = formData.get('theme') || '';
        const language = formData.get('language') || 'English';
        
        try {
            // Show loading indicator
            const submitButton = poemForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            submitButton.disabled = true;
            
            // If running locally without server, show demo content
            if (isLocalFile) {
                // Simulate API delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Create demo poem based on selected language
                const demoPoem = createDemoPoem(childName, age, theme, language);
                
                // Add to poems array
                const poem = {
                    id: Date.now(),
                    title: demoPoem.title,
                    content: demoPoem.content,
                    theme: demoPoem.theme,
                    age: demoPoem.age_group,
                    language: demoPoem.language,
                    childName: childName,
                    createdAt: new Date().toISOString()
                };
                
                poems.unshift(poem);
                localStorage.setItem('poems', JSON.stringify(poems));
                renderPoems();
                renderSidebarFavorites();
                
                // Show success message
                showNotification('Demo poem generated successfully!', 'success');
            } else {
                // Call the AI API
                const response = await fetch('/api/poem', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        childName: childName,
                        age: age,
                        theme: theme,
                        language: language
                    })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Add to poems array
                    const poem = {
                        id: Date.now(),
                        title: result.data.title,
                        content: result.data.content,
                        theme: result.data.theme,
                        age: result.data.age_group,
                        language: result.data.language,
                        childName: childName,
                        createdAt: new Date().toISOString()
                    };
                    
                    poems.unshift(poem);
                    localStorage.setItem('poems', JSON.stringify(poems));
                    renderPoems();
                    renderSidebarFavorites();
                    
                    // Show success message
                    showNotification('Poem generated successfully!', 'success');
                } else {
                    showNotification('Error generating poem: ' + result.message, 'error');
                }
            }
        } catch (error) {
            // Handle offline/demo mode
            if (isLocalFile) {
                showNotification('Running in demo mode. Features are limited but you can see how it works!', 'info');
                
                // Create demo poem based on selected language
                const demoPoem = createDemoPoem(childName, age, theme, language);
                
                // Add to poems array
                const poem = {
                    id: Date.now(),
                    title: demoPoem.title,
                    content: demoPoem.content,
                    theme: demoPoem.theme,
                    age: demoPoem.age_group,
                    language: demoPoem.language,
                    childName: childName,
                    createdAt: new Date().toISOString()
                };
                
                poems.unshift(poem);
                localStorage.setItem('poems', JSON.stringify(poems));
                renderPoems();
                renderSidebarFavorites();
            } else {
                showNotification('Network error. Please try again.', 'error');
                console.error('Error generating poem:', error);
            }
        } finally {
            // Reset button
            const submitButton = poemForm.querySelector('button[type="submit"]');
            submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Generate Poem';
            submitButton.disabled = false;
        }
    }
    
    // Render poems list
    function renderPoems() {
        if (!poemsList) return;
        
        if (poems.length === 0) {
            // Check if we already have sample content
            const hasSampleContent = poemsList.querySelector('.content-item.poem-item');
            if (!hasSampleContent) {
                poemsList.innerHTML = `
                    <div class="content-item poem-item">
                        <div class="d-flex justify-content-between">
                            <h6><i class="fas fa-feather-alt text-danger me-2"></i> Welcome to Poems & Stories</h6>
                            <span class="badge badge-poem">Sample</span>
                        </div>
                        <p class="mb-2">Generate personalized poems for your children using our AI-powered tool</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">Try generating your first poem!</small>
                            <div>
                                <button class="btn btn-sm btn-outline-primary" onclick="switchToGenerator('poem')">
                                    <i class="fas fa-plus"></i> Create Poem
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }
            return;
        }
        
        poemsList.innerHTML = poems.map(poem => `
            <div class="content-item poem-item">
                <div class="d-flex justify-content-between">
                    <h6><i class="fas fa-feather-alt text-danger me-2"></i> ${poem.title}</h6>
                    <span class="badge badge-poem">Poem</span>
                </div>
                <p class="mb-2">${poem.childName ? `For ${poem.childName}` : ''} ${poem.theme ? `(${poem.theme})` : ''} [${poem.language}]</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">Created: ${formatDate(poem.createdAt)}</small>
                    <div>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${poem.id}, 'poem')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-success me-1" onclick="listenToPoem(${poem.id})">
                            <i class="fas fa-volume-up"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleFavorite(${poem.id}, 'poem')">
                            <i class="fas fa-heart${isFavorite(poem.id) ? '' : '-o'}"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteContent(${poem.id}, 'poem')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Render stories list
    function renderStories() {
        if (!storiesList) return;
        
        if (stories.length === 0) {
            // Check if we already have sample content
            const hasSampleContent = storiesList.querySelector('.content-item.story-item');
            if (!hasSampleContent) {
                storiesList.innerHTML = `
                    <div class="content-item story-item">
                        <div class="d-flex justify-content-between">
                            <h6><i class="fas fa-book text-success me-2"></i> Welcome to Stories</h6>
                            <span class="badge badge-story">Sample</span>
                        </div>
                        <p class="mb-2">Create engaging stories tailored to your child's interests and age</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">Try generating your first story!</small>
                            <div>
                                <button class="btn btn-sm btn-outline-primary" onclick="switchToGenerator('story')">
                                    <i class="fas fa-plus"></i> Create Story
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }
            return;
        }
        
        storiesList.innerHTML = stories.map(story => `
            <div class="content-item story-item">
                <div class="d-flex justify-content-between">
                    <h6><i class="fas fa-book text-success me-2"></i> ${story.title}</h6>
                    <span class="badge badge-story">Story</span>
                </div>
                <p class="mb-2">${story.childName ? `For ${story.childName}` : ''} ${story.theme ? `(${story.theme})` : ''} [${story.language}]</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">Created: ${formatDate(story.createdAt)}</small>
                    <div>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${story.id}, 'story')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-success me-1" onclick="listenToStory(${story.id})">
                            <i class="fas fa-volume-up"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleFavorite(${story.id}, 'story')">
                            <i class="fas fa-heart${isFavorite(story.id) ? '' : '-o'}"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteContent(${story.id}, 'story')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Render favorites list
    function renderFavorites() {
        if (!favoritesList) return;
        
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p class="text-muted">No favorites yet. Heart some content!</p>';
            return;
        }
        
        favoritesList.innerHTML = favorites.map(item => {
            const isPoem = item.type === 'poem';
            const content = isPoem ? poems.find(p => p.id === item.id) : stories.find(s => s.id === item.id);
            
            if (!content) return '';
            
            return `
                <div class="content-item favorite-item">
                    <div class="d-flex justify-content-between">
                        <h6><i class="fas ${isPoem ? 'fa-feather-alt text-danger' : 'fa-book text-success'} me-2"></i> ${content.title}</h6>
                        <span class="badge ${isPoem ? 'badge-poem' : 'badge-story'}">${isPoem ? 'Poem' : 'Story'}</span>
                    </div>
                    <p class="mb-2">${content.childName ? `For ${content.childName}` : ''} ${content.theme ? `(${content.theme})` : ''} [${content.language}]</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">Created: ${formatDate(content.createdAt)}</small>
                        <div>
                            <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${content.id}, '${item.type}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${isPoem ? `<button class="btn btn-sm btn-outline-success me-1" onclick="listenToPoem(${content.id})">
                                <i class="fas fa-volume-up"></i>
                            </button>` : `<button class="btn btn-sm btn-outline-success me-1" onclick="listenToStory(${content.id})">
                                <i class="fas fa-volume-up"></i>
                            </button>`}
                            <button class="btn btn-sm btn-outline-danger" onclick="toggleFavorite(${content.id}, '${item.type}')">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // Render sidebar favorites
    function renderSidebarFavorites() {
        if (!sidebarFavorites) return;
        
        const favoriteItems = favorites.slice(0, 3); // Show only top 3 favorites
        
        if (favoriteItems.length === 0) {
            sidebarFavorites.innerHTML = '<p class="text-muted">No favorites yet.</p>';
            return;
        }
        
        sidebarFavorites.innerHTML = favoriteItems.map(item => {
            const isPoem = item.type === 'poem';
            const content = isPoem ? poems.find(p => p.id === item.id) : stories.find(s => s.id === item.id);
            
            if (!content) return '';
            
            return `
                <div class="content-item favorite-item mb-3">
                    <h6><i class="fas ${isPoem ? 'fa-feather-alt text-danger' : 'fa-book text-success'} me-2"></i> ${content.title}</h6>
                    <p class="small mb-2">${content.childName ? `For ${content.childName}` : ''} ${content.theme ? `(${content.theme})` : ''} [${content.language}]</p>
                    <div class="d-flex justify-content-between">
                        <small class="text-muted">${formatDate(content.createdAt)}</small>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${content.id}, '${item.type}')">
                            <i class="fas fa-eye"></i> ${isPoem ? 'Read' : 'View'}
                        </button>
                        <button class="btn btn-sm btn-outline-success" onclick="${isPoem ? `listenToPoem(${content.id})` : `listenToStory(${content.id})`}">
                            <i class="fas fa-volume-up"></i> Listen
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // View content in modal
    window.viewContent = function(id, type) {
        let content;
        if (type === 'poem') {
            content = poems.find(p => p.id === id);
        } else {
            content = stories.find(s => s.id === id);
        }
        
        if (content) {
            if (type === 'poem') {
                poemModalLabel.textContent = content.title;
                modalPoemContent.innerHTML = `
                    <p>${content.content.replace(/\n/g, '<br>')}</p>
                    <div class="mt-3">
                        <button class="btn btn-success" onclick="listenToPoem(${content.id})">
                            <i class="fas fa-volume-up"></i> Listen to Poem
                        </button>
                    </div>
                `;
                const modal = new bootstrap.Modal(document.getElementById('poemModal'));
                modal.show();
            } else {
                storyModalLabel.textContent = content.title;
                modalStoryContent.innerHTML = `
                    <p>${content.content.replace(/\n/g, '<br>')}</p>
                    <div class="mt-3">
                        <button class="btn btn-success" onclick="listenToStory(${content.id})">
                            <i class="fas fa-volume-up"></i> Listen to Story
                        </button>
                    </div>
                `;
                const modal = new bootstrap.Modal(document.getElementById('storyModal'));
                modal.show();
            }
        }
    };
    
    // Listen to poem (text-to-speech)
    window.listenToPoem = function(id) {
        const poem = poems.find(p => p.id === id);
        if (poem) {
            // Use Web Speech API for text-to-speech with language support
            speakText(poem.content, poem.title, poem.language);
        }
    };
    
    // Listen to story (text-to-speech)
    window.listenToStory = function(id) {
        const story = stories.find(s => s.id === id);
        if (story) {
            // Use Web Speech API for text-to-speech with language support
            speakText(story.content, story.title, story.language);
        }
    };
    
    // Get language code for speech synthesis
    function getSpeechLanguage(language) {
        const languageMap = {
            'English': 'en-US',
            'Hindi': 'hi-IN',
            'Telugu': 'te-IN'
        };
        return languageMap[language] || 'en-US';
    }
    
    // Text-to-speech function using Web Speech API with language support
    function speakText(text, title, language) {
        // Check if speech synthesis is supported
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            // Create a new speech utterance
            const utterance = new SpeechSynthesisUtterance(text);
            
            // Store current utterance for control
            currentUtterance = utterance;
            
            // Set speech properties
            utterance.rate = 1.0; // Normal speed
            utterance.pitch = 1.0; // Normal pitch
            utterance.volume = 1.0; // Max volume
            
            // Set language-specific voice if available
            const langCode = getSpeechLanguage(language);
            utterance.lang = langCode;
            
            // Try to find a voice for the specified language
            // Load voices if not already loaded
            let voices = window.speechSynthesis.getVoices();
            if (voices.length === 0) {
                // Voices might not be loaded yet, wait for them
                window.speechSynthesis.onvoiceschanged = function() {
                    voices = window.speechSynthesis.getVoices();
                    selectAppropriateVoice(voices, utterance, langCode, language);
                    
                    // Speak the text
                    window.speechSynthesis.speak(utterance);
                };
                return; // Exit early, will be called again when voices are loaded
            }
            
            selectAppropriateVoice(voices, utterance, langCode, language);
            
            // Event handlers
            utterance.onstart = function() {
                showNotification(`Playing "${title}" in ${language}...`, 'info');
                
                // Show audio controls
                if (audioPlayer) {
                    audioPlayer.style.display = 'block';
                    currentPoem.textContent = `${title} [${language}]`;
                }
                
                // Update button states
                playButton.disabled = true;
                pauseButton.disabled = false;
                stopButton.disabled = false;
            };
            
            utterance.onend = function() {
                showNotification(`Finished playing "${title}"`, 'success');
                
                // Hide audio controls after a delay
                setTimeout(() => {
                    if (audioPlayer) {
                        audioPlayer.style.display = 'none';
                    }
                }, 3000);
                
                // Update button states
                playButton.disabled = false;
                pauseButton.disabled = true;
                stopButton.disabled = true;
                
                // Clear current utterance
                currentUtterance = null;
            };
            
            utterance.onerror = function(event) {
                showNotification(`Error playing "${title}": ${event.error}`, 'error');
                
                // Update button states
                playButton.disabled = false;
                pauseButton.disabled = true;
                stopButton.disabled = true;
                
                // Clear current utterance
                currentUtterance = null;
            };
            
            // Speak the text
            window.speechSynthesis.speak(utterance);
        } else {
            // Fallback for browsers that don't support speech synthesis
            showNotification('Text-to-speech is not supported in your browser. Please try Chrome, Firefox, or Edge.', 'error');
            
            // Show audio controls for simulation
            if (audioPlayer) {
                audioPlayer.style.display = 'block';
                currentPoem.textContent = `${title} [${language}]`;
            }
            
            // Simulate playing
            playButton.disabled = true;
            pauseButton.disabled = false;
            stopButton.disabled = false;
        }
    }
    
    // Helper function to select appropriate voice
    function selectAppropriateVoice(voices, utterance, langCode, language) {
        // First, try to find an exact match
        let suitableVoice = voices.find(voice => voice.lang === langCode);
        
        // If no exact match, try to find a voice that starts with the same language code
        if (!suitableVoice) {
            suitableVoice = voices.find(voice => voice.lang.startsWith(langCode.split('-')[0]));
        }
        
        // Special handling for Telugu - try Hindi as fallback since they're both Indic languages
        if (!suitableVoice && language === 'Telugu') {
            suitableVoice = voices.find(voice => voice.lang === 'hi-IN') || 
                          voices.find(voice => voice.lang.startsWith('hi'));
        }
        
        // If still no voice, use the first available voice
        if (!suitableVoice && voices.length > 0) {
            suitableVoice = voices[0];
        }
        
        if (suitableVoice) {
            utterance.voice = suitableVoice;
            console.log(`Using voice: ${suitableVoice.name} (${suitableVoice.lang}) for ${language}`);
        } else {
            // Log available voices for debugging
            console.log('Available voices:', voices);
            console.log('Requested language:', langCode);
            showNotification(`No specific voice found for ${language}. Using default voice.`, 'info');
        }
    }
    
    // Enhanced audio control functions
    function playAudio() {
        // Resume speech if paused
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            showNotification('Resumed audio playback', 'info');
        } else if (currentUtterance) {
            // If we have a current utterance but it's not paused, it might have ended
            showNotification('Audio is already playing or has finished', 'info');
        } else {
            showNotification('No audio is currently playing. Select a poem or story to listen to.', 'info');
        }
        playButton.disabled = true;
        pauseButton.disabled = false;
    }
    
    function pauseAudio() {
        // Pause speech
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.pause();
            showNotification('Audio paused', 'info');
        } else {
            showNotification('No audio is currently playing', 'info');
        }
        playButton.disabled = false;
        pauseButton.disabled = true;
    }
    
    function stopAudio() {
        // Stop speech
        if (window.speechSynthesis.speaking || window.speechSynthesis.paused) {
            window.speechSynthesis.cancel();
            showNotification('Audio stopped', 'info');
        } else {
            showNotification('No audio is currently playing', 'info');
        }
        playButton.disabled = false;
        pauseButton.disabled = true;
        stopButton.disabled = true;
        if (audioPlayer) {
            audioPlayer.style.display = 'none';
        }
        // Clear current utterance
        currentUtterance = null;
    }
    
    // Toggle favorite status
    window.toggleFavorite = function(id, type) {
        const favoriteIndex = favorites.findIndex(fav => fav.id === id && fav.type === type);
        
        if (favoriteIndex >= 0) {
            // Remove from favorites
            favorites.splice(favoriteIndex, 1);
        } else {
            // Add to favorites
            favorites.push({ id, type });
        }
        
        localStorage.setItem('favorites', JSON.stringify(favorites));
        renderFavorites();
        renderSidebarFavorites();
        renderPoems(); // Update heart icons
        renderStories(); // Update heart icons
        
        showNotification(
            favoriteIndex >= 0 ? 'Removed from favorites' : 'Added to favorites', 
            'success'
        );
    };
    
    // Delete content
    window.deleteContent = function(id, type) {
        if (confirm('Are you sure you want to delete this content?')) {
            if (type === 'poem') {
                poems = poems.filter(p => p.id !== id);
                localStorage.setItem('poems', JSON.stringify(poems));
                renderPoems();
            } else {
                stories = stories.filter(s => s.id !== id);
                localStorage.setItem('stories', JSON.stringify(stories));
                renderStories();
            }
            
            // Also remove from favorites if present
            favorites = favorites.filter(fav => !(fav.id === id && fav.type === type));
            localStorage.setItem('favorites', JSON.stringify(favorites));
            renderFavorites();
            renderSidebarFavorites();
            
            showNotification('Content deleted successfully', 'success');
        }
    };
    
    // Check if content is favorited
    function isFavorite(id) {
        return favorites.some(fav => fav.id === id);
    }
    
    // Utility functions
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }
    
    // Switch to generator tab
    function switchToGenerator(type) {
        // Switch to the generator tab
        const triggerEl = document.querySelector('#generatorTabs button[data-bs-target="#' + (type === 'poem' ? 'poem' : 'story') + '-generator"]');
        if (triggerEl) {
            bootstrap.Tab.getInstance(triggerEl).show();
        }
        
        // Scroll to the generator section
        document.querySelector('.generator-form').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Make the function available globally
    window.switchToGenerator = switchToGenerator;
    
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'info'} position-fixed`;
        notification.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            border-radius: 10px;
        `;
        notification.innerHTML = message;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Initialize the page
    init();
});

// Add these new functions at the end of the file, before the init() call
    // Create demo story based on language
    function createDemoStory(childName, age, theme, language) {
        // Default to English if language is not recognized
        if (!['English', 'Hindi', 'Telugu'].includes(language)) {
            language = 'English';
        }
        
        const stories = {
            'English': {
                title: `The Great Adventure of ${childName}`,
                content: `Once upon a time, there lived a curious child named ${childName}. At ${age} years old, ${childName} loved to explore and discover new things. One sunny morning, something extraordinary happened that would lead to an adventure about ${theme || 'discovery'}.

As ${childName} was playing in the garden, they noticed a tiny door beneath the big oak tree. With excitement and a little bit of nervousness, ${childName} decided to open it. To their amazement, a friendly fairy named Sparkle emerged!

Sparkle explained that she needed help with a special mission related to ${theme || 'discovery'}. She had lost her magical ${theme || 'discovery'} crystal, which kept the kingdom joyful and bright. ${childName} bravely agreed to help, knowing that kindness and determination would guide them.

After searching high and low, ${childName} discovered the crystal hidden in a flower blossom. With the crystal restored, Sparkle's kingdom glowed with happiness once more. As a thank you, Sparkle granted ${childName} a special gift - the ability to find magic in everyday moments. And from that day forward, ${childName} saw the world with even more wonder and joy.

The adventure taught ${childName} that ${theme || 'discovery'} is a treasure worth embracing, and that even the smallest person can make the biggest difference. And they all lived happily ever after.`,
                theme: theme || 'adventure'
            },
            'Hindi': {
                title: `${childName} का महान एडवेंचर`,
                content: `एक समय था, एक उत्सुक बच्चा ${childName} रहता था। ${age} साल की उम्र में, ${childName} को नई चीज़ों की खोज करना और उन्हें समझना बहुत पसंद था। एक धूप भरी सुबह, कुछ असाधारण हुआ जो ${theme || 'खोज'} के बारे में एक साहसिक घटना का नेतृत्व करेगा।

जैसे ही ${childName} बगीचे में खेल रहा था, उसने महान बालूक वृक्ष के नीचे एक छोटा सा दरवाज़ा देखा। उत्तेजना और थोड़ी सी घबराहट के साथ, ${childName} ने इसे खोलने का फैसला किया। उसके आश्चर्य की बात यह थी कि एक मैत्रीपूर्ण परी नाम स्पार्कल निकली!

स्पार्कल ने समझाया कि उसे ${theme || 'खोज'} से संबंधित एक विशेष मिशन में मदद की आवश्यकता थी। उसने अपना जादुई ${theme || 'खोज'} क्रिस्टल खो दिया था जो राज्य को खुश और चमकदार बनाए रखता था। ${childName} ने साहस के साथ मदद करने के लिए सहमति दी, जानते हुए कि दया और दृढ़ निश्चय उनका मार्गदर्शन करेगा।

ऊपर और नीचे खोजने के बाद, ${childName} ने फूल के खिल में छिपे क्रिस्टल को खोज लिया। क्रिस्टल को बहाल करने के बाद, स्पार्कल का राज्य एक बार फिर से खुशी से चमक उठा। एक धन्यवाद के रूप में, स्पार्कल ने ${childName} को एक विशेष उपहार दिया - हर दिन के क्षणों में जादू ढूंढने की क्षमता। और उस दिन के बाद, ${childName} ने दुनिया को और अधिक आश्चर्य और खुशी के साथ देखा।

इस साहसिक घटना ने ${childName} को सिखाया कि ${theme || 'खोज'} एक खजाना है जिसे गले लगाने के लायक है, और कि यह कि सबसे छोटा व्यक्ति सबसे बड़ा अंतर कैसे ला सकता है। और वे सभी खुशी-खुशी हमेशा के लिए रहे।`,
                theme: theme || 'एडवेंचर'
            },
            'Telugu': {
                title: `${childName} యొక్క గ్రేట్ అడ్వెంచర్`,
                content: `ఒకప్పుడు ఉండేది, ఒక ఉత్సుకుడైన పిల్లవాడు ${childName} ఉండేవాడు. ${age} సంవత్సరాల వయస్సులో, ${childName} కొత్త విషయాలను అన్వేషించడం మరియు వాటిని అర్థం చేసుకోవడం చాలా ఇష్టపడేవాడు. ఒక వెలిగించే ఉదయం, ${theme || 'కనుగొనడం'} గురించిన ఒక అద్భుతమైన సాహసం జరిగింది.

${childName} తోటలో ఆడుకుంటున్నప్పుడు, అతను పెద్ద ఓక్ చెట్టు కింద ఒక చిన్న తలుపు గుర్తించాడు. ఉత్సాహం మరియు కొంచెం భయపడినట్లుగా, ${childName} దానిని తెరవడానికి నిర్ణయించుకున్నాడు. అతని ఆశ్చర్యానికి, స్పార్కిల్ అనే స్నేహిత పరి బయటకు వచ్చింది!

స్పార్కిల్ తనకు ${theme || 'కనుగొనడం'} సంబంధించి ప్రత్యేక మిషన్ లో సహాయం కావాలని వివరించింది. అది తన ${theme || 'కనుగొనడం'} అద్భుత రత్నాన్ని కోల్పోయింది, ఇది రాజ్యాన్ని సంతోషంగా మరియు ప్రకాశవంతంగా ఉంచేది. ${childName} దయ మరియు దృఢ సంకల్పం అతనిని మార్గదర్శకత్వం చేస్తుందని తెలుసుకొని సాహసంగా సహాయం చేయడానికి అంగీకరించాడు.

పైనుంచి మరియు కింద అన్వేషించిన తరువాత, ${childName} పువ్వు మొక్కలో దాగి ఉన్న రత్నాన్ని కనుగొన్నాడు. రత్నాన్ని పునరుద్ధరించిన తరువాత, స్పార్కిల్ యొక్క రాజ్యం మళ్ళీ సంతోషంతో మెరిసిపోయింది. కృతజ్ఞతలో, స్పార్కిల్ ${childName} కు ఒక ప్రత్యేక బహుమతిని ఇచ్చింది - ప్రతిరోజూ క్షణాలలో అద్భుతాన్ని కనుగొనే సామర్థ్యం. మరియు ఆ రోజు నుండి, ${childName} ప్రపంచాన్ని మరింత అద్భుతంగా మరియు సంతోషంగా చూశాడు.

ఈ సాహసం ${childName} కు ${theme || 'కనుగొనడం'} ఒక ఖజానా అని నేర్పింది, మరియు చిన్న వ్యక్తి కూడా పెద్ద తేడాను ఎలా తీసుకురావచ్చో చెప్పింది. మరియు వారంతా సంతోషంగా ఎప్పటికీ నివసింचారు.`,
                theme: theme || 'సాహసం'
            }
        };
        
        const story = stories[language];
        return {
            title: story.title,
            content: story.content,
            theme: story.theme,
            age_group: age <= 3 ? 'toddlers' : age <= 6 ? 'preschoolers' : 'school_age',
            complexity: age <= 3 ? 'simple' : age <= 6 ? 'moderate' : 'complex',
            language: language,
            generated_at: new Date().toISOString()
        };
    }
    
    // Create demo poem based on language
    function createDemoPoem(childName, age, theme, language) {
        // Default to English if language is not recognized
        if (!['English', 'Hindi', 'Telugu'].includes(language)) {
            language = 'English';
        }
        
        const poems = {
            'English': {
                title: `A Special Poem for ${childName}`,
                content: `${childName} is wonderful, so bright and true,
With a heart so kind and a smile so new,
Every day brings something fun to do,
Especially when the theme is ${theme || 'fun'}.

Learning and growing, laughing and playing,
Each moment with ${childName} is worth displaying.
In a world full of wonder, magic, and light,
${childName} makes everything feel just right.`,
                theme: theme || 'general'
            },
            'Hindi': {
                title: `${childName} के लिए एक विशेष कविता`,
                content: `${childName} अद्भुत है, इतना चमकदार और सच्चा,
एक दयालु हृदय और एक नई मुस्कान के साथ,
हर दिन कुछ मजेदार करने को लाता है,
खासकर जब विषय ${theme || 'मज़ा'} होता है।

सीखना और बढ़ना, हँसना और खेलना,
${childName} के साथ हर क्षण प्रदर्शित करने लायक है।
आश्चर्य, जादू और प्रकाश से भरी दुनिया में,
${childName} सब कुछ को सही महसूस कराता है।`,
                theme: theme || 'सामान्य'
            },
            'Telugu': {
                title: `${childName} కోసం ఒక ప్రత్యేక పద్యం`,
                content: `${childName} అద్భుతం, అంతగా ఉజ్జ్వలంగా మరియు నిజంగా,
ఒక దయాళువైన హృదయం మరియు కొత్త నవ్వుతో,
ప్రతి రోజూ చేయడానికి ఏదో ఒక మజా తీసుకురావడం,
ముఖ్యంగా విషయం ${theme || 'ఆనందం'} అయితే.

నేర్చుకోవడం మరియు పెరుగుతూ, నవ్వుతూ మరియు ఆడుతూ,
${childName} తో ప్రతి క్షణం ప్రదర్శించదగ్గది.
ఆశ్చర్యం, మాజిక్ మరియు కాంతితో కూడిన ప్రపంచంలో,
${childName} ప్రతిదాన్ని సరైన అనుభూతి కలిగిస్తాడు.`,
                theme: theme || 'సాధారణం'
            }
        };
        
        const poem = poems[language];
        return {
            title: poem.title,
            content: poem.content,
            theme: poem.theme,
            age_group: age <= 3 ? 'toddlers' : age <= 6 ? 'preschoolers' : 'school_age',
            complexity: age <= 3 ? 'simple' : age <= 6 ? 'moderate' : 'complex',
            language: language,
            generated_at: new Date().toISOString()
        };
    }
