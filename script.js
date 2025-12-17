const students = ["Anu", "Rahul", "Meera", "Kiran", "Suresh"];

// Load saved activities
let activities = JSON.parse(localStorage.getItem("activities"));
if (!activities) activities = {};

// ---------- HOME ----------
function renderActivities() {
    let list = document.getElementById("activityList");
    list.innerHTML = "";

    // Sort activities by newest first
    let sortedActivities = Object.entries(activities)
        .sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));

    sortedActivities.forEach(([key]) => {
        list.innerHTML += `
            <div class="activity" onclick="openActivity('${key}')">
                ${key}
            </div>
        `;
    });
}

// ---------- ADD ACTIVITY ----------
function openAdd() {
    document.getElementById("modal").style.display = "block";
}

function closeAdd() {
    document.getElementById("modal").style.display = "none";
}

function addActivity() {
    let name = aName.value.trim();
    let desc = aDesc.value.trim();

    if (!name || !desc) {
        alert("Fill all fields");
        return;
    }

    if (activities[name]) {
        alert("Activity already exists");
        return;
    }

    activities[name] = {
        desc: desc,
        checklist: {},
        createdAt: Date.now()
    };

    students.forEach(s => activities[name].checklist[s] = false);

    localStorage.setItem("activities", JSON.stringify(activities));
    closeAdd();
    renderActivities();

    aName.value = "";
    aDesc.value = "";
}

// ---------- ACTIVITY DETAILS ----------
function openActivity(name) {
    document.getElementById("activityList").style.display = "none";
    document.getElementById("details").style.display = "block";

    dName.innerText = name;
    dDesc.innerText = activities[name].desc;

    let box = document.getElementById("checklist");
    box.innerHTML = "";

    students.forEach(s => {
        let checked = activities[name].checklist[s];
        box.innerHTML += `
            <div class="student">
                <input type="checkbox"
                    ${checked ? "checked" : ""}
                    onchange="toggle('${name}','${s}')">
                ${s}
            </div>
        `;
    });
}

function toggle(activity, student) {
    activities[activity].checklist[student] =
        !activities[activity].checklist[student];

    localStorage.setItem("activities", JSON.stringify(activities));
}

function goBack() {
    document.getElementById("details").style.display = "none";
    document.getElementById("activityList").style.display = "block";
}

// Initial load
renderActivities();
