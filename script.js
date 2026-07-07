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