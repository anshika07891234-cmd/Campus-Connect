# Campus Connect 2.0

**Your campus. One space.**

Campus Connect is a browser-based student productivity and campus-life dashboard. It brings academic tracking, study planning, student resources, career organisation and everyday campus tools into one interface.

## Features

### Dashboard and academic tools
- Student dashboard with attendance, CGPA, pending assignments, event registrations and focus-time summaries.
- Attendance tracker with present/absent records and a future-attendance projection.
- Credit-weighted CGPA calculator and next-semester SGPA goal estimator.
- Academic analytics visualised with Chart.js.
- Assignment manager with completion status, priority, due dates and calendar export.
- Weekly timetable manager.

### Learning and productivity
- Study planner with date, subject, duration, priority and completion tracking.
- Notes workspace with note search.
- Flashcard creation and a simple reveal/next-card study flow.
- AI Study Companion demo with predefined topic-based responses. It is not connected to a live AI model.
- Pomodoro focus timer with focus and break modes.

### Campus and career
- Campus events and event registrations.
- Student community posts and study groups.
- Lost-and-found listings.
- Campus location directory.
- Demo digital student ID that can be printed.
- Career profile and project portfolio.
- Sample internship listings and saved opportunities.
- Campus notices and study-material directory.

### Personal tools
- Expense tracker with category summaries.
- Notification centre and assignment deadline reminders.
- Profile editor, dark mode and notification preferences.
- Local data backup export/import and demo-data reset.

## Technology

- HTML5 for page structure and forms.
- CSS3 for the interface (the project HTML references a local `style.css` file).
- Vanilla JavaScript for application behaviour and DOM interactions.
- Browser `localStorage` for saving data on the current browser.
- Chart.js, loaded from jsDelivr CDN, for charts.

## Project files

Use these filenames in the GitHub repository because the HTML expects these exact paths:

```text
campus-connect/
├── index.html
├── style.css
├── script.js
├── README.md
├── requirements.txt
└── PROJECT_REPORT.pdf
```

**Important:** The supplied source files in this chat are named `INDEX(4).HTML` and `SCRIPT(3).JS`. Rename them to `index.html` and `script.js` when placing them in the repository. The uploaded HTML links to `style.css`, but a CSS file was not included among the supplied uploads. Add your actual stylesheet as `style.css`; otherwise the page will load without its intended styling. The JavaScript expects the HTML elements and IDs present in the supplied page.

## Run locally

1. Put `index.html`, `style.css` and `script.js` in the same folder.
2. Ensure the script reference near the end of `index.html` is `script.js` and the stylesheet reference is `style.css`.
3. Open `index.html` in a modern browser. For a smoother development workflow, use the VS Code Live Server extension.
4. Keep an internet connection available for the Chart.js CDN script. Other listed functionality is implemented in the browser.

## Data and privacy notes

- Most app data is stored in the browser's `localStorage` on the device/browser profile being used.
- Data is not automatically synchronised between devices and there is no server/database in the supplied implementation.
- Clearing browser storage or using a different browser profile can make locally saved data unavailable. Use the built-in export option to create a JSON backup.
- The login form is explicitly a demo and does **not** provide secure authentication. Do not use real passwords or sensitive personal information.
- The digital student ID is a demonstration card, not an official university identity document.
- The AI Study Companion uses predefined JavaScript responses; a live AI backend has not been integrated.
- Internship, campus-map and notice content includes sample/demo data. Verify real-world details independently before relying on them.

## Current implementation scope

This repository documentation is based on the supplied HTML and JavaScript files. The CSS source was not supplied, so its exact styling implementation cannot be documented or included here. No backend, account system, cloud database, or live AI service is evidenced in the provided code.

## Suggested future improvements

- Add secure authentication and a backend API.
- Store user data in a database with access controls and synchronisation.
- Connect the study companion to a properly secured AI service.
- Replace sample campus, event, notice and internship data with verified sources.
- Add automated tests, input validation and accessibility checks.
- Add a deployment workflow and environment-specific configuration.

## License

Add a license file if you intend to publish or accept contributions under a particular open-source license.
