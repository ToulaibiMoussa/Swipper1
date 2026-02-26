const swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true,
    autoplay: {
        delay: 1000,
        disableOnInteraction: false,
      },
    coverflowEffect: {
      rotate: -20,
      stretch: -30,
      depth: 250,
      modifier: 1,
      slideShadows: false,
    },
    breakpoint: {
        0: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        640: {
            slidesPerView: 3,
            
        },
        1020: {
            slidesPerView: 5,
        },
    }
});