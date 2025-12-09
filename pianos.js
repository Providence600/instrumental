// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Piano Data
const pianos = [
    { id: 1, name: 'Digital Stage Piano', category: 'digital', price: 1299, rating: 4.7, image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400' },
    { id: 2, name: 'Grand Piano Classic', category: 'grand', price: 8999, rating: 4.9, image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=400' },
    { id: 3, name: 'Upright Acoustic', category: 'acoustic', price: 3499, rating: 4.6, image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=400' },
    { id: 4, name: 'Portable Digital', category: 'digital', price: 899, rating: 4.5, image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400' },
    { id: 5, name: 'Baby Grand', category: 'grand', price: 12999, rating: 5.0, image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=400' },
    { id: 6, name: 'Studio Acoustic', category: 'acoustic', price: 4999, rating: 4.8, image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=400' }
];

// Render Piano Grid
function renderPianos(filter = 'all') {
    const pianoGrid = document.getElementById('pianoGrid');
    const filteredPianos = filter === 'all' ? pianos : pianos.filter(p => p.category === filter);
    
    pianoGrid.innerHTML = filteredPianos.map(piano => `
        <div class="product-card">
            <img src="${piano.image}" alt="${piano.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${piano.name}</h3>
                <div class="product-price">$${piano.price.toLocaleString()}</div>
                <div class="product-rating">
                    ${generateStars(piano.rating)}
                    <span>(${piano.rating})</span>
                </div>
                <button class="quick-view-btn" onclick="quickViewPiano(${piano.id})">Quick View</button>
                <button class=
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
        renderPianos(btn.dataset.filter);
    });
});

// Audio Context for Piano Sounds
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Piano note frequencies
const noteFrequencies = {
    'C': 261.63,
    'C#': 277.18,
    'D': 293.66,
    'D#': 311.13,
    'E': 329.63,
    'F': 349.23,
    'F#': 369.99,
    'G': 392.00,
    'G#': 415.30,
    'A': 440.00,
    'A#': 466.16,
    'B': 493.88
};

// Virtual Piano
const pianoKeys = document.getElementById('pianoKeys');
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const keyBindings = ['A', 'W', 'S', 'E', 'D', 'F', 'T', 'G', 'Y', 'H', 'U', 'J'];

if (pianoKeys) {
    notes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = `piano-key ${note.includes('#') ? 'black' : ''}`;
        key.dataset.note = note;
        key.dataset.key = keyBindings[index];
        
        key.addEventListener('click', () => playNote(note));
        pianoKeys.appendChild(key);
    });
}

let recording = [];
let isRecording = false;

function playNote(note) {
    const key = document.querySelector(`[data-note="${note}"]`);
    if (key) {
        key.classList.add('active');
        setTimeout(() => key.classList.remove('active'), 200);
    }
    
    // Play actual piano sound
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(noteFrequencies[note], now);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, now);
    
    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 2);
    
    oscillator.start(now);
    oscillator.stop(now + 2);
    
    if (isRecording) {
        recording.push({ note, time: Date.now() });
    }
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    const pianoKey = document.querySelector(`[data-key="${key}"]`);
    if (pianoKey && !e.repeat) {
        playNote(pianoKey.dataset.note);
    }
});

// Recording Controls
const recordBtn = document.getElementById('recordBtn');
const playbackBtn = document.getElementById('playbackBtn');
const clearBtn = document.getElementById('clearBtn');

if (recordBtn) {
    recordBtn.addEventListener('click', () => {
        isRecording = !isRecording;
        if (isRecording) {
            recording = [];
            recordBtn.innerHTML = '<i class="fas fa-stop"></i> Stop';
            recordBtn.style.background = '#e74c3c';
            showNotification('Recording started', 'success');
        } else {
            recordBtn.innerHTML = '<i class="fas fa-circle"></i> Record';
            recordBtn.style.background = '';
            showNotification('Recording stopped', 'info');
        }
    });
}

if (playbackBtn) {
    playbackBtn.addEventListener('click', () => {
        if (recording.length === 0) {
            showNotification('No recording to play', 'error');
            return;
        }
        
        showNotification('Playing recording', 'success');
        const startTime = recording[0].time;
        recording.forEach(({ note, time }) => {
            setTimeout(() => playNote(note), time - startTime);
        });
    });
}

if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        recording = [];
        isRecording = false;
        if (recordBtn) {
            recordBtn.innerHTML = '<i class="fas fa-circle"></i> Record';
            recordBtn.style.background = '';
        }
        showNotification('Recording cleared', 'info');
    });
}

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

// Demo Melody
function playDemoMelody() {
    const melody = [
        { note: 'C', delay: 0 },
        { note: 'E', delay: 300 },
        { note: 'G', delay: 600 },
        { note: 'C', delay: 900 },
        { note: 'G', delay: 1200 },
        { note: 'E', delay: 1500 },
        { note: 'C', delay: 1800 }
    ];
    
    showNotification('Playing demo melody', 'success');
    
    melody.forEach(({ note, delay }) => {
        setTimeout(() => playNote(note), delay);
    });
}

// Add demo button functionality
document.addEventListener('DOMContentLoaded', () => {
    const demoBtn = document.createElement('button');
    demoBtn.className = 'piano-control-btn';
    demoBtn.innerHTML = '<i class="fas fa-music"></i> Play Demo';
    demoBtn.style.marginLeft = '10px';
    
    const controlsContainer = document.querySelector('.piano-controls');
    if (controlsContainer) {
        controlsContainer.appendChild(demoBtn);
        demoBtn.addEventListener('click', playDemoMelody);
    }
});

// Initialize
renderPianos();