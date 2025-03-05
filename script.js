// Project data
const projects = [
    {
        id: "minigame",
        title: "This Minigame Idea Does Not Exist",
        url: "https://websim.ai/@api/this-minigame-idea-does-not-exist",
        description: "An AI-generated minigame concept brought to life.",
        color: "#FF6B6B"
    },
    {
        id: "programming-language",
        title: "This Programming Language Does Not Exist",
        url: "https://websim.ai/@api/this-programming-language-does-not-exist",
        description: "An imaginary programming language with its own syntax and examples.",
        color: "#4ECDC4"
    },
    {
        id: "date",
        title: "This Date Does Not Exist",
        url: "https://websim.ai/@api/this-date-does-not-exist",
        description: "A fictional date generator with historical events that never happened.",
        color: "#FFD166"
    },
    {
        id: "soda",
        title: "This Soda Does Not Exist",
        url: "https://websim.ai/@api/this-soda-does-not-exist",
        description: "Generate fictional soda brands with unique flavors and designs.",
        color: "#06D6A0"
    },
    {
        id: "cat",
        title: "This Cat Does Not Exist",
        url: "https://websim.ai/@api/this-cat-does-not-exist",
        description: "Create virtual cats with unique personalities and characteristics.",
        color: "#118AB2"
    },
    {
        id: "wireframe",
        title: "This Wireframe Does Not Exist",
        url: "https://websim.ai/@api/this-wireframe-does-not-exist/1",
        description: "AI-generated UI/UX wireframes for non-existent applications.",
        color: "#073B4C"
    },
    {
        id: "arcade-game",
        title: "This Classic Arcade Game Does Not Exist",
        url: "https://websim.ai/@api/this-classic-arcade-game-does-not-exist/",
        description: "Fictional arcade games inspired by classics but completely new.",
        color: "#8338EC"
    },
    {
        id: "slideshow-cartoon",
        title: "This Slideshow Cartoon Does Not Exist",
        url: "https://websim.ai/@api/this-slideshow-cartoon-does-not-exist",
        description: "AI-generated cartoon stories presented in slideshow format.",
        color: "#FB5607"
    },
    {
        id: "fridge",
        title: "This Fridge Does Not Exist",
        url: "https://websim.ai/@api/this-fridge-does-not-exist/",
        description: "Create and explore virtual refrigerators with surprising contents.",
        color: "#3A86FF"
    },
    {
        id: "planet",
        title: "This Planet Does Not Exist",
        url: "https://websim.ai/@api/this-planet-does-not-exist",
        description: "Generate and explore fictional planets with unique properties.",
        color: "#FF006E"
    },
    {
        id: "tetris",
        title: "This Tetris Game Does Not Exist",
        url: "https://websim.ai/@api/this-tetris-game-does-not-exist",
        description: "A reimagined version of the classic Tetris with unique twists.",
        color: "#8AC926"
    }
];

// SVG Icons for project thumbnails
const generateSvgIcon = (color) => {
    const patterns = [
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${color}" opacity="0.2"/><circle cx="50" cy="50" r="25" fill="${color}" opacity="0.7"/><path d="M25,25 L75,75 M25,75 L75,25" stroke="${color}" stroke-width="5" stroke-linecap="round"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${color}" opacity="0.2"/><polygon points="50,20 80,80 20,80" fill="${color}" opacity="0.7"/><circle cx="50" cy="40" r="15" fill="white" opacity="0.7"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${color}" opacity="0.2"/><rect x="25" y="25" width="50" height="50" fill="${color}" opacity="0.7" rx="10"/><circle cx="35" cy="35" r="5" fill="white"/><circle cx="65" cy="35" r="5" fill="white"/><path d="M35,65 Q50,80 65,65" stroke="white" stroke-width="3" fill="none"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${color}" opacity="0.2"/><circle cx="30" cy="30" r="15" fill="${color}" opacity="0.7"/><circle cx="70" cy="30" r="15" fill="${color}" opacity="0.7"/><circle cx="30" cy="70" r="15" fill="${color}" opacity="0.7"/><circle cx="70" cy="70" r="15" fill="${color}" opacity="0.7"/></svg>`
    ];
    
    // Randomly select a pattern
    return patterns[Math.floor(Math.random() * patterns.length)];
};

// Initialize the gallery
function initializeGallery() {
    const gallery = document.getElementById('projectGallery');
    const overlay = document.getElementById('fullscreenOverlay');
    const iframe = document.getElementById('projectFrame');
    const closeButton = document.getElementById('closeButton');
    
    // Create project cards
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.url = project.url;
        
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail';
        thumbnail.innerHTML = generateSvgIcon(project.color);
        
        const content = document.createElement('div');
        content.className = 'card-content';
        
        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title;
        
        const description = document.createElement('p');
        description.className = 'project-description';
        description.textContent = project.description;
        
        content.appendChild(title);
        content.appendChild(description);
        
        card.appendChild(thumbnail);
        card.appendChild(content);
        
        // Add click event to open in iframe
        card.addEventListener('click', () => {
            showProject(project.url);
        });
        
        gallery.appendChild(card);
    });
    
    // Close button functionality
    closeButton.addEventListener('click', hideProject);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideProject();
        }
    });
}

// Show project in fullscreen iframe
function showProject(url) {
    const overlay = document.getElementById('fullscreenOverlay');
    const iframe = document.getElementById('projectFrame');
    
    // Create loading indicator
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.innerHTML = '<div class="loading-spinner"></div>';
    document.querySelector('.iframe-container').appendChild(loadingDiv);
    
    // Set iframe source
    iframe.src = url;
    
    // Remove loading indicator when iframe loaded
    iframe.onload = () => {
        const loadingElement = document.querySelector('.loading');
        if (loadingElement) {
            loadingElement.remove();
        }
    };
    
    // Show overlay
    overlay.style.display = 'flex';
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
}

// Hide project and overlay
function hideProject() {
    const overlay = document.getElementById('fullscreenOverlay');
    const iframe = document.getElementById('projectFrame');
    
    // Hide overlay
    overlay.style.display = 'none';
    
    // Clear iframe source to stop any audio/video
    setTimeout(() => {
        iframe.src = '';
    }, 100);
    
    // Re-enable body scrolling
    document.body.style.overflow = 'auto';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeGallery);

