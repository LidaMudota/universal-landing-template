/*
  Реализованный интерактив:
  - мобильное бургер-меню;
  - плавный скролл по якорям;
  - FAQ-аккордеон;
  - локальная frontend-валидация формы с сообщениями об ошибке/успехе;
  - обновление текущего года в футере и плавное появление блоков при скролле.
*/

(function () {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav a');

  function closeMenu() {
    if (!burger || !nav) return;
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isOpen = burger.classList.toggle('is-open');
      nav.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      const clickedInside = nav.contains(event.target) || burger.contains(event.target);
      if (!clickedInside) closeMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const accordionItems = document.querySelectorAll('.faq__item');
  accordionItems.forEach((item) => {
    const button = item.querySelector('.faq__question');
    if (!button) return;

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      accordionItems.forEach((faqItem) => {
        faqItem.classList.remove('is-open');
        const faqButton = faqItem.querySelector('.faq__question');
        if (faqButton) faqButton.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const form = document.getElementById('request-form');
  if (form) {
    const status = form.querySelector('.form__status');

    function setError(fieldName, message) {
      const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
      form.querySelectorAll('.form__error').forEach((el) => {
        el.textContent = '';
      });
      if (status) {
        status.textContent = '';
        status.classList.remove('is-success', 'is-error');
      }
    }

    function isPhoneValid(value) {
      const normalized = value.replace(/[^\d+]/g, '');
      const digits = normalized.replace(/\D/g, '');
      return digits.length >= 10;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const comment = form.comment.value.trim();
      const agreement = form.agreement.checked;

      let hasError = false;

      if (name.length < 2) {
        setError('name', 'Укажите имя длиной не менее 2 символов.');
        hasError = true;
      }

      if (!isPhoneValid(phone)) {
        setError('phone', 'Укажите корректный телефон (не менее 10 цифр).');
        hasError = true;
      }

      if (comment.length > 0 && comment.length < 10) {
        setError('comment', 'Если добавляете комментарий, сделайте его чуть подробнее (от 10 символов).');
        hasError = true;
      }

      if (!agreement) {
        setError('agreement', 'Подтвердите согласие на обработку данных.');
        hasError = true;
      }

      if (status) {
        if (hasError) {
          status.textContent = 'Проверьте поля формы и исправьте ошибки.';
          status.classList.add('is-error');
        } else {
          status.textContent = 'Форма успешно заполнена. Можно отправлять данные на backend.';
          status.classList.add('is-success');
          form.reset();
        }
      }
    });
  }

  const year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const revealBlocks = document.querySelectorAll('.section, .hero, .footer');
  revealBlocks.forEach((block) => block.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealBlocks.forEach((block) => observer.observe(block));
})();
