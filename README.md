# ATS Tracker

ATS Tracker is a web-based application to manage and track job applications. Users can add, edit, and delete applications, and visualize statistics with interactive charts.

## Features
- Add, edit, delete job applications
- Track status: Applied, Interview, Rejected, Offer
- Notes for each application
- Dashboard with bar chart statistics
- User login authentication

## Tech Stack
- FastAPI, SQLAlchemy
- HTML, CSS, JavaScript, Chart.js
- SQLite

## Usage
1. Clone the repository
2. Create virtual environment and install dependencies
3. Run: `uvicorn main:app --reload`
4. Open browser at `http://127.0.0.1:8000/panel`
