const navItems = document.querySelectorAll('.nav-item');
const megaMenus = document.querySelectorAll('.mega-menu');

navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const targetMenu = document.getElementById(item.dataset.menu);

        megaMenus.forEach(m => m.classList.remove('active'));
        targetMenu.classList.add('active');
    });
});

/* Hide megamenu when mouse leaves entire area */
megaMenus.forEach(menu => {
    menu.addEventListener('mouseleave', () => {
        menu.classList.remove('active');
    });
});

/* Dynamic image change on sub-option hover */
const subLists = document.querySelectorAll('.sub-options li');

subLists.forEach(sub => {
    sub.addEventListener('mouseenter', () => {
        const imgSrc = sub.dataset.img;

        const parentMenu = sub.closest('.mega-menu');
        const img = parentMenu.querySelector('img');
        img.style.opacity = 0;

        setTimeout(() => {
            img.src = imgSrc;
            img.style.opacity = 0.8;
        }, 200);
    });
});

/* Overview Tab Switch */
const tabs = document.querySelectorAll('.tab');
const contentBoxes = document.querySelectorAll('.content-box');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        
        // remove active from all
        tabs.forEach(t => t.classList.remove('active'));
        contentBoxes.forEach(c => c.classList.remove('active'));

        // activate clicked
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
    });
});

const careerTabs = document.querySelectorAll('.career-tab');
const careerPanels = document.querySelectorAll('.careers-panel');
const careerImg = document.getElementById('careers-img');

const imgMap = {
    intern: "./assets/img/career-intern.jpg",
    fresh: "./assets/img/career-fresh.png",
    exp: "./assets/img/career-exp.png"
};

careerTabs.forEach(tab => {
    tab.addEventListener('click', () => {

        careerTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.dataset.tab;

        careerPanels.forEach(panel => panel.classList.remove('active'));
        document.getElementById(target).classList.add('active');

        careerImg.style.opacity = 0;
        setTimeout(() => {
            careerImg.src = imgMap[target];
            careerImg.style.opacity = 1;
        }, 200);
    });
});
