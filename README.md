# Interactive Spinning Wheel - DataNyx

An interactive spinning wheel with session-based controlled outcomes. Perfect for gamification, educational purposes, or demonstrations.

## 🎯 Features

- **5 Segments**: Displays digits 1, 2, 3, 4, 5
- **4 Sessions**: EdTech, MedTech, AgroTech, FinTech
- **15 Spins per Session**: Each session has a predefined array of 15 outcomes
- **Controlled Results**: Spin results follow predefined arrays exactly
- **Smooth Animations**: Eased spinning with realistic deceleration
- **Multiple Input Methods**: 
  - Click the wheel
  - Press spacebar
  - Click the "Spin" button
- **Session Tracking**: 
  - Current session display
  - Spin counter (X/15)
  - Last result highlight
  - Full spin history
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🚀 Getting Started

### Option 1: Open Directly
1. Simply open `index.html` in your web browser
2. No server or build process required!

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📖 How to Use

1. **Select a Session**: Click on one of the four session buttons (EdTech, MedTech, AgroTech, FinTech)
2. **Spin the Wheel**: 
   - Press the spacebar, OR
   - Click on the wheel, OR
   - Click the "Spin the Wheel" button
3. **Watch the Result**: The wheel will spin and land on the predetermined number
4. **Continue**: Repeat until all 15 spins are complete
5. **Switch Sessions**: Select a different session or reset the current one

## 🎲 Session Data

The wheel outcomes are controlled by predefined arrays in `script.js`:

```javascript
const sessionData = {
    edtech: [3, 1, 4, 2, 5, 1, 3, 4, 2, 5, 1, 3, 2, 4, 5],
    medtech: [2, 4, 1, 5, 3, 2, 4, 1, 5, 3, 2, 1, 4, 5, 3],
    agrotech: [5, 3, 2, 1, 4, 5, 3, 2, 1, 4, 3, 5, 2, 1, 4],
    fintech: [1, 5, 3, 4, 2, 1, 5, 3, 4, 2, 5, 1, 3, 2, 4]
};
```

### Customizing Session Data

To change the outcomes, edit the arrays in `script.js`:
- Each array must contain exactly 15 numbers
- Each number must be between 1 and 5
- Results will be displayed in order from index 0 to 14

## 🎨 Customization

### Colors
Edit the `colors` array in `script.js`:
```javascript
const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
```

### Spin Duration
Change the animation speed in `script.js`:
```javascript
const duration = 3000; // milliseconds (currently 3 seconds)
```

### Number of Rotations
Adjust the visual spinning in `script.js`:
```javascript
const numberOfSpins = 5 + Math.random() * 3; // 5-8 full rotations
```

### Session Names
Modify session names in both `index.html` and `script.js`

## 🔊 Adding Sound Effects (Optional)

Uncomment the sound functions in `script.js` and add audio files:

1. Add `tick.mp3` and `win.mp3` to your project folder
2. Uncomment these lines in `script.js`:
```javascript
function playTickSound() {
    new Audio('tick.mp3').play();
}

function playWinSound() {
    new Audio('win.mp3').play();
}
```

## 📱 Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 📄 File Structure

```
wheel-datanyx/
├── index.html      # Main HTML structure
├── styles.css      # Styling and animations
├── script.js       # Wheel logic and interactions
└── README.md       # Documentation
```

## 🎓 Use Cases

- **Educational Games**: Teaching probability, randomness, or data analysis
- **Demo/Presentations**: Controlled demonstrations with predictable outcomes
- **Gamification**: Reward systems with predetermined results
- **Testing**: Simulating user interactions with specific outcomes

## 🤝 Contributing

Feel free to customize and enhance this project! Some ideas:
- Add sound effects
- Create more sessions
- Add animation variants
- Implement save/load functionality
- Add confetti effects on completion

## 📝 License

Free to use and modify for any purpose.

---

Made with ❤️ for DataNyx
