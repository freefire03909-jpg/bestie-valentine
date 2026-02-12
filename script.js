// ==============================
// ELEMENTS
// ==============================
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");
const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");

// ==============================
// ENVELOPE OPEN (CINEMATIC)
// ==============================
envelope.addEventListener("click", () => {
    envelope.classList.add("opening");

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "flex";

        setTimeout(() => {
            document.querySelector(".letter-window").classList.add("open");

            setTimeout(() => {
                const lateLine = document.getElementById("late-line");
                if (lateLine) lateLine.classList.add("show");
            }, 600);

        }, 50);

    }, 700);
});

// ==============================
// NO BUTTON LOGIC (4 Moves Only)
// ==============================
let moveCount = 0;
const maxMoves = 4;
let movementStopped = false;

noBtn.addEventListener("mouseover", () => {
    if (moveCount >= maxMoves) {
        movementStopped = true;
        return;
    }

    const wrapper = document.querySelector(".buttons");
    const wrapperRect = wrapper.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = wrapperRect.width - btnRect.width;
    const maxY = wrapperRect.height - btnRect.height;

    const randomX = Math.random() * maxX - (wrapperRect.width / 2 - btnRect.width / 2);
    const randomY = Math.random() * maxY - (wrapperRect.height / 2 - btnRect.height / 2);

    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

    moveCount++;
});

// ==============================
// NO BUTTON TEXT CYCLING
// ==============================
const noTexts = [
    "Are you sure?",
    "Really sure?",
    "Think again",
    "Last chance",
    "Still no?",
    "You sure sure?",
    "This is getting serious",
    "Final final chance",
    "Okay I’ll stop asking",
    "Just kidding 😼"
];

let noClickIndex = 0;

noBtn.addEventListener("click", () => {
    if (!movementStopped) return;

    const nextText = noTexts[noClickIndex % noTexts.length];
    noBtn.style.display = "none";

    let textBox = document.getElementById("dynamicNoTextBox");

    if (!textBox) {
        textBox = document.createElement("div");
        textBox.id = "dynamicNoTextBox";
        textBox.style.padding = "20px 30px";
        textBox.style.backgroundColor = "#fff5f7";
        textBox.style.border = "3px solid #c94f7c";
        textBox.style.borderRadius = "15px";
        textBox.style.fontSize = "18px";
        textBox.style.fontWeight = "bold";
        textBox.style.color = "#c94f7c";
        textBox.style.cursor = "pointer";
        textBox.style.marginTop = "15px";
        textBox.style.minWidth = "250px";
        textBox.style.textAlign = "center";
        textBox.style.transition = "all 0.3s ease";
        textBox.style.boxShadow = "0 4px 15px rgba(201, 79, 124, 0.2)";
        noBtn.parentElement.appendChild(textBox);

        textBox.addEventListener("click", () => {
            noClickIndex++;
            textBox.textContent = noTexts[noClickIndex % noTexts.length];
        });
    }

    textBox.textContent = nextText;
});

// ==============================
// ROMANTIC PARTICLE BURST
// ==============================
function createParticles() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.textContent = "💖";
        particle.style.position = "fixed";
        particle.style.left = "50%";
        particle.style.top = "50%";
        particle.style.fontSize = "20px";
        particle.style.pointerEvents = "none";
        particle.style.zIndex = "9999";

        document.body.appendChild(particle);

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 200;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.animate([
            { transform: "translate(0,0)", opacity: 1 },
            { transform: `translate(${x}px,${y}px)`, opacity: 0 }
        ], {
            duration: 1500,
            easing: "ease-out"
        });

        setTimeout(() => particle.remove(), 1500);
    }
}

// ==============================
// YES BUTTON (CINEMATIC MOMENT)
// ==============================
yesBtn.addEventListener("click", () => {

    title.textContent = "YIPPEEEEE 💖";
    catImg.src = "cat_dance.gif";

    createParticles();

    document.body.style.transition = "transform 1.2s ease";
    document.body.style.transform = "scale(1.05)";

    setTimeout(() => {

        const letterWindow = document.querySelector(".letter-window");

        letterWindow.style.transition = "opacity 1s ease, filter 1s ease";
        letterWindow.style.opacity = "0";
        letterWindow.style.filter = "blur(6px)";

        setTimeout(() => {
            letterWindow.style.display = "none";
            showDatePage();
            document.body.style.transform = "scale(1)";
        }, 1000);

    }, 1200);
});

// ==============================
// DATE PAGE (ELEGANT REVEAL)
// ==============================
function showDatePage() {

    const datePage = document.createElement("div");
    datePage.style.position = "fixed";
    datePage.style.inset = "0";
    datePage.style.backgroundImage = "url('heart-bg.jpg')";
    datePage.style.display = "flex";
    datePage.style.flexDirection = "column";
    datePage.style.justifyContent = "center";
    datePage.style.alignItems = "center";
    datePage.style.fontFamily = "'Pixelify Sans', sans-serif";
    datePage.style.textAlign = "center";
    datePage.style.padding = "20px";
    datePage.style.gap = "30px";
    datePage.style.opacity = "0";
    datePage.style.transform = "scale(0.95)";

    datePage.innerHTML = `
        <h1 style="font-size:32px;">Our Bestie Valentine Date 💖</h1>

        <div style="display:flex; gap:40px; flex-wrap:wrap; justify-content:center;">
            <div class="date-option">
                <img src="cat_heart.gif" width="160"><br>
                🎬 Movie Night
            </div>

            <div class="date-option">
                <img src="cat_dance.gif" width="160"><br>
                🎮 Game Battle
            </div>

            <div class="date-option">
                <img src="envelope.png" width="160"><br>
                🍕 Food Date
            </div>
        </div>

        <p id="date-detail" style="font-size:22px;"></p>
    `;

    document.body.appendChild(datePage);

    setTimeout(() => {
        datePage.style.transition = "all 1s ease";
        datePage.style.opacity = "1";
        datePage.style.transform = "scale(1)";
    }, 50);

    const detail = datePage.querySelector("#date-detail");
    const options = datePage.querySelectorAll(".date-option");

    options.forEach(option => {
        option.style.cursor = "pointer";
        option.style.transition = "transform 0.3s ease, filter 0.3s ease";

        option.addEventListener("mouseover", () => {
            option.style.transform = "scale(1.1)";
            option.style.filter = "drop-shadow(0 0 12px pink)";
        });

        option.addEventListener("mouseout", () => {
            option.style.transform = "scale(1)";
            option.style.filter = "none";
        });
    });

    options[0].addEventListener("click", () => {
        detail.innerHTML = "We pick a movie 🎥, sync countdown 3-2-1, live commentary mode ON 😌";
    });

    options[1].addEventListener("click", () => {
        detail.innerHTML = "Game night chaos 🎮. Loser sends an embarrassing voice note 😏";
    });

    options[2].addEventListener("click", () => {
        detail.innerHTML = "We order the same food 🍕 and pretend we’re at the same table.";
    });
}

// ==============================
// AMBIENT FLOATING HEARTS
// ==============================
function ambientHearts() {
    const heart = document.createElement("div");
    heart.textContent = "💗";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "16px";
    heart.style.opacity = "0.4";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    heart.animate([
        { transform: "translateY(0)", opacity: 0.4 },
        { transform: "translateY(-120vh)", opacity: 0 }
    ], {
        duration: 8000,
        easing: "linear"
    });

    setTimeout(() => heart.remove(), 8000);
}

setInterval(ambientHearts, 2500);

// ==============================
// HEART CURSOR TRAIL
// ==============================
document.addEventListener("mousemove", (e) => {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.pointerEvents = "none";
    heart.style.fontSize = "12px";
    heart.style.opacity = "1";
    heart.style.transition = "all 0.8s ease";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(-20px)";
        heart.style.opacity = "0";
    }, 10);

    setTimeout(() => heart.remove(), 800);
});

// ==============================
// PARALLAX BACKGROUND
// ==============================
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    document.body.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

// ==============================
// BACKGROUND MUSIC FADE-IN
// ==============================
const music = document.getElementById("bg-music");

document.addEventListener("click", () => {
    if (music && music.paused) {
        music.volume = 0;
        music.play();

        let vol = 0;
        const fadeIn = setInterval(() => {
            if (vol < 0.3) {
                vol += 0.02;
                music.volume = vol;
            } else {
                clearInterval(fadeIn);
            }
        }, 100);
    }
}, { once: true });
