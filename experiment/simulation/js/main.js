const slider = document.getElementById("speedSlider");
const rotor = document.getElementById("rotor");

const targetValue = document.getElementById("targetValue");
const reference = document.getElementById("reference");
const actual = document.getElementById("actual");
const pwm = document.getElementById("pwm");
const errorEl = document.getElementById("error");
const statusEl = document.getElementById("status");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

let targetSpeed = Number(slider.value);
let actualSpeed = 0;
let running = false;
let angle = 0;
let lastTime = null;

function updateStatus() {
    if (running) {
        if (targetSpeed > 0) {
            statusEl.textContent = "Motor Running";
            statusEl.style.color = "#22c55e";
        } else {
            statusEl.textContent = "Motor Idle (0 RPM Target)";
            statusEl.style.color = "#facc15";
        }
    } else if (actualSpeed >= 1) {
        statusEl.textContent = "Motor Stopping";
        statusEl.style.color = "#facc15";
    } else {
        statusEl.textContent = "Motor Stopped";
        statusEl.style.color = "#facc15";
    }
}

// Update reference speed
slider.addEventListener("input", () => {
    targetSpeed = Number(slider.value);

    targetValue.textContent = targetSpeed + " RPM";
    reference.textContent = targetSpeed + " RPM";
    updateStatus();
});

// Start motor
startBtn.addEventListener("click", () => {
    running = true;
    updateStatus();
});

// Stop motor (preserve selected reference speed)
stopBtn.addEventListener("click", () => {
    running = false;
    updateStatus();
});

// Main simulation loop
function simulate(timestamp) {
    if (lastTime === null) {
        lastTime = timestamp;
    }
    const dtFrames = Math.min((timestamp - lastTime) / (1000 / 60), 3);
    lastTime = timestamp;

    // Simplified first-order motor acceleration/deceleration model
    const goalSpeed = running ? targetSpeed : 0;
    const responseFactor = 1 - Math.pow(1 - 0.035, dtFrames);
    actualSpeed += (goalSpeed - actualSpeed) * responseFactor;

    if (!running && actualSpeed < 0.5) {
        actualSpeed = 0;
    } else {
        actualSpeed = Math.max(0, actualSpeed);
    }

    // PWM duty cycle approximation (0% when motor is stopped)
    const duty = running ? (targetSpeed / 5000) * 100 : 0;

    // Speed error
    const speedError = targetSpeed - actualSpeed;

    // Update display
    actual.textContent = Math.round(actualSpeed) + " RPM";
    pwm.textContent = Math.round(duty) + "%";
    errorEl.textContent = Math.round(speedError) + " RPM";

    // Motor rotation animation (scaled for visibility)
    angle = (angle + (actualSpeed / 5000) * 12 * dtFrames) % 360;
    rotor.style.transform = `rotate(${angle}deg)`;

    updateStatus();

    requestAnimationFrame(simulate);
}

requestAnimationFrame(simulate);
