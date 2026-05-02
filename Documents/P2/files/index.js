let time = 1500; 
let timer = null;
let isRunning = false;
let currentMode = "work";
let sessions = 0;

const display = document.getElementById("timer-display");
const modeLabel = document.getElementById("mode-label");
const btn = document.getElementById("start-pause-btn");


function updateDisplay() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  display.innerText =
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}


function toggleTimer() {
  if (isRunning) {
    clearInterval(timer);
    btn.innerText = "Start";
    isRunning = false;
  } else {
    timer = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else {
        clearInterval(timer);
        isRunning = false;
        btn.innerText = "Start";

        if (currentMode === "work") {
          sessions++;
          document.getElementById("session-count").innerText = sessions;
          alert("Work done!");
        } else {
          alert("Break done!");
        }
      }
    }, 1000);

    btn.innerText = "Pause";
    isRunning = true;
  }
}


function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  btn.innerText = "Start";

  setMode(currentMode);
}


function setMode(mode) {
  clearInterval(timer);
  isRunning = false;
  btn.innerText = "Start";

  currentMode = mode;

  if (mode === "work") {
    time = 1500;
    modeLabel.innerText = "Focus Time";
  } else if (mode === "short") {
    time = 300;
    modeLabel.innerText = "Short Break";
  } else {
    time = 900;
    modeLabel.innerText = "Long Break";
  }

  updateDisplay();
}

// start display
updateDisplay();