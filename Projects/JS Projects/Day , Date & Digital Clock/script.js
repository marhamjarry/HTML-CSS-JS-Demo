function digitalClock() {
    let today = new Date();
    
    let day = today.getDay();
    
    let dayList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thuesday", "Friday", "Sturday"];
    
    document.getElementById("day").innerText = dayList[day];

    let hours = today.getHours();
    let Minutes = today.getMinutes();
    let seconds = today.getSeconds();

    let prepent = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    if (hours === 0 && prepent === "PM") {
        if (Minutes === 0 && second === 0) {
            hours = 12;
            prepent = "None";
        } else {
            hours = 12;
            prepent = "PM";
        }
    }

    if (hours === 0 && prepent === "AM") {
        if (Minutes === 0 && second === 0) {
            hours = 12;
            prepent = "midnight";
        } else {
            hours = 12;
            prepent = "AM";
        }
    }

    hours = hours < 10 ? "0" + hours : hours;
    Minutes = Minutes < 10 ? "0" + Minutes : Minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("clock").innerText =
        hours + ":" + Minutes + ":" + seconds + " " + prepent;


    let date = today.getDate();
    let mounth = today.getMonth() + 1;
    let year = today.getFullYear();

    mounth = mounth < 10 ? "0" + mounth : mounth;

    document.getElementById("date").innerText =
        date + "/" + mounth + "/" + year;
}

setInterval(digitalClock, 1000);

digitalClock();