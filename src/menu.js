
import pizzaImg from "./img/Pizza.png";
import salmonImg from "./img/Salmon.png";
import burgerImg from "./img/Burger.png";
import saladImg from "./img/Salad.png";


export default function menu() {
    const content = document.getElementById("content");

    const title = document.createElement('h1');
    title.innerText = "Menu";
    content.appendChild(title);


    const menuGrid = document.createElement('div');
    menuGrid.id = 'menuGrid';



    //pizza
    const pizza = document.createElement('div');

    const pizzaImage = document.createElement('img');
    pizzaImage.src = pizzaImg;
    pizzaImage.classList.add("food");
    pizza.appendChild(pizzaImage);

    const pizzaTitle = document.createElement('h2');
    pizzaTitle.innerText = "Pizza";
    pizza.appendChild(pizzaTitle);

    const pizzaDescription = document.createElement('p');
    pizzaDescription.innerText = "Sunny Margherita. Crispy crust, melty cheese, and fresh basil in every bite.";
    pizza.appendChild(pizzaDescription);

    menuGrid.appendChild(pizza);


    //salmon
    const salmon = document.createElement('div');

    const salmonImage = document.createElement('img');
    salmonImage.src = salmonImg;
    salmonImage.classList.add("food");
    salmon.appendChild(salmonImage);

    const salmonTitle = document.createElement('h2');
    salmonTitle.innerText = "Salmon";
    salmon.appendChild(salmonTitle);

    const salmonDescription = document.createElement('p');
    salmonDescription.innerText = "Sunny Margherita. Crispy crust, melty cheese, and fresh basil in every bite.";
    salmon.appendChild(salmonDescription);

    menuGrid.appendChild(salmon);


    //burger
    const burger = document.createElement('div');

    const burgerImage = document.createElement('img');
    burgerImage.src = burgerImg;
    burgerImage.classList.add("food");
    burger.appendChild(burgerImage);

    const burgerTitle = document.createElement('h2');
    burgerTitle.innerText = "Burger";
    burger.appendChild(burgerTitle);

    const burgerDescription = document.createElement('p');
    burgerDescription.innerText = "Sunny Margherita. Crispy crust, melty cheese, and fresh basil in every bite.";
    burger.appendChild(burgerDescription);

    menuGrid.appendChild(burger);



    //salad
    const salad = document.createElement('div');

    const saladImage = document.createElement('img');
    saladImage.src = saladImg;
    saladImage.classList.add("food");
    salad.appendChild(saladImage);

    const saladTitle = document.createElement('h2');
    saladTitle.innerText = "Salad";
    salad.appendChild(saladTitle);

    const saladDescription = document.createElement('p');
    saladDescription.innerText = "Sunny Margherita. Crispy crust, melty cheese, and fresh basil in every bite.";
    salad.appendChild(saladDescription);

    menuGrid.appendChild(salad);

    content.appendChild(menuGrid);
};



