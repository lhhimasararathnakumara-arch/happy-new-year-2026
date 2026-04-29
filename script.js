function createConfetti() {
    const colors = ['#ff1493', '#8a2be2', '#ff8a00', '#00ffcc', '#ffffff'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Randomize placement, color, and animation properties
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * -100 + 'vh';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Randomize size
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%'; // mix of circles and squares
        }

        // Animation
        const displayDuration = Math.random() * 3 + 2;
        confetti.style.animation = `fall ${displayDuration}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Remove element after animation
        setTimeout(() => {
            confetti.remove();
        }, displayDuration * 1000);
    }
}

// Automatically create some confetti on load
window.onload = () => {
    setTimeout(createConfetti, 500);
};
