const menuToggle = document.querySelector(".menu-knop");
const mainNavigation = document.querySelector("#main-navigation");

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        mainNavigation.classList.toggle("geopend", !isExpanded);
    });
}
