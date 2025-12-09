// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Guitar Data
const guitars = [
    { id: 1, name: 'Classic Acoustic', category: 'acoustic', price: 899, rating: 4.5, image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400' },
    { id: 2, name: 'Electric Pro', category: 'electric', price: 1299, rating: 4.8, image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400' },
    { id: 3, name: 'Bass Master', category: 'bass', price: 1099, rating: 4.6, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400' },
    { id: 4, name: 'Vintage Acoustic', category: 'acoustic', price: 1499, rating: 4.9, image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400' },
    { id: 5, name: 'Rock Electric', category: 'electric', price: 999, rating: 4.4, image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=400' },
    { id: 6, name: 'Jazz Bass', category: 'bass', price: 1399, rating: 4.7, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400' }
];

// Render Guitar Grid
function renderGuitars(filter = 'all', sort = 'featured') {
    const guitarGrid = document.getElementById('guitarGrid');
    let filteredGuitars = filter === 'all' ? guitars : guitars.filter(g => g.category === filter);
    
    // Sort guitars
    if (sort === 'price-low') {
        filteredGuitars.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        filteredGuitars.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
        filteredGuitars.sort((a, b) => b.rating - a.rating);
    }
    
    guitarGrid.innerHTML = filteredGuitars.map(guitar => `
        <div class="product-card" data-id="${guitar.id}">
            <img src="${guitar.image}" alt="${guitar.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${guitar.name}</h3>
                <div class="product-price">$${guitar.price}</div>
                <div class="product-rating">
                    ${generateStars(guitar.rating)}
                    <span>(${guitar.rating})</span>
                </div>
                <button class="quick-view-btn" onclick="quickView(${guitar.id})">Quick View</button>
                <button class="add-to-cart-btn" onclick="addToCart(${guitar.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Generate Star Rating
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
        const filter = btn.dataset.filter;
        const sort = document.getElementById('sortSelect')?.value || 'featured';
        renderGuitars(filter, sort);
    });
});

// Sort Functionality
const sortSelect = document.getElementById('sortSelect');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderGuitars(activeFilter, e.target.value);
    });
}

// Color Selector
document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showNotification(`Color changed to ${btn.dataset.color}`, 'success');
    });
});

// Guitar Sound Functions using Audio Engine
function playGuitarSound(type = 'acoustic') {
    if (window.audioEngine) {
        const frequencies = {
            'acoustic': 196,  // G3
            'electric': 220,  // A3
            'bass': 82.41     // E2
        };
        
        audioEngine.playGuitarNote(frequencies[type], type, {
            volume: 0.3,
            duration: 1.5,
            reverb: type === 'acoustic'
        });
    }
}

// Rotation Controls
document.querySelectorAll('.rotate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const rotation = btn.dataset.rotation;
        const guitarImage = document.getElementById('guitarImage');
        
        if (rotation === 'front') {
            guitarImage.style.transform = 'rotateY(0deg)';
        } else if (rotation === 'side') {
            guitarImage.style.transform = 'rotateY(90deg)';
        } else if (rotation === 'back') {
            guitarImage.style.transform = 'rotateY(180deg)';
        }
        
        playGuitarSound('acoustic');
    });
});

// Add to Cart
const addToCartBtn = document.querySelector('.add-to-cart-btn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
        playGuitarSound('acoustic');
        showNotification('Added to cart!', 'success');
    });
}

// Sound Sample Buttons
document.addEventListener('DOMContentLoaded', () => {
    const soundCards = document.querySelectorAll('.sound-card');
    soundCards.forEach((card, index) => {
        const playBtn = document.createElement('button');
        playBtn.className = 'sound-play-btn';
        playBtn.innerHTML = '<i class="fas fa-play"></i> Play Sound';
        playBtn.style.cssText = `
            padding: 10px 20px;
            background: linear-gradient(45deg, #27ae60, #229954);
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 10px;
        `;
        
        playBtn.addEventListener('click', () => {
            if (index === 0) {
                // Try to play audio file first, fallback to generated sound
                if (audioEngine.audioBuffers.has('guitar-acoustic')) {
                    audioEngine.playAudioBuffer('guitar-acoustic', { volume: 0.7, reverb: true });
                } else {
                    playGuitarSound('acoustic');
                }
            } else if (index === 1) {
                if (audioEngine.audioBuffers.has('guitar-electric')) {
                    audioEngine.playAudioBuffer('guitar-electric', { volume: 0.7 });
                } else {
                    playGuitarSound('electric');
                }
            } else if (index === 2) {
                playGuitarSound('bass');
            }
        });
        
        card.appendChild(playBtn);
    });
});

// Wishlist
const wishlistBtn = document.querySelector('.wishlist-btn');
if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
        const icon = wishlistBtn.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            showNotification('Added to wishlist!', 'success');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            showNotification('Removed from wishlist', 'info');
        }
    });
}

// Quick View
function quickView(id) {
    const guitar = guitars.find(g => g.id === id);
    showNotification(`Viewing ${guitar.name}`, 'info');
}

// Add to Cart
function addToCart(id) {
    const guitar = guitars.find(g => g.id === id);
    if (guitar && typeof cart !== 'undefined') {
        cart.addItem({
            id: guitar.id,
            name: guitar.name,
            price: guitar.price,
            image: guitar.image,
            category: 'guitar'
        });
    }
}

// Comparison Tool
let comparisonList = [];
const compareBtn = document.getElementById('compareBtn');

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('product-card') || e.target.closest('.product-card')) {
        const card = e.target.classList.contains('product-card') ? e.target : e.target.closest('.product-card');
        const id = parseInt(card.dataset.id);
        
        if (e.ctrlKey || e.metaKey) {
            toggleComparison(id);
        }
    }
});

function toggleComparison(id) {
    const index = comparisonList.indexOf(id);
    
    if (index > -1) {
        comparisonList.splice(index, 1);
    } else {
        if (comparisonList.length < 3) {
            comparisonList.push(id);
        } else {
            showNotification('Maximum 3 guitars can be compared', 'error');
            return;
        }
    }
    
    updateComparisonSlots();
}

function updateComparisonSlots() {
    comparisonList.forEach((id, index) => {
        const guitar = guitars.find(g => g.id === id);
        const slot = document.querySelector(`.comparison-slot[data-slot="${index + 1}"]`);
        slot.innerHTML = `
            <div class="comparison-item">
                <img src="${guitar.image}" alt="${guitar.name}" style="width: 100%; border-radius: 10px;">
                <h4>${guitar.name}</h4>
                <p>$${guitar.price}</p>
            </div>
        `;
    });
    
    // Clear empty slots
    for (let i = comparisonList.length; i < 3; i++) {
        const slot = document.querySelector(`.comparison-slot[data-slot="${i + 1}"]`);
        slot.innerHTML = `
            <div class="empty-slot">
                <i class="fas fa-plus-circle"></i>
                <p>Add Guitar</p>
            </div>
        `;
    }
    
    if (compareBtn) {
        compareBtn.disabled = comparisonList.length < 2;
    }
}

if (compareBtn) {
    compareBtn.addEventListener('click', () => {
        showNotification('Comparison feature coming soon!', 'info');
    });
}

// Learning Buttons
document.querySelectorAll('.learning-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const title = btn.closest('.learning-card').querySelector('h3').textContent;
        showNotification(`${title} coming soon!`, 'info');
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

// Guitar Chords using Audio Engine
function playChord(chordName) {
    if (window.audioEngine) {
        audioEngine.playGuitarChord(chordName, 'acoustic');
        showNotification(`Playing ${chordName} chord`, 'success');
    }
}

// Add chord buttons to learning section
document.addEventListener('DOMContentLoaded', () => {
    const chordLibraryCard = Array.from(document.querySelectorAll('.learning-card'))
        .find(card => card.querySelector('h3')?.textContent === 'Chord Library');
    
    if (chordLibraryCard) {
        const chordButtons = document.createElement('div');
        chordButtons.style.cssText = 'display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap; justify-content: center;';
        chordButtons.innerHTML = `
            <button onclick="playChord('C')" style="padding: 8px 15px; background: #3498db; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600;">C</button>
            <button onclick="playChord('G')" style="padding: 8px 15px; background: #3498db; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600;">G</button>
            <button onclick="playChord('Am')" style="padding: 8px 15px; background: #3498db; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600;">Am</button>
            <button onclick="playChord('F')" style="padding: 8px 15px; background: #3498db; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600;">F</button>
        `;
        
        const learningBtn = chordLibraryCard.querySelector('.learning-btn');
        if (learningBtn) {
            learningBtn.parentNode.insertBefore(chordButtons, learningBtn);
        }
    }
});

// Initialize
renderGuitars();