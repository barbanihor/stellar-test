export const initGallery = () => {
  const productButtons = document.querySelectorAll('.product-detail__image-btn');
  const mainImage = document.querySelector('.product-gallery__main-image');
  const thumbnailsContainer = document.querySelector('.product-gallery__thumbnails');

  const clearActive = (elements, activeClass) =>
    elements.forEach((el) => el.classList.remove(activeClass));

  const loadThumbnails = (folder) => {
    thumbnailsContainer.innerHTML = '';

    for (let i = 1; i <= 5; i++) {
      const thumbDiv = document.createElement('div');
      thumbDiv.classList.add('product-gallery__thumbnail');

      const img = document.createElement('img');
      img.src = `./public/img/product-grid/${folder}/${folder.split('-')[0]}-${i}.webp`;
      img.alt = `thumbnail ${i}`;
      img.classList.add('product-gallery__thumbnail-img');

      thumbDiv.appendChild(img);
      thumbnailsContainer.appendChild(thumbDiv);
    }

    const thumbnails = thumbnailsContainer.querySelectorAll(
      '.product-gallery__thumbnail-img'
    );
    thumbnails.forEach((thumb, index) => {
      thumb.addEventListener('click', () => {
        clearActive(thumbnails, 'product-gallery__thumbnail-img--active');
        thumb.classList.add('product-gallery__thumbnail-img--active');
        mainImage.src = thumb.src;
      });
      if (index === 0) thumb.classList.add('product-gallery__thumbnail-img--active');
    });
  };

  productButtons.forEach((button) => {
    button.addEventListener('click', () => {
      clearActive(productButtons, 'product-detail__image-btn--active');
      button.classList.add('product-detail__image-btn--active');

      const folder = button.id;
      mainImage.src = `./public/img/product-grid/${folder}/${
        folder.split('-')[0]
      }-1.webp`;
      loadThumbnails(folder);
    });
  });

  const defaultActive = document.querySelector('.product-detail__image-btn--active');
  if (defaultActive) loadThumbnails(defaultActive.id);
};
