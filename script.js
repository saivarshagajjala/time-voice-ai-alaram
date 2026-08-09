let alarms = [];

function setAlarm() {
    const task = document.getElementById("task").value;
    const time = document.getElementById("alarmTime").value;

    if(task === "" || time === "") {
        alert("Please enter task and time");
        return;
    }

    alarms.push({task, time});

    const list = document.getElementById("saved");

    const item = document.createElement("li");
    item.innerHTML = 📝 ${task} at ⏰ ${time};

    list.appendChild(item);

    document.getElementById("task").value = "";
    document.getElementById("alarmTime").value = "";
}

setInterval(() => {

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, '0') + ":" +
        String(now.getMinutes()).padStart(2, '0');

    alarms.forEach((alarm, index) => {

        if(alarm.time === currentTime) {

            const audio = new Audio(
              "https://www.soundjay.com/buttons/sounds/beep-07.mp3"
            );

            audio.play();

            const speech = new SpeechSynthesisUtterance(
              "Hello! Time to " + alarm.task
            );

            speechSynthesis.speak(speech);

            alarms.splice(index, 1);
        }
    });

}, 1000);  