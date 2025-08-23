import { initSwiper } from './swiper.js';
import { initFAQ } from './faq.js';
import { initGallery } from './gallery.js';
import { initRadios } from './radios.js';
import { initFooter } from './footer.js';
import { initPopup } from './popup.js';
import { initContactForm } from './contactForm.js';
import { initScrollToShop } from './scrollToShop.js';

document.addEventListener('DOMContentLoaded', () => {
  initPopup();
  initScrollToShop();
  initSwiper();
  initFAQ();
  initGallery();
  initRadios();
  initContactForm();
  initFooter();
});
