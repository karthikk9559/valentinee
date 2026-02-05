const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const loveMsg = document.getElementById("loveMsg");

// NO button runs away
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});



yesBtn.addEventListener("click", () => {
    loveMsg.innerHTML = `
        Thank you for being mine ❤️<br><br>
        In every mood, every phase, every day—<br>
        I choose you.<br><br>
        You’re safe with me 🤍
    `;

    // remove NO button
    noBtn.style.display = "none";

    // disable YES button
    yesBtn.disabled = true;
    yesBtn.style.opacity = "0.6";
    yesBtn.style.cursor = "not-allowed";
});