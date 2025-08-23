// src/js/swiper.js
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

export const initSwiper = () => {
  return new Swiper('.hero__swiper', {
    loop: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    effect: 'fade',
    speed: 1000,
  });
};
