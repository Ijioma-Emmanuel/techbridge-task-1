# TechBridge Intern Management Platform

1. Project Description

The **TechBridge Intern Management Platform** is a web-based application developed to help interns manage and monitor their internship activities. It provides a central platform where interns can access learning resources, explore practical challenges, track assigned tasks, and monitor their overall progress throughout the internship programme.

The platform brings together the major features developed during the TechBridge internship tasks into one integrated application.

2. Technologies Used

The project was developed using the following technologies:

- **HTML5** – Structures the web pages and their content.
- **CSS3** – Handles styling, layout, and responsive design.
- **JavaScript** – Adds interactivity and manages frontend functionality.
- **jQuery** – Simplifies DOM manipulation and event handling.
- **Node.js** – Provides the backend runtime environment.
- **Express.js** – Handles server operations and API routes.
- **REST API** – Enables communication between the frontend and backend.
- **JSON** – Stores task information and provides data for the application.
- **Local Storage** – Retains relevant user information in the browser.

## 3. Main Features

- **Platform Homepage:** Introduces the TechBridge Intern Management Platform and provides navigation to its major sections.
- **Programs Page:** Provides information about the available internship learning tracks, including Data Analytics and Web Development.
- **Internship Page:** Presents information about the internship programme and its opportunities.
- **Roadmap Page:** Displays the learning roadmap and tasks interns are expected to complete throughout the programme.
- **Challenge Hub:** Provides practical challenges for both learning tracks, with search and filtering options based on track and difficulty level.
- **Intern Dashboard:** Displays the intern's information, task list, completion statistics, and overall progress.
- **Task Management:** Allows interns to view task details and update task statuses.
- **Backend API Integration:** Retrieves task information from the Express.js backend and sends status updates to the server.
- **Search and Filtering:** Makes it easier to find specific tasks and challenges.
- **Responsive Design:** Provides an interface that adapts to desktop, tablet, and mobile screen sizes.
- **Loading and Error Feedback:** Provides feedback when tasks are being retrieved or when the API cannot be reached.

## 4. Pages and Their Functions

| Page | Description |
|---|---|
| **Homepage (`index.html`)** | Serves as the main entry point to the platform, introducing its purpose and directing users to important sections. |
| **Programs (`programs.html`)** | Provides information about the available learning tracks. |
| **Internship (`internship.html`)** | Presents details about the internship programme. |
| **Roadmap (`roadmap.html`)** | Shows the learning roadmap and tasks for the internship programme. |
| **Challenge Hub (`challenge.html`)** | Displays practical challenges for Data Analytics and Web Development, with search and filtering functionality. |
| **Sign-in Page (`form.html`)** | Collects the intern's information before accessing the dashboard. |
| **Dashboard (`dashboard.html`)** | Allows interns to monitor their tasks, update task statuses, view task details, and track their progress. |

## 5. How to Run the Project

### Prerequisites

Ensure that the following are installed on your computer:

- Node.js
- npm (Node Package Manager)

### Installation and Setup

1. Clone or download the project repository.
2. Open the project folder in your code editor.
3. Open the terminal and navigate to the backend folder:

```bash
cd backend
```

4. Install the backend dependencies:

```bash
npm install
```

5. Start the backend server:

```bash
node server.js
```

6. Open the frontend using a local development server, such as the VS Code Live Server extension.

**Note:** The backend server must be running for features that retrieve or update task information through the API to work correctly.

## 6. Project Structure

The project is organized into frontend and backend directories, with separate folders for stylesheets, scripts, application data, and image assets.

```text
TechBridge Task/
│
├── backend/
│   ├── data/
│   │   └── tasks.json
│   │
│   ├── node_modules/
│   ├── API DOCUMENTATION.md
│   ├── nodemon.json
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── assets/
│   │   ├── Laptop with Glowing Code Brackets.png
│   │   └── techbridge-logo.png
│   │
│   ├── scripts/
│   │   ├── challenge.js
│   │   ├── dashboard.js
│   │   ├── form.js
│   │   └── index.js
│   │
│   ├── styles/
│   │   └── main.css
│   │
│   ├── challenge.html
│   ├── dashboard.html
│   ├── form.html
│   ├── index.html
│   ├── internship.html
│   ├── programs.html
│   └── roadmap.html
│
└── README.md
```

### Folder Overview

- **backend/** – Contains the Express.js server, API documentation, configuration files, and project dependencies.
- **backend/data/** – Stores task information in JSON format.
- **frontend/** – Contains all the website pages, stylesheets, and JavaScript files.
- **assets/** – Contains the images and logo used throughout the website.
- **frontend/scripts/** – Contains JavaScript files responsible for the interactive functionality of the different pages.
- **frontend/styles/** – Contains the main CSS stylesheet used to style the website.
- **README.md** – Provides documentation about the project, its features, technologies, and setup instructions.
---

**Project:** TechBridge Intern Management Platform
**Purpose:** To provide interns with a central platform for accessing learning resources, managing tasks, exploring challenges, and monitoring internship progress.