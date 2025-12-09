// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Instruments Data
const instruments = {
    strings: [
        { id: 1, name: 'Professional Violin', price: 1299, rating: 4.8, image: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=400' },
        { id: 2, name: 'Cello Master', price: 2499, rating: 4.9, image: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=400' },
        { id: 3, name: 'Viola Classic', price: 1599, rating: 4.7, image: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?w=400' }
    ],
    woodwinds: [
        { id: 4, name: 'Concert Flute', price: 899, rating: 4.6, image: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?w=400' },
        { id: 5, name: 'Alto Saxophone', price: 1799, rating: 4.8, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
        { id: 6, name: 'Clarinet Pro', price: 1099, rating: 4.5, image: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?w=400' }
    ],
    brass: [
        { id: 7, name: 'Trumpet Professional', price: 1499, rating: 4.7, image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400' },
        { id: 8, name: 'Trombone Classic', price: 1699, rating: 4.6, image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400' },
        { id: 9, name: 'French Horn', price: 2299, rating: 4.9, image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400' }
    ],
    percussion: [
        { id: 10, name: 'Bongo Drums', price: 299, rating: 4.4, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' },
        { id: 11, name: 'Tambourine Pro', price: 149, rating: 4.3, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' },
        { id: 12, name: 'Maracas Set', price: 89, rating: 4.2, image: 'https://images.unsplash.com/photo-1571327073757-71d13c24de30?w=400' }
    ]
};

let currentCategory = 'strings';

// Audio Context for Instrument Sounds
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Instrument Sound Generators
function playInstrumentSound(instrument) {
    const now = audioContext.currentTime;
    
    switch(instrument) {
        case 'violin':
            playStringSound(now, 440, 'violin');
            break;
        case 'cello':
            playStringSound(now, 220, 'cello');
            break;
        case 'viola':
            playStringSound(now, 330, 'viola');
            break;
        case 'flute':
            playWindSound(now, 523.25, 'flute');
            break;
        case 'saxophone':
            playWindSound(now, 293.66, 'saxophone');
            break;
        case 'clarinet':
            playWindSound(now, 349.23, 'clarinet');
            break;
        case 'trumpet':
            playBrassSound(now, 466.16, 'trumpet');
            break;
        case 'trombone':
            playBrassSound(now, 233.08, 'trombone');
            break;
        case 'horn':
            playBrassSound(now, 349.23, 'horn');
            break;
    }
}

function playStringSound(time, frequency, type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(frequency, time);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2000, time);
    filter.Q.setValueAtTime(1, time);
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.3, time + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 2);
    
    oscillator.start(time);
    oscillator.stop(time + 2);
}

function playWindSound(time, frequency, type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'flute') {
        oscillator.type = 'sine';
        filter.frequency.setValueAtTime(3000, time);
    } else if (type === 'saxophone') {
        oscillator.type = 'sawtooth';
        filter.frequency.setValueAtTime(1500, time);
    } else {
        oscillator.type = 'triangle';
        filter.frequency.setValueAtTime(2000, time);
    }
    
    oscillator.frequency.setValueAtTime(frequency, time);
    filter.type = 'lowpass';
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.25, time + 0.2);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 1.5);
    
    oscillator.start(time);
    oscillator.stop(time + 1.5);
}

function playBrassSound(time, frequency, type) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(frequency, time);
    
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, time);
    filter.Q.setValueAtTime(5, time);
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.4, time + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 1);
    
    oscillator.start(time);
    oscillator.stop(time + 1);
}

// Render Category Content
function renderCategory(category) {
    const categoryContent = document.getElementById('categoryContent');
    const items = instruments[category];
    
    categoryContent.innerHTML = `
        <div class="category-description">
            <h3>${getCategoryTitle(category)}</h3>
            <p>${getCategoryDescription(category)}</p>
        </div>
        <div class="other-grid">
            ${items.map(item => `
                <div class="product-card" data-instrument="${getInstrumentType(item.name)}">
                    <img src="${item.image}" alt="${item.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-name">${item.name}</h3>
                        <div class="product-price">$${item.price.toLocaleString()}</div>
                        <div class="product-rating">
                            ${generateStars(item.rating)}
                            <span>(${item.rating})</span>
                        </div>
                        <button class="quick-view-btn">Quick View</button>
                        <button class="play-sound-btn" onclick="playInstrumentSound('${getInstrumentType(item.name)}')">
                            <i class="fas fa-play"></i> Play Sound
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function getInstrumentType(name) {
    if (name.includes('Violin')) return 'violin';
    if (name.includes('Cello')) return 'cello';
    if (name.includes('Viola')) return 'viola';
    if (name.includes('Flute')) return 'flute';
    if (name.includes('Saxophone')) return 'saxophone';
    if (name.includes('Clarinet')) return 'clarinet';
    if (name.includes('Trumpet')) return 'trumpet';
    if (name.includes('Trombone')) return 'trombone';
    if (name.includes('Horn')) return 'horn';
    return 'violin';
}

function getCategoryTitle(category) {
    const titles = {
        strings: 'String Instruments',
        woodwinds: 'Woodwind Instruments',
        brass: 'Brass Instruments',
        percussion: 'Percussion Instruments'
    };
    return titles[category];
}

function getCategoryDescription(category) {
    const descriptions = {
        strings: 'Elegant and expressive, string instruments produce sound through vibrating strings and are essential in classical and contemporary music.',
        woodwinds: 'Versatile wind instruments that create beautiful melodies through breath control and finger technique.',
        brass: 'Powerful and resonant, brass instruments add depth and brilliance to any musical ensemble.',
        percussion: 'The heartbeat of music, percussion instruments provide rhythm and texture to musical performances.'
    };
    return descriptions[category];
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

// Category Tabs
document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category;
        renderCategory(currentCategory);
    });
});

// Render All Instruments
function renderAllInstruments() {
    const otherGrid = document.getElementById('otherGrid');
    if (!otherGrid) return;
    
    const allInstruments = Object.values(instruments).flat();
    
    otherGrid.innerHTML = allInstruments.map(item => `
        <div class="product-card" data-instrument="${getInstrumentType(item.name)}">
            <img src="${item.image}" alt="${item.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${item.name}</h3>
                <div class="product-price">$${item.price.toLocaleString()}</div>
                <div class="product-rating">
                    ${generateStars(item.rating)}
                    <span>(${item.rating})</span>
                </div>
                <button class="quick-view-btn">Quick View</button>
                <button class="play-sound-btn" onclick="playInstrumentSound('${getInstrumentType(item.name)}')">
                    <i class="fas fa-play"></i> Play Sound
                </button>
            </div>
        </div>
    `).join('');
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

// Initialize
if (document.getElementById('categoryContent')) {
    renderCategory(currentCategory);
}
if (document.getElementById('otherGrid')) {
    renderAllInstruments();
}