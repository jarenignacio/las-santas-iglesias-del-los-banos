const images = [
    "../images/therese1.jpg",
    "../images/therese2.jpg",
    "../images/therese3.jpg"
];

let current = 0;

function changeSlide(direction){

    current += direction;

    if(current >= images.length){
        current = 0;
    }

    if(current < 0){
        current = images.length - 1;
    }

    document.getElementById("galleryImage").src = images[current];
}