let time = 0;
let id = 0;

let start = document.getElementById("startTimer");
let stop = document.getElementById("stopTimer");
let reset = document.getElementById("resetTimer");
const p = document.createElement("p");
document.body.appendChild(p);
p.innerHTML = 0;

function startTimer() {
    time += 1;
    p.innerHTML = time;
}

start.addEventListener("click", function(){id = setInterval(startTimer, 1000)});
stop.addEventListener("click", function(){clearInterval(id)});
reset.addEventListener("click", function(){clearInterval(id); p.innerHTML = 0; time = 0;});