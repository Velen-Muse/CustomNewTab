// Default configuration settings
const defaults = {
    name: 'Friend',
    bgColor: '#121212',
    textColor: '#e0e0e0',
    accentColor: '#1a73e8'
};

// DOM Elements
const clockEl = document.getElementById('clock');
const greetingEl = document.getElementById('greeting');
const nameDisplayEl = document.getElementById('name-display');
const settingsToggle = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');

// Settings Inputs
const nameInput = document.getElementById('custom-name');
const bgInput = document.getElementById('bg-color');
const textInput = document.getElementById('text-color');
const accentInput = document.getElementById('accent-color');
const resetBtn = document.getElementById('reset-btn');

// --- 1. Clock & Greeting Widget Logic ---
function updateDashboard() {
    const now = new Date();
    
    // Time formatting
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    clockEl.textContent = `${hours}:${minutes}`;
    
    // Dynamic Greeting
    const currentHour = now.getHours();
    let greeting = 'Hello';
    if (currentHour < 12) greeting = 'Good morning';
    else if (currentHour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    
    greetingEl.textContent = greeting;
}

// --- 2. Customization & LocalStorage Logic ---
function applySetting(key, value) {
    document.documentElement.style.setProperty(key, value);
}

function loadSettings() {
    const savedName = localStorage.getItem('newNameTab_name') || defaults.name;
    const savedBg = localStorage.getItem('newNameTab_bg') || defaults.bgColor;
    const savedText = localStorage.getItem('newNameTab_text') || defaults.textColor;
    const savedAccent = localStorage.getItem('newNameTab_accent') || defaults.accentColor;

    // Apply values to UI text elements
    nameDisplayEl.textContent = savedName;
    nameInput.value = savedName;

    // Apply values to CSS Variables
    applySetting('--bg-color', savedBg);
    applySetting('--text-color', savedText);
    applySetting('--accent-color', savedAccent);

    // Sync input color pickers visual state
    bgInput.value = savedBg;
    textInput.value = savedText;
    accentInput.value = savedAccent;
}

// Listen to configuration alterations
nameInput.addEventListener('input', (e) => {
    const val = e.target.value || defaults.name;
    nameDisplayEl.textContent = val;
    localStorage.setItem('newNameTab_name', val);
});

bgInput.addEventListener('input', (e) => {
    applySetting('--bg-color', e.target.value);
    localStorage.setItem('newNameTab_bg', e.target.value);
});

textInput.addEventListener('input', (e) => {
    applySetting('--text-color', e.target.value);
    localStorage.setItem('newNameTab_text', e.target.value);
});

accentInput.addEventListener('input', (e) => {
    applySetting('--accent-color', e.target.value);
    localStorage.setItem('newNameTab_accent', e.target.value);
});

// Reset Configuration
resetBtn.addEventListener('click', () => {
    localStorage.clear();
    loadSettings();
});

// --- 3. Settings Panel Toggle UI ---
settingsToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    settingsPanel.classList.toggle('open');
});

// Close sidebar panel if clicking anywhere outside it
document.addEventListener('click', (e) => {
    if (!settingsPanel.contains(e.target) && e.target !== settingsToggle) {
        settingsPanel.classList.remove('open');
    }
});

// Initializing routines
updateDashboard();
setInterval(updateDashboard, 1000);
loadSettings();