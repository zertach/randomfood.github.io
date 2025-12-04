// 🍕 RESTORANLARI BURAYA EKLE!
const restoranlar = [
    "Kadın Adam",
    "McDonald's",
    "Tavuk Dünyası",
    "Köfteci Yusuf",
    "Olio",
    "Et Döner",
    "Martı Döner",
    "Karmate",
];

// DOM elementleri
const display = document.getElementById('restaurant-display');
const spinBtn = document.getElementById('spin-btn');
const lights = document.querySelectorAll('.light');
const footer = document.querySelector('.footer p');

let isSpinning = false;

// Butona tıklama
spinBtn.addEventListener('click', () => {
    if (isSpinning || restoranlar.length === 0) return;

    startSpin();
});

// Slot çevirme başlat
function startSpin() {
    isSpinning = true;
    spinBtn.disabled = true;
    display.classList.add('spinning');
    footer.classList.remove('show');

    // Işıkları yak
    animateLights(true);

    // Toplam süre ve hız ayarları
    const totalDuration = 3000; // 3 saniye
    const initialSpeed = 50; // Başlangıç hızı (ms)
    const finalSpeed = 300; // Bitiş hızı (ms)

    let elapsed = 0;
    let currentSpeed = initialSpeed;

    // Kazananı önceden belirle
    const winnerIndex = Math.floor(Math.random() * restoranlar.length);
    const winner = restoranlar[winnerIndex];

    function spin() {
        // Rastgele restoran göster
        const randomIndex = Math.floor(Math.random() * restoranlar.length);
        display.textContent = restoranlar[randomIndex];

        elapsed += currentSpeed;

        // Yavaşlama eğrisi
        const progress = elapsed / totalDuration;
        currentSpeed = initialSpeed + (finalSpeed - initialSpeed) * Math.pow(progress, 2);

        if (elapsed < totalDuration) {
            setTimeout(spin, currentSpeed);
        } else {
            // Kazananı göster
            endSpin(winner);
        }
    }

    spin();
}

// Slot durduğunda
function endSpin(winner) {
    display.textContent = winner;
    display.classList.remove('spinning');
    display.classList.add('winner');

    // Işıkları söndür ve yanıp sön
    animateLights(false);
    celebrateLights();

    // Konfeti efekti
    createConfetti();

    // Footer göster
    setTimeout(() => {
        footer.classList.add('show');
    }, 500);

    // Reset
    setTimeout(() => {
        display.classList.remove('winner');
        isSpinning = false;
        spinBtn.disabled = false;
    }, 1000);
}

// Işık animasyonları
function animateLights(spinning) {
    if (spinning) {
        let lightIndex = 0;
        const lightInterval = setInterval(() => {
            if (!isSpinning) {
                clearInterval(lightInterval);
                lights.forEach(l => l.classList.remove('active'));
                return;
            }
            lights.forEach(l => l.classList.remove('active'));
            lights[lightIndex].classList.add('active');
            lightIndex = (lightIndex + 1) % lights.length;
        }, 100);
    }
}

function celebrateLights() {
    // Tüm ışıkları yak
    lights.forEach(l => l.classList.add('active'));

    // Yanıp sön efekti
    let blinkCount = 0;
    const blinkInterval = setInterval(() => {
        lights.forEach(l => l.classList.toggle('active'));
        blinkCount++;
        if (blinkCount >= 10) {
            clearInterval(blinkInterval);
            lights.forEach(l => l.classList.add('active'));
            setTimeout(() => {
                lights.forEach(l => l.classList.remove('active'));
            }, 500);
        }
    }, 150);
}

// Konfeti efekti
function createConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ff9ff3'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);

            // Konfeti temizle
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    if (restoranlar.length === 0) {
        display.textContent = "Restoran ekle!";
        spinBtn.disabled = true;
    }
});
