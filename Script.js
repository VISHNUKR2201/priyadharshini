const navLinks = document.querySelectorAll(".nav-link");
const homepage = document.getElementById("homepage");
const errorPage = document.getElementById("error-page");
const backHome = document.getElementById("back-home");
const homeLink = document.querySelector(".home-link");

// Show 404 for all navigation links except Home
navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        homepage.style.display = "none";
        errorPage.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

// Home button
homeLink.addEventListener("click", function(e) {
    e.preventDefault();

    homepage.style.display = "block";
    errorPage.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Back Home button
backHome.addEventListener("click", function() {
    homepage.style.display = "block";
    errorPage.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});