document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');
    const filterButton = document.getElementById('filterButton');
    const deleteAllButton = document.getElementById('deleteAllButton');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let isFiltered = false;

    function renderTasks(tasksToRender = tasks) {
        taskList.innerHTML = '';
        if (tasksToRender.length === 0) {
            taskList.innerHTML = '<tr><td colspan="4" class="no-task-found">No task found</td></tr>';
            return;
        }

        tasksToRender.forEach((task, index) => {
            const row = document.createElement('tr');
            if (isFiltered) {
                row.classList.add('filtered-item');
            }
            
            row.innerHTML = `
                <td>${task.text}</td>
                <td>${task.date}</td>
                <td><input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}"></td>
                <td class="actions">
                    <button class="delete" data-index="${index}">Delete</button>
                </td>
            `;
            taskList.appendChild(row);
        });
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    addButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        const taskDate = dateInput.value;

        if (taskText === '' || taskDate === '') {
            alert('Please enter both a task and a date!');
            return;
        }

        const newTask = {
            text: taskText,
            date: taskDate,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();

        taskInput.value = '';
        dateInput.value = '';
    });

    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete')) {
            const index = e.target.dataset.index;
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }
    });

    taskList.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            const index = e.target.dataset.index;
            tasks[index].completed = e.target.checked;
            saveTasks();
        }
    });

    deleteAllButton.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete all tasks?')) {
            tasks = [];
            saveTasks();
            renderTasks();
        }
    });

    filterButton.addEventListener('click', () => {
        if (isFiltered) {
            isFiltered = false;
            filterButton.textContent = 'FILTER';
            renderTasks();
        } else {
            const sortedTasks = [...tasks].sort((a, b) => new Date(a.date) - new Date(b.date));
            isFiltered = true;
            filterButton.textContent = 'DELETE FILTER'; 
            renderTasks(sortedTasks);
        }
    });

    renderTasks();
});