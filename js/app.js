// My Daily Tasks - task state, rendering, and CRUD with localStorage persistence.
(function () {
    "use strict";

    var STORAGE_KEY = "myDailyTasks.tasks";
    var PRIORITIES = ["low", "medium", "high"];

    // Shown on the first visit, before the user has saved anything.
    var DEFAULT_TASKS = [
        { id: "seed-1", title: "Complete Web Development Assignment", dueDate: "2026-12-25", priority: "high", completed: false },
        { id: "seed-2", title: "Review HTML5 and CSS3 Concepts", dueDate: "2026-12-26", priority: "medium", completed: false },
        { id: "seed-3", title: "Read Chapter 4 of Programming Book", dueDate: "2026-12-27", priority: "low", completed: true },
        { id: "seed-4", title: "Prepare Project Presentation", dueDate: "2026-12-28", priority: "high", completed: false },
        { id: "seed-5", title: "Organize Study Notes", dueDate: "2026-12-29", priority: "medium", completed: true }
    ];

    var state = { tasks: [], filter: "all", editingId: null };

    var form = document.getElementById("task-form");
    var titleInput = document.getElementById("task-title");
    var dueDateInput = document.getElementById("due-date");
    var priorityInput = document.getElementById("priority");
    var formError = document.getElementById("form-error");
    var taskList = document.getElementById("task-list");
    var totalBadge = document.getElementById("task-total");
    var activeCount = document.getElementById("active-count");
    var completedCount = document.getElementById("completed-count");
    var filterGroup = document.querySelector(".filter-group");
    var editDialog = document.getElementById("edit-dialog");
    var editForm = document.getElementById("edit-form");
    var editTitle = document.getElementById("edit-title");
    var editDueDate = document.getElementById("edit-due-date");
    var editPriority = document.getElementById("edit-priority");
    var editCompleted = document.getElementById("edit-completed");
    var editError = document.getElementById("edit-error");
    var editCancel = document.getElementById("edit-cancel");

    // ---------- Storage ----------

    function loadTasks() {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw === null) {
                return DEFAULT_TASKS.map(copyTask); // first run
            }
            var parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed.filter(isStoredTask).map(copyTask);
        } catch (error) {
            // Missing, unreadable, or corrupted storage: start clean.
            return [];
        }
    }

    function saveTasks() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
        } catch (error) {
            // Private mode or quota exceeded; keep the session usable.
        }
    }

    function isStoredTask(value) {
        return typeof value === "object" && value !== null &&
            typeof value.title === "string" && value.title.trim() !== "";
    }

    function copyTask(task) {
        return {
            id: task.id !== undefined ? task.id : String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8),
            title: task.title.trim(),
            dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
            priority: PRIORITIES.indexOf(task.priority) !== -1 ? task.priority : "medium",
            completed: task.completed === true
        };
    }

    // ---------- Rendering ----------

    function visibleTasks() {
        if (state.filter === "active") {
            return state.tasks.filter(function (task) { return !task.completed; });
        }
        if (state.filter === "completed") {
            return state.tasks.filter(function (task) { return task.completed; });
        }
        return state.tasks.slice();
    }

    function render() {
        taskList.textContent = "";
        var tasks = visibleTasks();

        tasks.forEach(function (task) {
            taskList.appendChild(buildTaskCard(task));
        });

        if (tasks.length === 0) {
            taskList.appendChild(buildEmptyState());
        }

        updateCounts();
    }

    function buildTaskCard(task) {
        var card = document.createElement("article");
        card.className = "task-card" + (task.completed ? " completed" : "");
        card.dataset.id = task.id;
        card.setAttribute("aria-label", (task.completed ? "Completed task: " : "Active task: ") + task.title);

        var checkLabel = document.createElement("label");
        checkLabel.className = "task-check";
        checkLabel.setAttribute("aria-label", (task.completed ? task.title + " is completed" : "Mark " + task.title + " as completed"));

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkLabel.appendChild(checkbox);

        var customBox = document.createElement("span");
        customBox.className = "custom-checkbox";
        customBox.setAttribute("aria-hidden", "true");
        checkLabel.appendChild(customBox);
        card.appendChild(checkLabel);

        var main = document.createElement("div");
        main.className = "task-main";

        var heading = document.createElement("h3");
        heading.className = "task-title";
        heading.textContent = task.title;
        main.appendChild(heading);

        var meta = document.createElement("div");
        meta.className = "task-meta";

        var badge = document.createElement("span");
        badge.className = "priority-badge priority-" + task.priority;
        badge.textContent = task.priority.charAt(0).toUpperCase() + task.priority.slice(1) + " priority";
        meta.appendChild(badge);

        if (task.dueDate) {
            var date = document.createElement("span");
            date.className = "task-date";
            var icon = document.createElement("span");
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = "◷";
            date.appendChild(icon);
            date.appendChild(document.createTextNode(" " + formatDate(task.dueDate)));
            meta.appendChild(date);
        }
        main.appendChild(meta);
        card.appendChild(main);

        var actions = document.createElement("div");
        actions.className = "task-actions";

        var editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "button button-edit";
        editButton.textContent = "Edit";
        editButton.setAttribute("aria-label", "Edit " + task.title);
        actions.appendChild(editButton);

        var deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button button-delete";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + task.title);
        actions.appendChild(deleteButton);
        card.appendChild(actions);

        return card;
    }

    function buildEmptyState() {
        var empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = state.tasks.length === 0
            ? "No tasks yet. Add one above."
            : "No " + state.filter + " tasks.";
        return empty;
    }

    function updateCounts() {
        var total = state.tasks.length;
        var done = state.tasks.filter(function (task) { return task.completed; }).length;

        totalBadge.textContent = String(total);
        activeCount.textContent = String(total - done);
        completedCount.textContent = String(done);

        filterGroup.querySelectorAll("[data-count]").forEach(function (span) {
            if (span.dataset.count === "all") span.textContent = String(total);
            else if (span.dataset.count === "active") span.textContent = String(total - done);
            else span.textContent = String(done);
        });
    }

    function formatDate(value) {
        var parts = value.split("-");
        var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        if (isNaN(date.getTime())) {
            return value;
        }
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }

    // ---------- CRUD ----------

    function addTask(title, dueDate, priority) {
        state.tasks.push({
            id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8),
            title: title,
            dueDate: dueDate,
            priority: priority,
            completed: false
        });
        saveTasks();
        render();
    }

    function updateTask(id, changes) {
        var task = findTask(id);
        if (!task) {
            return;
        }
        if (changes.title !== undefined) task.title = changes.title;
        if (changes.dueDate !== undefined) task.dueDate = changes.dueDate;
        if (changes.priority !== undefined) task.priority = changes.priority;
        if (changes.completed !== undefined) task.completed = changes.completed;
        saveTasks();
        render();
    }

    function toggleTask(id) {
        var task = findTask(id);
        if (!task) {
            return;
        }
        task.completed = !task.completed;
        saveTasks();
        render();
    }

    function deleteTask(id) {
        state.tasks = state.tasks.filter(function (task) { return task.id !== id; });
        saveTasks();
        render();
    }

    function findTask(id) {
        return state.tasks.filter(function (task) { return task.id === id; })[0] || null;
    }

    // ---------- Events ----------

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var title = titleInput.value.trim();

        if (title === "") {
            formError.hidden = false;
            titleInput.focus();
            return;
        }

        formError.hidden = true;
        addTask(title, dueDateInput.value, priorityInput.value);
        form.reset();
        priorityInput.value = "medium";
        titleInput.focus();
    });

    titleInput.addEventListener("input", function () {
        if (formError && titleInput.value.trim() !== "") {
            formError.hidden = true;
        }
    });

    filterGroup.addEventListener("click", function (event) {
        var button = event.target.closest(".filter-button");
        if (!button) {
            return;
        }
        state.filter = button.dataset.filter;
        filterGroup.querySelectorAll(".filter-button").forEach(function (other) {
            var selected = other === button;
            other.classList.toggle("is-selected", selected);
            other.setAttribute("aria-pressed", selected ? "true" : "false");
        });
        render();
    });

    // One delegated listener each, so re-rendered rows never keep stale handlers.
    taskList.addEventListener("change", function (event) {
        if (event.target.matches('input[type="checkbox"]')) {
            var card = event.target.closest(".task-card");
            if (card) {
                toggleTask(card.dataset.id);
            }
        }
    });

    taskList.addEventListener("click", function (event) {
        var card = event.target.closest(".task-card");
        if (!card) {
            return;
        }
        if (event.target.closest(".button-edit")) {
            openEditDialog(card.dataset.id);
        } else if (event.target.closest(".button-delete")) {
            deleteTask(card.dataset.id);
        }
    });

    // ---------- Edit dialog ----------

    function openEditDialog(id) {
        var task = findTask(id);
        if (!task) {
            return;
        }
        state.editingId = id;
        editTitle.value = task.title;
        editDueDate.value = task.dueDate;
        editPriority.value = task.priority;
        editCompleted.checked = task.completed;
        editError.hidden = true;
        editDialog.showModal();
        editTitle.focus();
    }

    editForm.addEventListener("submit", function (event) {
        event.preventDefault(); // keep the dialog open only when the input is valid.
        var title = editTitle.value.trim();

        if (title === "") {
            editError.hidden = false;
            editTitle.focus();
            return;
        }

        updateTask(state.editingId, {
            title: title,
            dueDate: editDueDate.value,
            priority: editPriority.value,
            completed: editCompleted.checked
        });
        state.editingId = null;
        editDialog.close();
    });

    editCancel.addEventListener("click", function () {
        state.editingId = null;
        editDialog.close();
    });

    editDialog.addEventListener("close", function () {
        state.editingId = null;
    });

    // ---------- Start ----------

    state.tasks = loadTasks();
    render();
})();
