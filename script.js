const button = document.getElementById("startButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "🎉 Welcome Nandana! Let's start today's study session!";
});
const addTaskButton = document.getElementById("addTaskButton");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addTaskButton.addEventListener("click", function () {

    const newTask = taskInput.value;

    if (newTask !== "") {
const li = document.createElement("li");

li.textContent = newTask;

const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function () {
    li.remove();
});

li.appendChild(deleteButton);

taskList.appendChild(li);

        taskInput.value = "";

    }

});
const darkModeButton = document.getElementById("darkModeButton");

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

});
let time = 0;

let timerInterval = null;


const timerDisplay = document.getElementById("timer");

const startTimer = document.getElementById("startTimer");

const pauseTimer = document.getElementById("pauseTimer");

const resetTimer = document.getElementById("resetTimer");



function updateTimer(){

    let minutes = Math.floor(time / 60);

    let seconds = time % 60;


    timerDisplay.textContent =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

startTimer.addEventListener("click", function(){

    if(timerInterval === null){

        let minutes = document.getElementById("minutesInput").value;

        if(time === 0){
            time = minutes * 60;
        }

        timerInterval = setInterval(function(){

            if(time > 0){

                time--;

                updateTimer();

            }

        },1000);

    }

});


pauseTimer.addEventListener("click", function(){

    clearInterval(timerInterval);

    timerInterval = null;

});


resetTimer.addEventListener("click", function(){

    clearInterval(timerInterval);

    timerInterval = null;

    time = 0;

    timerDisplay.textContent = "00:00";

});