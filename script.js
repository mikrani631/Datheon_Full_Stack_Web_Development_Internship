// Dark and Light Theme
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme", "light");
    } else {
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme", "dark");
    }

});

// Remember Theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeBtn.innerHTML = "☀️";
}

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// Close Mobile Menu After Clicking
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

});

// Console Message
console.log("Welcome to Aarju's Developer Portfolio!");
