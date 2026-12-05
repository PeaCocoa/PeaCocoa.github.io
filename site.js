// PeaCocoa 设计稿 · 共享交互：滚动淡入 / 页脚彩蛋 / 豌豆鼠标跟随
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 自动标记淡入元素（已在 reveal 容器内的跳过，避免双重动画）
  document.querySelectorAll('h2.sec, .sec-sub, .paper, .pcard, .reach, .more-way, .bean, .hero-left, .res-tools, .res-card')
    .forEach(el => {
      if (!el.classList.contains('reveal') && !el.closest('.reveal')) el.classList.add('reveal');
    });

  // 滚动淡入
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && !reduced) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    reveals.forEach(el => io.observe(el));
  }

  // 页脚彩蛋：点 ● ● ● 弹跳变色
  const dots = document.querySelector('footer .dots');
  const peaColors = ['#7FB069', '#FF8A3D', '#F2531E', '#8E7CC3', '#3A9BB5'];
  let ci = 0;
  if (dots) dots.addEventListener('click', () => {
    dots.classList.remove('boing'); void dots.offsetWidth; dots.classList.add('boing');
    dots.style.color = peaColors[ci++ % peaColors.length];
  });

  // 豌豆鼠标跟随（悬停链接/彩蛋时变大）；系统开启「减少动效」时跳过
  if (reduced) return;
  const follow = document.createElement('div');
  follow.id = 'pea-follow';
  document.body.appendChild(follow);
  let mx = innerWidth / 2, my = innerHeight / 2, fx = mx, fy = my;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function loop() {
    fx += (mx - fx) * .18; fy += (my - fy) * .18;
    follow.style.transform = 'translate(' + fx + 'px,' + fy + 'px) translate(-50%,-50%)';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, .dots').forEach(el => {
    el.addEventListener('mouseenter', () => follow.classList.add('big'));
    el.addEventListener('mouseleave', () => follow.classList.remove('big'));
  });
})();
