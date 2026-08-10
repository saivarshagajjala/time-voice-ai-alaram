let alarmTime = "";
let alarmTask = "";

function setAlarm() {
    alarmTask = document.getElementById("task").value;
    alarmTime = document.getElementById("alarmTime").value;

    if (alarmTask === "" || alarmTime === "") {
        alert("Please enter task and time");
        return;
    }

    document.getElementById("saved").innerHTML =
        "📝 " + alarmTask + " at ⏰ " + alarmTime;

    alert("Alarm Set Successfully!");
}

// Create beep sound
function beep() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    oscillator.start();

    setTimeout(() => {
        oscillator.stop();
    }, 500);
}

// Check every second
setInterval(function () {

    if (alarmTime === "") return;

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, '0') + ":" +
        String(now.getMinutes()).padStart(2, '0');

    if (currentTime === alarmTime) {

        // 🔊 Double beep
        beep();
        setTimeout(beep, 700);

        // 🎙️ AI Voice
        const speech = new SpeechSynthesisUtterance(
            "Hello! Time to " + alarmTask
        );

        speech.lang = "en-US";
        speechSynthesis.speak(speech);

        alarmTime = "";
    }

}, 1000);
