// Основной скрипт для страницы "О нас"
    // ====================
    // 1. Мобильное меню
    // ====================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-list a');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuBtn.innerHTML = nav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    // ====================
    // 2. Модальное окно для записи на бесплатный урок
    // ====================
    const signupModal = document.getElementById('signup-modal');
    const modalOverlay = signupModal.querySelector('.modal-overlay');
    const modalClose = signupModal.querySelector('.modal-close');
    const openModalBtns = document.querySelectorAll('[data-modal="signup-modal"]');

    function openModal() {
        signupModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        signupModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    if (modalClose) modalClose.addEventListener('click', closeModal);

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && signupModal.classList.contains('active')) {
            closeModal();
        }
    });

    // ====================
    // 1. СЛАЙДЕР МИССИИ И ВИДЕНИЯ
    // ====================
    const missionSlider = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.slider-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Функция для обновления слайдера
    function updateSlider() {
        // Скрываем все слайды
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Убираем активный класс у всех точек
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Показываем текущий слайд
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        // Перемещаем трек слайдера
        missionSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Анимация появления слайда
        setTimeout(() => {
            slides[currentSlide].style.opacity = '1';
            slides[currentSlide].style.transform = 'scale(1)';
        }, 50);
        
        // Обновляем состояние кнопок
        updateButtonStates();
    }
    
    // Функция для обновления состояния кнопок
    function updateButtonStates() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
        
        if (currentSlide === 0) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.cursor = 'not-allowed';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.cursor = 'pointer';
        }
        
        if (currentSlide === totalSlides - 1) {
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.cursor = 'pointer';
        }
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlider();
        }
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlider();
        }
    }
    
    // Переход к конкретному слайду
    function goToSlide(index) {
        if (index >= 0 && index < totalSlides) {
            currentSlide = index;
            updateSlider();
        }
    }
    
    
    
    // Инициализация слайдера
    function initSlider() {
        // Устанавливаем начальное состояние
        updateSlider();
        
        // Добавляем обработчики событий для кнопок
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide(); // Перезапускаем автопрокрутку после ручного переключения
        });
        
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide(); // Перезапускаем автопрокрутку после ручного переключения
        });
        
        // Добавляем обработчики событий для точек
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToSlide(index);
                stopAutoSlide();
                startAutoSlide(); // Перезапускаем автопрокрутку после ручного переключения
            });
        });
        
        // Останавливаем автопрокрутку при наведении на слайдер
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
        
        // Запускаем автоматическое переключение
        startAutoSlide();
        
        // Добавляем обработчики для клавиатуры
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopAutoSlide();
                startAutoSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopAutoSlide();
                startAutoSlide();
            }
        });
    }
    
    // Инициализируем слайдер
    if (missionSlider && slides.length > 0) {
        initSlider();
    }
    
    // ====================
    // 2. Анимация появления элементов при скролле
    // ====================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами для анимации
    document.querySelectorAll('.timeline-item, .team-member, .partner-logo').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Стили для анимации
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .animate {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        /* Задержки для разных типов элементов */
        .timeline-item:nth-child(1) { transition-delay: 0.1s; }
        .timeline-item:nth-child(2) { transition-delay: 0.2s; }
        .timeline-item:nth-child(3) { transition-delay: 0.3s; }
        .timeline-item:nth-child(4) { transition-delay: 0.4s; }
    `;
    document.head.appendChild(animationStyle);
    
    

     // ====================
    // 3. Интерактивные карточки команды
    // ====================
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const photo = member.querySelector('.member-photo');
        const info = member.querySelector('.member-info');
        
        // Эффект при наведении
        member.addEventListener('mouseenter', function() {
            const name = this.querySelector('.member-name');
            name.style.color = '#FFD700';
            name.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
            
            // Подсветка экспертизы
            const expertiseTags = this.querySelectorAll('.expertise-tag');
            expertiseTags.forEach(tag => {
                tag.style.backgroundColor = 'rgba(124, 10, 2, 0.5)';
                tag.style.color = 'white';
                tag.style.borderColor = 'var(--accent-color)';
            });
        });
        
        member.addEventListener('mouseleave', function() {
            const name = this.querySelector('.member-name');
            name.style.color = '';
            name.style.textShadow = '';
            
            // Возвращаем экспертизу к исходному состоянию
            const expertiseTags = this.querySelectorAll('.expertise-tag');
            expertiseTags.forEach(tag => {
                tag.style.backgroundColor = '';
                tag.style.color = '';
                tag.style.borderColor = '';
            });
        });
        
    
    // ====================
    // 5. Интерактивные партнеры
    // ====================
    const partnerLogos = document.querySelectorAll('.partner-logo');
    
    partnerLogos.forEach(logo => {
        logo.addEventListener('click', function() {
            const partnerName = this.querySelector('span').textContent;
            showPartnerInfo(partnerName);
        });
    });
    
    function showPartnerInfo(partnerName) {
        const infoModal = document.createElement('div');
        infoModal.className = 'partner-info-modal';
        infoModal.innerHTML = `
            <div class="partner-info-content">
                <button class="partner-info-close"><i class="fas fa-times"></i></button>
                <div class="partner-info-header">
                    <div class="partner-logo-large">${partnerName.charAt(0)}${partnerName.charAt(1)}</div>
                    <h3>${partnerName}</h3>
                </div>
                <div class="partner-info-body">
                    <p>Мы сотрудничаем с ${partnerName} для обеспечения высочайшего качества обучения и признания наших сертификатов.</p>
                    <div class="partner-details">
                        <h4>Направления сотрудничества:</h4>
                        <ul>
                            <li>Разработка учебных программ</li>
                            <li>Проверка и валидация методик</li>
                            <li>Организация стажировок для студентов</li>
                            <li>Совместные образовательные проекты</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .partner-info-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                backdrop-filter: blur(5px);
                animation: fadeIn 0.3s ease;
            }
            
            .partner-info-content {
                background-color: var(--primary-bg);
                padding: 40px;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                position: relative;
                border: 2px solid var(--accent-color);
                box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            }
            
            .partner-info-close {
                position: absolute;
                top: 15px;
                right: 15px;
                background: none;
                border: none;
                color: var(--text-secondary);
                font-size: 1.5rem;
                cursor: pointer;
                transition: color 0.3s;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
            }
            
            .partner-info-close:hover {
                color: var(--accent-color);
                background-color: rgba(124, 10, 2, 0.1);
            }
            
            .partner-info-header {
                text-align: center;
                margin-bottom: 30px;
            }
            
            .partner-logo-large {
                font-size: 4rem;
                color: var(--accent-color);
                margin-bottom: 20px;
                font-weight: bold;
                height: 100px;
                width: 100px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 20px;
                background-color: rgba(124, 10, 2, 0.2);
                border-radius: 50%;
                border: 3px solid var(--accent-color);
                font-family: 'Oswald', sans-serif;
            }
            
            .partner-info-header h3 {
                font-size: 1.8rem;
                color: white;
                font-family: 'Oswald', sans-serif;
            }
            
            .partner-info-body p {
                color: var(--text-secondary);
                line-height: 1.7;
                margin-bottom: 25px;
                font-family: 'Montserrat', sans-serif;
            }
            
            .partner-details h4 {
                color: white;
                margin-bottom: 15px;
                font-size: 1.2rem;
                font-family: 'Oswald', sans-serif;
            }
            
            .partner-details ul {
                list-style: none;
                padding-left: 0;
            }
            
            .partner-details li {
                color: var(--text-secondary);
                margin-bottom: 10px;
                padding-left: 25px;
                position: relative;
                font-family: 'Montserrat', sans-serif;
            }
            
            .partner-details li:before {
                content: '•';
                position: absolute;
                left: 10px;
                color: var(--accent-color);
                font-size: 1.5rem;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(infoModal);
        
        // Обработчик закрытия
        const closeBtn = infoModal.querySelector('.partner-info-close');
        closeBtn.addEventListener('click', () => {
            infoModal.remove();
            style.remove();
        });
        
        infoModal.addEventListener('click', (e) => {
            if (e.target === infoModal) {
                infoModal.remove();
                style.remove();
            }
        });
    }
    
    // ====================
    // 6. Общий скрипт для мобильного меню
    // ====================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-list a');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuBtn.innerHTML = nav.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    
    // ====================
    // 7. Плавный скролл для якорных ссылок
    // ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    console.log('Страница "О нас" успешно инициализирована');
});