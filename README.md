# My Daily Tasks

**Version:** 1.1  
**Project type:** Front-end task manager (HTML, CSS, vanilla JavaScript)

## Project description

My Daily Tasks is a single-page task manager. The user can add tasks with a title, optional due date, and priority, edit any field of an existing task, mark tasks as completed, and delete them. Tasks are kept in `localStorage`, so they survive page reloads. All, Active, and Completed filters narrow the list, and the task counts update after every change.

## Features

- Add a task through the form (empty or whitespace-only titles are rejected).
- Edit a task's title, due date, priority, and completed state in a dialog.
- Toggle completion from the checkbox on each task card.
- Delete tasks individually.
- All / Active / Completed filters with live counts.
- Active and completed counters in the task summary.
- Tasks are saved to `localStorage` after every add, edit, toggle, and delete.
- Corrupted or unreadable storage falls back to an empty task list instead of breaking the page.
- Responsive layout for desktop, tablet, and mobile.

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, custom properties, media queries)
- Vanilla JavaScript (DOM rendering, event delegation, localStorage)
- Git and GitHub (for version control and publishing)

## Project structure

```text
todo-application/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── README.md
├── .gitignore
└── screenshots/
    ├── desktop-view.png
    ├── mobile-view.png
    ├── laptop-view.png
    ├── tablet-view.png
    ├── small_mobile-view.png
    └── README.md
```

Additional evidence files requested by the assignment (HTML/CSS/JS editor screenshots, Git terminal screenshots, and GitHub screenshots) should be added to `screenshots/` after the corresponding actions are performed in the student's own environment. See `screenshots/README.md` for the evidence checklist. Those files have not been fabricated.

## Run the application

1. Download or extract the project folder.
2. Open `index.html` directly in Google Chrome or Microsoft Edge, or use the VS Code Live Server extension.
3. Add, edit, complete, delete, and filter tasks; reload the page to confirm they persist.

No package installation, compilation, or server-side setup is required.

## Data storage

Tasks are stored under the `myDailyTasks.tasks` localStorage key as a JSON array of objects with `id`, `title`, `dueDate`, `priority` (`low`, `medium`, or `high`), and `completed` fields. On the first visit, a small set of sample tasks is shown; after any change, the user's own tasks are stored and reloaded in later sessions.

## Screenshots

The screenshots in `screenshots/` were captured from the earlier static layout and may show UI details that have since changed. Recapture them from the current page before submission.

## Git workflow

Keep changes on `main` and commit in small steps, for example:

```bash
git add index.html css/style.css js/app.js README.md
git commit -m "Add working task CRUD with localStorage persistence"
```

The local commit author is a placeholder (`Student Name <student@example.com>`); replace it with the student's own Git identity before submitting or publishing.
