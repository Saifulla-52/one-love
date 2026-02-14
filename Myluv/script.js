function nextPage(currentId, nextId) {
    const currentPage = document.getElementById(currentId);
    const nextPage = document.getElementById(nextId);

    if (currentPage && nextPage) {
        // Simple fade out/in effect
        currentPage.style.opacity = '0';
        currentPage.style.transition = 'opacity 0.5s ease-out';

        setTimeout(() => {
            currentPage.classList.remove('active');
            currentPage.style.display = 'none';

            nextPage.style.display = 'flex';
            // Start transparent for fade in
            nextPage.style.opacity = '0';

            // Force reflow
            void nextPage.offsetWidth;

            nextPage.classList.add('active');
            nextPage.style.opacity = '1';
            nextPage.style.transition = 'opacity 0.5s ease-in';
        }, 500); // Wait for transition to finish
    }
}

// Optional: Add flying hearts or other dynamic effects here
document.addEventListener('DOMContentLoaded', () => {
    // Example: Add a click listener to the whole body to create a heart
    document.body.addEventListener('click', (e) => {
        // Check if the click is on a button, if so, ignore to avoid double actions
        if (e.target.closest('button')) return;

        // Create multiple hearts for a "popping" effect
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createHeart(e.clientX);
            }, i * 100);
        }
    });
});

function createHeart(clickX) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = `${clickX + (Math.random() * 100 - 50)}px`; // Randomize X slightly around click
    heart.style.bottom = '-20px'; // Start from bottom
    heart.style.fontSize = `${Math.random() * 20 + 20}px`; // Start size
    heart.style.pointerEvents = 'none';
    heart.style.animation = `floatUp ${Math.random() * 2 + 3}s linear forwards`; // Slower, linear rise
    heart.style.zIndex = '1000';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Add CSS for the floating heart dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes floatUp {
        0% { 
            transform: translateY(0) scale(1); 
            opacity: 1; 
            bottom: 0;
        }
        100% { 
            transform: translateY(-120vh) scale(3); 
            opacity: 0; 
        }
    }
`;
document.head.appendChild(style);
