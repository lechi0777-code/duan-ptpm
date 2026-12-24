const music = document.getElementById("music");
const playBtn = document.getElementById("playBtn");

// Phát và tạm dừng nhạc
async function toggleMusic() {
    if (music.paused) {
        try {
            await music.play();
            playBtn.innerHTML = "⏸ Tạm dừng";
        } catch (error) {
            alert("Bạn kiểm tra lại file nhạc nhé!");
        }
    } else {
        music.pause();
        playBtn.innerHTML = "▶ Phát nhạc";
    }
}

music.addEventListener("ended", () => {
    playBtn.innerHTML = "▶ Phát nhạc";
});

// Tạo hoa bay lên khi nhạc đang phát
const flowers = ["🌸", "🌺", "🌷", "💮", "🌼"];

function createFlower() {
    if (music.paused) return;

    const flower = document.createElement("div");
    flower.className = "flower";
    flower.innerHTML =
        flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.fontSize = (18 + Math.random() * 22) + "px";
    flower.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 10000);
}

// Hoa xuất hiện đều đặn khi nhạc đang phát
setInterval(createFlower, 500);