function setAlarm() {
    const task = document.getElementById("task").value;
    const time = document.getElementById("alarmTime").value;

    if (task === "" || time === "") {
        alert("Please enter task and time");
        return;
    }

    document.getElementById("saved").innerHTML =
        "📝 " + task + " at ⏰ " + time;

    alert("Alarm Set Successfully!");
}

   
