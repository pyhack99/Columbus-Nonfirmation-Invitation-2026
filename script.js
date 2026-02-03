// ======= SEND RSVP TO LOCALSTORAGE =======
function sendRSVP() {
    const name = document.getElementById("name").value;
    const attending = document.getElementById("attending").value;
    const status = document.getElementById("status");

    if (!name) {
        status.innerText = "Skriv dit navn.";
        return;
    }

    // Read existing RSVPs from localStorage
    let rsvps = JSON.parse(localStorage.getItem("rsvps")) || [];

    // Add new RSVP
    rsvps.push({ name, attending });

    // Save back to localStorage
    localStorage.setItem("rsvps", JSON.stringify(rsvps));

    status.innerText = "Tak for dit svar!";
    document.getElementById("name").value = "";
    document.getElementById("attending").selectedIndex = 0;
}

// ======= PAGE NAVIGATION =======
function goToMenu() {
    window.location.href = "menu.html";
}

function goBack() {
    window.location.href = "index.html";
}

// ======= MENU ACCORDION =======
function toggleCategory(element) {
    const subitems = element.querySelector('.menu-subitems');
    const allCategories = document.querySelectorAll('.menu-item');

    // Close all other categories
    allCategories.forEach(cat => {
        if (cat !== element) {
            cat.querySelector('.menu-subitems').style.maxHeight = null;
        }
    });

    // Toggle this category
    if (subitems.style.maxHeight) {
        subitems.style.maxHeight = null; // collapse
    } else {
        subitems.style.maxHeight = subitems.scrollHeight + "px"; // expand
    }
}

// ======= LOAD RSVPs (for list.html) =======
function loadRSVPs() {
    const rsvps = JSON.parse(localStorage.getItem("rsvps")) || [];
    const list = document.getElementById("list");
    if (!list) return; // ignore if not on list page
    list.innerHTML = "";

    if (rsvps.length === 0) {
        list.innerHTML = "<li>Ingen svar endnu.</li>";
        return;
    }

    rsvps.forEach(entry => {
        const li = document.createElement("li");
        li.textContent = entry.name + ": " + entry.attending;
        list.appendChild(li);
    });
}

// ======= RESET BUTTON =======
function setupResetButton() {
    const btn = document.getElementById("reset-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
        if (confirm("Er du sikker på, at du vil nulstille listen?")) {
            localStorage.removeItem("rsvps");
            loadRSVPs();
        }
    });
}

// Call on list page load
document.addEventListener("DOMContentLoaded", () => {
    loadRSVPs();
    setupResetButton();
});