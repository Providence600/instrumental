# Instrumental Tools Website

A fully interactive, responsive website for exploring musical instruments with real-time sound generation.

## Features

### Main Page (index.html)
- Beautiful hero section with call-to-action
- Instrument categories with clickable cards
- Featured instruments showcase
- Customer testimonials
- Contact form with validation
- Responsive navigation

### Guitar Page (guitars.html)
**Interactive Features:**
- 🎸 **3D Viewer** - Rotate guitar views (front, side, back)
- 🎨 **Color Selector** - Choose from 4 different colors
- 🔊 **Real Sound Generation** - Acoustic, Electric, and Bass guitar sounds
- 🎵 **Chord Player** - Play C, G, Am, and F chords
- 🔍 **Filter & Sort** - By type and price
- ⚖️ **Comparison Tool** - Compare up to 3 guitars
- 📚 **Learning Resources** - Tutorials and chord library

**Sound Controls:**
- Click rotation buttons to hear guitar sounds
- Play individual guitar types in sound samples
- Interactive chord buttons (C, G, Am, F)

### Piano Page (pianos.html)
**Interactive Features:**
- 🎹 **Virtual Piano** - 12 playable keys (C to B)
- ⌨️ **Keyboard Support** - Play with keys A, W, S, E, D, F, T, G, Y, H, U, J
- 🎙️ **Recording** - Record and playback your melodies
- 🎼 **Demo Melody** - Listen to a pre-programmed tune
- 📊 **Feature Comparison** - Compare digital, acoustic, and grand pianos
- 🔊 **Realistic Piano Sounds** - Web Audio API synthesis

**How to Play:**
- Click piano keys with mouse
- Use keyboard keys (A-J row)
- Record button to start/stop recording
- Playback button to hear your recording
- Demo button for sample melody

### Drums Page (drums.html)
**Interactive Features:**
- 🥁 **Virtual Drum Kit** - 6 playable drum pads
- ⌨️ **Keyboard Support** - Space, D, F, J, K, L keys
- 🎵 **Metronome** - Adjustable tempo (60-200 BPM)
- 📊 **Rhythm Patterns** - Rock, Jazz, Funk patterns
- 🔊 **Realistic Drum Sounds** - Kick, Snare, Hi-hat, Toms, Crash

**Drum Sounds:**
- **Kick** - Deep bass drum (Space key)
- **Snare** - Sharp snare hit (D key)
- **Hi-Hat** - Crisp cymbal (F key)
- **Tom 1** - High tom (J key)
- **Tom 2** - Low tom (K key)
- **Crash** - Cymbal crash (L key)

**Metronome:**
- Adjustable BPM slider
- Visual and audio feedback
- Perfect for practice

### Other Instruments Page (other-instruments.html)
**Interactive Features:**
- 🎻 **Category Tabs** - Strings, Woodwinds, Brass, Percussion
- 🔊 **Sound Samples** - Play button for each instrument
- 📝 **Detailed Descriptions** - Learn about each category

**Instrument Sounds:**
- **Strings:** Violin, Cello, Viola
- **Woodwinds:** Flute, Saxophone, Clarinet
- **Brass:** Trumpet, Trombone, French Horn
- **Percussion:** Various percussion instruments

## Sound Technology

All sounds are generated in real-time using the **Web Audio API**:

- **No external audio files needed**
- **Synthesized sounds** for instant playback
- **Low latency** for responsive interaction
- **Cross-browser compatible**

### Sound Generation Techniques:
- **Oscillators** - For tone generation
- **Filters** - For timbre shaping
- **Gain Nodes** - For volume envelopes
- **Noise Generators** - For percussion sounds

## How to Use

1. **Open index.html** in a modern web browser
2. **Click on any instrument category** to explore
3. **Interact with virtual instruments:**
   - Click pads/keys with mouse
   - Use keyboard shortcuts
   - Adjust settings and controls
4. **Experiment with sounds:**
   - Try different instruments
   - Record melodies on piano
   - Play drum patterns
   - Test guitar chords

## Browser Compatibility

Works best in modern browsers:
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

**Note:** Web Audio API requires user interaction to start. Click any button to enable sound.

## Responsive Design

- 📱 **Mobile** - Touch-friendly interface
- 📱 **Tablet** - Optimized layouts
- 💻 **Desktop** - Full feature set

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript** - Interactivity
- **Web Audio API** - Sound generation
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Poppins)

## File Structure

```
├── index.html                 # Main landing page
├── guitars.html              # Guitar exploration page
├── pianos.html               # Piano exploration page
├── drums.html                # Drums exploration page
├── other-instruments.html    # Other instruments page
├── styles.css                # Main page styles
├── instrument-pages.css      # Instrument pages styles
├── script.js                 # Main page scripts
├── guitars.js                # Guitar page functionality
├── pianos.js                 # Piano page functionality
├── drums.js                  # Drums page functionality
├── other-instruments.js      # Other instruments functionality
└── README.md                 # This file
```

## Features Summary

✨ **Interactive Sound Generation**
✨ **Virtual Instruments**
✨ **Recording Capabilities**
✨ **Keyboard Support**
✨ **Responsive Design**
✨ **Filter & Sort**
✨ **Comparison Tools**
✨ **Learning Resources**
✨ **Beautiful UI/UX**
✨ **No External Dependencies**

## Credits

- Images: Unsplash
- Icons: Font Awesome
- Fonts: Google Fonts
- Sound: Web Audio API

---

**Enjoy exploring the world of musical instruments! 🎵🎸🎹🥁🎺**
