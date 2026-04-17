//code

//button
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

//spans
const hourSpan = document.getElementById("hour");
const minSpan = document.getElementById("min");
const secSpan = document.getElementById("sec");
const melliSec = document.getElementById("melli");

function setTimer(){
    startButton.disabled = true;
    startButton.classList.add("disabled");
    stopButton.disabled = false;
    stopButton.classList.remove("disabled");
    Int1 = setInterval(()=> {
        +(melliSec.innerHTML)++;
        if(+(melliSec.innerHTML) > 99){
            melliSec.innerHTML = "00";
            +(secSpan.innerHTML)++;
            if(+(secSpan.innerHTML) > 59){
                secSpan.innerHTML = "00";
                +(minSpan.innerHTML)++;
                if(+(minSpan.innerHTML) > 59){
                    minSpan.innerHTML = "00";
                    +(hourSpan.innerHTML)++;
                }
            }
        }
    } ,10);
}
function StopTimer(){
    stopButton.disabled = true;
    stopButton.classList.add("disabled");
    startButton.disabled = false;
    startButton.classList.remove("disabled");
    clearInterval(Int1);
}
function resetTimer(){
    stopButton.disabled = true;
    startButton.classList.remove("disabled");
    startButton.disabled = false;
    stopButton.classList.add("disabled");
    melliSec.innerHTML = "00";
    secSpan.innerHTML = "00";
    minSpan.innerHTML = "00";
    hourSpan.innerHTML = "00";
    clearInterval(Int1);
}
startButton.addEventListener("click" , setTimer);
stopButton.addEventListener("click" , StopTimer);
resetButton.addEventListener("click" , resetTimer);