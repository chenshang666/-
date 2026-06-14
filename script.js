// ===== 导航栏滚动效果 =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ===== 移动端菜单切换 =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// 点击导航链接后关闭移动菜单
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== 回到顶部 =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 滚动显示动画 =====
const revealElements = document.querySelectorAll(
  '.culture-card, .timeline-item, .product-card'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== 互动地图 - 标记点点击 =====
const markers = document.querySelectorAll('.map-marker');
const mapPopup = document.getElementById('mapPopup');
const popupTitle = document.getElementById('popupTitle');
const popupDesc = document.getElementById('popupDesc');
const popupImg = document.getElementById('popupImg');
const popupClose = document.getElementById('popupClose');

markers.forEach(marker => {
  marker.addEventListener('click', () => {
    popupTitle.textContent = marker.dataset.name;
    popupDesc.textContent = marker.dataset.desc;
    popupImg.src = marker.dataset.img;
    popupImg.alt = marker.dataset.name;
    mapPopup.classList.add('active');
  });
});

popupClose.addEventListener('click', () => {
  mapPopup.classList.remove('active');
});

// 点击地图空白处关闭弹窗
document.getElementById('mapSvg').addEventListener('click', (e) => {
  if (!e.target.closest('.map-marker')) {
    mapPopup.classList.remove('active');
  }
});

// ===== 导航栏活跃状态 =====
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(item => {
    item.style.color = '';
    if (item.getAttribute('href') === `#${current}`) {
      item.style.color = 'var(--color-gold)';
    }
  });
});
