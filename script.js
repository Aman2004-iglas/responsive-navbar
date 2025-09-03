let menuBtn = document.querySelector('.menuBtn');
let closeBtn = document.querySelector('.closeBtn');
let navItems = document.querySelector('.nav_items');

function openMenu() {
    navItems.style.display = "block";
    menuBtn.style.display = "none";
    closeBtn.style.display = "block";
}

function closeMenu() {
    navItems.style.display = "none";
    menuBtn.style.display = "block";
    closeBtn.style.display = "none";
}
