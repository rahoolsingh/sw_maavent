// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Animation (Slide Down on Load)
gsap.from("header", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

// Hero Section Animation (Fade + Slide Up)
gsap.from(".slide-content", {
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: "power2.out"
});

// Sections Animation on Scroll
gsap.utils.toArray(".section").forEach((section, index) => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 85%", // Triggers animation when section enters viewport
            end: "bottom 60%",
            toggleActions: "play none none reverse",
            scrub: 1, // Smooth animation while scrolling
        },
        opacity: 0,
        y: 100,
        duration: 1.2,
        stagger: 0.3,
        ease: "power4.out"
    });
});

// Categories Section - Staggered Fade-in
gsap.from(".category-card", {
    scrollTrigger: {
        trigger: ".categories",
        start: "top 80%",
        end: "bottom 60%",
        toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2
});

// Brands Slider Animation (Infinite Loop)
gsap.to(".slider-track", {
    x: "-100%",
    duration: 10,
    repeat: -1,
    ease: "linear"
});

// Call-to-Action Section (Button Hover Effect)
gsap.to(".btn", {
    scale: 1.1,
    duration: 0.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

// Footer Animation
gsap.from("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%",
        toggleActions: "play none none none",
    },
    opacity: 0,
    y: 50,
    duration: 1.2,
    ease: "power2.out"
});
