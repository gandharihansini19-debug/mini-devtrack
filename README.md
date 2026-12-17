# Mini DevTrack

**Mini DevTrack** is a clean, beginner-friendly Data Structures & Algorithms (DSA) problem-tracking web application built for students preparing for software engineering internships and placements. It provides a distraction-free dark-mode dashboard to log coding problems, track completion progress, filter by topic or status, and persist everything locally in the browser.

---

## Features

- **Add Coding Problems**: Log each problem with its name, DSA topic, difficulty level, and an optional LeetCode link.
- **Topic & Difficulty Classification**:
  - **Topics**: Arrays, Strings, Hashing, Trees, Graphs, Dynamic Programming
  - **Difficulties**: Easy, Medium, Hard
- **Live Progress Dashboard**: Real-time statistic cards showing **Total Problems**, **Solved Problems**, **Remaining**, and **Completion Rate** with an animated progress bar.
- **Mark as Solved & Delete**: Toggle any problem between *Unsolved* and *Solved* (with visual strikethrough and status pills) or remove problems you no longer need.
- **Topic & Status Filtering**: Filter the problem list by topic and completion status (`All`, `Solved`, `Unsolved`).
- **Form Validation**: Prevents blank submissions, missing topic/difficulty selections, and invalid non-HTTP(S) URLs with clear inline feedback.
- **LocalStorage Persistence**: Automatically saves all tracked problems in the browser so your progress stays intact across page refreshes.
- **Responsive Design**: Professional dark theme with blue and purple accents that adapts seamlessly from a desktop table view to stacked cards on tablets and mobile devices.

---

## Technologies Used

- **HTML5**: Semantic page layout, accessible form controls, and navigation structure.
- **CSS3**: Custom dark theme variables, Flexbox & CSS Grid layouts, gradient accents, and responsive media queries.
- **Vanilla JavaScript (ES6+)**: DOM manipulation, input validation, event delegation, filtering, and state management with zero external libraries.
- **Browser LocalStorage**: Client-side data persistence (`mini_devtrack_problems`) requiring no backend or database setup.

---

## Project Structure

```text
mini-devtrack/
├── index.html   # Main HTML structure (navbar, dashboard stats, form, and problem list)
├── style.css    # Dark theme styling, blue/purple accents, and responsive breakpoints
├── script.js    # Application state, form validation, LocalStorage sync, and DOM rendering
└── README.md    # Project documentation
```

---

## Running the Project Locally

Because Mini DevTrack uses pure HTML, CSS, and JavaScript with no build step or external dependencies, you can run it in seconds:

### Option 1: Open Directly in a Browser
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/mini-devtrack.git
   ```
2. Open the project folder (`mini-devtrack` / `DSA tracker`).
3. Double-click `index.html` to launch it in your default browser.

### Option 2: Run with a Local Development Server
If you prefer serving it over `http://localhost`:

- **Using Node.js (`npx`)**:
  ```bash
  npx serve .
  ```
- **Using VS Code**:
  Install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**.

---

## Screenshots

> Add screenshots of your application inside a `screenshots/` folder and update the paths below before pushing to GitHub.

### Desktop Dashboard
![Mini DevTrack Desktop Dashboard](screenshots/desktop-dashboard.png)
*Placeholder: Replace with a screenshot of the desktop dashboard and problem table.*

### Mobile View
![Mini DevTrack Mobile View](screenshots/mobile-view.png)
*Placeholder: Replace with a screenshot of the responsive mobile card layout.*

---

## Future Improvements

- **Backend & Database Integration**: Connect to a Python **FastAPI** backend with **SQLAlchemy** and **SQLite/PostgreSQL** for cloud persistence.
- **User Authentication**: Add secure registration and login so students can access their progress from any device.
- **Analytics & Charts**: Visualize topic-wise mastery, difficulty distribution, and daily solve streaks using **Pandas**, **NumPy**, and **Chart.js**.
- **Revision & Spaced Repetition**: Track solve time, notes, and last-practiced dates to surface weak topics for revision.
- **AI Study Assistant**: Integrate **Scikit-learn** and LLM APIs to recommend next problems and generate personalized placement prep plans.

---

## License

This project is open-source and available for learning and portfolio use.
