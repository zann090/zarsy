document.addEventListener("DOMContentLoaded", function () {

    const card = document.querySelector(".card");
    const buttons = document.querySelectorAll(".btn");
    const changeCardBtn = document.getElementById("changeCard");

    function randomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function darkerColor(hex) {
        let num = parseInt(hex.slice(1), 16);
        let r = (num >> 16) - 40;
        let g = ((num >> 8) & 0x00FF) - 40;
        let b = (num & 0x0000FF) - 40;

        r = r < 0 ? 0 : r;
        g = g < 0 ? 0 : g;
        b = b < 0 ? 0 : b;

        return "#" + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
    }

    // Load warna card tersimpan
    const savedCardColor = localStorage.getItem("cardColor");
    if (savedCardColor) {
        applyCardColor(savedCardColor);
    }

    changeCardBtn.addEventListener("click", function () {
        const newColor = randomColor();
        localStorage.setItem("cardColor", newColor);
        applyCardColor(newColor);
    });

    function applyCardColor(color) {
        card.style.background = color;

        const darker = darkerColor(color);

        buttons.forEach(btn => {
            btn.style.background = darker;
        });

        changeCardBtn.style.background = darker;
    }

    // Tombol sosial tetap bisa berubah sendiri
    buttons.forEach(btn => {
        const key = "color_" + btn.textContent.trim();

        const savedColor = localStorage.getItem(key);
        if (savedColor) {
            btn.style.background = savedColor;
        }

        btn.addEventListener("click", function () {
            const newColor = randomColor();
            localStorage.setItem(key, newColor);
            btn.style.background = newColor;
        });
    });

});