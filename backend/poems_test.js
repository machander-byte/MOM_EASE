// Poems & Stories functionality for MomEase
document.addEventListener('DOMContentLoaded', function() {
    // Store generated content in localStorage for demo purposes
    let poems = JSON.parse(localStorage.getItem('poems')) || [];
    let stories = JSON.parse(localStorage.getItem('stories')) || [];
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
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
            
            // Call the AI API
            const response = await fetch('/api/ai/poem', {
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
        } catch (error) {
            showNotification('Network error. Please try again.', 'error');
            console.error('Error generating poem:', error);
        } finally {
            // Reset button
            const submitButton = poemForm.querySelector('button[type="submit"]');
            submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Generate Poem';
            submitButton.disabled = false;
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
            
            // Call the AI API
            const response = await fetch('/api/ai/story', {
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
        } catch (error) {
            showNotification('Network error. Please try again.', 'error');
            console.error('Error generating story:', error);
        } finally {
            // Reset button
            const submitButton = storyForm.querySelector('button[type="submit"]');
            submitButton.innerHTML = '<i class="fas fa-book"></i> Generate Story';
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
                <p class="mb-2">${poem.childName ? `For ${poem.childName}` : ''} ${poem.theme ? `(${poem.theme})` : ''}</p>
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
                <p class="mb-2">${story.childName ? `For ${story.childName}` : ''} ${story.theme ? `(${story.theme})` : ''}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">Created: ${formatDate(story.createdAt)}</small>
                    <div>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${story.id}, 'story')">
                            <i class="fas fa-eye"></i>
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
                    <p class="mb-2">${content.childName ? `For ${content.childName}` : ''} ${content.theme ? `(${content.theme})` : ''}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">Created: ${formatDate(content.createdAt)}</small>
                        <div>
                            <button class="btn btn-sm btn-outline-primary me-1" onclick="viewContent(${content.id}, '${item.type}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${isPoem ? `<button class="btn btn-sm btn-outline-success me-1" onclick="listenToPoem(${content.id})">
                                <i class="fas fa-volume-up"></i>
                            </button>` : ''}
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
                    <p class="small mb-2">${content.childName ? `For ${content.childName}` : ''} ${content.theme ? `(${content.theme})` : ''}</p>
                    <div class="d-flex justify-content-between">
                        <small class="text-muted">${formatDate(content.createdAt)}</small>
                        <button class="btn btn-sm btn-outline-primary" onclick="viewContent(${content.id}, '${item.type}')">
                            <i class="fas fa-play"></i> ${isPoem ? 'Listen' : 'Read'}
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
                modalPoemContent.innerHTML = `<p>${content.content.replace(/\n/g, '<br>')}</p>`;
                const modal = new bootstrap.Modal(document.getElementById('poemModal'));
                modal.show();
            } else {
                storyModalLabel.textContent = content.title;
                modalStoryContent.innerHTML = `<p>${content.content.replace(/\n/g, '<br>')}</p>`;
                const modal = new bootstrap.Modal(document.getElementById('storyModal'));
                modal.show();
            }
        }
    };
    
    // Listen to poem (text-to-speech simulation)
    window.listenToPoem = function(id) {
        const poem = poems.find(p => p.id === id);
        if (poem) {
            // In a real implementation, this would use the Web Speech API
            // For now, we'll simulate audio playback
            showNotification(`Playing "${poem.title}"...`, 'info');
            
            // Show audio controls
            if (audioPlayer) {
                audioPlayer.style.display = 'block';
                currentPoem.textContent = poem.title;
            }
            
            // Simulate playing
            playButton.disabled = true;
            pauseButton.disabled = false;
            stopButton.disabled = false;
        }
    };
    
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
    
    // Audio control functions
    function playAudio() {
        showNotification('Playing audio...', 'info');
        playButton.disabled = true;
        pauseButton.disabled = false;
    }
    
    function pauseAudio() {
        showNotification('Audio paused', 'info');
        playButton.disabled = false;
        pauseButton.disabled = true;
    }
    
    function stopAudio() {
        showNotification('Audio stopped', 'info');
        playButton.disabled = false;
        pauseButton.disabled = true;
        stopButton.disabled = true;
        if (audioPlayer) {
            audioPlayer.style.display = 'none';
        }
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