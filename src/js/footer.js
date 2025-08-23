export const initFooter = () => {
  const footerSections = document.querySelectorAll('.footer__section');

  function handleAccordion() {
    const isAccordeon = window.innerWidth <= 1280;

    footerSections.forEach((section) => {
      const title = section.querySelector('.footer__title');
      if (!title) return;

      title.onclick = null;

      if (isAccordeon) {
        title.onclick = () => {
          section.classList.toggle('active');
          section.classList.toggle('--opened');
        };
      } else {
        section.classList.remove('active');
        section.classList.remove('--opened');
      }
    });
  }

  handleAccordion();
  window.addEventListener('resize', handleAccordion);
};
