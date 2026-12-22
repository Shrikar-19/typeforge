const normalTexts = [
  "Consistency beats intensity when you are learning to code. Write small programs every day, break them, fix the bugs, and you will naturally become faster and more confident.",
  "Good software is not just about making something work once. It is about keeping your logic clean, simple, and easy for someone else to read and understand months later.",
  "Every developer starts by staring at a blank screen and wondering where to begin. The secret is to split a big problem into tiny steps and solve just one piece at a time."
];

const coderTexts = [
  "for (let i = 0; i < arr.length; i++) { if (arr[i] % 2 === 0) { sum += arr[i]; } } return sum;",
  "def selection_sort(a): n = len(a); for i in range(n): m = min(range(i, n), key=a.__getitem__); a[i], a[m] = a[m], a[i]",
  "const fetchData = async (url) => { const res = await fetch(url); if (!res.ok) throw new Error('Failed'); return await res.json(); };"
];

const textDisplay = document.getElementById("textDisplay");
const inputBox = document.getElementById("inputBox");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const restartBtn = document.getElementById("restartBtn");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const normalBtn = document.getElementById("normalBtn");
const coderBtn = document.getElementById("coderBtn");
const timeBtns = document.querySelectorAll(".time-btn");
const resultModal = document.getElementById("resultModal");
const finalWpm = document.getElementById("finalWpm");
const finalAcc = document.getElementById("finalAcc");

let currentMode = "normal";
let maxTime = 30;
let timeLeft = maxTime;
let timer = null;
let isTyping = false;
let mistakes = 0;

function loadText() {
  const pool = currentMode === "normal" ? normalTexts : coderTexts;
  const randomIndex = Math.floor(Math.random() * pool.length);
  const text = pool[randomIndex];

  textDisplay.innerHTML = "";
  text.split("").forEach((char, idx) => {
    const span = document.createElement("span");
    span.innerText = char;
    if (idx === 0) span.classList.add("current");
    textDisplay.appendChild(span);
  });
}

function resetTest() {
  clearInterval(timer);
  timeLeft = maxTime;
  isTyping = false;
  mistakes = 0;
  inputBox.value = "";
  inputBox.disabled = false;
  timeEl.innerText = `${timeLeft}s`;
  wpmEl.innerText = "0";
  accuracyEl.innerText = "100%";
  mistakesEl.innerText = "0";
  resultModal.classList.add("hidden");
  loadText();
}

function updateStats() {
  const typedLength = inputBox.value.length;
  const elapsedMinutes = (maxTime - timeLeft) / 60;

  // WPM calculation: (correct chars / 5) / elapsed minutes
  const correctChars = Math.max(0, typedLength - mistakes);
  const wpm = elapsedMinutes > 0 ? Math.round((correctChars / 5) / elapsedMinutes) : 0;

  const accuracy =
    typedLength > 0
      ? Math.max(0, Math.round((correctChars / typedLength) * 100))
      : 100;

  wpmEl.innerText = wpm;
  accuracyEl.innerText = `${accuracy}%`;
  mistakesEl.innerText = mistakes;
}

function finishTest() {
  clearInterval(timer);
  inputBox.disabled = true;
  updateStats();
  finalWpm.innerText = wpmEl.innerText;
  finalAcc.innerText = accuracyEl.innerText;
  resultModal.classList.remove("hidden");
}

inputBox.addEventListener("input", () => {
  const chars = textDisplay.querySelectorAll("span");
  const typed = inputBox.value.split("");

  if (!isTyping && timeLeft > 0) {
    isTyping = true;
    timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        timeEl.innerText = `${timeLeft}s`;
        updateStats();
      } else {
        finishTest();
      }
    }, 1000);
  }

  mistakes = 0;
  chars.forEach((span, idx) => {
    span.classList.remove("correct", "incorrect", "current");
    const typedChar = typed[idx];

    if (typedChar == null) {
      if (idx === typed.length) span.classList.add("current");
    } else if (typedChar === span.innerText) {
      span.classList.add("correct");
    } else {
      span.classList.add("incorrect");
      mistakes++;
    }
  });

  updateStats();

  // Auto-finish if user finishes typing the full passage early
  if (typed.length >= chars.length) {
    finishTest();
  }
});

normalBtn.addEventListener("click", () => {
  currentMode = "normal";
  normalBtn.classList.add("active");
  coderBtn.classList.remove("active");
  resetTest();
});

coderBtn.addEventListener("click", () => {
  currentMode = "coder";
  coderBtn.classList.add("active");
  normalBtn.classList.remove("active");
  resetTest();
});

timeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    timeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    maxTime = Number(btn.dataset.time);
    resetTest();
  });
});

restartBtn.addEventListener("click", resetTest);
tryAgainBtn.addEventListener("click", resetTest);

// Initial load
loadText();