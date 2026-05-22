# College Examination Duty Allocation System

## Project Overview

This project is a complete web-based **College Examination Duty Allocation System** developed for **KLE Technological University, Hubballi**. The system automates the process of allocating invigilation duties to faculty members during examinations.

The project reduces manual work involved in examination duty management and provides a centralized platform for:

* Faculty login and duty viewing
* Automatic invigilation duty allocation
* Timetable upload and processing
* Faculty data management
* Duty statistics and reports
* Admin dashboard management
* Database storage using MongoDB Atlas

The system is built using:

* Frontend: HTML, CSS, JavaScript
* Backend: Node.js + Express.js
* Database: MongoDB Atlas with Mongoose
* Excel Processing: SheetJS (xlsx library)

---

# Project Features

## Main Functionalities

### Admin Features

* Upload faculty dataset from Excel sheets
* Upload examination timetable
* Automatically generate invigilation allotments
* Store allotment data in MongoDB
* View allotment reports
* Manage faculty duty counts
* Track completed and pending duties
* Generate examination room allocations

### Faculty Features

* Faculty login system
* View allocated invigilation duties
* View exam date, room, and timing
* Request duty changes
* View invigilation reports

### Database Features

* MongoDB Atlas cloud database integration
* Faculty record management
* Duty allotment storage
* Database reset and testing scripts
* Dummy data seeding support

---

# Technologies Used

| Technology     | Purpose                          |
| -------------- | -------------------------------- |
| HTML           | Structure of webpages            |
| CSS            | Styling and responsive design    |
| JavaScript     | Frontend logic and interactivity |
| Node.js        | Backend runtime                  |
| Express.js     | API server                       |
| MongoDB Atlas  | Cloud database                   |
| Mongoose       | MongoDB object modeling          |
| SheetJS (xlsx) | Excel file parsing               |
| Body Parser    | Handling JSON requests           |
| CORS           | Cross-origin request handling    |

---

# Folder and File Structure

```bash
WEBSITE/
│
├── server.js
├── db.js
├── seed.js
├── clear-db.js
├── check_db.js
├── login.js
├── package.json
├── package-lock.json
├── database.sqlite
│
├── Loginn.html
├── index.html
├── kle_exam_portal.html
├── duty-change.html
├── invigilation-report.html
├── trail.html
│
├── style.css
├── stylee.css
├── sty.css
├── login.css
│
├── faculty_db.json
├── faculty_dataset_250.xlsx
├── Timetable.xlsx
├── branch_wise_exam_timetable.xlsx
├── Teaching Staff List as on 11-05-2026.xlsx
│
├── kle2.jpeg
├── klebvb.jpeg
│
└── node_modules/
```

---

# Detailed Explanation of Each File

# Backend Files

## 1. `server.js`

### Purpose

This is the main backend server file of the project.

It creates the Express server, connects APIs, manages faculty data, handles allotments, and communicates with MongoDB Atlas.

---

### Main Functions Performed

### Server Initialization

```js
const express = require('express');
```

Creates the Express application.

---

### Middleware Configuration

```js
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
```

Used for:

* Allowing frontend-backend communication
* Parsing incoming JSON data
* Handling large uploaded datasets

---

### Static File Hosting

```js
app.use(express.static(__dirname));
```

Allows HTML, CSS, and JS files to be served directly from the project folder.

---

### MongoDB Schema Creation

The file defines:

## Faculty Schema

Stores:

* Faculty name
* Branch
* Gmail
* Phone number
* Designation
* Total duties
* Completed duties

---

## Allotment Schema

Stores:

* Complete generated allotment data
* Uploaded timetable
* Faculty allocation details
* Timestamp of creation

---

### API Endpoints

## `/api/allotments`

### POST Request

Used to:

* Save generated allotments
* Save uploaded faculty data
* Store timetable information
* Calculate faculty duty counts

The system automatically:

* Counts duties assigned to each faculty
* Updates total duties
* Stores data in MongoDB Atlas

---

### Main Responsibilities of `server.js`

* Runs backend server
* Connects frontend with database
* Handles APIs
* Stores allotments
* Processes faculty records
* Calculates duty statistics
* Maintains examination allocation data

---

# 2. `db.js`

### Purpose

This file manages the MongoDB Atlas database connection.

---

### Main Operations

## Import Mongoose

```js
const mongoose = require('mongoose');
```

Used for MongoDB object modeling.

---

## DNS Configuration

```js
dns.setServers(['8.8.8.8', '8.8.4.4']);
```

This bypasses local DNS restrictions and helps establish MongoDB Atlas connection.

---

## MongoDB Atlas Connection

```js
mongoose.connect(MONGODB_URI)
```

Connects the application to cloud MongoDB database.

---

### Responsibilities

* Establish database connection
* Handle connection errors
* Export mongoose object
* Provide centralized DB access

---

# 3. `seed.js`

### Purpose

Used to insert dummy faculty records into MongoDB.

This is mainly used during:

* Testing
* Initial database setup
* Development phase

---

### Operations Performed

* Creates Faculty schema
* Defines sample faculty records
* Clears old records
* Inserts new dummy records

---

### Example Faculty Data

```js
{
  name: 'Dr. Ramesh Kumar',
  branch: 'Computer Science'
}
```

---

### Responsibilities

* Populate sample faculty data
* Test database functionality
* Verify MongoDB operations

---

# 4. `check_db.js`

### Purpose

This script checks whether MongoDB contains valid records.

---

### Features

* Counts faculty records
* Counts allotment records
* Displays sample faculty data
* Shows latest allotment information
* Displays slot-wise assignment statistics

---

### Responsibilities

* Database verification
* Debugging support
* Data inspection
* Testing database integrity

---

# 5. `clear-db.js`

### Purpose

Used to completely clear MongoDB collections.

---

### Operations

* Deletes all faculty records
* Deletes all allotment records
* Prints database statistics before and after deletion

---

### Responsibilities

* Reset project database
* Remove test data
* Start fresh database sessions

---

# Frontend Files

# 6. `Loginn.html`

### Purpose

This is the main login page for the Examination Duty Allocation System.

---

### Features

* Faculty/Admin login form
* University branding
* Campus images and logos
* Project description section
* Responsive layout

---

### User Inputs

* Email
* Password

---

### Special Functionality

Faculty password is set as the phone number uploaded from the faculty Excel sheet.

---

### Responsibilities

* User authentication entry point
* Redirect users based on role
* Display system information

---

# 7. `login.js`

### Purpose

Handles login functionality for the portal.

---

### Features

* Form validation
* API communication
* Login authentication
* Error handling
* Dynamic redirection

---

### Main Operations

## Prevent Default Form Submission

```js
e.preventDefault();
```

Prevents page reload.

---

## API Call

```js
fetch('/api/login')
```

Sends login credentials to backend.

---

## Successful Login Handling

* Displays success message
* Redirects user dashboard
* Passes faculty email in URL parameters

---

### Responsibilities

* Login verification
* Client-side validation
* User redirection
* Authentication handling

---

# 8. `index.html`

### Purpose

This is the Invigilator Dashboard page.

Faculty members use this page to:

* View allocated duties
* Access reports
* Navigate through examination information

---

### Features

* Modern dashboard UI
* Navigation bar
* Duty information cards
* Responsive design
* Faculty-oriented layout

---

### Responsibilities

* Display invigilation data
* Provide faculty dashboard access
* Improve user interaction

---

# 9. `kle_exam_portal.html`

### Purpose

This is the Admin Dashboard of the project.

It is the most important frontend page.

---

### Main Features

## Faculty Upload

Admin can upload faculty Excel sheets.

---

## Timetable Upload

Admin can upload:

* Exam timetable
* Room allocation data
* Branch-wise schedules

---

## Automatic Allotment

The system automatically:

* Generates invigilator assignments
* Distributes duties fairly
* Prevents overload

---

## Statistics Display

Shows:

* Faculty duty counts
* Room allocations
* Assignment summaries

---

## Excel Parsing

Uses SheetJS:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
```

This library converts Excel sheets into usable JSON data.

---

### Responsibilities

* Admin management panel
* Data upload processing
* Automatic duty allocation
* Timetable management
* Examination scheduling

---

# 10. `duty-change.html`

### Purpose

This page allows faculty members to request duty changes.

---

### Features

* Duty exchange request form
* Faculty request submission
* Modern responsive design
* Navigation system

---

### Responsibilities

* Handle duty modification requests
* Improve scheduling flexibility
* Allow faculty communication

---

# 11. `invigilation-report.html`

### Purpose

Displays invigilation reports and duty summaries.

---

### Features

* Report visualization
* Faculty duty summaries
* Examination statistics
* Professional UI design

---

### Responsibilities

* Generate reports
* Display examination analytics
* Monitor invigilation activity

---

# CSS Files

# 12. `style.css`

### Purpose

Main stylesheet for login page.

---

### Responsibilities

* Login page layout
* Responsive design
* Colors and typography
* Form styling

---

# 13. `stylee.css`

### Purpose

Additional styling for dashboard-related pages.

---

### Responsibilities

* Dashboard responsiveness
* Card styling
* Layout management

---

# 14. `sty.css`

### Purpose

Contains extra custom styles for UI enhancement.

---

### Responsibilities

* Animation support
* Additional UI improvements
* Page customization

---

# 15. `login.css`

### Purpose

Dedicated login form styling.

---

### Responsibilities

* Input styling
* Button effects
* Form alignment
* User experience improvements

---

# Data Files

# 16. `faculty_dataset_250.xlsx`

### Purpose

Contains faculty information dataset.

---

### Data Included

* Faculty names
* Branches
* Designations
* Emails
* Phone numbers
* Joining dates

---

# 17. `Timetable.xlsx`

### Purpose

Stores examination timetable.

---

### Data Included

* Exam dates
* Subject names
* Time slots
* Room allocations

---

# 18. `branch_wise_exam_timetable.xlsx`

### Purpose

Branch-specific examination schedules.

---

### Responsibilities

* Department-wise scheduling
* Slot management
* Branch examination planning

---

# 19. `Teaching Staff List as on 11-05-2026.xlsx`

### Purpose

Master teaching staff dataset used for examination allocation.

---

# Database and JSON Files

# 20. `faculty_db.json`

### Purpose

Stores faculty records in JSON format.

---

### Responsibilities

* Backup faculty data
* Local testing
* Temporary storage

---

# 21. `database.sqlite`

### Purpose

SQLite database file used during earlier development or testing.

---

### Responsibilities

* Local database experimentation
* Offline testing

---

# Image Files

# 22. `kle2.jpeg`

### Purpose

KLE University logo image.

---

# 23. `klebvb.jpeg`

### Purpose

Campus image used in login page.

---

# Configuration Files

# 24. `package.json`

### Purpose

Node.js project configuration file.

---

### Contains

* Project metadata
* Dependencies
* Scripts
* Version information

---

### Important Dependencies

```json
"express"
"mongoose"
"cors"
"body-parser"
"xlsx"
```

---

# 25. `package-lock.json`

### Purpose

Locks exact dependency versions.

---

### Responsibilities

* Ensure consistent installations
* Prevent dependency conflicts

---

# How the System Works

## Step 1: Admin Login

Admin logs into the system using credentials.

---

## Step 2: Upload Faculty Dataset

Admin uploads faculty Excel sheet.

The system extracts:

* Faculty names
* Branches
* Contact information
* Designations

---

## Step 3: Upload Exam Timetable

Admin uploads examination timetable.

The system extracts:

* Dates
* Time slots
* Rooms
* Subjects

---

## Step 4: Automatic Duty Allocation

The system:

* Assigns invigilators automatically
* Balances workload fairly
* Prevents duplicate assignments

---

## Step 5: Save to MongoDB

All generated allotments are stored in MongoDB Atlas.

---

## Step 6: Faculty Dashboard Access

Faculty can:

* Login
* View duties
* Access reports
* Request duty changes

---

# Advantages of the Project

* Reduces manual workload
* Improves fairness in duty allocation
* Stores data securely in cloud database
* Fast timetable processing
* Easy faculty management
* User-friendly interface
* Modern responsive design
* Scalable for large examination systems

---

# Future Enhancements

Possible future improvements include:

* AI-based smart duty allocation
* Conflict detection algorithms
* Faculty availability tracking
* Email notifications
* SMS alerts
* PDF report generation
* Attendance tracking
* QR-based invigilator verification
* Multi-college support
* Analytics dashboard

---

# Installation and Setup

## Step 1: Install Node.js

Download and install Node.js.

---

## Step 2: Install Dependencies

```bash
npm install
```

---

## Step 3: Start Server

```bash
node server.js
```

---

## Step 4: Open Browser

```bash
http://localhost:3000
```

---

# Database Setup

## MongoDB Atlas

Create a MongoDB Atlas cluster and replace:

```js
MONGODB_URI
```

with your own database connection string.

---

# Conclusion

The College Examination Duty Allocation System is a complete automation solution for managing invigilation duty assignments in colleges and universities.

The project combines:

* Modern frontend design
* Backend API integration
* Cloud database storage
* Automated scheduling logic
* Faculty management
* Examination analytics

This system helps institutions save time, reduce errors, and manage examination duties efficiently.
