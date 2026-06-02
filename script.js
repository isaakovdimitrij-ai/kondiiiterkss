/**
 * ChuhanDemittre — Main JavaScript
 * Основной файл JavaScript для сайта кондитерской ChuhanDemittre
 * Отвечает за всю интерактивность и динамические элементы сайта
 */

(function() {
  'use strict';

  // ============================================
  // ОБЪЕКТ С ССЫЛКАМИ НА DOM-ЭЛЕМЕНТЫ
  // ============================================
  // Собираем все необходимые элементы страницы в один объект
  // для удобного доступа и оптимизации производительности
  const elements = {
    body: document.body,
    burger: document.getElementById('burger'),
    nav: document.getElementById('nav'),
    themeToggle: document.getElementById('themeToggle'),
    heroBg: document.getElementById('heroBg'),
    sliderTrack: document.getElementById('sliderTrack'),
    sliderPrev: document.getElementById('sliderPrev'),
    sliderNext: document.getElementById('sliderNext'),
    sliderDots: document.getElementById('sliderDots'),
    contactForm: document.getElementById('contactForm'),
    confettiContainer: document.getElementById('confettiContainer'),
    scrollRevealElements: document.querySelectorAll('.scroll-reveal'),
    navLinks: document.querySelectorAll('.nav-link'),
  };

  // ============================================
  // ОПРЕДЕЛЕНИЕ ТИПА УСТРОЙСТВА И НАСТРОЕК ДОСТУПНОСТИ
  // ============================================
  // Проверяем, является ли устройство сенсорным (для оптимизации эффектов)
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  // Проверяем, предпочитает ли пользователь уменьшенную анимацию (для доступности)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================================
  // ФУНКЦИЯ: БУРГЕР-МЕНЮ (МОБИЛЬНОЕ МЕНЮ)
  // ============================================
  // Отвечает за открытие/закрытие навигационного меню на мобильных устройствах
  // Создает оверлей (затемнение фона) при открытом меню
  function initBurgerMenu() {
    if (!elements.burger || !elements.nav) return;

    // Создаем элемент оверлея (затемненный фон при открытом меню)
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    elements.body.appendChild(overlay);

    // Функция открытия меню
    function openMenu() {
      elements.burger.classList.add('active'); // Анимация иконки бургера (превращается в крестик)
      elements.nav.classList.add('active'); // Показываем меню (сдвигается справа)
      overlay.classList.add('active'); // Показываем оверлей
      document.documentElement.style.overflow = 'hidden'; // Блокируем прокрутку страницы
    }

    // Функция закрытия меню
    function closeMenu() {
      elements.burger.classList.remove('active'); // Возвращаем иконку бургера
      elements.nav.classList.remove('active'); // Скрываем меню
      overlay.classList.remove('active'); // Скрываем оверлей
      document.documentElement.style.overflow = ''; // Разблокируем прокрутку
    }

    // Обработчик клика по кнопке бургера
    elements.burger.addEventListener('click', () => {
      if (elements.nav.classList.contains('active')) {
        closeMenu(); // Если меню открыто - закрываем
      } else {
        openMenu(); // Если закрыто - открываем
      }
    });

    // Закрытие меню при клике на оверлей (фон)
    overlay.addEventListener('click', closeMenu);

    // Закрытие меню при клике на любую ссылку навигации
    elements.navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Автоматическое закрытие меню при изменении размера окна (если перешли на десктоп)
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }

  // ============================================
  // ФУНКЦИЯ: ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (СВЕТЛАЯ/ТЕМНАЯ)
  // ============================================
  // Позволяет пользователю переключаться между светлой и темной темой
  // Сохраняет выбор пользователя в localStorage (чтобы тема сохранялась при обновлении)
  function initThemeToggle() {
    if (!elements.themeToggle) return;

    const STORAGE_KEY = 'chuhandemittre-theme';

    // Функция установки темы
    function setTheme(isDark) {
      if (isDark) {
        elements.body.classList.add('dark-theme'); // Добавляем класс для темной темы
      } else {
        elements.body.classList.remove('dark-theme'); // Убираем класс для светлой темы
      }
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light'); // Сохраняем выбор
    }

    // Функция переключения темы (на противоположную)
    function toggleTheme() {
      const isDark = elements.body.classList.contains('dark-theme');
      setTheme(!isDark);
    }

    // Проверяем сохраненную тему при загрузке страницы
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'dark') {
      setTheme(true);
    } else if (savedTheme === 'light') {
      setTheme(false);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // Если нет сохраненной темы, используем системные настройки
      setTheme(true);
    }

    // Обработчик клика по кнопке переключения темы
    elements.themeToggle.addEventListener('click', toggleTheme);
  }

  // ============================================
  // ФУНКЦИЯ: ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ
  // ============================================
  // Обеспечивает плавную прокрутку при клике на ссылки с якорями (#about, #services и т.д.)
  // Учитывает высоту фиксированного хедера для точной прокрутки
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault(); // Отменяем стандартный переход
          // Определяем отступ для хедера (разный для мобильных и десктопов)
          const headerOffset = window.innerWidth <= 768 ? 75 : 100;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth' // Плавная или мгновенная прокрутка
          });
        }
      });
    });
  }

  // ============================================
  // ФУНКЦИЯ: АНИМАЦИЯ ПРИ ПРОКРУТКЕ (SCROLL REVEAL)
  // ============================================
  // Показывает элементы с классом .scroll-reveal при прокрутке
  // Использует Intersection Observer API для отслеживания видимости элементов
  function initScrollReveal() {
    if (prefersReducedMotion) {
      // Если пользователь предпочитает уменьшенную анимацию - сразу показываем все элементы
      elements.scrollRevealElements.forEach(el => el.classList.add('revealed'));
      return;
    }

    // Создаем наблюдатель (Observer) для отслеживания элементов
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Когда элемент появляется в области видимости
          entry.target.classList.add('revealed'); // Добавляем класс для анимации
          observer.unobserve(entry.target); // Перестаем наблюдать за элементом (анимация одноразовая)
        }
      });
    }, {
      root: null, // Наблюдаем относительно viewport
      rootMargin: '0px 0px -60px 0px', // Отступ снизу (элемент должен подняться на 60px выше)
      threshold: 0.1 // Срабатывает когда 10% элемента видно
    });

    // Начинаем наблюдать за всеми элементами с классом .scroll-reveal
    elements.scrollRevealElements.forEach(el => observer.observe(el));
  }

  // ============================================
  // ФУНКЦИЯ: ПАРАЛЛАКС ЭФФЕКТ
  // ============================================
  // Создает эффект параллакса для фона hero-секции
  // Фон движется медленнее, чем контент при прокрутке
  function initParallax() {
    if (!elements.heroBg || prefersReducedMotion || isTouchDevice) return;

    let ticking = false; // Флаг для оптимизации (throttling)

    function updateParallax() {
      const scrolled = window.pageYOffset; // Текущая прокрутка
      const rate = scrolled * 0.4; // Скорость движения (40% от скорости прокрутки)
      elements.heroBg.style.transform = `translateY(${rate}px)`; // Сдвигаем фон
      ticking = false;
    }

    // Обработчик прокрутки с оптимизацией через requestAnimationFrame
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true }); // passive: true для лучшей производительности
  }

  // ============================================
  // ФУНКЦИЯ: СЛАЙДЕР ПОРТФОЛИО
  // ============================================
  // Реализует карусель для показа работ портфолио
  // Поддерживает: переключение стрелками, точками, свайпом на мобильных, автопрокрутку
  function initSlider() {
    if (!elements.sliderTrack) return;

    const slides = elements.sliderTrack.querySelectorAll('.slide');
    const totalSlides = slides.length;
    if (totalSlides === 0) return;

    let currentSlide = 0; // Текущий активный слайд (индекс)
    let autoplayInterval = null; // ID интервала автопрокрутки
    const autoplayDelay = 5000; // Задержка между слайдами (5 секунд)

    // Создаем точки (dots) для навигации по слайдам
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Слайд ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      elements.sliderDots.appendChild(dot);
    });

    const dots = elements.sliderDots.querySelectorAll('.slider-dot');

    // Функция обновления позиции слайдера
    function updateSlider() {
      // Сдвигаем трек на (currentSlide * 100)% влево
      elements.sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      // Обновляем активную точку
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    // Переход к конкретному слайду
    function goToSlide(index) {
      currentSlide = index;
      // Циклическая навигация (если вышли за границы - переходим на противоположный конец)
      if (currentSlide < 0) currentSlide = totalSlides - 1;
      if (currentSlide >= totalSlides) currentSlide = 0;
      updateSlider();
      resetAutoplay(); // Сбрасываем таймер автопрокрутки
    }

    // Переход к следующему слайду
    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    // Переход к предыдущему слайду
    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    // Запуск автопрокрутки
    function startAutoplay() {
      if (autoplayInterval) clearInterval(autoplayInterval);
      autoplayInterval = setInterval(nextSlide, autoplayDelay);
    }

    // Сброс автопрокрутки (перезапуск таймера)
    function resetAutoplay() {
      startAutoplay();
    }

    // Остановка автопрокрутки
    function stopAutoplay() {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
      }
    }

    // Обработчики кнопок навигации
    if (elements.sliderPrev) {
      elements.sliderPrev.addEventListener('click', () => {
        prevSlide();
        stopAutoplay();
        startAutoplay();
      });
    }
    
    if (elements.sliderNext) {
      elements.sliderNext.addEventListener('click', () => {
        nextSlide();
        stopAutoplay();
        startAutoplay();
      });
    }

    // ============================================
    // ПОДДЕРЖКА СВАЙПОВ (TOUCH) ДЛЯ МОБИЛЬНЫХ
    // ============================================
    let touchStartX = 0;
    let touchEndX = 0;

    // Запоминаем начальную позицию касания
    elements.sliderTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay(); // Останавливаем автопрокрутку при касании
    }, { passive: true });

    // Определяем направление свайпа при отпускании
    elements.sliderTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) { // Если свайп был достаточно длинным (>50px)
        if (diff > 0) {
          nextSlide(); // Свайп влево - следующий слайд
        } else {
          prevSlide(); // Свайп вправо - предыдущий слайд
        }
      }
      startAutoplay(); // Возобновляем автопрокрутку
    }, { passive: true });

    // Остановка автопрокрутки при наведении мыши (для десктопов)
    const slider = document.getElementById('portfolioSlider');
    if (slider) {
      slider.addEventListener('mouseenter', stopAutoplay);
      slider.addEventListener('mouseleave', startAutoplay);
    }

    startAutoplay(); // Запускаем автопрокрутку при инициализации
  }

  // ============================================
  // ФУНКЦИЯ: МАСКА ДЛЯ ВВОДА ТЕЛЕФОНА
  // ============================================
  // Форматирует ввод телефона в формате +7 (XXX) XXX-XX-XX
  // Автоматически добавляет скобки, дефисы и пробелы
  function initPhoneMask() {
    const phoneInput = document.getElementById('phone');
    if (!phoneInput) return;

    phoneInput.addEventListener('input', function(e) {
      // Удаляем все нецифровые символы
      let value = this.value.replace(/\D/g, '');

      // Убираем первую цифру (7 или 8), если она есть
      if (value.length > 0 && (value[0] === '7' || value[0] === '8')) {
        value = value.substring(1);
      }

      // Форматируем номер по частям
      let formatted = '+7';
      if (value.length > 0) {
        formatted += ' (' + value.substring(0, 3);
      }
      if (value.length >= 3) {
        formatted += ') ' + value.substring(3, 6);
      }
      if (value.length >= 6) {
        formatted += '-' + value.substring(6, 8);
      }
      if (value.length >= 8) {
        formatted += '-' + value.substring(8, 10);
      }

      this.value = formatted;
    });

    // При фокусе устанавливаем начальный формат
    phoneInput.addEventListener('focus', function() {
      if (this.value === '' || this.value === '+7 (') {
        this.value = '+7 (';
      }
    });

    // Запрещаем удалять код страны (+7)
    phoneInput.addEventListener('keydown', function(e) {
      if ((e.key === 'Backspace' || e.key === 'Delete') && this.selectionStart <= 4) {
        e.preventDefault();
      }
    });

    // Обработка вставки номера из буфера обмена
    phoneInput.addEventListener('paste', function(e) {
      e.preventDefault();
      const pastedText = e.clipboardData.getData('text');
      const digits = pastedText.replace(/\D/g, '');
      const last10Digits = digits.slice(-10); // Берем последние 10 цифр
      
      let formatted = '+7';
      if (last10Digits.length > 0) {
        formatted += ' (' + last10Digits.substring(0, 3);
      }
      if (last10Digits.length >= 3) {
        formatted += ') ' + last10Digits.substring(3, 6);
      }
      if (last10Digits.length >= 6) {
        formatted += '-' + last10Digits.substring(6, 8);
      }
      if (last10Digits.length >= 8) {
        formatted += '-' + last10Digits.substring(8, 10);
      }
      
      this.value = formatted;
    });
  }

  // ============================================
  // ФУНКЦИЯ: ВАЛИДАЦИЯ ФОРМЫ
  // ============================================
  // Проверяет корректность заполнения всех полей формы
  // Показывает ошибки под каждым полем
  // При успешной отправке запускает конфетти
  function initFormValidation() {
    if (!elements.contactForm) return;

    // Конфигурация полей для валидации
    const fields = {
      firstName: {
        element: document.getElementById('firstName'),
        errorElement: document.getElementById('firstNameError'),
        validate: (value) => value.trim().length >= 2 ? '' : 'Введите имя (минимум 2 символа)'
      },
      lastName: {
        element: document.getElementById('lastName'),
        errorElement: document.getElementById('lastNameError'),
        validate: (value) => value.trim().length >= 2 ? '' : 'Введите фамилию (минимум 2 символа)'
      },
      phone: {
        element: document.getElementById('phone'),
        errorElement: document.getElementById('phoneError'),
        validate: (value) => {
          const digits = value.replace(/\D/g, '');
          return digits.length >= 10 ? '' : 'Введите полный номер телефона';
        }
      },
      email: {
        element: document.getElementById('email'),
        errorElement: document.getElementById('emailError'),
        validate: (value) => {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(value) ? '' : 'Введите корректный email';
        }
      },
      service: {
        element: document.getElementById('service'),
        errorElement: document.getElementById('serviceError'),
        validate: (value) => value !== '' ? '' : 'Выберите тип услуги'
      },
      message: {
        element: document.getElementById('message'),
        errorElement: document.getElementById('messageError'),
        validate: (value) => value.trim().length >= 10 ? '' : 'Сообщение должно содержать минимум 10 символов'
      }
    };

    // Функция показа ошибки
    function showError(fieldKey, message) {
      const field = fields[fieldKey];
      if (!field) return;
      field.element.classList.add('error'); // Добавляем красный border
      field.errorElement.textContent = message; // Показываем текст ошибки
    }

    // Функция очистки ошибки
    function clearError(fieldKey) {
      const field = fields[fieldKey];
      if (!field) return;
      field.element.classList.remove('error');
      field.errorElement.textContent = '';
    }

    // Очистка всех ошибок
    function clearAllErrors() {
      Object.keys(fields).forEach(key => clearError(key));
    }

    // Валидация при вводе (убираем ошибку если поле исправлено)
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      field.element.addEventListener('input', () => {
        if (field.element.classList.contains('error')) {
          const error = field.validate(field.element.value);
          if (!error) clearError(key);
        }
      });

      // Валидация при потере фокуса
      field.element.addEventListener('change', () => {
        const error = field.validate(field.element.value);
        if (error) {
          showError(key, error);
        } else {
          clearError(key);
        }
      });
    });

    // Обработка отправки формы
    elements.contactForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Отменяем стандартную отправку
      clearAllErrors();

      let isValid = true;

      // Проверяем все поля
      Object.keys(fields).forEach(key => {
        const field = fields[key];
        const error = field.validate(field.element.value);
        if (error) {
          showError(key, error);
          isValid = false;
        }
      });

      // Если все поля валидны
      if (isValid) {
        launchConfetti(); // Запускаем анимацию конфетти
        alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
        elements.contactForm.reset(); // Очищаем форму
      }
    });
  }

  // ============================================
  // ФУНКЦИЯ: АНИМАЦИЯ КОНФЕТТИ
  // ============================================
  // Создает эффект падающего конфетти при успешной отправке формы
  // Генерирует разноцветные фигуры (круги, квадраты, треугольники)
  function launchConfetti() {
    if (!elements.confettiContainer) return;

    const colors = ['#C9A227', '#E8D5A3', '#4E342E', '#FFF8E7', '#D4A574', '#F5E6D3'];
    const shapes = ['circle', 'square', 'triangle'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';

      // Случайные параметры для каждой частицы
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const size = Math.random() * 10 + 6;
      const left = Math.random() * 100;
      const duration = Math.random() * 2 + 2;
      const delay = Math.random() * 0.5;

      piece.style.cssText = `
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        width: ${size}px;
        height: ${size}px;
      `;

      // Создаем SVG для разных форм
      let svgContent = '';
      switch (shape) {
        case 'circle':
          svgContent = `<circle cx="50%" cy="50%" r="50%" fill="${color}"/>`;
          break;
        case 'square':
          svgContent = `<rect width="100%" height="100%" fill="${color}"/>`;
          break;
        case 'triangle':
          svgContent = `<polygon points="50,0 100,100 0,100" fill="${color}"/>`;
          break;
      }

      piece.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%">${svgContent}</svg>`;
      elements.confettiContainer.appendChild(piece);

      // Удаляем элемент после завершения анимации
      setTimeout(() => {
        if (piece.parentNode) piece.remove();
      }, (duration + delay) * 1000);
    }
  }

  // ============================================
  // ФУНКЦИЯ: ЭФФЕКТ ХЕДЕРА ПРИ ПРОКРУТКЕ
  // ============================================
  // Добавляет тень хедеру при прокрутке страницы
  // Для визуального выделения хедера на фоне контента
  function initHeaderScroll() {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      const header = document.querySelector('.header');

      if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
      } else {
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  // ============================================
  // ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ
  // ============================================
  // Запускаем все функции после загрузки DOM
  function init() {
    initBurgerMenu();
    initThemeToggle();
    initSmoothScroll();
    initScrollReveal();
    initParallax();
    initSlider();
    initPhoneMask();
    initFormValidation();
    initHeaderScroll();
  }

  // Проверяем состояние загрузки документа
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();