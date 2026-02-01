let startTime;
let timerInterval;
let charCount = 0;
const inputArea = document.getElementById('input-area');
const wpmDisplay = document.getElementById('wpm');
const keysDisplay = document.getElementById('keys');
const timerDisplay = document.getElementById('timer');
const resetBtn = document.getElementById('reset-btn');

inputArea.addEventListener('input', (e) => {
    // Start timer on first character
    if (!startTime) {
        startTime = new Date();
        timerInterval = setInterval(updateStats, 1000);
    }

    charCount = e.target.value.length;
    keysDisplay.innerText = charCount;
});

function updateStats() {
    const currentTime = new Date();
    const timeElapsedSeconds = Math.floor((currentTime - startTime) / 1000);
    const timeElapsedMinutes = timeElapsedSeconds / 60;

    timerDisplay.innerText = timeElapsedSeconds;

    if (timeElapsedMinutes > 0) {
        // Standard WPM formula: (chars / 5) / minutes
        const wpm = Math.round((charCount / 5) / timeElapsedMinutes);
        wpmDisplay.innerText = wpm;
    }
}

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    startTime = null;
    charCount = 0;
    inputArea.value = '';
    wpmDisplay.innerText = '0';
    keysDisplay.innerText = '0';
    timerDisplay.innerText = '0';
});