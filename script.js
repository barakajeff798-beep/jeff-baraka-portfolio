// Wait until the page has loaded
document.addEventListener("DOMContentLoaded", () => {

    // Welcome message in the browser console
    console.log("Welcome to Jeff Baraka's Portfolio!");

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        '.nav-links a, .hero-buttons a'
    );

    navigationLinks.forEach(link => {
        link.addEventListener("click", function(event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});