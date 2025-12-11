function showFullMenu() {
    menuOverlay.style.zIndex = menuOverlay.style.opacity = 1;
}

function hideFullMenu() {
    menuOverlay.style.zIndex = -1
    menuOverlay.style.opacity = 0;
}

const menuIcon = document.querySelector('.menu-icon');
const closeMenuIcon = document.querySelector('.close-menu-icon');
const menuOverlay = document.querySelector('.menu-overlay');

window.addEventListener('resize', () => {
    if (window.innerWidth >= 800) {
        hideFullMenu();
    }
});

menuIcon.addEventListener('click', showFullMenu);
closeMenuIcon.addEventListener('click', hideFullMenu);