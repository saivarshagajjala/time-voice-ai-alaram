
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

// Check every second
setInterval(function () {

    if (alarmTime === "") return;

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, '0') + ":" +
        String(now.getMinutes()).padStart(2, '0');

    if (currentTime === alarmTime) {

        // 🔊 Beep sound
        const audio = new Audio(
            "https://www.soundjay.com/buttons/sounds/beep-07.mp3"
        );

        audio.play();

        // 🎙️ AI Voice
        const speech = new SpeechSynthesisUtterance(
            "Hello! Time to " + alarmTask
        );

        speech.lang = "en-US";
        speech.rate = 1;

        speechSynthesis.speak(speech);

        // Stop repeating
        alarmTime = "";
    }

}, 1000);   
