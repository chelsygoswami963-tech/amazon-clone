let slideIndex = 0;

function moveSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    slideIndex = (slideIndex + direction + totalSlides) % totalSlides; // Wrap around the slides
    updateCarousel();
}

function updateCarousel() {
    const carousel = document.querySelector('.carousel');
    const slideWidth = document.querySelector('.carousel-slide').clientWidth;
    carousel.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
}

// Optional: Auto-play every 3 seconds
setInterval(() => moveSlide(1), 3000);
