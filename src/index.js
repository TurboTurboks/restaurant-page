import home from "./home.js";
import menu from "./menu.js"

import "./styles.css";

const content = document.getElementById("content");


home();

const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
        if (button.id == "menu") {
            content.innerHTML = "";
            menu();
        }
        if (button.id == "home") {
            content.innerHTML = "";
            home();
        }
    })
});

console.log("TEST")