function showPage(pageId) {
    const pages = document.querySelectorAll(".page");
    pages.forEach((page) => page.classList.add("hidden"));
    document.getElementById(pageId + "-page").classList.remove("hidden");
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => link.classList.remove("text-amber-400"));
    window.scrollTo(0, 0);
}