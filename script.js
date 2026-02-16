// AI Report Interactive Features

// Smooth scrolling for any future navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation for sections as they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Video embed helper function (for when we add actual videos)
function embedVideo(container, url, type = 'youtube') {
    let embedHtml = '';
    
    if (type === 'youtube') {
        const videoId = url.split('v=')[1] || url.split('/').pop();
        embedHtml = `<iframe src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe>`;
    } else if (type === 'twitter') {
        // For Twitter videos, we'll need to download and host them
        embedHtml = `<video controls><source src="${url}" type="video/mp4"></video>`;
    }
    
    container.innerHTML = embedHtml;
}

// Log page view (optional analytics hook)
console.log('AI Report loaded - Version 1.0');
