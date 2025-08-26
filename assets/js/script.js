document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".m-header");
    const megaMenuWrapper = document.querySelector(".m-mega-menu-wrapper");
    const megaNav = document.querySelectorAll(".m-mega-menu-nav ul li a");
    const mobileMenu = document.querySelector(".m-mobile-menu");

    const showMegaMenu = (item) => {
        const megaMenuContent = document.getElementById(item.href.split("#")[1]);

        if (megaMenuContent) {
            resetMegaMenu();
            megaMenuWrapper.classList.add("open");
            megaMenuContent.style.display = "block";
        }
    }

    const closeMegaMenu = () => {
        if (megaMenuWrapper.classList.contains("open")) {
            megaMenuWrapper.classList.remove("open");
            resetMegaMenu();
        }
    }

    const resetMegaMenu = () => {
        const allMegaMenu = megaMenuWrapper.querySelectorAll(".m-mega-menu-content");
        allMegaMenu.forEach(menu => {
            menu.style.display = "none";
        });
    }

    if (megaNav.length > 0) {
        megaNav.forEach(item => {
            if (item.href.includes("#menu-")) {
                item.addEventListener("click", (e) => {
                    e.preventDefault();
                    showMegaMenu(item);
                });
            }
        });
    }

    if (mobileMenu) {
        mobileMenu.addEventListener("click", () => {
            header.classList.toggle("open-on-mobile");
        });
    }

    if (megaMenuWrapper) {
        document.addEventListener("click", (e) => {
            if (megaMenuWrapper.classList.contains("open")) {
                if (!e.target.closest('.m-mega-menu-wrapper') && !e.target.closest('.m-mega-menu-nav') || e.target.closest('.m-mega-menu-nav a')) {
                    closeMegaMenu();
                }
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 781) {
                header.classList.remove("open-on-mobile");
                closeMegaMenu();
            }
        });

    }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('cc--darkmode');
    }

    /* Docs */

    const docsSidebar = document.querySelector(".m-docs-sidebar");
    const docsMobileMenu = document.querySelector(".m-docs-mobile-menu");

    if (docsMobileMenu) {
        docsMobileMenu.addEventListener("click", () => {
            docsSidebar.classList.toggle("open");
        });

        document.addEventListener("click", (e) => {
            if (docsSidebar.classList.contains("open")) {
                if (!e.target.closest('.m-docs-sidebar') && !e.target.closest('.m-docs-mobile-menu')) {
                    docsSidebar.classList.remove("open");
                }
            }
        });
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 599) {
            if (docsSidebar) {
                docsSidebar.classList.remove("open");
            }
        }
    });

});