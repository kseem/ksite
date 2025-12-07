// Основной скрипт для страницы курсов Hanzi Flow
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hanzi Flow - Страница курсов загружена');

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
    // 3. Форма записи на урок
    // ====================
    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                age: document.getElementById('age').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                date: new Date().toISOString()
            };
            
            console.log('Форма отправлена:', formData);
            showSuccessMessage('Спасибо за регистрацию! Мы отправили вам доступ к бесплатному курсу на указанную почту.');
            
            setTimeout(() => {
                closeModal();
                signupForm.reset();
            }, 2000);
        });
    }

    function showSuccessMessage(message) {
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <p>${message}</p>
            </div>
        `;
        
        successMsg.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #2e7d32, #1b5e20);
            color: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10001;
            animation: slideIn 0.3s ease-out;
            max-width: 400px;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .success-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }
            .success-content i {
                font-size: 2rem;
                color: #4caf50;
            }
            .success-content p {
                margin: 0;
                font-size: 1rem;
                line-height: 1.4;
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(successMsg);
        
        setTimeout(() => {
            successMsg.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => {
                successMsg.remove();
                style.remove();
            }, 300);
        }, 5000);
    }

    // ====================
    // 4. Маска для телефона
    // ====================
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (!value.startsWith('+7')) {
                    value = '+7' + value.substring(1);
                }
                
                let formattedValue = '+7 (';
                
                if (value.length > 2) {
                    formattedValue += value.substring(2, 5);
                }
                
                if (value.length > 5) {
                    formattedValue += ') ' + value.substring(5, 8);
                }
                
                if (value.length > 8) {
                    formattedValue += '-' + value.substring(8, 10);
                }
                
                if (value.length > 10) {
                    formattedValue += '-' + value.substring(10, 12);
                }
                
                this.value = formattedValue;
            }
        });
    }

    // ====================
    // 5. Обработчик клика на бегущую строку
    // ====================
    const marquee = document.querySelector('.special-offer-marquee');
    if (marquee) {
        marquee.addEventListener('click', function() {
            openModal();
        });
    }

    // ====================
    // 6. ФИЛЬТРАЦИЯ КУРСОВ - ОСНОВНОЙ ФУНКЦИОНАЛ
    // ====================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    const courseSearch = document.getElementById('course-search');
    const searchBtn = document.querySelector('.search-btn');

    // Функция фильтрации курсов
    function filterCourses(filter = 'all', searchTerm = '') {
        let visibleCount = 0;
        
        courseCards.forEach(card => {
            const category = card.dataset.category;
            const level = card.dataset.level;
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.course-description').textContent.toLowerCase();
            
            // Проверяем соответствие фильтру
            let matchesFilter = filter === 'all' || category === filter;
            
            // Проверяем соответствие поиску
            let matchesSearch = searchTerm === '' || 
                title.includes(searchTerm) || 
                description.includes(searchTerm) ||
                level.toLowerCase().includes(searchTerm) ||
                category.toLowerCase().includes(searchTerm);
            
            if (matchesFilter && matchesSearch) {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                visibleCount++;
                
                // Добавляем анимацию появления
                card.classList.add('card-appear');
            } else {
                card.style.display = 'none';
                card.classList.remove('card-appear');
            }
        });
        
        // Показываем сообщение, если курсы не найдены
        if (visibleCount === 0) {
            showNoCoursesMessage();
        } else {
            removeNoCoursesMessage();
        }
        
        // Обновляем статистику
        updateCoursesStats(visibleCount);
        
        // Сохраняем состояние фильтров в localStorage
        saveFilterState(filter, searchTerm);
    }

    // Обработчики для кнопок фильтрации
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const searchTerm = courseSearch ? courseSearch.value.toLowerCase() : '';
            
            // Прокручиваем к курсам при выборе фильтра на мобильных
            if (window.innerWidth <= 768) {
                const coursesGrid = document.querySelector('.courses-grid-section');
                if (coursesGrid) {
                    coursesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
            
            filterCourses(filter, searchTerm);
        });
    });

    // Обработчик для поиска - ищет по мере ввода
    if (courseSearch) {
        // Задержка для поиска (дебаунс)
        let searchTimeout;
        courseSearch.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const searchTerm = this.value.toLowerCase().trim();
                const activeFilter = document.querySelector('.filter-btn.active');
                const filter = activeFilter ? activeFilter.dataset.filter : 'all';
                
                // Если есть текст поиска, автоматически переключаемся на "Все курсы"
                if (searchTerm !== '' && activeFilter && activeFilter.dataset.filter !== 'all') {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
                    filterCourses('all', searchTerm);
                } else {
                    filterCourses(filter, searchTerm);
                }
            }, 300); // Задержка 300ms
        });
        
        // Очистка поиска
        courseSearch.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                this.value = '';
                const activeFilter = document.querySelector('.filter-btn.active');
                const filter = activeFilter ? activeFilter.dataset.filter : 'all';
                filterCourses(filter, '');
            }
        });
    }

    // Обработчик для кнопки поиска (иконка лупы)
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = courseSearch ? courseSearch.value.toLowerCase() : '';
            const activeFilter = document.querySelector('.filter-btn.active');
            const filter = activeFilter ? activeFilter.dataset.filter : 'all';
            
            // Если есть текст поиска, автоматически переключаемся на "Все курсы"
            if (searchTerm !== '' && activeFilter && activeFilter.dataset.filter !== 'all') {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
                filterCourses('all', searchTerm);
            } else {
                filterCourses(filter, searchTerm);
            }
        });
    }

    // Функция показа сообщения об отсутствии курсов
    function showNoCoursesMessage() {
        const coursesGrid = document.querySelector('.courses-grid');
        let message = document.querySelector('.no-courses-message');
        
        if (!message && coursesGrid) {
            message = document.createElement('div');
            message.className = 'no-courses-message';
            message.innerHTML = `
                <div class="no-courses-content">
                    <i class="fas fa-search"></i>
                    <h3>Курсы не найдены</h3>
                    <p>Попробуйте изменить параметры поиска или выберите другую категорию</p>
                    <button class="btn-primary reset-filters-btn">Сбросить фильтры</button>
                </div>
            `;
            
            // Добавляем стили для сообщения
            const style = document.createElement('style');
            style.textContent = `
                .no-courses-message {
                    grid-column: 1 / -1;
                    text-align: center;
                    padding: 60px 20px;
                    animation: fadeIn 0.5s ease;
                }
                
                .no-courses-content {
                    max-width: 500px;
                    margin: 0 auto;
                }
                
                .no-courses-content i {
                    font-size: 4rem;
                    color: var(--accent-color);
                    margin-bottom: 20px;
                    opacity: 0.7;
                }
                
                .no-courses-content h3 {
                    font-size: 2rem;
                    margin-bottom: 15px;
                    color: white;
                }
                
                .no-courses-content p {
                    color: var(--text-secondary);
                    margin-bottom: 30px;
                    font-size: 1.1rem;
                }
                
                .reset-filters-btn {
                    padding: 15px 30px;
                    font-size: 1.1rem;
                    cursor: pointer;
                    border: none;
                    border-radius: 10px;
                    background: linear-gradient(45deg, var(--accent-color), #FFA500);
                    color: white;
                    font-weight: 600;
                    transition: all 0.3s;
                }
                
                .reset-filters-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(124, 10, 2, 0.4);
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
            
            message.querySelector('.reset-filters-btn').addEventListener('click', function() {
                // Сбрасываем фильтры
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.filter === 'all') {
                        btn.classList.add('active');
                    }
                });
                
                // Очищаем поиск
                if (courseSearch) {
                    courseSearch.value = '';
                }
                
                // Показываем все курсы
                filterCourses('all', '');
                
                // Удаляем сообщение
                setTimeout(() => {
                    message.remove();
                    style.remove();
                }, 300);
            });
            
            coursesGrid.appendChild(message);
        }
    }

    // Функция удаления сообщения об отсутствии курсов
    function removeNoCoursesMessage() {
        const message = document.querySelector('.no-courses-message');
        if (message) {
            message.style.animation = 'fadeIn 0.5s ease reverse';
            setTimeout(() => {
                message.remove();
                // Также удаляем связанные стили
                const style = document.querySelector('style');
                if (style && style.textContent.includes('no-courses-message')) {
                    style.remove();
                }
            }, 300);
        }
    }

    // Функция обновления статистики курсов
    function updateCoursesStats(visibleCount) {
        const totalCount = courseCards.length;
        let statsElement = document.querySelector('.courses-stats');
        
        if (!statsElement) {
            statsElement = document.createElement('div');
            statsElement.className = 'courses-stats';
            
            const style = document.createElement('style');
            style.textContent = `
                .courses-stats {
                    text-align: center;
                    margin: 20px 0 30px 0;
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                    animation: fadeIn 0.5s ease;
                    padding: 15px;
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                    border-left: 4px solid var(--accent-color);
                }
            `;
            document.head.appendChild(style);
            
            const coursesGrid = document.querySelector('.courses-grid');
            if (coursesGrid) {
                coursesGrid.parentNode.insertBefore(statsElement, coursesGrid);
            }
        }
        
        statsElement.textContent = `Найдено ${visibleCount} из ${totalCount} курсов`;
        
        // Добавляем анимацию
        statsElement.style.animation = 'none';
        setTimeout(() => {
            statsElement.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }

    // Сохранение состояния фильтров
    function saveFilterState(filter, searchTerm) {
        try {
            localStorage.setItem('hanziFlowCourseFilter', filter);
            localStorage.setItem('hanziFlowCourseSearch', searchTerm);
        } catch (e) {
            console.log('Не удалось сохранить состояние фильтров');
        }
    }

    // Восстановление состояния фильтров
    function restoreFilterState() {
        try {
            const savedFilter = localStorage.getItem('hanziFlowCourseFilter');
            const savedSearch = localStorage.getItem('hanziFlowCourseSearch');
            
            if (savedFilter) {
                const filterBtn = document.querySelector(`.filter-btn[data-filter="${savedFilter}"]`);
                if (filterBtn) {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    filterBtn.classList.add('active');
                }
            }
            
            if (savedSearch && courseSearch) {
                courseSearch.value = savedSearch;
                const activeFilter = document.querySelector('.filter-btn.active');
                const filter = activeFilter ? activeFilter.dataset.filter : 'all';
                filterCourses(filter, savedSearch);
            }
        } catch (e) {
            console.log('Не удалось восстановить состояние фильтров');
        }
    }

    // Инициализация статистики при загрузке
    updateCoursesStats(courseCards.length);
    
    // Восстанавливаем состояние фильтров
    restoreFilterState();

    // ====================
    // 7. Обработчики для кнопок "Подробнее о курсе"
    // ====================
    const courseButtons = document.querySelectorAll('.course-btn');
    
    courseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseId = this.dataset.course;
            
            if (courseId === 'beginner-intro') {
                // Для бесплатного курса - сразу открываем форму регистрации
                openModal();
            } else {
                // Для платных курсов - показываем детали
                showCourseDetails(courseId);
            }
        });
    });

    // Функция показа деталей курса
    function showCourseDetails(courseId) {
        // Открываем модальное окно с формой регистрации
        openModal();
        
        // Добавляем информацию о выбранном курсе в форму
        setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (nameInput) {
                nameInput.focus();
                
                // Показываем уведомление о выбранном курсе
                const courseCard = document.querySelector(`[data-course="${courseId}"]`).closest('.course-card');
                if (courseCard) {
                    const courseTitle = courseCard.querySelector('h3').textContent;
                    showCourseNotification(`Вы выбрали курс: ${courseTitle}`);
                    
                    // Автоматически заполняем поле с именем, если это тестовый режим
                    if (nameInput.value === '') {
                        nameInput.value = 'Тестовый пользователь';
                    }
                }
            }
        }, 500);
    }

    function showCourseNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'course-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-info-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, var(--accent-color), var(--primary-dark));
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
            z-index: 10002;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
            display: flex;
            align-items: center;
            gap: 15px;
            border-left: 5px solid #FFD700;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content i {
                font-size: 1.5rem;
                color: #FFD700;
            }
            .notification-content span {
                font-size: 1rem;
                line-height: 1.4;
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        }, 3000);
    }

    // ====================
    // 8. Плавный скролл для якорных ссылок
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

    // ====================
    // 9. Анимация появления карточек при скролле
    // ====================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.course-card').forEach(el => {
        observer.observe(el);
    });

    // ====================
    // 10. Автодополнение для поиска
    // ====================
    if (courseSearch) {
        const searchSuggestions = [
            'китайский для начинающих',
            'деловой китайский',
            'подготовка к hsk',
            'разговорный клуб',
            'путешествия',
            'культура',
            'начальный уровень',
            'средний уровень',
            'продвинутый уровень',
            'бесплатный курс',
            'бизнес переговоры',
            'китайский для путешествий'
        ];
        
        let suggestionBox;
        courseSearch.addEventListener('input', function() {
            const value = this.value.toLowerCase();
            
            // Удаляем старые подсказки
            if (suggestionBox) {
                suggestionBox.remove();
            }
            
            if (value.length >= 2) {
                const matches = searchSuggestions.filter(s => s.includes(value));
                
                if (matches.length > 0) {
                    suggestionBox = document.createElement('div');
                    suggestionBox.className = 'search-suggestions';
                    
                    matches.forEach(match => {
                        const suggestion = document.createElement('div');
                        suggestion.className = 'suggestion-item';
                        suggestion.textContent = match;
                        suggestion.addEventListener('click', function() {
                            courseSearch.value = match;
                            if (searchBtn) searchBtn.click();
                            suggestionBox.remove();
                        });
                        suggestionBox.appendChild(suggestion);
                    });
                    
                    const style = document.createElement('style');
                    style.textContent = `
                        .search-suggestions {
                            position: absolute;
                            top: 100%;
                            left: 0;
                            right: 0;
                            background: var(--primary-bg);
                            border: 1px solid var(--border-color);
                            border-radius: 0 0 10px 10px;
                            z-index: 1000;
                            max-height: 200px;
                            overflow-y: auto;
                            margin-top: 5px;
                            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                        }
                        
                        .suggestion-item {
                            padding: 12px 20px;
                            color: var(--text-secondary);
                            cursor: pointer;
                            transition: all 0.3s;
                            border-bottom: 1px solid var(--border-color);
                        }
                        
                        .suggestion-item:last-child {
                            border-bottom: none;
                        }
                        
                        .suggestion-item:hover {
                            background: rgba(124, 10, 2, 0.2);
                            color: white;
                        }
                    `;
                    document.head.appendChild(style);
                    
                    courseSearch.parentNode.appendChild(suggestionBox);
                    
                    // Удаляем стили при удалении подсказок
                    suggestionBox.addEventListener('DOMNodeRemoved', function() {
                        style.remove();
                    });
                }
            }
        });
        
        // Закрываем подсказки при клике вне
        document.addEventListener('click', function(e) {
            if (suggestionBox && !courseSearch.contains(e.target) && !suggestionBox.contains(e.target)) {
                suggestionBox.remove();
            }
        });
    }

    // ====================
    // 11. Интерактивные элементы на карточках курсов
    // ====================
    courseCards.forEach(card => {
        const icon = card.querySelector('.course-icon i');
        const badge = card.querySelector('.course-badge');
        
        if (icon) {
            card.addEventListener('mouseenter', function() {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
                
                if (badge) {
                    badge.style.transform = 'scale(1.1)';
                    badge.style.transition = 'transform 0.3s ease';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                icon.style.transform = 'scale(1) rotate(0)';
                
                if (badge) {
                    badge.style.transform = 'scale(1)';
                }
            });
        }
    });

    // ====================
    // 12. Горячие клавиши для навигации
    // ====================
    document.addEventListener('keydown', function(e) {
        // Ctrl + F - Фокус на поиск
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            if (courseSearch) {
                courseSearch.focus();
            }
        }
        
        // Escape - Сброс поиска
        if (e.key === 'Escape' && courseSearch && document.activeElement === courseSearch) {
            courseSearch.value = '';
            filterCourses('all', '');
        }
    });

    // ====================
    // 13. Инициализация при загрузке
    // ====================
    console.log('Страница курсов Hanzi Flow успешно инициализирована!');
    
    // Добавляем глобальные стили для анимаций
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        /* Анимация для кнопок фильтров */
        @keyframes buttonPulse {
            0% {
                box-shadow: 0 0 0 0 rgba(124, 10, 2, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(124, 10, 2, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(124, 10, 2, 0);
            }
        }
        
        .filter-btn.active {
            animation: buttonPulse 2s infinite;
        }
    `;
    document.head.appendChild(animationStyles);
});