document.addEventListener('DOMContentLoaded', () => {
  // --- Навигация по разделам (SPA-поведение) ---
  const sections = {
    home: document.getElementById('home'),
    models: document.getElementById('models'),
    services: document.getElementById('services'),
    contact: document.getElementById('contact')
  };
  const navLinks = document.querySelectorAll('.nav__link');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  // Функция переключения видимых секций
  function showSection(sectionId) {
    // Скрываем все секции, показываем целевую
    Object.keys(sections).forEach(key => {
      if (sections[key]) {
        sections[key].hidden = (key !== sectionId);
      }
    });
    // Обновление активного класса в меню
    navLinks.forEach(link => {
      const target = link.getAttribute('data-target');
      if (target === sectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    // Закрыть мобильное меню, если открыто
    if (nav.classList.contains('active')) {
      nav.classList.remove('active');
      burger.classList.remove('active');
    }
    // Прокрутка к началу секции, если не главная
    if (sectionId !== 'home') {
      sections[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Обработчики кликов по меню
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-target');
      if (target && sections[target]) {
        showSection(target);
      }
    });
  });

  // Бургер-меню
  burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('active');
  });

  // Закрытие меню при клике вне (на мобильных)
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('active')) {
      nav.classList.remove('active');
      burger.classList.remove('active');
    }
  });

  // Инициализация: показываем главный экран при загрузке
  showSection('home');

  // --- Обработка кнопок "Запросить предложение" в карточках ---
  const cardButtons = document.querySelectorAll('.card__btn');
  const formModelSelect = document.getElementById('form-model');

  cardButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const model = btn.getAttribute('data-model');
      showSection('contact');
      // Установить выбранную модель в форме
      if (formModelSelect && model) {
        formModelSelect.value = model;
      }
    });
  });

  // --- Отправка формы обратного звонка ---
  const callbackForm = document.getElementById('callback-form');
  const formMessage = document.getElementById('form-message');

  if (callbackForm) {
    callbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Простейшая валидация телефона (должен содержать цифры)
      const phoneInput = callbackForm.querySelector('input[name="phone"]');
      const phoneValue = phoneInput.value.replace(/[\s\-\(\)]/g, '');
      if (phoneValue.length < 10 || !/^\+?\d+$/.test(phoneValue)) {
        formMessage.hidden = false;
        formMessage.textContent = 'Пожалуйста, введите корректный номер телефона.';
        formMessage.className = 'form__message form__message--error';
        return;
      }

      // Имитация отправки
      formMessage.hidden = false;
      formMessage.textContent = 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.';
      formMessage.className = 'form__message form__message--success';

      // Очистка формы (опционально)
      callbackForm.reset();
      if (formModelSelect) formModelSelect.value = '';

      // Скрыть сообщение через 5 секунд
      setTimeout(() => {
        formMessage.hidden = true;
      }, 5000);
    });
  }

  // Автоматическое скрытие сообщения при изменении полей
  if (callbackForm) {
    callbackForm.addEventListener('input', () => {
      if (!formMessage.hidden) {
        formMessage.hidden = true;
      }
    });
  }
});