// Session Data - 15 spins each (values between 1-5)
// STRICTLY FOLLOW THESE ARRAYS - Results are predetermined and controlled
const sessionData = {
    edtech: [1, 3, 5, 2, 4, 1, 5, 3, 2, 4, 1, 2, 3, 4, 5],
    medtech: [2, 4, 1, 5, 3, 2, 1, 4, 5, 3, 2, 5, 3, 4, 1],
    fintech: [5, 1, 4, 3, 2, 4, 1, 5, 2, 3, 1, 2, 3, 4, 5],
    agrotech: [3, 5, 2, 1, 4, 3, 2, 5, 4, 1, 3, 4, 1, 2, 5]
};

// Wheel Configuration
const wheelSegments = [1, 2, 3, 4, 5];
const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
const segmentAngle = (2 * Math.PI) / wheelSegments.length;

// State Management
let currentSession = 'edtech';
let currentSpinIndex = 0;
let isSpinning = false;
let spinHistory = [];

// Canvas Setup
const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
let currentRotation = 0;

// Audio (optional - can be enabled with actual sound files)
function playTickSound() {
    // Placeholder for tick sound
    // You can add: new Audio('tick.mp3').play();
}

function playWinSound() {
    // Placeholder for win sound
    // You can add: new Audio('win.mp3').play();
}

// Draw the Wheel
function drawWheel(rotation = 0) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 20;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    // Draw segments
    wheelSegments.forEach((segment, index) => {
        const startAngle = index * segmentAngle;
        const endAngle = startAngle + segmentAngle;

        // Draw segment
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index];
        ctx.fill();

        // Draw border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Draw number
        ctx.save();
        ctx.rotate(startAngle + segmentAngle / 2);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.fillText(segment, radius * 0.7, 0);
        ctx.restore();
    });

    ctx.restore();

    // Draw outer border
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 6;
    ctx.stroke();
}

// Calculate target rotation for a specific number
function getTargetRotationForNumber(targetNumber) {
    // Find which segment index corresponds to the target number
    const targetIndex = wheelSegments.indexOf(targetNumber);
    
    if (targetIndex === -1) {
        console.error(`Invalid target number: ${targetNumber}`);
        return 0;
    }
    
    // WHEEL GEOMETRY ANALYSIS:
    // - wheelSegments = [1, 2, 3, 4, 5]
    // - Each segment spans 72° (2π/5 radians)
    // - Segments are drawn starting from 0° (3 o'clock position, pointing right)
    // - Segment layout:
    //   * Index 0 (number 1): 0° to 72°, center at 36°
    //   * Index 1 (number 2): 72° to 144°, center at 108°
    //   * Index 2 (number 3): 144° to 216°, center at 180°
    //   * Index 3 (number 4): 216° to 288°, center at 252°
    //   * Index 4 (number 5): 288° to 360°, center at 324°
    //
    // - Pointer is at TOP: 270° (or -90° or 3π/2 from 0°)
    //   In radians: -π/2 or equivalently 3π/2
    //
    // GOAL: Rotate the wheel so the target segment's CENTER aligns with the pointer at top
    
    // Calculate the center angle of the target segment (relative to wheel's 0° = right side)
    const segmentCenterAngle = targetIndex * segmentAngle + segmentAngle / 2;
    
    // Pointer position in radians (top of wheel)
    // Using 3π/2 instead of -π/2 to avoid negative angles
    const pointerAngle = (3 * Math.PI) / 2;  // 270° = top position
    
    // To align segment with pointer, we need to rotate the wheel
    // so that segmentCenterAngle ends up at pointerAngle position
    // Rotation needed = pointerAngle - segmentCenterAngle
    let rotationNeeded = pointerAngle - segmentCenterAngle;
    
    // Add full rotations for visual spinning effect (5-8 complete spins)
    const numberOfFullSpins = 5 + Math.floor(Math.random() * 3);
    const totalRotation = numberOfFullSpins * 2 * Math.PI + rotationNeeded;
    
    return totalRotation;
}

// Easing function for smooth animation
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// Spin the wheel
function spinWheel() {
    if (isSpinning) return;
    if (currentSpinIndex >= 15) {
        alert(`Session completed! All 15 spins done for ${currentSession.toUpperCase()}.\n\nPlease select a new session or reset.`);
        return;
    }

    isSpinning = true;
    document.getElementById('spinButton').disabled = true;

    // STRICTLY GET THE PREDEFINED TARGET NUMBER FROM THE SESSION DATA ARRAY
    const targetNumber = sessionData[currentSession][currentSpinIndex];
    
    console.log(`🎯 Spin #${currentSpinIndex + 1} - Session: ${currentSession.toUpperCase()} - Target: ${targetNumber}`);
    
    // Calculate target rotation to land exactly on the predefined number
    const startRotation = currentRotation % (2 * Math.PI);
    const targetRotation = currentRotation + getTargetRotationForNumber(targetNumber);
    const rotationDelta = targetRotation - currentRotation;
    
    // Animation parameters
    const duration = 3000; // 3 seconds
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);

        currentRotation = startRotation + rotationDelta * easedProgress;
        drawWheel(currentRotation);

        // Play tick sound occasionally during spin
        if (Math.floor(elapsed / 100) % 2 === 0 && progress < 0.9) {
            // playTickSound();
        }

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Spin complete - MUST land on the predefined target number
            onSpinComplete(targetNumber);
        }
    }

    animate();
}

// Handle spin completion
function onSpinComplete(result) {
    isSpinning = false;
    document.getElementById('spinButton').disabled = false;
    
    currentSpinIndex++;
    spinHistory.push(result);

    // Update UI
    updateInfoPanel(result);
    updateHistoryPanel();

    // Play win sound
    // playWinSound();

    // Check if session is complete
    if (currentSpinIndex >= 15) {
        setTimeout(() => {
            alert(`🎉 Session Complete!\n\nAll 15 spins done for ${currentSession.toUpperCase()}.\n\nSelect a new session or reset to continue.`);
        }, 500);
    }
}

// Update info panel
function updateInfoPanel(lastResult = null) {
    document.getElementById('currentSession').textContent = 
        currentSession.charAt(0).toUpperCase() + currentSession.slice(1);
    document.getElementById('spinCount').textContent = 
        `${currentSpinIndex} / 15`;
    
    if (lastResult !== null) {
        document.getElementById('lastResult').textContent = lastResult;
    }
}

// Update history panel
function updateHistoryPanel() {
    const historyContainer = document.getElementById('historyContainer');
    
    if (spinHistory.length === 0) {
        historyContainer.innerHTML = '<p class="empty-state">No spins yet. Press Space or Click to start!</p>';
        return;
    }

    historyContainer.innerHTML = spinHistory.map((result, index) => `
        <div class="history-item">
            <span>#${index + 1}:</span>
            <span class="number">${result}</span>
        </div>
    `).join('');
}

// Change session
function changeSession(newSession) {
    if (isSpinning) return;
    
    currentSession = newSession;
    currentSpinIndex = 0;
    spinHistory = [];
    
    // Update UI
    document.querySelectorAll('.session-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.session === newSession) {
            btn.classList.add('active');
        }
    });
    
    updateInfoPanel();
    updateHistoryPanel();
    
    // Reset last result
    document.getElementById('lastResult').textContent = '-';
}

// Reset current session
function resetSession() {
    if (isSpinning) return;
    
    if (confirm(`Reset ${currentSession.toUpperCase()} session?\n\nThis will clear all spin history for this session.`)) {
        currentSpinIndex = 0;
        spinHistory = [];
        updateInfoPanel();
        updateHistoryPanel();
        document.getElementById('lastResult').textContent = '-';
    }
}

// Event Listeners
document.getElementById('spinButton').addEventListener('click', spinWheel);
document.getElementById('resetButton').addEventListener('click', resetSession);

// Canvas click
canvas.addEventListener('click', spinWheel);

// Session selection
document.querySelectorAll('.session-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        changeSession(btn.dataset.session);
    });
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        spinWheel();
    }
});

// Initialize
drawWheel();
updateInfoPanel();
updateHistoryPanel();
