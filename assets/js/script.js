// Mobile navigation
var navToggle = document.querySelector(".nav-toggle");
var navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after a navigation link is clicked
var menuItems = document.querySelectorAll(".nav-links a");

for (var i = 0; i < menuItems.length; i++) {
    menuItems[i].addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");

        for (var j = 0; j < menuItems.length; j++) {
            menuItems[j].classList.remove("active");
        }

        this.classList.add("active");
    });
}

// Highlight the active menu item while scrolling
var sections = document.querySelectorAll("main section[id]");

function updateActiveMenu() {
    var currentSection = "";

    for (var i = 0; i < sections.length; i++) {
        var sectionTop = sections[i].offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = sections[i].getAttribute("id");
        }
    }

    if (window.scrollY < 120) {
        currentSection = "home";
    }

    for (var j = 0; j < menuItems.length; j++) {
        menuItems[j].classList.remove("active");

        if (menuItems[j].getAttribute("href") === "#" + currentSection) {
            menuItems[j].classList.add("active");
        }
    }
}

window.addEventListener("scroll", updateActiveMenu);
updateActiveMenu();
