// make a to-do list app that is connected to a to-do.html file and has the following features:
// 1. A form to add new to-do items
// 2. A list to display the to-do items
// 3. A button to mark items as completed
// 4. A button to delete items

// Get references to the form and the list
const form = document.getElementById('todo-form');
const todoList = document.getElementById('todo-list');

// Add event listener to the form
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    // Get the value of the input field
    const todoInput = document.getElementById('todo-input');
    const todoText = todoInput.value.trim();

    // Check if the input is not empty
    if (todoText !== '') {
        // Create a new list item
        const li = document.createElement('li');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = todoText;
        taskSpan.classList.add('task-text');
        li.appendChild(taskSpan);

        // Create a button to mark as completed
        const completeButton = document.createElement('button');
        completeButton.innerHTML = '<i class="fas fa-check"></i>';
        completeButton.classList.add('complete-btn');
        completeButton.title = 'Mark as completed';
        li.appendChild(completeButton);

        // Create a button to delete the item
        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
        deleteButton.classList.add('delete-btn');
        deleteButton.title = 'Delete task';
        li.appendChild(deleteButton);

        // Append the list item to the list
        todoList.appendChild(li);

        // Clear the input field
        todoInput.value = '';

        // Add event listener for the complete button
        completeButton.addEventListener('click', function() {
            li.classList.toggle('completed');
            saveTasks();
        });

        // Add event listener for the delete button
        deleteButton.addEventListener('click', function() {
            li.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                li.remove();
                saveTasks();
            }, 300);
        });

        // Add double-click to edit
        taskSpan.addEventListener('dblclick', function() {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = taskSpan.textContent;
            input.classList.add('edit-input');
            li.replaceChild(input, taskSpan);
            input.focus();
            input.select();

            input.addEventListener('blur', function() {
                taskSpan.textContent = input.value.trim() || taskSpan.textContent;
                li.replaceChild(taskSpan, input);
                saveTasks();
            });

            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    input.blur();
                }
            });
        });

        // Save tasks to local storage
        saveTasks();
    }
});

// Function to save tasks to local storage
function saveTasks() {
    const tasks = [];
    todoList.querySelectorAll('li').forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to load tasks from local storage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        const li = document.createElement('li');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = task.text;
        taskSpan.classList.add('task-text');
        li.appendChild(taskSpan);

        if (task.completed) {
            li.classList.add('completed');
        }

        const completeButton = document.createElement('button');
        completeButton.innerHTML = '<i class="fas fa-check"></i>';
        completeButton.classList.add('complete-btn');
        completeButton.title = 'Mark as completed';
        li.appendChild(completeButton);

        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
        deleteButton.classList.add('delete-btn');
        deleteButton.title = 'Delete task';
        li.appendChild(deleteButton);

        // Add event listener for the complete button
        completeButton.addEventListener('click', function() {
            li.classList.toggle('completed');
            saveTasks();
        });

        // Add event listener for the delete button
        deleteButton.addEventListener('click', function() {
            li.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                li.remove();
                saveTasks();
            }, 300);
        });

        // Add double-click to edit
        taskSpan.addEventListener('dblclick', function() {
            const input = document.createElement('input');
            input.type = 'text';
            input.value = taskSpan.textContent;
            input.classList.add('edit-input');
            li.replaceChild(input, taskSpan);
            input.focus();
            input.select();

            input.addEventListener('blur', function() {
                taskSpan.textContent = input.value.trim() || taskSpan.textContent;
                li.replaceChild(taskSpan, input);
                saveTasks();
            });

            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    input.blur();
                }
            });
        });

        // Append the list item to the list
        todoList.appendChild(li);
    });
}

// Load tasks when the page loads
loadTasks();

