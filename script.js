const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;
let index = 0;

// Clone first slide and append it to the end for seamless transition
const firstClone = document.querySelector('.slide').cloneNode(true);
slides.appendChild(firstClone);

function updateSlide() {
    slides.style.transition = 'transform 0.5s ease-in-out';
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    index++;
    updateSlide();

    if (index === totalSlides) {
        setTimeout(() => {
            slides.style.transition = 'none'; // Remove transition for instant reset
            slides.style.transform = 'translateX(0%)'; // Jump back to first slide
            index = 0;
        }, 500);
    }
}

function prevSlide() {
    if (index === 0) {
        slides.style.transition = 'none';
        index = totalSlides - 1;
        slides.style.transform = `translateX(-${index * 100}%)`;
        setTimeout(() => {
            slides.style.transition = 'transform 0.5s ease-in-out';
            prevSlide();
        }, 50);
    } else {
        index--;
        updateSlide();
    }
}

document.querySelector('.next').addEventListener('click', () => {
    clearInterval(autoSlide);
    nextSlide();
    autoSlide = setInterval(nextSlide, 3000);
});

document.querySelector('.prev').addEventListener('click', () => {
    clearInterval(autoSlide);
    prevSlide();
    autoSlide = setInterval(nextSlide, 3000);
});

let autoSlide = setInterval(nextSlide, 10000);

// brand card auto scroll 

document.addEventListener("DOMContentLoaded", function () {
    const sliderTrack = document.querySelector(".slider-track");
    
    // Duplicate logos to avoid gaps
    const logos = Array.from(sliderTrack.children);
    logos.forEach((logo) => {
        const clone = logo.cloneNode(true);
        sliderTrack.appendChild(clone);
    });
});



document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".testimonial-slider");
    const wrapper = document.querySelector(".testimonial-wrapper");

    // Duplicate testimonials for infinite scrolling effect
    slider.innerHTML += slider.innerHTML;

    let scrollAmount = 0;
    let scrollSpeed = 1; // Adjust speed if needed

    function moveSlider() {
        scrollAmount += scrollSpeed;
        if (scrollAmount >= slider.scrollWidth / 2) {
            scrollAmount = 0; // Reset to prevent blank space
        }
        slider.style.transform = `translateX(-${scrollAmount}px)`;
        requestAnimationFrame(moveSlider);
    }

    moveSlider();
});


document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".header-menu");

    menuToggle.addEventListener("click", function () {
        menu.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
});

document.addEventListener("DOMContentLoaded", function () {
   const scrollToTopBtn = document.getElementById('scrolltop');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 200) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});



