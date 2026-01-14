// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(n) {
    slides.forEach(slide => {
        slide.style.display = 'none';
    });
    
    if (n >= totalSlides) {
        currentSlide = 0;
    }
    if (n < 0) {
        currentSlide = totalSlides - 1;
    }
    
    slides[currentSlide].style.display = 'block';
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

// Auto-switch carousel every 5 seconds
function autoSlide() {
    nextSlide();
}

// Initialize carousel
showSlide(currentSlide);
setInterval(autoSlide, 5000);
