const slideDuration = 15000; // 15 seconds per slide
let lastUpdate = Date.now();
let startTime = Date.now();
let currentSlide = 0;

// Match Simulation State
const state = {
    homeScore: 2,
    awayScore: 1,
    seconds: 4122, // 68:42
    possession: 58,
    shotsHome: 12,
    shotsAway: 8,
    shotsOnTargetHome: 5,
    shotsOnTargetAway: 3,
    cornersHome: 6,
    cornersAway: 4,
    foulsHome: 9,
    foulsAway: 11,
    events: [
        { time: "12'", icon: "⚽", desc: "GOAL! CITY FC - J. Silva" },
        { time: "44'", icon: "🟥", desc: "RED CARD! UNITED SV - T. Adams" },
        { time: "56'", icon: "⚽", desc: "GOAL! UNITED SV - K. Miller" },
        { time: "62'", icon: "⚽", desc: "GOAL! CITY FC - B. Wright" }
    ]
};

function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updateScoreboard() {
    document.getElementById('score-home').textContent = state.homeScore;
    document.getElementById('score-away').textContent = state.awayScore;
    document.getElementById('clock').textContent = formatTime(state.seconds);

    if (state.seconds > 2700) {
        document.getElementById('half-indicator').textContent = '2ND HALF';
    } else {
        document.getElementById('half-indicator').textContent = '1ST HALF';
    }
}

function updateStats() {
    document.getElementById('stat-pos-home').style.width = `${state.possession}%`;
    document.getElementById('stat-pos-away').style.width = `${100 - state.possession}%`;
    document.getElementById('val-pos-home').textContent = `${state.possession}%`;
    document.getElementById('val-pos-away').textContent = `${100 - state.possession}%`;

    document.getElementById('stat-shots-home').textContent = `${state.shotsHome} (${state.shotsOnTargetHome})`;
    document.getElementById('stat-shots-away').textContent = `${state.shotsAway} (${state.shotsOnTargetAway})`;
    document.getElementById('stat-corners-home').textContent = state.cornersHome;
    document.getElementById('stat-corners-away').textContent = state.cornersAway;
    document.getElementById('stat-fouls-home').textContent = state.foulsHome;
    document.getElementById('stat-fouls-away').textContent = state.foulsAway;
}

function updateEvents() {
    const list = document.getElementById('event-list');
    list.innerHTML = state.events.map(e => `
        <div class="event-item">
            <span class="event-time">${e.time}</span>
            <span class="event-icon">${e.icon}</span>
            <span class="event-desc">${e.desc}</span>
        </div>
    `).join('');
}

function simulate() {
    state.seconds++;

    // Occasionally update stats
    if (Math.random() > 0.95) {
        state.possession += (Math.random() > 0.5 ? 1 : -1);
        state.possession = Math.max(30, Math.min(70, state.possession));
    }

    // Random goal chance
    if (Math.random() > 0.999) {
        const isHome = Math.random() > 0.5;
        if (isHome) {
            state.homeScore++;
            state.events.unshift({
                time: Math.floor(state.seconds / 60) + "'",
                icon: "⚽",
                desc: `GOAL! CITY FC - ${['L. Shaw', 'M. Diaz', 'P. Foden'][Math.floor(Math.random()*3)]}`
            });
        } else {
            state.awayScore++;
            state.events.unshift({
                time: Math.floor(state.seconds / 60) + "'",
                icon: "⚽",
                desc: `GOAL! UNITED SV - ${['R. Lukaku', 'J. Sancho', 'M. Rashford'][Math.floor(Math.random()*3)]}`
            });
        }
        if (state.events.length > 5) state.events.pop();
        updateEvents();
    }

    updateScoreboard();
    updateStats();
}

function switchSlide() {
    const slides = document.querySelectorAll('.bg-slide');
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
    startTime = Date.now();
}

function animate() {
    const now = Date.now();
    const elapsed = now - startTime;
    const progress = (elapsed / slideDuration) * 100;

    document.getElementById('progress-bar').style.width = `${Math.min(progress, 100)}%`;

    if (elapsed >= slideDuration) {
        switchSlide();
    }

    if (now - lastUpdate >= 1000) {
        simulate();
        lastUpdate = now;
    }

    requestAnimationFrame(animate);
}

// Initial Call
updateScoreboard();
updateStats();
updateEvents();
animate();

// Duplicate ticker content for seamless loop
const tickerWrap = document.getElementById('ticker-text');
tickerWrap.innerHTML += ' ' + tickerWrap.innerHTML;
