export const initContactForm = () => {
  const contactForm = document.querySelector('.contact-form__form');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    alert('Thank you!');

    contactForm.reset();
  });
};
