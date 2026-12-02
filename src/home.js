

import restaurantImage from "./img/restaurant_exterior.png";

export default function home() {
    const content = document.getElementById("content");

    const title = document.createElement('h1');
    const image = document.createElement('img');
    const description = document.createElement('p');

    title.innerText = "The Cozy Fork";
    image.src = restaurantImage;
    description.innerText = "Tucked away under the stars, The Cozy Fork is where warm lantern light meets even warmer food. Come hungry, stay for the stories, and leave with a full heart.";
    description.id = "homeparagraph";

    content.append(title);
    content.appendChild(image);
    content.appendChild(description);
};