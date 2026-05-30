const images = [
    "../images/antonio1.jpg",
    "../images/antonio2.jpg",
    "../images/antonio3.jpg"
];

let current = 0;

function changeSlide(direction) {

    current += direction;

    if (current >= images.length) {
        current = 0;
    }

    if (current < 0) {
        current = images.length - 1;
    }

    document.getElementById("galleryImage").src = images[current];
}