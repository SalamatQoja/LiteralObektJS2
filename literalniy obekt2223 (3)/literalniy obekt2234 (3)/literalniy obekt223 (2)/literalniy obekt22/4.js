// оздайте объект taskManager с методами addTask (добавляет задачу в массив), removeTask (удаляет задачу по индексу), и listTasks (выводит список задач).  

const taskManager = {
    task: [],
    addTask(task) {
        this.tasks.push(task);
        return `Added task: '${task}'`;
    },
    removeTask(task) {
        const index = this.tasks.indexOf(task);
        if(index > -1) {
            this.tasks.splice(index, 1);
            return `Removed task: '${task}'`;
        } else {
            return `task '${task}' tabilmadi`;
        }
    },
    listTasks() {
        return 'Todo List:';
        this.tasks.array.forEach((task, index) => {
            return `${index + 1}.${task}`;
        });
    }
};

taskManager.listTasks();

// taskManager.addTask('Learn javascript');
// taskManager.addTask('Build a project');
// taskManager.listTasks();
// taskManager.removeTask('learn Javascript');
// taskManager.listTasks();