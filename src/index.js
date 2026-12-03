import home from "./home.js";
import menu from "./menu.js"
import contact from "./contact.js"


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
        if (button.id == "contact") {
            content.innerHTML = "";
            contact();
        }
    })
});

console.log("TEST")