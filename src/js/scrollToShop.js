export const initScrollToShop = () => {
  const shopBtn = document.getElementById('shop-btn');
  const shopSection = document.getElementById('product-shop');
  const shopHeroBtn = document.getElementById('shop-hero-btn');

  const scrollToShop = () => {
    shopSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  shopBtn.addEventListener('click', scrollToShop);
  shopHeroBtn.addEventListener('click', scrollToShop);
};
