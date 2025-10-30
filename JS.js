var today = new Date();
const dateElement = document.getElementById('date');

if (dateElement) {
    dateElement.innerHTML = today.toDateString();
}

const taskList = document.querySelector(".task-list");
const titleTask = document.getElementById("task");
const dueDate = document.getElementById("due-date");
const statuss = document.getElementById("status");
const submitBtn = document.querySelector(".add-task");

const MyDayList = document.getElementById("myDay-content");
const ImportantList = document.getElementById("Important");
const overdueList = document.querySelector(".overdue-tasks");
const todayList = document.querySelector(".today-tasks");
const tomorowList = document.querySelector(".tomorow-tasks");
const weekList = document.querySelector(".this-week-tasks");
const workList = document.querySelector(".work-tasks");
const personalList = document.querySelector(".personal-tasks");


function createTask() {
    let titleValue = titleTask.value.trim();
    let dueDateValue = dueDate.value;
    let statusValue = statuss.value;

    if (!taskValue) {
        alert("You must add a value");
} else {
        const TaskItem = document.createElement("div");
        TaskItem.setAttribute("class", "task-item");

        const checkItem = document.createElement("input");
        checkItem.setAttribute("type", "checkbox");
        TaskItem.appendChild(checkItem);

        const taskDetailsItem = document.createElement("div");
        taskDetailsItem.setAttribute("class", "task-details");
        TaskItem.appendChild(taskDetailsItem);

        const taskTitleItem = document.createElement("p");
        taskTitleItem.setAttribute("class", "task-title");
        taskTitleItem.innerHTML = titleValue;
        taskDetailsItem.appendChild(taskTitleItem);

        const taskMetaItem = document.createElement("p");
        taskMetaItem.setAttribute("class", "task-meta");
        taskDetailsItem.appendChild(taskMetaItem);
        const toDoItem = document.createElement("span");
        toDoItem.setAttribute("class", "to-do");
        toDoItem.innerHTML = statusValue;
        taskMetaItem.appendChild(toDoItem);
        const calenderItem = document.createElement("i");
        calenderItem.setAttribute("class", "fa-regular fa-calendar");
        taskMetaItem.appendChild(calenderItem);
        const dayItem = document.createElement("span");
        dayItem.setAttribute("class", "day");
        dayItem.innerHTML = dueDateValue;
        taskMetaItem.appendChild(dayItem);

        taskDetailsItem.appendChild(taskMetaItem);
        saveListData();
}}

if (submitBtn) {
    submitBtn.addEventListener("click", createTask);
    e.preventDefault();
    taskList.appendChild(createTask);

    if (dueDateValue === "Today"){
        MyDayList.appendChild(taskList.cloneNode(true));
        todayList.appendChild(taskList);
    }
    else if(dueDateValue === "Tomorow"){
        tomorowList.appendChild(taskList);
    }
    else{
        weekList.appendChild(taskList);
    }

    if(statusValue === "Work"){
        workList.appendChild(taskList);
    }
    else{
        personalList.appendChild(taskList);
    }

    titleTask.value = "";
    dueDate.value = "";
    statuss.value = "";
    saveListData();
}

taskList.addEventListener("dbclick", function(){

    const isImportant = this.classList.contains('is-important');

    if (!isImportant) {
        this.classList.add('is-important');

        this.querySelector('.task-star').style.color = 'gold';

        const importantTaskClone = this.cloneNode(true);

        importantTaskClone.addEventListener("dblclick", function() {

        this.remove(); 

        taskList.classList.remove('is-important');
        taskList.querySelector('.task-star').style.color = '';
        });

        ImportantList.appendChild(importantTaskClone);
        alert("Task added to Important!");

    } else {

        this.classList.remove('is-important');
        this.querySelector('.task-star').style.color = '';
        alert("Task is no longer Important.");
    }
    saveListData();
});

const checkItem = TaskItem.querySelector('input[type="checkbox"]');
checkItem.addEventListener('change', function() {
    if (this.checked) {
        TaskItem.classList.add('completed');
        saveListData();
    } else {
        TaskItem.classList.remove('completed');
        saveListData();
    }
});

taskList.addEventListener("click", function(e){
    if(e.target.tagName === "DIV"){
        e.target.classList.toggle("Checked");
        saveListData();
    }
});

function saveListData() {
    localStorage.setItem("Lists", taskList.innerHTML);
}

function loadTasks() {
    taskList.innerHTML = localStorage.getItem("Lists");
}

loadTasks();

