# Makeup class planner

Match missed lessons to open periods without double-booking a teacher or class.

## Run locally

Download and extract the repository ZIP. Keep `index.html` and `logic.js` together. Open `index.html` in a modern browser. For consistent browser storage, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and visit http://127.0.0.1:8000.

## Try it

Load the example, then book a lesson for CS-1 with Teacher C on today's date in period 2. The planner should flag the class conflict and suggest periods 1 and 4–12. Change the period to 4 and book again.

The planner checks teacher and class names against recorded bookings for that date. It ignores case and repeated spaces. Suggestions do not account for rooms, holidays or external timetables. This independent demo was inspired by a classroom scheduling problem and does not contain the original team project's source.

## How it works

- `index.html` contains the responsive form, table, example data and one-step undo.
- `logic.js` holds the calculation rules separately from the interface.
- `test.js` runs seven checks with `node test.js` using Node.js 18 or later. No packages are required.

Data stays in local storage for this browser and origin. Clearing site data removes it. Use sample data on shared computers.

## Project notes

AI-assisted portfolio demo built with HTML, CSS and JavaScript. No server account or external services required.
