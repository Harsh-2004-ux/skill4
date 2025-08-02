document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  const taskDatetime = document.getElementById('task-datetime');
  const addTaskBtn = document.getElementById('add-task-btn');
  const listsContainer = document.getElementById('lists-container');
  const listNameInput = document.getElementById('list-name-input');
  const addListBtn = document.getElementById('add-list-btn');

  // Add new task to a list
  function addTask(listElement, taskText, datetime) {
    if (!taskText.trim()) return;

    const tasksUl = listElement.querySelector('.tasks');

    const li = document.createElement('li');

    const taskInfoDiv = document.createElement('div');
    taskInfoDiv.className = 'task-info';

    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = taskText;
    taskTextSpan.contentEditable = false;

    const taskDatetimeSpan = document.createElement('span');
    taskDatetimeSpan.className = 'task-datetime';
    if (datetime) {
      const dt = new Date(datetime);
      taskDatetimeSpan.textContent = dt.toLocaleString();
    }

    taskInfoDiv.appendChild(taskTextSpan);
    taskInfoDiv.appendChild(taskDatetimeSpan);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✓';
    completeBtn.title = 'Mark Complete';
    completeBtn.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = '✎';
    editBtn.title = 'Edit Task';
    editBtn.addEventListener('click', () => {
      if (taskTextSpan.isContentEditable) {
        // Save edit
        taskTextSpan.contentEditable = false;
        editBtn.textContent = '✎';
        // Update datetime if changed
        if (taskDatetimeInput.value) {
          const newDt = new Date(taskDatetimeInput.value);
          taskDatetimeSpan.textContent = newDt.toLocaleString();
        }
        taskDatetimeInput.remove();
      } else {
        // Enable edit
        taskTextSpan.contentEditable = true;
        taskTextSpan.focus();
        editBtn.textContent = '💾';

        // Add datetime input for editing
        const taskDatetimeInput = document.createElement('input');
        taskDatetimeInput.type = 'datetime-local';
        if (datetime) {
          // Format datetime-local value
          const dt = new Date(datetime);
          const localISO = dt.toISOString().slice(0,16);
          taskDatetimeInput.value = localISO;
        }
        taskInfoDiv.appendChild(taskDatetimeInput);
      }
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.title = 'Delete Task';
    deleteBtn.addEventListener('click', () => {
      tasksUl.removeChild(li);
    });

    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(taskInfoDiv);
    li.appendChild(actionsDiv);

    tasksUl.appendChild(li);
  }

  // Add new list
  function addList(listName) {
    if (!listName.trim()) return;

    // Check if list already exists
    if (listsContainer.querySelector(`[data-list="${listName}"]`)) {
      alert('List with this name already exists.');
      return;
    }

    const listDiv = document.createElement('div');
    listDiv.className = 'task-list';
    listDiv.dataset.list = listName;

    const h2 = document.createElement('h2');
    h2.textContent = listName;

    const ul = document.createElement('ul');
    ul.className = 'tasks';

    listDiv.appendChild(h2);
    listDiv.appendChild(ul);

    listsContainer.appendChild(listDiv);
  }

  addTaskBtn.addEventListener('click', () => {
    const defaultList = listsContainer.querySelector('[data-list="default"]');
    addTask(defaultList, taskInput.value, taskDatetime.value);
    taskInput.value = '';
    taskDatetime.value = '';
  });

  addListBtn.addEventListener('click', () => {
    addList(listNameInput.value);
    listNameInput.value = '';
  });

  // Allow pressing Enter key to add task
  taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addTaskBtn.click();
    }
  });

  // Allow pressing Enter key to add list
  listNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addListBtn.click();
    }
  });
});
