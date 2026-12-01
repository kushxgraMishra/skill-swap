document.documentElement.classList.add("js-enabled");

const starterSkills = [
    { id: 1, name: "Aarav Sharma", initials: "AS", teach: "Java Programming", learn: "UI/UX Design", category: "Technology", level: "Intermediate", color: "purple" },
    { id: 2, name: "Simran Kapoor", initials: "SK", teach: "UI/UX Design", learn: "Web Development", category: "Design", level: "Advanced", color: "pink" },
    { id: 3, name: "Rohan Verma", initials: "RV", teach: "Web Development", learn: "Video Editing", category: "Technology", level: "Intermediate", color: "blue" },
    { id: 4, name: "Ananya Singh", initials: "AS", teach: "Guitar", learn: "Photography", category: "Music", level: "Beginner", color: "orange" },
    { id: 5, name: "Kabir Mehta", initials: "KM", teach: "Photography", learn: "Java Programming", category: "Design", level: "Advanced", color: "green" },
    { id: 6, name: "Meera Joshi", initials: "MJ", teach: "Spanish", learn: "Public Speaking", category: "Language", level: "Intermediate", color: "pink" }
];

const savedProfileKey = "mySkillSwapProfile";
const savedRequestsKey = "skillSwapRequests";
const skillsContainer = document.getElementById("skillsContainer");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const requestsContainer = document.getElementById("requestsContainer");
const noRequests = document.getElementById("noRequests");

function readSavedJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function writeSavedJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        return false;
    }
}

function readSavedProfile() {
    const profile = readSavedJSON(savedProfileKey, {});
    return profile && typeof profile === "object" && !Array.isArray(profile)
        ? profile
        : {};
}

let currentProfile = readSavedProfile();

function readSavedRequests() {
    const requests = readSavedJSON(savedRequestsKey, []);
    return Array.isArray(requests)
        ? requests.filter((request) => request && typeof request === "object" && !Array.isArray(request))
        : [];
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = "IntersectionObserver" in window && !prefersReducedMotion
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" })
    : null;

function watchForReveal(element, index = 0) {
    if (!element) return;
    element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("is-visible");
}

document.querySelectorAll("[data-reveal]").forEach((element, index) => {
    watchForReveal(element, index);
});

const themeToggle = document.getElementById("themeToggle");
function getSavedTheme() {
    try {
        return localStorage.getItem("skillSwapTheme") === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    const nextMode = theme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
    themeToggle.title = `Switch to ${nextMode} mode`;
    try {
        localStorage.setItem("skillSwapTheme", theme);
    } catch {
        // The theme still applies for this page even when storage is unavailable.
    }
}

setTheme(getSavedTheme());
themeToggle.addEventListener("click", function () {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const loadingScreen = document.getElementById("loadingScreen");
function hideLoadingScreen() {
    window.setTimeout(() => {
        loadingScreen.classList.add("is-hidden");
        window.setTimeout(() => loadingScreen.remove(), 400);
    }, 500);
}

if (document.readyState === "complete") hideLoadingScreen();
else window.addEventListener("load", hideLoadingScreen, { once: true });

function getInitials(name) {
    return String(name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase()).join("") || "ME";
}

function getCommunitySkills() {
    const profile = currentProfile;
    if (!profile.name || !profile.teach || !profile.learn || !profile.category) {
        return starterSkills;
    }

    return [{
        id: "my-profile",
        name: profile.name,
        initials: getInitials(profile.name),
        teach: profile.teach,
        learn: profile.learn,
        category: profile.category,
        level: profile.level || "Beginner",
        color: "green"
    }, ...starterSkills];
}

function displaySkills(skillList) {
    skillsContainer.innerHTML = "";
    emptyState.classList.toggle("d-none", skillList.length !== 0);

    skillList.forEach(function (skill, index) {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";
        card.dataset.reveal = "up";
        card.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);

        const ownProfile = skill.id === "my-profile";
        card.innerHTML = `
            <div class="skill-card h-100">
                <div class="d-flex align-items-center gap-3 mb-4">
                    <div class="avatar avatar-${escapeHTML(skill.color)}">${escapeHTML(skill.initials)}</div>
                    <div>
                        <h3 class="h6 mb-1">${escapeHTML(skill.name)}</h3>
                        <span class="small text-secondary">${escapeHTML(skill.level)} level</span>
                    </div>
                </div>
                <div class="skill-detail">
                    <span class="detail-label">CAN TEACH</span>
                    <h4 class="h5">${escapeHTML(skill.teach)}</h4>
                </div>
                <div class="skill-detail learn-detail mt-3">
                    <span class="detail-label">WANTS TO LEARN</span>
                    <h4 class="h6">${escapeHTML(skill.learn)}</h4>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-4 gap-2">
                    <span class="category-badge">${escapeHTML(skill.category)}</span>
                    ${ownProfile
                        ? '<span class="small text-secondary">Your profile</span>'
                        : `<button class="btn btn-dark rounded-pill px-3 swap-btn" data-id="${skill.id}" type="button">Request swap &rarr;</button>`}
                </div>
            </div>
        `;

        skillsContainer.appendChild(card);
        watchForReveal(card, index);
    });

    if (skillList.length === 0) watchForReveal(emptyState);
}

function filterSkills() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const filteredSkills = getCommunitySkills().filter((skill) => {
        const searchableText = `${skill.name} ${skill.teach} ${skill.learn} ${skill.category}`.toLowerCase();
        const matchesCategory = selectedCategory === "all" || skill.category === selectedCategory;
        return searchableText.includes(searchText) && matchesCategory;
    });
    displaySkills(filteredSkills);
}

searchInput.addEventListener("input", filterSkills);
categoryFilter.addEventListener("change", filterSkills);

const swapModalElement = document.getElementById("swapModal");
const swapModal = new bootstrap.Modal(swapModalElement);
const swapForm = document.getElementById("swapForm");
const swapPartnerName = document.getElementById("swapPartnerName");
const offeredSkill = document.getElementById("offeredSkill");
const swapMessage = document.getElementById("swapMessage");
const successToastElement = document.getElementById("successToast");
const successToast = new bootstrap.Toast(successToastElement);
const swapRequests = readSavedRequests();

function displayRequests() {
    requestsContainer.innerHTML = "";
    noRequests.classList.toggle("d-none", swapRequests.length > 0);

    swapRequests.slice().reverse().forEach(function (request, index) {
        const card = document.createElement("div");
        card.className = "col-md-6 col-lg-4";
        card.dataset.reveal = "up";
        card.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
        card.innerHTML = `
            <div class="skill-card h-100">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <span class="category-badge">Skill exchange</span>
                    <span class="badge rounded-pill text-bg-warning">${escapeHTML(request.status || "Pending")}</span>
                </div>
                <h3 class="h5 mb-1">${escapeHTML(request.partnerName)}</h3>
                <p class="small text-secondary mb-4">Requested on ${escapeHTML(request.date)}</p>
                <div class="skill-detail">
                    <span class="detail-label">YOU WANT TO LEARN</span>
                    <h4 class="h6">${escapeHTML(request.requestedSkill)}</h4>
                </div>
                <div class="skill-detail learn-detail mt-3">
                    <span class="detail-label">YOU OFFER</span>
                    <h4 class="h6">${escapeHTML(request.offeredSkill)}</h4>
                </div>
                <p class="small text-secondary mt-3 mb-0">${escapeHTML(request.message || "No message added.")}</p>
            </div>
        `;
        requestsContainer.appendChild(card);
        watchForReveal(card, index);
    });
}

skillsContainer.addEventListener("click", function (event) {
    const button = event.target.closest(".swap-btn");
    if (!button) return;

    const partner = getCommunitySkills().find((skill) => String(skill.id) === button.dataset.id);
    if (!partner) return;

    document.querySelector("#successToast .toast-body").textContent =
        "Your swap request has been saved successfully!";
    swapPartnerName.textContent = partner.name;
    swapForm.reset();
    swapForm.dataset.partnerId = String(partner.id);
    swapForm.dataset.partnerTeach = partner.teach;
    swapModal.show();
});

swapForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!swapForm.checkValidity()) {
        swapForm.reportValidity();
        return;
    }

    const partnerId = swapForm.dataset.partnerId;
    const partner = getCommunitySkills().find((skill) => String(skill.id) === partnerId);
    if (!partner) return;

    swapRequests.push({
        id: Date.now(),
        partnerId: partner.id,
        partnerName: partner.name,
        requestedSkill: partner.teach,
        offeredSkill: offeredSkill.value.trim(),
        message: swapMessage.value.trim(),
        status: "Pending",
        date: new Date().toLocaleDateString()
    });

    const saved = writeSavedJSON(savedRequestsKey, swapRequests);
    if (!saved) {
        document.querySelector("#successToast .toast-body").textContent =
            "Your request is available for this session, but browser storage is unavailable.";
    }

    swapModal.hide();
    successToast.show();
    displayRequests();
    swapForm.reset();
});

const myProfileForm = document.getElementById("myProfileForm");
const profileName = document.getElementById("profileName");
const profileTeach = document.getElementById("profileTeach");
const profileLearn = document.getElementById("profileLearn");
const profileCategory = document.getElementById("profileCategory");
const profileLevel = document.getElementById("profileLevel");

function updateProfilePreview(profile) {
    document.getElementById("previewName").textContent = profile.name || "Your name";
    document.getElementById("profileAvatar").textContent = profile.name ? getInitials(profile.name) : "ME";
    document.getElementById("previewLevel").textContent = profile.level || "Your skill level";
    document.getElementById("previewTeach").textContent = profile.teach || "Your skills will appear here.";
    document.getElementById("previewLearn").textContent = profile.learn || "Your learning goals will appear here.";
}

function loadMyProfile() {
    const profile = currentProfile;
    profileName.value = profile.name || "";
    profileTeach.value = profile.teach || "";
    profileLearn.value = profile.learn || "";
    profileCategory.value = profile.category || "";
    profileLevel.value = profile.level || "Beginner";
    updateProfilePreview(profile);
}

function previewProfileFromForm() {
    updateProfilePreview({
        name: profileName.value.trim(),
        teach: profileTeach.value.trim(),
        learn: profileLearn.value.trim(),
        level: profileLevel.value
    });
}

myProfileForm.addEventListener("input", previewProfileFromForm);
myProfileForm.addEventListener("change", previewProfileFromForm);

myProfileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!myProfileForm.checkValidity()) {
        myProfileForm.reportValidity();
        return;
    }

    const profile = {
        name: profileName.value.trim(),
        teach: profileTeach.value.trim(),
        learn: profileLearn.value.trim(),
        category: profileCategory.value,
        level: profileLevel.value
    };

    currentProfile = profile;
    const saved = writeSavedJSON(savedProfileKey, profile);
    updateProfilePreview(profile);
    filterSkills();
    window.alert(saved
        ? "Your profile has been saved and added to Explore."
        : "Your profile is available for this session, but browser storage is unavailable.");
});

displayRequests();
loadMyProfile();
filterSkills();
