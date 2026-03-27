function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert("Please enter a task");
        return;
    }

    const taskList = document.getElementById("taskList");
    const listItems = document.createElement('li');

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const completeButton = document.createElement("button");
    completeButton.innerHTML = "✔";

    completeButton.onclick = () => {
        taskSpan.classList.toggle('completed')
    }

    // Remove Button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        taskList.removeChild(listItems);
    }

    listItems.appendChild(completeButton);
    listItems.appendChild(taskSpan);
    listItems.appendChild(removeButton);

    taskList.appendChild(listItems);

    taskInput.value = ''; // clear inputField
}