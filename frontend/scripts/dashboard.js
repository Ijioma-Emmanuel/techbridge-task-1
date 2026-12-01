
/* =====================================================
   TECHBRIDGE INTERN DASHBOARD
   Task 6 - Dashboard Interactivity


/* =====================================================
   1. DISPLAY INTERN NAME

   Your form.js already saves the intern's name.
   This retrieves it and displays it on the dashboard.
===================================================== */

const internName = localStorage.getItem("internName");

const internNameElement = document.querySelector("#intern-name");

if (internNameElement) {
    internNameElement.textContent = internName || "Intern";
}


/* =====================================================
   2. OFFICIAL WEB DEVELOPMENT TASK DATA

   Source: Task 4 - Interactive Internship Roadmap

   All tasks begin as Not Started.
===================================================== */

let tasks = [];




/* =====================================================
   3. SELECT HTML ELEMENTS
===================================================== */

const taskGrid = document.querySelector("#task-grid");
const backendStatusDot = document.querySelector("#backend-status-dot");
const backendStatusText = document.querySelector("#backend-status-text");
const quickTaskList = document.querySelector("#quick-task-list");

const completedCount = document.querySelector("#completed-count");
const remainingCount = document.querySelector("#remaining-count");
const totalTasksCount = document.querySelector("#total-tasks-count");

const progressPercentage = document.querySelector("#progress-percentage");
const progressSummary = document.querySelector("#progress-summary");
const progressCircle = document.querySelector("#progress-circle");

const taskFilters = document.querySelectorAll(".task-filter");
const taskSearch = document.querySelector("#task-search");
const emptyTaskMessage = document.querySelector("#empty-task-message");

const totalTasksToggle = document.querySelector("#total-tasks-toggle");
const totalTasksDropdown = document.querySelector("#total-tasks-dropdown");

const taskModal = document.querySelector("#task-details-modal");
const taskModalTitle = document.querySelector("#task-modal-title");
const taskModalContent = document.querySelector("#task-details-content");
const closeTaskModal = document.querySelector("#close-task-modal");

const technologyTabs = document.querySelectorAll(".technology-tab");
const technologyInfo = document.querySelector("#technology-info");
const technologyTitle = document.querySelector("#technology-title");
const technologyDescription = document.querySelector("#technology-description");


/* =====================================================
   4. CURRENT DASHBOARD STATE
===================================================== */

let currentFilter = "all";


/* =====================================================
   5. STATUS INFORMATION
===================================================== */

const statusLabels = {
    "not-started": "Not Started",
    "in-progress": "In Progress",
    "completed": "Completed"
};


function getStatusLabel(status) {
    return statusLabels[status] || "Not Started";
}


/* =====================================================
   6. CREATE LINEAR PROGRESS BAR

   Your HTML already has a circular progress
   indicator. This adds a linear progress bar
   inside the existing progress-details container.
===================================================== */

let progressBar;
let progressTrack;

const progressDetails = document.querySelector(".progress-details");

if (progressDetails) {

    progressTrack = document.createElement("div");

    progressTrack.className = "progress-track";
    progressTrack.setAttribute("role", "progressbar");
    progressTrack.setAttribute("aria-label", "Internship completion progress");
    progressTrack.setAttribute("aria-valuemin", "0");
    progressTrack.setAttribute("aria-valuemax", "100");
    progressTrack.setAttribute("aria-valuenow", "0");

    progressBar = document.createElement("div");

    progressBar.className = "progress-bar";
    progressBar.id = "progress-bar";

    progressTrack.appendChild(progressBar);

    progressDetails.appendChild(progressTrack);
}


/* =====================================================
   7. GENERATE TASK CARDS
===================================================== */



async function fetchTasks() {

    taskGrid.textContent = "Loading tasks...";

    try {

        const response = await fetch('https://techbridge-task-1-backend.onrender.com/api/tasks', {
              cache: 'no-store'
            });

        if (!response.ok) {
            throw new Error("Unable to fetch tasks");
        }

        const data = await response.json();

        tasks = data;

        return true;

    } catch (error) {

        console.error("Error loading tasks:", error);

        taskGrid.textContent =
            "Unable to load tasks. Please check connection or try again";

        return false;
    }
}


let backendWasConnected = null;


async function checkBackendStatus() {

    try {

        const response = await fetch(
             'https://techbridge-task-1-backend.onrender.com/api/tasks'
            );

        if (!response.ok) {
            throw new Error("Backend is unavailable");
        }

        backendStatusText.textContent = "Connected";

        backendStatusDot.classList.remove("offline");
        backendStatusDot.classList.add("connected");


        // Detect when the backend comes back online

        if (backendWasConnected === false) {

            console.log("Backend connection restored. Reloading tasks...");

            const tasksLoaded = await fetchTasks();

            if (tasksLoaded) {
                updateProgress();
            }

        }

        backendWasConnected = true;

    } catch (error) {

        backendStatusText.textContent = "Offline";

        backendStatusDot.classList.remove("connected");
        backendStatusDot.classList.add("offline");

        backendWasConnected = false;

    }
}


// Check backend connection immediately
checkBackendStatus();

// Check again every 10 seconds
setInterval(checkBackendStatus, 10000);



function renderTasks() {

    const searchTerm = taskSearch.value.trim().toLowerCase();

    const filteredTasks = tasks.filter(task => {

        const matchesFilter =
            currentFilter === "all" ||
            task.status === currentFilter;

       const taskNumber = `task ${task.id}`;

       const matchesSearch =
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            taskNumber.includes(searchTerm) ||
            String(task.id) === searchTerm ||
            String(task.day).includes(searchTerm);

        return matchesFilter && matchesSearch;
    });

    taskGrid.innerHTML = "";

    filteredTasks.forEach(task => {

        const taskCard = document.createElement("article");

        taskCard.className = `task-card ${task.status}`;
        taskCard.dataset.taskId = task.id;

        taskCard.innerHTML = `

            <div class="task-card-top">

                <span class="task-number">
                    TASK ${task.id}
                </span>

                <span class="task-status ${task.status}">
                    ${getStatusLabel(task.status)}
                </span>

            </div>

            <div class="task-card-content">

                <h3>${task.title}</h3>

                <p>${task.description}</p>

            </div>

            <div class="task-card-actions">

                ${
                    task.status !== "completed"
                    ? `

                        <button
                            type="button"
                            class="view-task-btn"
                            data-action="view"
                            data-task-id="${task.id}"
                        >
                            View Task
                        </button>

                        <button
                            type="button"
                            class="task-progress-btn"
                            data-action="progress"
                            data-task-id="${task.id}"
                            ${task.status === "in-progress" ? "disabled" : ""}
                        >
                            In Progress
                        </button>

                        <button
                            type="button"
                            class="mark-complete-btn"
                            data-action="complete"
                            data-task-id="${task.id}"
                        >
                            <i class="fa-solid fa-check"></i>
                            Mark as Completed
                        </button>

                    `
                    : `

                        <button
                            type="button"
                            class="view-task-btn"
                            data-action="view"
                            data-task-id="${task.id}"
                        >
                            View Task
                        </button>

                        <span class="completed-label">
                            <i class="fa-solid fa-circle-check"></i>
                            Task Completed
                        </span>

                    `
                }

            </div>

        `;

        taskGrid.appendChild(taskCard);
    });

    emptyTaskMessage.hidden = filteredTasks.length > 0;
}


/* =====================================================
   8. GENERATE QUICK TASK DROPDOWN
===================================================== */

function renderQuickTasks() {

    quickTaskList.innerHTML = "";


    tasks.forEach(task => {

        const quickTask = document.createElement("div");

        quickTask.className = `quick-task-row ${task.status}`;

        quickTask.innerHTML = `

            <div class="quick-task-info">

                <span class="quick-task-number">
                    ${String(task.id).padStart(2, "0")}
                </span>

                <div>

                    <h5>${task.title}</h5>

                    <span class="quick-task-status">
                        ${getStatusLabel(task.status)}
                    </span>

                </div>

            </div>


            <div class="quick-task-actions">

                ${
                    task.status !== "completed"
                    ? `

                        <button
                            type="button"
                            class="quick-task-progress"
                            data-action="progress"
                            data-task-id="${task.id}"
                            aria-label="Mark task ${task.id} as in progress"
                            ${task.status === "in-progress" ? "disabled" : ""}
                        >
                            In Progress
                        </button>


                        <button
                            type="button"
                            class="quick-task-complete"
                            data-action="complete"
                            data-task-id="${task.id}"
                            aria-label="Mark task ${task.id} as completed"
                        >
                            <i class="fa-solid fa-check"></i>
                        </button>

                    `
                    : `

                        <i
                            class="fa-solid fa-circle-check quick-completed-icon"
                            aria-label="Completed"
                        ></i>

                    `
                }

            </div>

        `;

        quickTaskList.appendChild(quickTask);
    });
}


/* =====================================================
   9. UPDATE PROGRESS OVERVIEW
===================================================== */

function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.status === "completed"
    ).length;

    const remaining = total - completed;

    const percentage = Math.round((completed / total) * 100);


    // Update task counts

    completedCount.textContent = completed;
    remainingCount.textContent = remaining;
    totalTasksCount.textContent = total;


    // Update percentage and summary

    progressPercentage.textContent = `${percentage}%`;

    progressSummary.textContent = `${completed} of ${total} Tasks`;


    // Update circular progress indicator

    progressCircle.style.setProperty("--progress", `${percentage}%`);

    progressCircle.setAttribute(
        "aria-label",
        `${percentage}% completed`
    );


    // Update linear progress bar

    if (progressBar) {

        progressBar.style.width = `${percentage}%`;

        progressTrack.setAttribute(
            "aria-valuenow",
            percentage
        );
    }


    // Keep all task displays synchronized

    renderTasks();
    renderQuickTasks();


    // Refresh modal if it is open

    if (taskModal.open) {

        const selectedTaskId = Number(
            taskModal.dataset.taskId
        );

        showTaskDetails(selectedTaskId, false);
    }
}


/* =====================================================
   10. UPDATE TASK STATUS
===================================================== */

async function updateTaskStatus(taskId, newStatus) {

    const selectedTask = tasks.find(
        task => task.id === Number(taskId)
    );


    if (!selectedTask) {
        return;
    }


    // Only allow valid status changes

    if (!["in-progress", "completed"].includes(newStatus)) {
        return;
    }


    // Do not change an already completed task

    if (selectedTask.status === "completed") {
        return;
    }


   try {
    const response = await fetch(`https://techbridge-task-1-backend.onrender.com/api/tasks/${taskId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: newStatus
        })
    });

    if (!response.ok) {
        throw new Error("Failed to update task status");
    }

    selectedTask.status = newStatus;

} catch (error) {
    console.error("Error updating task:", error);
    alert("Unable to update task. Please try again.");
    return;
}


    // Refresh all dashboard sections

    updateProgress();
}


/* =====================================================
   11. HANDLE DYNAMIC TASK BUTTONS

   Event delegation allows buttons created by
   JavaScript to work without separate listeners.
===================================================== */

function handleTaskAction(event) {

    const button = event.target.closest("[data-action]");

    if (!button) {
        return;
    }


    const taskId = button.dataset.taskId;
    const action = button.dataset.action;


    if (action === "progress") {

        updateTaskStatus(taskId, "in-progress");

    }


    if (action === "complete") {

        updateTaskStatus(taskId, "completed");

    }


    if (action === "view") {

        showTaskDetails(taskId);

    }
}


taskGrid.addEventListener("click", handleTaskAction);

quickTaskList.addEventListener("click", handleTaskAction);

taskModalContent.addEventListener("click", handleTaskAction);


/* =====================================================
   12. TASK FILTERS
===================================================== */

taskFilters.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;


        taskFilters.forEach(filterButton => {

            const isActive = filterButton === this;

            filterButton.classList.toggle("active", isActive);

            filterButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });


        renderTasks();
    });
});


/* =====================================================
   13. TASK SEARCH
===================================================== */

taskSearch.addEventListener("input", function() {

    renderTasks();

});


/* =====================================================
   14. TASK DETAILS MODAL
===================================================== */



async function showTaskDetails(taskId, openModal = true) {

    let selectedTask;

    try {
       const response = await fetch(`https://techbridge-task-1-backend.onrender.com/api/tasks/${taskId}`);

        if (!response.ok) {
            throw new Error("Unable to fetch task details");
        }

        selectedTask = await response.json();

    } catch (error) {

    console.error("Error loading task details:", error);

    taskModalTitle.textContent = "Task Details";

    taskModalContent.textContent =
        "Unable to load this task. Please check your connection or try again.";

    if (openModal && !taskModal.open) {
        taskModal.showModal();
    }

    return;
}

    taskModalTitle.textContent = selectedTask.title;
    taskModal.dataset.taskId = selectedTask.id;

    taskModalContent.innerHTML = `

        <div class="modal-task-details">

            <div class="modal-task-top">

                <span class="task-number">
                    TASK ${String(selectedTask.id).padStart(2, "0")}
                </span>

                <span class="task-status ${selectedTask.status}">
                    ${getStatusLabel(selectedTask.status)}
                </span>

            </div>

            <div class="modal-task-meta">

                <div class="modal-meta-item">
                    <strong>Day ${selectedTask.day}</strong>
                </div>

                <div class="modal-meta-item">
                    <strong>${selectedTask.difficulty}</strong>
                </div>

            </div>

            <div class="modal-task-description">

                <h3>About this Task</h3>

                <p>${selectedTask.modalDescription}</p>

            </div>

            <div class="modal-task-actions">

                ${
                    selectedTask.status !== "completed"
                    ? `

                        <button
                            type="button"
                            class="task-progress-btn"
                            data-action="progress"
                            data-task-id="${selectedTask.id}"
                            ${selectedTask.status === "in-progress" ? "disabled" : ""}
                        >
                            In Progress
                        </button>

                        <button
                            type="button"
                            class="mark-complete-btn"
                            data-action="complete"
                            data-task-id="${selectedTask.id}"
                        >
                            <i class="fa-solid fa-check"></i>
                            Mark as Completed
                        </button>

                    `
                    : `

                        <span class="completed-label">
                            <i class="fa-solid fa-circle-check"></i>
                            You have completed this task.
                        </span>

                    `
                }

            </div>

        </div>

    `;

    if (openModal && !taskModal.open) {
        taskModal.showModal();
    }
}



// Close modal when clicking outside its content

taskModal.addEventListener("click", function(event) {

    if (event.target === taskModal) {
        taskModal.close();
    }

});


// Close modal when clicking the Close button

closeTaskModal.addEventListener("click", function() {
    taskModal.close();
});

closeTaskModal.addEventListener("click", function() {
    taskModal.close();
});


/* =====================================================
   15. TOTAL TASKS DROPDOWN
===================================================== */

totalTasksToggle.addEventListener("click", function() {

    const isExpanded =
        this.getAttribute("aria-expanded") === "true";


    this.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );


    totalTasksDropdown.hidden = isExpanded;

});


// Close dropdown when clicking outside it

document.addEventListener("click", function(event) {

    const clickedToggle =
        totalTasksToggle.contains(event.target);

    const clickedDropdown =
        totalTasksDropdown.contains(event.target);


    if (!clickedToggle && !clickedDropdown) {

        totalTasksDropdown.hidden = true;

        totalTasksToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


/* =====================================================
   16. TECHNOLOGY EXPLORER DATA
===================================================== */

const technologies = {

    nextjs: {
        title: "Next.js",

        description: `
            <p>
                Next.js is a React framework used to build modern web
                applications. It provides features such as routing,
                server-side rendering and performance optimization.
            </p>

            <h4>Common Uses</h4>

            <ul>
                <li>Building full-stack React applications</li>
                <li>Creating websites with optimized performance</li>
                <li>Developing e-commerce platforms and dashboards</li>
            </ul>
        `
    },


    vue: {
        title: "Vue.js",

        description: `
            <p>
                Vue.js is a progressive JavaScript framework used to
                build user interfaces and interactive web applications.
                It is known for its approachable structure and
                component-based development.
            </p>

            <h4>Common Uses</h4>

            <ul>
                <li>Building interactive user interfaces</li>
                <li>Creating single-page applications</li>
                <li>Developing reusable interface components</li>
            </ul>
        `
    },


    angular: {
        title: "Angular",

        description: `
            <p>
                Angular is a TypeScript-based web application framework
                maintained by Google. It provides a structured approach
                to building large and complex applications.
            </p>

            <h4>Common Uses</h4>

            <ul>
                <li>Enterprise web applications</li>
                <li>Large-scale single-page applications</li>
                <li>Applications requiring structured development</li>
            </ul>
        `
    },


    backend: {
        title: "Backend Development",

        description: `
            <p>
                Backend development focuses on the server-side operations
                of a web application. It handles data processing,
                authentication, business logic, APIs and database
                communication.
            </p>

            <p>
                The frontend provides the interface users interact with,
                while the backend processes requests and supplies the
                data and functionality needed by that interface.
            </p>

            <h4>Popular Backend Technologies</h4>

            <ul>
                <li>
                    <strong>Node.js:</strong>
                    A JavaScript runtime used to execute JavaScript
                    outside the browser.
                </li>

                <li>
                    <strong>Express.js:</strong>
                    A Node.js framework used to build web servers and APIs.
                </li>

                <li>
                    <strong>Django:</strong>
                    A Python framework used to build web applications.
                </li>

                <li>
                    <strong>Laravel:</strong>
                    A PHP framework used for web application development.
                </li>

                <li>
                    <strong>.NET:</strong>
                    Microsoft's development platform for building
                    applications and services.
                </li>
            </ul>
        `
    }

};


/* =====================================================
   17. TECHNOLOGY EXPLORER INTERACTIONS
===================================================== */

technologyTabs.forEach(button => {

    button.addEventListener("click", function() {

        const selectedTechnology = this.dataset.tech;

        const technology = technologies[selectedTechnology];


        if (!technology) {
            return;
        }


        // Update selected technology button

        technologyTabs.forEach(tab => {

            const isActive = tab === this;

            tab.classList.toggle("active", isActive);

            tab.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        // Display technology information

        technologyTitle.textContent = technology.title;

        technologyDescription.innerHTML = technology.description;

        technologyInfo.hidden = false;

    });

});


/* =====================================================
   18. INITIALIZE DASHBOARD
===================================================== */

async function initializeDashboard() {
    currentFilter = "all";

    const tasksLoaded = await fetchTasks();

    if (!tasksLoaded) {
        return;
    }

    updateProgress();
}

initializeDashboard();

