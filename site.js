// Darkens the header once the page is scrolled and opens the menu on phones.
const header = document.querySelector('.site-header');
const button = document.querySelector('.menu-button');

const onScroll = () => document.body.classList.toggle('scrolled', window.scrollY > 10);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

button.addEventListener('click', () => {
  button.setAttribute('aria-expanded', header.classList.toggle('open'));
});
