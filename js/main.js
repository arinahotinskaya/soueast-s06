'use strict';

// Hero: соответствие цвета кузова и картинки
const CAR_BY_COLOR = {
  white: { src: 'assets/images/hero/car-hero-white.svg', alt: 'Белый SOUEAST S06, вид спереди' },
  grey: { src: 'assets/images/hero/car-hero-gray.svg', alt: 'Серый SOUEAST S06, вид спереди' },
  green: { src: 'assets/images/hero/car-hero-green.svg', alt: 'Тёмно-зелёный SOUEAST S06, вид спереди' },
};

// Hero: переключатель цвета кузова
function initCarColor() {
  const img = document.getElementById('car-hero');
  const inputs = document.querySelectorAll('input[name="color"]');
  if (!img || !inputs.length) return;

  const apply = (value) => {
    const car = CAR_BY_COLOR[value];
    if (!car) return;
    img.src = car.src;
    img.alt = car.alt;
  };

  inputs.forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) apply(input.value);
    });
  });

  const checked = document.querySelector('input[name="color"]:checked');
  if (checked) apply(checked.value);
}

// Header: бургер-меню
function initNav() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('hidden', !open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

// Trims: вкладки комплектации и характеристики
function initTabs(tablist) {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  const select = (tab, focus = false) => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const target = {
        ArrowRight: tabs[index === last ? 0 : index + 1],
        ArrowLeft: tabs[index === 0 ? last : index - 1],
        Home: tabs[0],
        End: tabs[last],
      }[event.key];
      if (!target) return;
      event.preventDefault();
      select(target, true);
    });
  });
}

// Раскрывающиеся блоки двигателя и комплектаций
function initAccordions() {
  const triggers = Array.from(document.querySelectorAll('[data-accordion-trigger]'));

  const setOpen = (trigger, open) => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '');
    if (!panel) return;
    trigger.setAttribute('aria-expanded', String(open));
    panel.toggleAttribute('hidden', !open);
    panel.classList.toggle('hidden', !open);
    const icon = trigger.querySelector('svg');
    if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
  };

  triggers.forEach((trigger) => {
    setOpen(trigger, trigger.getAttribute('aria-expanded') === 'true');

    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      const group = trigger.dataset.accordionGroup;

      if (willOpen && group) {
        triggers
          .filter((other) => other !== trigger && other.dataset.accordionGroup === group)
          .forEach((other) => setOpen(other, false));
      }

      setOpen(trigger, willOpen);
    });
  });
}

// SEO: кнопка «показать всё» на узком экране
function initReadMore() {
  const button = document.querySelector('[data-readmore-toggle]');
  const text = document.getElementById(button?.getAttribute('aria-controls') ?? '');
  if (!button || !text) return;

  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Свернуть' : 'Показать все';
    text.classList.toggle('line-clamp-6', !expanded);
  });
}

const PHONE_DIGITS = 11;

// Маска телефона +7
function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('8')) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith('7')) digits = `7${digits}`;
  digits = digits.slice(0, PHONE_DIGITS);

  const [, a = '', b = '', c = '', d = ''] = digits.match(/^7(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/) ?? [];
  let result = '+7';
  if (a) result += ` (${a}`;
  if (a.length === 3) result += ')';
  if (b) result += ` ${b}`;
  if (c) result += `-${c}`;
  if (d) result += `-${d}`;
  return result;
}

// Lead form: валидация без отправки на сервер
function initForm() {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const name = form.elements.name;
  const phone = form.elements.phone;
  const consent = form.elements.consent;
  const status = document.getElementById('form-status');

  const setError = (field, message) => {
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
    return !message;
  };

  const validators = {
    name: () => setError(name, name.value.trim().length < 2 ? 'Введите ФИО' : ''),
    phone: () =>
      setError(phone, phone.value.replace(/\D/g, '').length < PHONE_DIGITS ? 'Введите номер телефона полностью' : ''),
    consent: () => setError(consent, consent.checked ? '' : 'Необходимо согласие на обработку данных'),
  };

  phone.addEventListener('input', () => {
    phone.value = phone.value ? formatPhone(phone.value) : '';
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';

    const results = Object.values(validators).map((validate) => validate());
    if (results.includes(false)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    form.reset();
    status.textContent = 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.';
  });
}

// Perks: горизонтальный скролл без сдвига страницы
function initPerksScroll() {
  const scroller = document.querySelector('.perks-scroll');
  if (!scroller) return;

  const mobile = window.matchMedia('(max-width: 1023px)');

  const keepPageX = () => {
    if (window.scrollX !== 0) {
      window.scrollTo(0, window.scrollY);
    }
  };

  scroller.querySelectorAll('label.perks-scroll-item').forEach((label) => {
    label.addEventListener('click', () => {
      if (!mobile.matches) return;

      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const target = Math.min(Math.max(0, label.offsetLeft - 12), maxScroll);

      scroller.scrollTo({ left: target, behavior: 'smooth' });
      requestAnimationFrame(keepPageX);
      setTimeout(keepPageX, 300);
    });
  });

  scroller.addEventListener('scroll', keepPageX, { passive: true });
}

// Banks: сетка на desktop, marquee на mobile
function initBanks() {
  const template = document.getElementById('banks-logos');
  const track = document.querySelector('[data-banks-marquee]');
  const grid = document.querySelector('[data-banks-grid]');
  if (!template || !track || !grid) return;

  const items = Array.from(template.content.children);
  items.forEach((item) => grid.appendChild(item.cloneNode(true)));
  items.forEach((item) => track.appendChild(item.cloneNode(true)));

  [...track.children].forEach((item) => {
    track.appendChild(item.cloneNode(true));
  });
}

function initApp() {
  document.querySelectorAll('[role="tablist"]').forEach(initTabs);
  initCarColor();
  initNav();
  initAccordions();
  initReadMore();
  initForm();
  initPerksScroll();
  initBanks();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}