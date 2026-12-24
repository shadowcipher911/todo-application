# My Daily Tasks

**Version:** 1.0  
**Project type:** Static front-end prototype

## Project description

My Daily Tasks is a single-page task planner interface built with semantic HTML5 and CSS3. It presents a task-entry form, static task filters, and five example tasks with priorities, due dates, completion states, and action buttons.

This version is intentionally **static**. Forms, filters, checkboxes, and Edit/Delete buttons are displayed as interface elements; they do not create, filter, edit, delete, or save tasks. No JavaScript, backend, database, API, or authentication is included.

## Objectives

- Practice semantic HTML5 page structure.
- Apply CSS3 layout, typography, colors, spacing, and component styling.
- Demonstrate low, medium, and high priority labels.
- Visually distinguish completed tasks.
- Build desktop, tablet, and mobile layouts using CSS media queries.
- Organize a small project for Git version control and GitHub hosting.

## Features

- Application header and introduction.
- Task title, due date, and priority form controls.
- All, Active, and Completed filter buttons (visual only).
- Five sample task cards with checkboxes, priority badges, dates, and Edit/Delete buttons.
- Completed-task line-through treatment.
- Responsive task list and vertically stacked mobile form.
- No JavaScript dependencies or build step.

## Technologies

- HTML5
- CSS3 (Flexbox, Grid, custom properties, media queries)
- Git and GitHub (for version control and publishing)

## Project structure

```text
todo-application/
├── index.html
├── css/
│   └── style.css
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

Additional evidence files requested by the assignment (HTML/CSS editor screenshots, Git terminal screenshots, and GitHub screenshots) should be added to `screenshots/` after the corresponding actions are performed in the student's own environment. See `screenshots/README.md` for the evidence checklist. Those files have not been fabricated.

## Run the application

1. Download or extract the project folder.
2. Open `index.html` directly in Google Chrome or Microsoft Edge, or use the VS Code Live Server extension.
3. Resize the browser or use DevTools device emulation to inspect tablet and mobile layouts.

No package installation, compilation, or server-side setup is required.

## Screenshots

- `screenshots/desktop-view.png` - browser capture at a 1440 × 900 viewport.
- `screenshots/mobile-view.png` - browser capture at a 390 × 844 viewport.
- `screenshots/laptop-view.png` - additional 1366 × 768 check.
- `screenshots/tablet-view.png` - additional 768 × 1024 check.
- `screenshots/small_mobile-view.png` - additional 360 × 800 check.

Other required assignment evidence is listed in `screenshots/README.md`.

## Git commit plan

The intended three-stage history is:

```bash
git add index.html
git commit -m "Add HTML structure for Todo application"

git add css/style.css
git commit -m "Add CSS styling for Todo application"

git add css/style.css README.md .gitignore screenshots/
git commit -m "Add responsive design for mobile and tablet"
```

The local repository created with this package contains these three milestones. Its local commit author is a placeholder (`Student Name <student@example.com>`); replace it with the student's own Git identity and recreate the commits before submission or publishing. See the assignment report for the commands.

## Version information

Version 1.0 is a static front-end layout exercise. Dynamic task management is outside the scope of this version.
