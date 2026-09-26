const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;
let index = 0;
let autoSlide = null;

function initHeroSlider() {
    if (!slides) return;

    const firstSlide = slides.querySelector('.slide');
    if (!firstSlide) return;

    // Clone first slide and append it to the end for seamless transition
    slides.appendChild(firstSlide.cloneNode(true));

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
                slides.style.transform = `translateX(0%)`; // Jump back to first slide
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

    function restartAutoSlide() {
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 10000);
    }

    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            clearInterval(autoSlide);
            nextSlide();
            restartAutoSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            clearInterval(autoSlide);
            prevSlide();
            restartAutoSlide();
        });
    }

    autoSlide = setInterval(nextSlide, 10000);
}

function initBrandCardScroll() {
    const sliderTrack = document.querySelector(".slider-track");
    if (!sliderTrack) return;

    // Duplicate logos to avoid gaps
    const logos = Array.from(sliderTrack.children);
    logos.forEach((logo) => {
        const clone = logo.cloneNode(true);
        sliderTrack.appendChild(clone);
    });
}

function initTestimonialSlider() {
    const slider = document.querySelector(".testimonial-slider");
    if (!slider) return;

    // Duplicate testimonials for infinite scrolling effect
    slider.innerHTML += slider.innerHTML;

    let scrollAmount = 0;
    const scrollSpeed = 1; // Adjust speed if needed

    function moveSlider() {
        scrollAmount += scrollSpeed;
        if (scrollAmount >= slider.scrollWidth / 2) {
            scrollAmount = 0; // Reset to prevent blank space
        }
        slider.style.transform = `translateX(-${scrollAmount}px)`;
        requestAnimationFrame(moveSlider);
    }

    moveSlider();
}

function initMenuToggle() {
    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".header-menu");
    if (!menuToggle || !menu) return;

    menuToggle.addEventListener("click", function () {
        menu.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}

function initScrollTop() {
    const scrollToTopBtn = document.getElementById('scrolltop');
    if (!scrollToTopBtn) return;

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
}

function initCopyrightYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll('.js-current-year').forEach((el) => {
        el.textContent = year;
    });
}

function initAll() {
    initCopyrightYear();
    initHeroSlider();
    initBrandCardScroll();
    initTestimonialSlider();
    initMenuToggle();
    initScrollTop();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}
