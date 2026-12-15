function onFractionChange(val) {
    let f = parseFloat(val);
    if (isNaN(f)) f = 0;
    if (f < 0) f = 0;
    if (f > 1) f = 1;

    document.getElementById("fraction-slider").value = f;
    document.getElementById("fraction").value = f.toFixed(2);

    const percent = Math.round(f * 100);
    const badge = document.getElementById("fraction-display");
    badge.innerText = f.toFixed(2) + " (" + percent + "%)";
    badge.classList.add("changed");

    document.body.classList.add("active-theme");
    document.querySelector(".container").classList.add("active-state");
    document.getElementById("new-time-bar").classList.add("boosted-bar");

    updatePreviewFromSlider();
}

function onSpeedupChange() {
    updatePreviewFromSlider();
}

function updatePreviewFromSlider() {
    const f = parseFloat(document.getElementById("fraction").value);
    const s = parseFloat(document.getElementById("speedup-input").value);
    const resultBox = document.getElementById("result");

    if (isNaN(f) || f < 0 || f > 1 || isNaN(s) || s < 1) {
        resultBox.className = "error-result";
        resultBox.innerText = "Error: f 0 se 1 ke darmiyan aur s >= 1 hona chahiye.";
        return;
    }

    const speedup = 1 / ((1 - f) + (f / s));
    const newWidthPercent = Math.max(10, Math.min(100, (1 / speedup) * 100));

    resultBox.className = "updated-result";
    resultBox.innerText = "Speedup (f = " + f.toFixed(2) + ", s = " + s + "): " + speedup.toFixed(2) + "x";

    const newBar = document.getElementById("new-time-bar");
    newBar.style.width = newWidthPercent.toFixed(1) + "%";
    newBar.innerText = (1 / speedup).toFixed(2) + "x time";
}

function calculateSpeedup() {
    const btn = document.getElementById("calc-btn");
    btn.classList.add("clicked-btn");
    setTimeout(() => btn.classList.remove("clicked-btn"), 500);
    updatePreviewFromSlider();
}

function resetForm() {
    document.getElementById("fraction-slider").value = 0.50;
    document.getElementById("fraction").value = "0.50";
    document.getElementById("speedup-input").value = "4";
    document.getElementById("fraction-display").innerText = "0.50 (50%)";
    document.getElementById("fraction-display").classList.remove("changed");
    document.body.classList.remove("active-theme");
    document.querySelector(".container").classList.remove("active-state");
    document.getElementById("new-time-bar").classList.remove("boosted-bar");
    updatePreviewFromSlider();
}
