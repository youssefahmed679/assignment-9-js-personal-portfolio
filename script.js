/* ========== Data ========== */
const skills = [
  { name: 'React.js',   icon: 'fa-brands fa-react',      level: 95, desc: 'بناء تطبيقات ويب تفاعلية بمكونات قابلة لإعادة الاستخدام.' },
  { name: 'Next.js',    icon: 'fa-solid fa-n',           level: 90, desc: 'تطبيقات SSR وSSG سريعة ومتوافقة مع محركات البحث.' },
  { name: 'TypeScript', icon: 'fa-solid fa-code',        level: 88, desc: 'كتابة كود آمن وسهل الصيانة بأنواع بيانات صارمة.' },
  { name: 'Tailwind CSS', icon: 'fa-solid fa-wind',      level: 93, desc: 'تصميم واجهات سريعة ومتجاوبة بأقل كود ممكن.' },
  { name: 'Node.js',    icon: 'fa-brands fa-node-js',    level: 80, desc: 'بناء واجهات برمجية وخوادم خفيفة وسريعة.' },
  { name: 'Figma',      icon: 'fa-brands fa-figma',      level: 85, desc: 'تحويل التصاميم لصفحات حية بدقة عالية.' }
];

const projects = [
  { title: 'متجر إلكتروني متكامل', cat: 'shop',   label: 'تجارة إلكترونية', icon: 'fa-cart-shopping', desc: 'متجر بنظام دفع وسلة مشتريات ولوحة تحكم.', tags: ['React', 'Next.js', 'Stripe'], c: ['#4c1d95', '#7c3aed'] },
  { title: 'تطبيق إدارة المهام',   cat: 'app',    label: 'تطبيقات',        icon: 'fa-list-check',    desc: 'إدارة المهام بالسحب والإفلات والتعاون الفوري.', tags: ['React', 'Firebase', 'Tailwind'], c: ['#1e3a8a', '#6366f1'] },
  { title: 'موقع شخصي إبداعي',     cat: 'web',    label: 'مواقع ويب',      icon: 'fa-user-astronaut',desc: 'موقع بورتفوليو بحركات سلسة وتصميم عصري.', tags: ['Next.js', 'Framer', 'Figma'], c: ['#581c87', '#c026d3'] },
  { title: 'موقع شركة استشارية',   cat: 'web',    label: 'مواقع ويب',      icon: 'fa-building',      desc: 'موقع تعريفي لشركة بخدمات متعددة ونماذج تواصل.', tags: ['Next.js', 'TypeScript', 'Sanity'], c: ['#164e63', '#0891b2'] },
  { title: 'لوحة تحليلات اجتماعية',cat: 'app',    label: 'تطبيقات',        icon: 'fa-chart-line',    desc: 'لوحة بيانات حية لتحليل أداء الحسابات الاجتماعية.', tags: ['API', 'Chart.js', 'React'], c: ['#312e81', '#818cf8'] },
  { title: 'متجر أزياء فاخر',      cat: 'shop',   label: 'تجارة إلكترونية', icon: 'fa-shirt',         desc: 'تجربة تسوق أنيقة مع فلترة متقدمة وسرعة عالية.', tags: ['Shopify', 'Liquid', 'JS'], c: ['#7f1d1d', '#e11d48'] },
  { title: 'تصميم تطبيق جوال',     cat: 'design', label: 'التصميم',        icon: 'fa-mobile-screen', desc: 'تصميم واجهات تطبيق جوال كامل مع نظام تصميم.', tags: ['Figma', 'Mobile', 'UI'], c: ['#4c1d95', '#a855f7'] },
  { title: 'تطبيق لياقة بدنية',    cat: 'app',    label: 'تطبيقات',        icon: 'fa-dumbbell',      desc: 'متابعة التمارين والتقدم مع رسوم بيانية تفاعلية.', tags: ['React Native', 'Firebase'], c: ['#14532d', '#16a34a'] },
  { title: 'موقع مطعم وتوصيل',     cat: 'web',    label: 'مواقع ويب',      icon: 'fa-utensils',      desc: 'قائمة طعام تفاعلية وطلب أونلاين وتتبع الطلبات.', tags: ['Vue', 'Node.js', 'MongoDB'], c: ['#7c2d12', '#f97316'] }
];

const testimonials = [
  { name: 'أحمد السعيد',  role: 'مدير منتج - شركة تقنية', text: 'شغل احترافي جداً! سلّم المشروع قبل الموعد وبجودة فاقت توقعاتنا. التواصل كان سهل وسلس طول فترة العمل.' },
  { name: 'سيف أسامة',    role: 'صاحب متجر إلكتروني',     text: 'المتجر بعد ما اتطور بقى أسرع بكتير والمبيعات زادت. شكراً لأحمد على الاهتمام بأدق التفاصيل.' },
  { name: 'خالد صلاح',    role: 'مؤسس شركة ناشئة',        text: 'أفضل مطور تعاملت معاه. فاهم احتياجات العميل وبيقدم حلول ذكية ويضيف قيمة حقيقية للمشروع.' },
  { name: 'منى عبد الله', role: 'مديرة تسويق',             text: 'الموقع الجديد غيّر شكل علامتنا بالكامل. تصميم عصري وأداء ممتاز على كل الأجهزة.' },
  { name: 'يوسف إبراهيم', role: 'مدير تقني',               text: 'كود نظيف ومنظم وسهل التطوير بعد كده. تجربة تعاون ممتازة وأنصح بيه بشدة.' }
];

/* ========== Helpers ========== */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ========== Render skills ========== */
$('#skillsGrid').innerHTML = skills.map(s => `
  <div class="skill reveal">
    <div class="skill-top">
      <span class="ico"><i class="${s.icon}"></i></span>
      <h4>${s.name}</h4>
    </div>
    <div class="bar"><span data-level="${s.level}"></span></div>
    <p>${s.desc}</p>
  </div>`).join('');

/* ========== Render projects + filter ========== */
const grid = $('#projectsGrid');
function renderProjects(filter = 'all') {
  const list = filter === 'all' ? projects : projects.filter(p => p.cat === filter);
  grid.innerHTML = list.map(p => `
    <article class="project">
      <div class="p-thumb" style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})">
        <i class="fa-solid ${p.icon}"></i>
        <div class="p-actions">
          <a href="#" aria-label="الكود"><i class="fa-brands fa-github"></i></a>
          <a href="#" aria-label="معاينة"><i class="fa-solid fa-eye"></i></a>
        </div>
      </div>
      <div class="p-body">
        <span class="p-cat">${p.label}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
    </article>`).join('');
}
renderProjects();

$('#filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  $$('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProjects(btn.dataset.filter);
});

/* ========== Render testimonials + carousel ========== */
const track = $('#carTrack');
track.innerHTML = testimonials.map(t => `
  <div class="t-slide">
    <div class="testi">
      <div class="testi-top">
        <div class="t-avatar">${t.name[0]}</div>
        <div><h5>${t.name}</h5><small>${t.role}</small></div>
      </div>
      <div class="stars">★★★★★</div>
      <p>${t.text}</p>
    </div>
  </div>`).join('');

let idx = 0, timer;
const perView = () => innerWidth <= 760 ? 1 : innerWidth <= 1024 ? 2 : 3;
const maxIdx  = () => Math.max(0, testimonials.length - perView());

function buildDots() {
  $('#carDots').innerHTML = Array.from({ length: maxIdx() + 1 },
    (_, i) => `<button aria-label="شريحة ${i + 1}"></button>`).join('');
  $$('#carDots button').forEach((b, i) => b.onclick = () => { go(i); restart(); });
}
function go(i) {
  idx = Math.min(Math.max(i, 0), maxIdx());
  // RTL: positive translate moves the track right → shows next items
  track.style.transform = `translateX(${idx * (100 / perView())}%)`;
  $$('#carDots button').forEach((b, n) => b.classList.toggle('active', n === idx));
}
const next = () => go(idx >= maxIdx() ? 0 : idx + 1);
const prev = () => go(idx <= 0 ? maxIdx() : idx - 1);
const restart = () => { clearInterval(timer); timer = setInterval(next, 5000); };

$('#carNext').onclick = () => { next(); restart(); };
$('#carPrev').onclick = () => { prev(); restart(); };
addEventListener('resize', () => { buildDots(); go(Math.min(idx, maxIdx())); });
buildDots(); go(0); restart();

/* ========== Scroll reveal, counters, skill bars ========== */
function countUp(el) {
  const target = +el.dataset.count, dur = 1600, t0 = performance.now();
  (function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    $$('[data-level]', el).forEach(b => b.style.width = b.dataset.level + '%');
    $$('[data-count]', el).forEach(countUp);
    if (el.matches('[data-count]')) countUp(el);
    io.unobserve(el);
  });
}, { threshold: .15 });
$$('.reveal, .mini-stat b').forEach(el => io.observe(el));

/* ========== Navbar: scroll state, active link, mobile menu ========== */
const navbar = $('#navbar'), toTop = $('#toTop');
const links = $$('.nav-links a');
const sections = links.map(a => $(a.getAttribute('href')));

function onScroll() {
  navbar.classList.toggle('scrolled', scrollY > 30);
  toTop.classList.toggle('show', scrollY > 600);
  const y = scrollY + 140;
  let cur = 0;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) cur = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

$('#menuBtn').onclick = () => $('#navLinks').classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* ========== Theme toggle ========== */
const root = document.documentElement, themeBtn = $('#themeToggle');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.innerHTML = `<i class="fa-solid ${t === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>`;
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
themeBtn.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

/* ========== Contact form ========== */
const form = $('#contactForm'), msg = $('#formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  $$('[required]', form).forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('err', bad);
    if (bad) ok = false;
  });
  msg.className = 'form-msg ' + (ok ? 'ok' : 'bad');
  if (!ok) { msg.textContent = 'من فضلك املأ الحقول المطلوبة بشكل صحيح.'; return; }
  // TODO: اربط النموذج بخدمة حقيقية (Formspree / EmailJS / API خاص بك)
  msg.textContent = 'تم إرسال رسالتك بنجاح! هرد عليك قريباً ✅';
  form.reset();
  setTimeout(() => msg.textContent = '', 5000);
});
$$('[required]', form).forEach(f => f.addEventListener('input', () => f.classList.remove('err')));

/* ========== Footer year ========== */
$('#year').textContent = new Date().getFullYear();
