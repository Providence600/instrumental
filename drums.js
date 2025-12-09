// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Drums Data
const drums = [
    { id: 1, name: 'Professional Drum Kit', category: 'acoustic', price: 1899, rating: 4.8, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' },
    { id: 2, name: 'Electronic Drum Set', category: 'electronic', price: 1299, rating: 4.6, image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400' },
    { id: 3, name: 'Beginner Acoustic Kit', category: 'acoustic', price: 699, rating: 4.3, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' },
    { id: 4, name: 'Digital Drum Pads', category: 'electronic', price: 899, rating: 4.5, image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400' },
    { id: 5, name: 'Percussion Set', category: 'percussion', price: 499, rating: 4.4, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' },
    { id: 6, name: 'Studio Acoustic Drums', category: 'acoustic', price: 2499, rating: 4.9, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' }
];

// Render Drums Grid
function renderDrums(filter = 'all') {
    const drumsGrid = document.getElementById('drumsGrid');
    const filteredDrums = filter === 'all' ? drums : drums.filter(d => d.category === filter);
    
    drumsGrid.innerHTML = filteredDrums.map(drum => `
        <div class="product-card">
            <img src="${drum.image}" alt="${drum.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${drum.name}</h3>
                <div class="product-price">$${drum.price.toLocaleString()}</div>
                <div class="product-rating">
                    ${generateStars(drum.rating)}
                    <span>(${drum.rating})</span>
                </div>
                <button class="quick-view-btn">Quick View</button>
            </div>
        </div>
    `).join('');
}

// Generate Stars
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    return stars;
}

// Filter Functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDrums(btn.dataset.filter);
    });
});

// Audio Context for Drum Sounds
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Drum Sound Generators
function playDrum(sound) {
    const now = audioContext.currentTime;
    
    switch(sound) {
        case 'kick':
            playKickDrum(now);
            break;
        case 'snare':
            playSnareDrum(now);
            break;
        case 'hihat':
            playHiHat(now);
            break;
        case 'tom1':
            playTom(now, 200);
            break;
        case 'tom2':
            playTom(now, 150);
            break;
        case 'crash':
            playCrash(now);
            break;
    }
}

function playKickDrum(time) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(150, time);
    oscillator.frequency.exponentialRampToValueAtTime(0.01, time + 0.5);
    
    gainNode.gain.setValueAtTime(1, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.5);
    
    oscillator.start(time);
    oscillator.stop(time + 0.5);
}

function playSnareDrum(time) {
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.2, audioContext.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    
    const noise = audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const noiseGain = audioContext.createGain();
    noise.connect(noiseGain);
    noiseGain.connect(audioContext.destination);
    
    noiseGain.gain.setValueAtTime(0.5, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
    
    noise.start(time);
}

function playHiHat(time) {
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.05, audioContext.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    
    const noise = audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7000, time);
    
    const noiseGain = audioContext.createGain();
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioContext.destination);
    
    noiseGain.gain.setValueAtTime(0.3, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
    
    noise.start(time);
}

function playTom(time, frequency) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequency, time);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.5, time + 0.3);
    
    gainNode.gain.setValueAtTime(0.7, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.3);
    
    oscillator.start(time);
    oscillator.stop(time + 0.3);
}

function playCrash(time) {
    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 1, audioContext.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    
    const noise = audioContext.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5000, time);
    
    const noiseGain = audioContext.createGain();
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioContext.destination);
    
    noiseGain.gain.setValueAtTime(0.4, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 1);
    
    noise.start(time);
}

// Virtual Drum Kit
const drumPads = document.querySelectorAll('.drum-pad');

drumPads.forEach(pad => {
    pad.addEventListener('click', () => {
        playDrum(pad.dataset.sound);
        animatePad(pad);
    });
});

// Keyboard Support for Drums
document.addEventListener('keydown', (e) => {
    drumPads.forEach(pad => {
        if (e.code === pad.dataset.key || e.key.toUpperCase() === pad.dataset.key) {
            playDrum(pad.dataset.sound);
            animatePad(pad);
        }
    });
});

function animatePad(pad) {
    pad.style.transform = 'scale(0.95)';
    pad.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
    
    setTimeout(() => {
        pad.style.transform = '';
        pad.style.boxShadow = '';
    }, 100);
}

// Metronome
let metronomeInterval;
let isMetronomeOn = false;
const metronomeBtn = document.getElementById('metronomeBtn');
const tempoSlider = document.getElementById('tempoSlider');
const tempoDisplay = document.getElementById('tempoDisplay');

if (tempoSlider) {
    tempoSlider.addEventListener('input', (e) => {
        tempoDisplay.textContent = `${e.target.value} BPM`;
        if (isMetronomeOn) {
            stopMetronome();
            startMetronome(e.target.value);
        }
    });
}

if (metronomeBtn) {
    metronomeBtn.addEventListener('click', () => {
        isMetronomeOn = !isMetronomeOn;
        
        if (isMetronomeOn) {
            const tempo = tempoSlider.value;
            startMetronome(tempo);
            metronomeBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
            metronomeBtn.style.background = '#e74c3c';
            showNotification('Metronome started', 'success');
        } else {
            stopMetronome();
            metronomeBtn.innerHTML = '<i class="fas fa-clock"></i> Metronome';
            metronomeBtn.style.background = '';
            showNotification('Metronome stopped', 'info');
        }
    });
}

function startMetronome(bpm) {
    const interval = (60 / bpm) * 1000;
    metronomeInterval = setInterval(() => {
        playMetronomeClick();
    }, interval);
}

function stopMetronome() {
    if (metronomeInterval) {
        clearInterval(metronomeInterval);
    }
}

function playMetronomeClick() {
    playHiHat(audioContext.currentTime);
    const allPads = document.querySelectorAll('.drum-pad');
    if (allPads.length > 0) {
        const hihatPad = Array.from(allPads).find(pad => pad.dataset.sound === 'hihat');
        if (hihatPad) {
            animatePad(hihatPad);
        }
    }
}

// Rhythm Patterns
document.querySelectorAll('.play-pattern-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const patternCard = btn.closest('.pattern-card');
        const patternName = patternCard.querySelector('h3').textContent;
        const beats = patternCard.querySelectorAll('.beat');
        
        showNotification(`Playing ${patternName}`, 'success');
        
        beats.forEach((beat, index) => {
            setTimeout(() => {
                beat.style.transform = 'scale(1.2)';
                
                // Play sound for active beats
                if (beat.classList.contains('active')) {
                    if (index % 2 === 0) {
                        playKickDrum(audioContext.currentTime);
                    } else {
                        playSnareDrum(audioContext.currentTime);
                    }
                }
                
                setTimeout(() => {
                    beat.style.transform = '';
                }, 200);
            }, index * 400);
        });
    });
});

// Notification System
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize
renderDrums();