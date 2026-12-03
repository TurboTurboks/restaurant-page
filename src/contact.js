import restaurantImage from "./img/restaurant_interior.png";


export default function contact() {
    const content = document.getElementById("content");

    const title = document.createElement('h1');
    title.innerText = "Contact";
    content.appendChild(title);

    const image = document.createElement('img');
    image.src = restaurantImage;
    content.appendChild(image);

    const addres = document.createElement('p');
    addres.innerText = "Fluffy Street 221, Cozy Town";
    content.appendChild(addres);

    const broj = document.createElement('p');
    broj.innerText = "Call: +1-555-0180";
    content.appendChild(broj);

    const radnoVrijeme = document.createElement('p');
    radnoVrijeme.innerText = "MON-SAT: 08:00 to 22:00 \n SAN: 08:00 to 21:00";
    content.appendChild(radnoVrijeme);

};

/*
slika
Fluffy Street, Cozy Town
+1-555-0180
 

radno vrijeme 



*/
