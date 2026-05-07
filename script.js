const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const questionScreen = document.getElementById("questionScreen");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let noCount = 0;

const noTexts = [
    "no",
    "no",
    "no",
    "no",
    "no",
    "no",
    "are you really sure, no???",
];

startBtn.addEventListener("click", () => {
    startScreen.classList.remove("active");
    questionScreen.classList.add("active");
});

yesBtn.addEventListener("click", () => {
    window.location.href =
        "https://wa.me/6281234567890?text=I%20LOVE%20YOU%20TOO";
});

noBtn.addEventListener("click", () => {

    if (noCount < 7) {

        noBtn.innerText = noTexts[noCount];

        let scale = 1 + ((noCount + 1) * 0.3);
        yesBtn.style.transform = `scale(${scale})`;

        document.body.classList.add("shake");

        setTimeout(() => {
            document.body.classList.remove("shake");
        }, 250);

        const btnW = noBtn.offsetWidth || 100;
        const btnH = noBtn.offsetHeight || 44;
        const margin = 8;

        const maxX = window.innerWidth - btnW - margin;
        const maxY = window.innerHeight - btnH - margin;

        const randomX = Math.random() * (maxX - margin) + margin;
        const randomY = Math.random() * (maxY - margin) + margin;

        noBtn.style.position = "fixed";
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;

        noCount++;

    } else {

        window.location.href =
            "https://wa.me/6281234567890?text=okay%20fine%20you%20win%20😔";
    }
});