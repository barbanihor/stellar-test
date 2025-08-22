import { initSwiper } from './swiper.js';
import { initFAQ } from './faq.js';
import { initGallery } from './gallery.js';
import { initRadios } from './radios.js';
import { initFooter } from './footer.js';

document.addEventListener('DOMContentLoaded', () => {
  initSwiper();
  initFAQ();
  initGallery();
  initRadios();
  initFooter();
});
