export const initPopup = () => {
  const popup = document.getElementById('popup');
  const closeBtn = document.getElementById('popupClose');
  const form = document.getElementById('popupForm');

  localStorage.removeItem('popupClosed');

  if (!localStorage.getItem('popupClosed')) {
    setTimeout(() => {
      popup.classList.add('active');
    }, 1000);
  }

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
    localStorage.setItem('popupClosed', 'true');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input').value;

    if (email) {
      console.log('Email sent:', email);
      popup.classList.remove('active');
      localStorage.setItem('popupClosed', 'true');
    }
  });
};
