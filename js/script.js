// NAVBAR SCRIPT 
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");
const icon = hamburger.querySelector("i");

hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");

    // Toggle icon between bars and close
    if (navbar.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});