export const initRadios = () => {
  const radios = document.querySelectorAll('.product-detail__radio');

  radios.forEach((radio) => {
    radio.addEventListener('change', () => {
      radios.forEach((r) =>
        r.parentElement.classList.remove('product-detail__size--active')
      );
      if (radio.checked)
        radio.parentElement.classList.add('product-detail__size--active');
    });
  });
};
