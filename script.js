// Hero Image Slider

const hero = document.getElementById("hero");

const heroImages = [
    "https://www.thehotelguru.com/_images/be/0d/be0dcb6cf2a64669ecdb2c162900de21/hatton-s1180x560.jpg",
    "https://static2.tripoto.com/media/filter/nl/img/1467301/TripDocument/1572949322_hatton.jpg",
    "https://srilankanguide.lk/wp-content/uploads/2024/06/Hatton.jpg",
    "https://www.lovesrilanka.org/wp-content/uploads/2020/05/LSL_B2_Hatton_800x1000.jpg"
];

let currentImage = 0;

function changeHeroImage() {

    currentImage++;

    if (currentImage >= heroImages.length) {
        currentImage = 0;
    }

    hero.style.backgroundImage = `url("${heroImages[currentImage]}")`;
}


// Change image every 3 seconds
setInterval(changeHeroImage, 4000);