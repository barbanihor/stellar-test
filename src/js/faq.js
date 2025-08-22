export const initFAQ = () => {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach((item) => {
    const summary = item.querySelector('summary');
    const toggleBtn = item.querySelector('.faq__toggle');

    item.addEventListener('toggle', () => {
      toggleBtn.classList.toggle('faq__toggle--open', item.open);
    });

    summary.addEventListener('click', () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.removeAttribute('open');
          const otherBtn = otherItem.querySelector('.faq__toggle');
          if (otherBtn) otherBtn.classList.remove('faq__toggle--open');
        }
      });
    });
  });
};
