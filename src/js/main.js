import { initSwiper } from './swiper.js';
import { initFAQ } from './faq.js';
import { initGallery } from './gallery.js';
import { initRadios } from './radios.js';
import { initFooter } from './footer.js';
import { initPopup } from './popup.js';

document.addEventListener('DOMContentLoaded', () => {
  initPopup();
  initSwiper();
  initFAQ();
  initGallery();
  initRadios();
  initFooter();
});
