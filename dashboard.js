
/* =====================================================
   TECHBRIDGE INTERN DASHBOARD
   Task 6 - Dashboard Interactivity

   Features:
   1. Display intern name
   2. Generate all eight tasks dynamically
   3. Update task status
   4. Calculate internship progress
   5. Filter tasks by status
   6. Search tasks
   7. Generate quick task dropdown
   8. Display task details in a modal
   9. Explore modern web technologies

   Task statuses:
   - not-started
   - in-progress
   - completed
===================================================== */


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


const tasks = [
    {
        id: 1,
        title: "Build the TechBridge Homepage",
        day: 1,
        description: "Create the first version of the TechBridge website using HTML and CSS.",
        difficulty: "Beginner",
        status: "not-started",

        modalDescription: "Design and develop a professional homepage that introduces TechBridge to potential interns and learners. Visitors should quickly understand what the organisation does, the programs it offers, the value of its internship and how to get involved."
    },

    {
        id: 2,
        title: "Build the TechBridge Programs Experience",
        day: 4,
        description: "Create a Programs experience presenting TechBridge's available learning programs.",
        difficulty: "Beginner",
        status: "not-started",

        modalDescription: "Develop a Programs experience that introduces the learning opportunities available at TechBridge. The page should help visitors understand the programs offered and make it easy to explore the options available to them."
    },

    {
        id: 3,
        title: "Build the Internship Tasks Experience",
        day: 8,
        description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
        difficulty: "Beginner → Intermediate",
        status: "not-started",

        modalDescription: "Create an internship tasks experience that gives visitors a clear picture of what happens during the 30-day internship. The interface should introduce the tasks and help prospective interns understand how the learning journey is organised."
    },

    {
        id: 4,
        title: "Build an Interactive Internship Roadmap",
        day: 11,
        description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
        difficulty: "Beginner → Intermediate",
        status: "not-started",

        modalDescription: "Build an interactive roadmap that allows visitors to explore both TechBridge internship tracks. Visitors should be able to select either track and view its complete eight-task journey without refreshing the page."
    },

    {
        id: 5,
        title: "Build the Intern Registration Experience",
        day: 15,
        description: "Create a professional registration and onboarding interface for TechBridge interns.",
        difficulty: "Intermediate",
        status: "not-started",

        modalDescription: "Develop a registration and onboarding experience through which prospective interns can provide their information and begin their TechBridge internship journey. The interface should make the registration process straightforward and professional."
    },

    {
        id: 6,
        title: "Build the Task Submission System",
        day: 19,
        description: "Create an interface through which interns can prepare and submit their task work.",
        difficulty: "Intermediate",
        status: "not-started",

        modalDescription: "Create a task submission experience that gives interns a way to prepare and submit their completed assignments. The interface should make it clear which task is being submitted and provide a straightforward submission process."
    },

    {
        id: 7,
        title: "Build the Intern Dashboard",
        day: 22,
        description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
        difficulty: "Intermediate",
        status: "not-started",

        modalDescription: "Develop an interactive dashboard that gives interns a central place to monitor their internship journey. They should be able to view their information, check their progress, interact with tasks and access their submissions."
    },

    {
        id: 8,
        title: "Build the Complete TechBridge Internship Platform",
        day: 26,
        description: "Combine the different components created during the internship into a complete TechBridge platform.",
        difficulty: "Intermediate",
        status: "not-started",

        modalDescription: "Bring together the different website experiences developed throughout the internship to create a more complete TechBridge platform. The different pages and features should work together as parts of one consistent website."
    }
];



/* =====================================================
   3. SELECT HTML ELEMENTS
===================================================== */

const taskGrid = document.querySelector("#task-grid");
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

function renderTasks() {

    const searchTerm = taskSearch.value.trim().toLowerCase();

    const filteredTasks = tasks.filter(task => {

        const matchesFilter =
            currentFilter === "all" ||
            task.status === currentFilter;

        const matchesSearch =
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            `task ${task.id}`.includes(searchTerm) ||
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

                <button
                    type="button"
                    class="view-task-btn"
                    data-action="view"
                    data-task-id="${task.id}"
                >
                    View Task
                </button>


                ${
                    task.status !== "completed"
                    ? `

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

function updateTaskStatus(taskId, newStatus) {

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


    selectedTask.status = newStatus;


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


function showTaskDetails(taskId, openModal = true) {

    const selectedTask = tasks.find(
        task => task.id === Number(taskId)
    );

    if (!selectedTask) {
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



// Close modal with close button

closeTaskModal.addEventListener("click", function() {

    taskModal.close();

});


// Close modal when clicking outside its content

taskModal.addEventListener("click", function(event) {

    if (event.target === taskModal) {
        taskModal.close();
    }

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

function initializeDashboard() {

    // Set the initial task filter

    currentFilter = "all";


    // Generate task cards and quick task rows

    renderTasks();

    renderQuickTasks();


    // Display initial progress

    updateProgress();

}


// Start dashboard

initializeDashboard();

