const all = document.getElementById("all");
const cereal = document.getElementById("cereal");
const sugar = document.getElementById("sugar");
const oil = document.getElementById("oil");
const tea = document.getElementById("tea");
const suplement = document.getElementById("suplement");

const menuSidebar = document.getElementById("menuSidebar");
let menuState = 0;

const defaultColor = "white";



function applyFilter(filter){
    cleanFilters();

    switch(filter){
        case 0:
            all.classList.replace("unselect", "select");
        break;

        case 1:
            cereal.classList.replace("unselect", "select");
        break;

        case 2:
            sugar.classList.replace("unselect", "select");
        break;

        case 3:
            oil.classList.replace("unselect", "select");
        break;

        case 4:
            tea.classList.replace("unselect", "select");
        break;

        case 5:
            suplement.classList.replace("unselect", "select");
        break;
    }
}

function cleanFilters(){
    all.classList.replace("select", "unselect");
    cereal.classList.replace("select", "unselect");
    sugar.classList.replace("select", "unselect");
    oil.classList.replace("select", "unselect");
    tea.classList.replace("select", "unselect");
    suplement.classList.replace("select", "unselect");
}

function menuSidebarF(){
    if (menuState == 0){
        menuSidebar.classList.replace("menuSidebar-closed", "menuSidebar-opened"); 
    }
    else{
        menuSidebar.classList.replace("menuSidebar-opened", "menuSidebar-closed");
    }

    menuState = (menuState == 0) ? 1 : 0;
}