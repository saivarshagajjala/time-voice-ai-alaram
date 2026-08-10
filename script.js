let alarms = [];

// Ask notification permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

// 🔊 Beep sound
function beep() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.start();

    setTimeout(() => oscillator.stop(), 500);
}

// ➕ Add alarm
function setAlarm() {
    const task = document.getElementById("task").value;
    const time = document.getElementById("alarmTime").value;

    if (task === "" || time === "") {
        alert("Please enter task and time");
        return;
    }

    alarms.push({ task, time });

    const list = document.getElementById("saved");
    const item = document.createElement("li");

    item.innerHTML = `
        <span>📝 ${task} at ⏰ ${time}</span>
        <button onclick="removeAlarm(this)">❌</button>
    `;

    list.appendChild(item);

    document.getElementById("task").value = "";
    document.getElementById("alarmTime").value = "";

    alert("Alarm Added!");
}

// ❌ Remove alarm
function removeAlarm(button) {
    button.parentElement.remove();
}

// ⏰ Check alarms every second
setInterval(() => {

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, '0') + ":" +
        String(now.getMinutes()).padStart(2, '0');

    alarms.forEach((alarm, index) => {

        if (alarm.time === currentTime) {

            // 🔊 Double beep
            beep();
            setTimeout(beep, 700);

            // 🎙️ AI voice
            const speech = new SpeechSynthesisUtterance(
                "Hello! Time to " + alarm.task
            );

            speech.lang = "en-US";
            speechSynthesis.speak(speech);

            // 🔔 Notification
            if (Notification.permission === "granted") {
                new Notification("⏰ TimeVoice Reminder", {
                    body: "Time to " + alarm.task,
                    icon: "https://cdn-icons-png.flaticon.com/512/992/992700.png"
                });
            }

            // Remove completed alarm
            alarms.splice(index, 1);
        }
    });

}, 1000);
