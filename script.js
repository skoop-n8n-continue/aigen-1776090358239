const slides = [
    {
        image: 'https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/skoop-n8n-continue%2Faigen-1776090358239%2Fassets%2Fhero_road-1776090597635.png',
        subtitle: 'PRO PERFORMANCE',
        title: 'THE ART OF THE CLIMB',
        description: 'Master the steepest gradients with technique, persistence, and the right gear.',
        quote: '"Ride as much or as little, or as long or as short as you feel. But ride." — Eddy Merckx',
        event: "Giro d'Italia - Stage 12"
    },
    {
        image: 'https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/skoop-n8n-continue%2Faigen-1776090358239%2Fassets%2Fhero_mtb-1776090616575.png',
        subtitle: 'TRAIL ADVENTURE',
        title: 'BEYOND THE ASPHALT',
        description: 'Explore the wild side of cycling. Technical trails and breathtaking views await.',
        quote: '"Life is like riding a bicycle. To keep your balance, you must keep moving." — Albert Einstein',
        event: "UCI Mountain Bike World Series"
    },
    {
        image: 'https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/skoop-n8n-continue%2Faigen-1776090358239%2Fassets%2Fbike_tech-1776090656793.png',
        subtitle: 'PRECISION ENGINEERING',
        title: 'MECHANICAL PERFECTION',
        description: 'The intersection of aerodynamics, carbon fiber, and electronic shifting technology.',
        quote: '"It never gets easier, you just go faster." — Greg LeMond',
        event: "Tech Expo: Future of Velo"
    },
    {
        image: 'https://skoop-dev-code-agent.s3.us-east-1.amazonaws.com/skoop-n8n-continue%2Faigen-1776090358239%2Fassets%2Fscenic_route-1776090673252.png',
        subtitle: 'COASTAL EXPLORER',
        title: 'ENDLESS HORIZONS',
        description: 'Discover the world\'s most beautiful cycling routes along the Mediterranean coast.',
        quote: '"Cycling is the closest we can come to flying." — Unknown',
        event: "L'Eroica Classic Ride"
    }
];

let currentSlide = 0;
const slideDuration = 8000; // 8 seconds per slide
let startTime = Date.now();

const bg1 = document.getElementById('bg1');
const bg2 = document.getElementById('bg2');
const content = document.getElementById('main-content');
const subtitle = document.getElementById('slide-subtitle');
const title = document.getElementById('slide-title');
const description = document.getElementById('slide-description');
const quote = document.getElementById('cycling-quote');
const nextEvent = document.getElementById('next-event');
const progressBar = document.getElementById('timer-progress');

// Weather mock updates
const temps = ['18°C', '20°C', '22°C', '21°C', '19°C'];
const winds = ['8 km/h N', '12 km/h NW', '15 km/h W', '10 km/h SW'];

function updateWeather() {
    document.getElementById('weather-temp').textContent = temps[Math.floor(Math.random() * temps.length)];
    document.getElementById('weather-wind').textContent = winds[Math.floor(Math.random() * winds.length)];
}

function updateSlide() {
    const slide = slides[currentSlide];

    // Cross-fade backgrounds
    const activeBg = bg1.classList.contains('active') ? bg1 : bg2;
    const inactiveBg = bg1.classList.contains('active') ? bg2 : bg1;

    inactiveBg.style.backgroundImage = `url('${slide.image}')`;

    // Animate content out
    content.classList.add('fade-out');

    setTimeout(() => {
        // Switch background
        activeBg.classList.remove('active');
        inactiveBg.classList.add('active');

        // Update text
        subtitle.textContent = slide.subtitle;
        title.textContent = slide.title;
        description.textContent = slide.description;
        quote.textContent = slide.quote;
        nextEvent.textContent = slide.event;

        // Animate content in
        content.classList.remove('fade-out');
        content.classList.add('fade-in');

        setTimeout(() => {
            content.classList.remove('fade-in');
        }, 800);
    }, 500);

    currentSlide = (currentSlide + 1) % slides.length;
    startTime = Date.now();
    updateWeather();
}

function animateProgress() {
    const elapsed = Date.now() - startTime;
    const progress = (elapsed / slideDuration) * 100;
    progressBar.style.width = `${Math.min(progress, 100)}%`;

    if (elapsed >= slideDuration) {
        updateSlide();
    }

    requestAnimationFrame(animateProgress);
}

// Initial setup
bg1.style.backgroundImage = `url('${slides[0].image}')`;
updateSlide(); // Start first slide
animateProgress();

// LocalStorage fallback mock (per requirements)
function saveSession() {
    localStorage.setItem('last_cycling_slide', currentSlide);
    localStorage.setItem('last_update', Date.now());
}
setInterval(saveSession, 5000);
