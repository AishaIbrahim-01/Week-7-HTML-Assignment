// ===== CLOCK FUNCTIONALITY =====

// Function with return value (formats time as HH:MM:SS)
function formatTime(unit) {
  return unit < 10 ? "0" + unit : unit; // adds leading zero
}

// Function to update clock every second
function updateClock() {
  const now = new Date(); // local scope
  const hours = formatTime(now.getHours());
  const minutes = formatTime(now.getMinutes());
  const seconds = formatTime(now.getSeconds());

  // update display
  document.getElementById("clock").textContent = ${hours}:${minutes}:${seconds};
}

// Call updateClock immediately, then every second
updateClock();
setInterval(updateClock, 1000);

// ===== ANIMATION TRIGGERS =====
const clock = document.getElementById("clock");

// Helper to trigger animation (demonstrates parameters)
function triggerAnimation(animationName, duration) {
  clock.style.animation = ${animationName} ${duration};
  clock.addEventListener("animationend", () => {
    clock.style.animation = ""; // reset so it can replay
  }, { once: true });
}

// Bounce
document.getElementById("bounceBtn").addEventListener("click", () => {
  triggerAnimation("bounce", "0.6s ease");
});

// Spin
document.getElementById("spinBtn").addEventListener("click", () => {
  triggerAnimation("spin", "1s linear");
});

// Fade
document.getElementById("fadeBtn").addEventListener("click", () => {
  triggerAnimation("fade", "1s ease-in-out");
});