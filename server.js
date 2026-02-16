// --- 1. COIN ANIMATION (ZERO GRAVITY) ---
function initCoins() {
    console.log("Initializing Zero Gravity Coins...");
    const container = document.getElementById('coinContainer');
    
    if (!container) {
        console.error("Coin container not found!");
        return;
    }

    // Number of coins to spawn (Reduced slightly since they are bigger now)
    const coinCount = 15; 
    
    // List of your uploaded coin images
    const coinImages = [
        'coin1.png', 
        'coin2.png', 
        'coin3.png', 
        'coin4.png', 
        'coin5.png', 
        'coin6.png'
    ];

    for (let i = 0; i < coinCount; i++) {
        const coin = document.createElement('img');
        coin.classList.add('coin-floating');
        
        // Randomly select one of the new coin images
        const imgName = coinImages[Math.floor(Math.random() * coinImages.length)];
        coin.src = encodeURIComponent(imgName);
        coin.alt = "Bonus Coin";
        
        // --- SIZE UPDATE: BIGGER COINS ---
        // Range: 80px to 180px (previously 50px to 100px)
        const size = Math.random() * 100 + 80; 
        
        // Random Start Position
        const left = Math.random() * 100; 
        const top = Math.random() * 100; 
        
        // Random Animation Dynamics
        const duration = Math.random() * 15 + 15; 
        const delay = Math.random() * 5; 
        
        coin.style.width = `${size}px`;
        coin.style.left = `${left}%`;
        coin.style.top = `${top}%`;
        
        // Apply the animation
        coin.style.animation = `zeroGravity ${duration}s ease-in-out -${delay}s infinite alternate`;
        
        // Random opacity (0.7 to 1.0) to create depth
        coin.style.opacity = Math.random() * 0.3 + 0.7;

        container.appendChild(coin);
    }
}

// --- 2. INITIALIZATION ---
window.onload = function() {
    initCoins();
    
    // Check if user already revealed the code previously
    if(localStorage.getItem('bonusRevealed') === 'true') {
        restoreRevealedState();
    }
};

// --- 3. REVEAL CLICK HANDLER ---
function handleRevealClick() {
    const spoilerBox = document.getElementById('spoilerBox');
    const container = document.getElementById('promoContainer');
    const playerInput = document.getElementById('playerId');

    if(spoilerBox.classList.contains('revealed')) return;

    if (!playerInput.value.trim()) {
        playerInput.classList.add('error');
        setTimeout(() => playerInput.classList.remove('error'), 500);
        playerInput.focus();
        return;
    }

    spoilerBox.classList.add('revealed');
    launchFireworksSequence(container, 5000);
    showBottomToast();

    localStorage.setItem('bonusRevealed', 'true');
    localStorage.setItem('playerID', playerInput.value.trim());
}

// Restore state
function restoreRevealedState() {
    const spoilerBox = document.getElementById('spoilerBox');
    const playerInput = document.getElementById('playerId');
    
    if(spoilerBox) {
        spoilerBox.classList.add('revealed');
    }
    
    const savedID = localStorage.getItem('playerID');
    if(savedID && playerInput) {
        playerInput.value = savedID;
    }
    
    showBottomToast();
}

// --- 4. BOTTOM TOAST ---
function showBottomToast() {
    const toast = document.getElementById('bottomToast');
    if(toast) {
        toast.classList.add('show');
        startTimer(3600); 
    }
}

function startTimer(duration) {
    let timer = duration, minutes, seconds;
    const display = document.getElementById('countdown');
    if(!display) return;

    const interval = setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
            clearInterval(interval);
            display.textContent = "EXPIRED";
        }
    }, 1000);
}

// --- 5. FIREWORKS ENGINE ---
function launchFireworksSequence(element, duration) {
    createFirework(element);
    const intervalId = setInterval(() => {
        createFirework(element);
    }, 300);

    setTimeout(() => {
        clearInterval(intervalId);
    }, duration);
}

function createFirework(element) {
    if(!element) return;
    
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const colors = ['#ffcc00', '#ffffff', '#ffd700', '#ff4500', '#00ff00'];
    
    for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const size = Math.random() * 6 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.borderRadius = '50%';
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 150 + 60; 
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}