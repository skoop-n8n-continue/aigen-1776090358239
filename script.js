const slides = [
    {
        bgId: 'bg-stadium',
        view: 'live-score'
    },
    {
        bgId: 'bg-action',
        view: 'key-stats'
    }
];

let currentSlideIndex = 0;
const slideDuration = 10000; // 10 seconds
let startTime = Date.now();

// Match Data (Mock)
const matchData = {
    teamA: "STELLAR STRIKERS",
    teamB: "MOUNTAIN TITANS",
    runs: 184,
    wickets: 4,
    overs: 18.4,
    target: 215,
    crr: 9.86,
    rrr: 14.5,
    batters: [
        { name: "R. Sharma*", runs: 82, balls: 45, fours: 6, sixes: 4 },
        { name: "V. Kohli", runs: 45, balls: 32, fours: 3, sixes: 1 }
    ],
    bowler: { name: "K. Rabada", overs: 3.4, maidens: 0, runs: 28, wickets: 2, econ: 7.63 },
    recentBalls: ['1', '4', '.', '6', 'W', '1']
};

function updateUI() {
    // Update Score
    document.getElementById('runs').textContent = matchData.runs;
    document.getElementById('wickets').textContent = matchData.wickets;
    document.getElementById('overs').textContent = matchData.overs.toFixed(1);

    // Update Batters
    const batterPanel = document.querySelector('.batsman-panel');
    const batterRows = batterPanel.querySelectorAll('.stat-row');
    matchData.batters.forEach((b, i) => {
        if (batterRows[i]) {
            batterRows[i].querySelector('.name').textContent = b.name;
            batterRows[i].querySelector('.runs').innerHTML = `${b.runs} <small>(${b.balls})</small>`;
            if (batterRows[i].querySelector('.boundaries')) {
                batterRows[i].querySelector('.boundaries').textContent = `4s: ${b.fours} | 6s: ${b.sixes}`;
            }
        }
    });

    // Update Bowler
    const activeBowler = document.querySelector('.active-bowler');
    activeBowler.querySelector('.name').textContent = matchData.bowler.name;
    activeBowler.querySelector('.figures').textContent = `${matchData.bowler.overs} - ${matchData.bowler.maidens} - ${matchData.bowler.runs} - ${matchData.bowler.wickets}`;
    activeBowler.querySelector('.econ').textContent = `ECON: ${matchData.bowler.econ}`;

    // Update Recent Balls
    const ballContainer = document.querySelector('.recent-balls');
    ballContainer.innerHTML = matchData.recentBalls.map(b => `<span>${b}</span>`).join('');
}

function simulateMatch() {
    // Randomly update match data every few seconds
    const outcomes = ['1', '2', '4', '6', '.', 'W', '1', '1'];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    matchData.recentBalls.shift();
    matchData.recentBalls.push(outcome);

    if (outcome === 'W') {
        matchData.wickets++;
        matchData.batters[0].runs = 0;
        matchData.batters[0].balls = 0;
        matchData.batters[0].fours = 0;
        matchData.batters[0].sixes = 0;
        matchData.batters[0].name = "New Batter";
    } else if (outcome !== '.') {
        const runs = parseInt(outcome);
        matchData.runs += runs;
        matchData.batters[0].runs += runs;
        matchData.batters[0].balls++;
        if (runs === 4) matchData.batters[0].fours++;
        if (runs === 6) matchData.batters[0].sixes++;
    } else {
        matchData.batters[0].balls++;
    }

    matchData.overs += 0.1;
    if (matchData.overs % 1 >= 0.6) {
        matchData.overs = Math.floor(matchData.overs) + 1;
    }

    updateUI();
}

function switchSlide() {
    const bgStadium = document.getElementById('bg-stadium');
    const bgAction = document.getElementById('bg-action');

    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    const currentSlide = slides[currentSlideIndex];

    if (currentSlide.bgId === 'bg-stadium') {
        bgStadium.classList.add('active');
        bgAction.classList.remove('active');
    } else {
        bgStadium.classList.remove('active');
        bgAction.classList.add('active');
    }

    startTime = Date.now();
}

function animate() {
    const elapsed = Date.now() - startTime;
    const progress = (elapsed / slideDuration) * 100;
    document.getElementById('timer-progress').style.width = `${Math.min(progress, 100)}%`;

    if (elapsed >= slideDuration) {
        switchSlide();
    }

    requestAnimationFrame(animate);
}

// Initial setup
updateUI();
animate();
setInterval(simulateMatch, 3000);

// Cache bursting logic for tickers/updates (simulated)
function updateTicker() {
    const ticker = document.getElementById('ticker-content');
    const updates = [
        "MATCH UPDATE: Stellar Strikers need 32 runs from 8 balls to maintain top position",
        "UPCOMING: Grand Finale - Titans vs Strikers, Sunday 18:00",
        "PLAYER SPOTLIGHT: R. Sharma completes his 5th half-century of the season!",
        "WEATHER REPORT: Clear skies at Skyline Stadium, 28°C humidity 45%"
    ];
    ticker.textContent = updates[Math.floor(Math.random() * updates.length)];
}
setInterval(updateTicker, 15000);
