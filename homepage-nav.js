const homepageNav = document.getElementById('site-nav');

document.addEventListener('click', (event) => {
  const openGroup = homepageNav.querySelector('.home-nav-group[open]');
  if (openGroup && !openGroup.contains(event.target) && !event.target.closest('.home-nav-group')) {
    openGroup.open = false;
  }
});

homepageNav.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const openGroup = homepageNav.querySelector('.home-nav-group[open]');
  if (!openGroup) return;
  event.stopPropagation();
  openGroup.open = false;
  openGroup.querySelector('summary').focus();
});
