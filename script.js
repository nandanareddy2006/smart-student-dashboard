const button = document.getElementById("startButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "🎉 Welcome Nandana! Let's start today's study session!";
});
const addTaskButton = document.getElementById("addTaskButton");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");
const checkbox = document.createElement("input");

checkbox.type = "checkbox";

checkbox.checked = task.completed;

checkbox.addEventListener("change", function () {

    task.completed = checkbox.checked;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    updateProgress();

});

li.appendChild(checkbox);

li.appendChild(document.createTextNode(task.text));

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            tasks.splice(index, 1);

            localStorage.setItem("tasks", JSON.stringify(tasks));

            displayTasks();
updateProgress();
        });

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}

addTaskButton.addEventListener("click", function() {

    const newTask = taskInput.value.trim();

    if (newTask !== "") {

    tasks.push({

    text: newTask,

    completed: false

});

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();
updateProgress();
        taskInput.value = "";

    }

});

displayTasks();
updateProgress();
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
startTimer.addEventListener("click", function () {

    if (timerInterval !== null) {
        return; // Timer is already running
    }

    if (time === 0) {

        let minutes = parseInt(document.getElementById("minutesInput").value);

        if (isNaN(minutes) || minutes <= 0) {
            alert("Please enter a valid number of minutes.");
            return;
        }

        time = minutes * 60;
        updateTimer();
    }

    timerInterval = setInterval(function () {

        if (time > 0) {

            time--;
            updateTimer();

        } else {

            clearInterval(timerInterval);
            timerInterval = null;

            alert("🎉 Study session completed!");

        }

    }, 1000);

});


pauseTimer.addEventListener("click", function(){

    clearInterval(timerInterval);

    timerInterval = null;

});

resetTimer.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

    time = 0;

    document.getElementById("minutesInput").value = "";

    timerDisplay.textContent = "00:00";

});
const noteInput = document.getElementById("noteInput");
const saveNote = document.getElementById("saveNote");
const notesList = document.getElementById("notesList");


let notes = JSON.parse(localStorage.getItem("notes")) || [];



function displayNotes(){

    notesList.innerHTML = "";

    notes.forEach(function(note, index){

        const li = document.createElement("li");

        li.textContent = note;


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        deleteButton.addEventListener("click", function(){

            notes.splice(index, 1);

            localStorage.setItem("notes", JSON.stringify(notes));

            displayNotes();

        });


        li.appendChild(deleteButton);

        notesList.appendChild(li);

    });

}



saveNote.addEventListener("click", function(){

    const note = noteInput.value;


    if(note !== ""){

        notes.push(note);


        localStorage.setItem("notes", JSON.stringify(notes));


        noteInput.value = "";


        displayNotes();
    }

});



displayNotes();
function updateProgress(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("totalTasks").textContent = total;

    let percent = 0;

    if(total > 0){

        percent = Math.round((completed / total) * 100);

    }

    document.getElementById("progressBar").value = percent;

    document.getElementById("progressPercent").textContent = percent + "%";

}
// ===========================
// AI STUDY ASSISTANT
// ===========================

const API_KEY = "";

const askAIButton = document.getElementById("askAI");
const aiQuestion = document.getElementById("aiQuestion");
const aiAnswer = document.getElementById("aiAnswer");

askAIButton.addEventListener("click", async function () {

    const question = aiQuestion.value.trim();

    if (question === "") {
        aiAnswer.textContent = "Please enter a question.";
        return;
    }

    aiAnswer.textContent = "Thinking...";

    try {

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: question
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        aiAnswer.textContent =
            data.candidates[0].content.parts[0].text;

    } catch (error) {

        console.error(error);

        aiAnswer.textContent =
            "Something went wrong.";

    }

});