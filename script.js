
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(time) {
    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    return String(hours).padStart(2, "0") + ":" +
           String(minutes).padStart(2, "0") + ":" +
           String(seconds).padStart(2, "0") + "." +
           String(milliseconds).padStart(2, "0");
}

function updateDisplay() {
    let currentTime = elapsedTime;

    if (running) {
        currentTime += Date.now() - startTime;
    }

    display.textContent = formatTime(currentTime);
}

document.getElementById("startBtn").addEventListener("click", function() {
    if (!running) {
        startTime = Date.now();
        running = true;

        timerInterval = setInterval(updateDisplay, 100);
    }
});

document.getElementById("pauseBtn").addEventListener("click", function() {
    if (running) {
        elapsedTime += Date.now() - startTime;
        running = false;

        clearInterval(timerInterval);
        updateDisplay();
    }
});

document.getElementById("resetBtn").addEventListener("click", function() {
    clearInterval(timerInterval);

    running = false;
    startTime = 0;
    elapsedTime = 0;
    lapCount = 0;

    display.textContent = "00:00:00";
    laps.innerHTML = "<li>No laps recorded</li>";
});

document.getElementById("lapBtn").addEventListener("click", function() {
    if (running) {
        if (lapCount === 0) {
            laps.innerHTML = "";
        }

        lapCount++;

        let currentTime = elapsedTime + (Date.now() - startTime);

        let li = document.createElement("li");
        li.textContent = "Lap " + lapCount + " - " + formatTime(currentTime);

        laps.prepend(li);
    }
});
