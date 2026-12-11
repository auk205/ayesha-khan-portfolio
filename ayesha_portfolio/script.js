// Ayesha Khan Portfolio — simple JavaScript interactions

// 1. Light and dark theme
var page = document.documentElement;
var themeButton = document.getElementById("themeToggle");
var themeIcon = document.getElementById("themeIcon");

function changeTheme() {
  if (page.getAttribute("data-theme") === "dark") {
    page.setAttribute("data-theme", "light");
    themeIcon.textContent = "☾";
  } else {
    page.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☼";
  }
}
themeButton.addEventListener("click", changeTheme);

// 2. Mobile navigation menu
var menuButton = document.getElementById("menuToggle");
var navigation = document.getElementById("nav");

function toggleMenu() {
  navigation.classList.toggle("open");
  var isOpen = navigation.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
}
menuButton.addEventListener("click", toggleMenu);

var navigationLinks = navigation.getElementsByTagName("a");
for (var i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
}

// 3. Project category filters
var filterButtons = document.getElementsByClassName("filter-btn");
var projectCards = document.getElementsByClassName("project-card");

for (var j = 0; j < filterButtons.length; j++) {
  filterButtons[j].addEventListener("click", function () {
    for (var k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("active");
    }
    this.classList.add("active");

    var selectedCategory = this.getAttribute("data-filter");
    for (var m = 0; m < projectCards.length; m++) {
      var cardCategory = projectCards[m].getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        projectCards[m].classList.remove("hidden");
      } else {
        projectCards[m].classList.add("hidden");
      }
    }
  });
}

// 4. Project details popup
var projectModal = document.getElementById("projectModal");
var modalTitle = document.getElementById("modalTitle");
var modalType = document.getElementById("modalType");
var modalDescription = document.getElementById("modalDescription");
var modalTags = document.getElementById("modalTags");
var modalClose = document.getElementById("modalClose");
var modalRepoLink = document.getElementById("modalRepoLink");
var modalNote = document.getElementById("modalNote");
var projectButtons = document.getElementsByClassName("project-open");

function openProject(card) {
  modalTitle.textContent = card.getAttribute("data-title");
  modalType.textContent = card.getAttribute("data-type");
  modalDescription.textContent = card.getAttribute("data-description");

  // Clear old tags, then add the selected project's tags.
  modalTags.innerHTML = "";
  var tags = card.getAttribute("data-tags").split("|");
  for (var n = 0; n < tags.length; n++) {
    var tag = document.createElement("span");
    tag.textContent = tags[n];
    modalTags.appendChild(tag);
  }

  // Show a repository link only when the project has a verified URL.
  var repository = card.getAttribute("data-repo");
  if (repository) {
    modalRepoLink.href = repository;
    modalRepoLink.textContent = card.getAttribute("data-repo-label") || "Open GitHub repository ↗";
    modalRepoLink.hidden = false;
    modalNote.textContent = "This link opens the public GitHub repository. Check the repository for the files currently available.";
  } else {
    modalRepoLink.hidden = true;
    modalNote.textContent = "A public GitHub repository link is not available for this project yet.";
  }

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

for (var p = 0; p < projectButtons.length; p++) {
  projectButtons[p].addEventListener("click", function () {
    openProject(this.parentElement);
  });
}
modalClose.addEventListener("click", closeProject);

projectModal.addEventListener("click", function (event) {
  if (event.target === projectModal) {
    closeProject();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProject();
  }
});

// 5. Copy email address
var copyButton = document.getElementById("copyEmail");
var toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2200);
}

copyButton.addEventListener("click", function () {
  var email = copyButton.getAttribute("data-email");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(function () {
      showToast("Email copied!");
    }).catch(function () {
      showToast("Email: " + email);
    });
  } else {
    showToast("Email: " + email);
  }
});

// 6. Update the copyright year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// 7. Reveal sections gently as they enter the screen
var revealItems = document.querySelectorAll(".reveal");
var revealObserver = new IntersectionObserver(function (entries) {
  for (var q = 0; q < entries.length; q++) {
    if (entries[q].isIntersecting) {
      entries[q].target.classList.add("visible");
      revealObserver.unobserve(entries[q].target);
    }
  }
}, { threshold: 0.12 });

for (var r = 0; r < revealItems.length; r++) {
  revealObserver.observe(revealItems[r]);
}
