// Основной скрипт для Hanzi Flow - Главная страница
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hanzi Flow - Главная страница загружена');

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
        
        // Отмечаем 4 шаг как выполненный
        const step4 = document.querySelector('.step[data-step="4"]');
        if (step4) {
            step4.classList.add('completed');
            updateProgress(100, 4);
        }
        
        setTimeout(() => {
            closeModal();
            signupForm.reset();
        }, 2000);
    });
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
    // 6. Таймер обратного отсчета
    // ====================
    function initTimer() {
        let hours = 23;
        let minutes = 59;
        let seconds = 59;
        
        const hoursEl = document.getElementById('timer-hours');
        const minutesEl = document.getElementById('timer-minutes');
        const secondsEl = document.getElementById('timer-seconds');
        
        const timerInterval = setInterval(() => {
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        hours = 23;
                        minutes = 59;
                        seconds = 59;
                    }
                }
            }
            
            if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
        }, 1000);
    }
    
    initTimer();

    // ====================
// 7. Блок "Начните за 5 минут" - интерактивные иероглифы
// ====================
function initQuickStartCharacters() {
    const characters = [
        {
            char: '你',
            pinyin: 'nǐ',
            meaning: 'ты, вы',
            examples: [
                {chinese: '你好', pinyin: 'nǐ hǎo', translation: 'Здравствуйте'},
                {chinese: '你叫什么名字', pinyin: 'nǐ jiào shénme míngzi', translation: 'Как тебя зовут?'},
                {chinese: '你好吗', pinyin: 'nǐ hǎo ma', translation: 'Как дела?'},
                {chinese: '你在哪里', pinyin: 'nǐ zài nǎlǐ', translation: 'Где ты?'},
                {chinese: '你几岁', pinyin: 'nǐ jǐ suì', translation: 'Сколько тебе лет?'}
            ]
        },
        {
            char: '好',
            pinyin: 'hǎo',
            meaning: 'хороший, хорошо',
            examples: [
                {chinese: '你好', pinyin: 'nǐ hǎo', translation: 'Здравствуйте'},
                {chinese: '好吃', pinyin: 'hǎo chī', translation: 'Вкусный'},
                {chinese: '好看', pinyin: 'hǎo kàn', translation: 'Красивый'},
                {chinese: '好听', pinyin: 'hǎo tīng', translation: 'Приятный на слух'},
                {chinese: '好玩', pinyin: 'hǎo wán', translation: 'Интересный, веселый'}
            ]
        },
        {
            char: '谢',
            pinyin: 'xiè',
            meaning: 'благодарить',
            examples: [
                {chinese: '谢谢', pinyin: 'xiè xie', translation: 'Спасибо'},
                {chinese: '感谢', pinyin: 'gǎn xiè', translation: 'Благодарность'},
                {chinese: '谢意', pinyin: 'xiè yì', translation: 'Чувство благодарности'},
                {chinese: '多谢', pinyin: 'duō xiè', translation: 'Большое спасибо'},
                {chinese: '谢谢您', pinyin: 'xiè xie nín', translation: 'Спасибо вам (уважительно)'}
            ]
        },
        {
            char: '再',
            pinyin: 'zài',
            meaning: 'снова, еще раз',
            examples: [
                {chinese: '再见', pinyin: 'zài jiàn', translation: 'До свидания'},
                {chinese: '再次', pinyin: 'zài cì', translation: 'Еще раз'},
                {chinese: '再来', pinyin: 'zài lái', translation: 'Прийти снова'},
                {chinese: '再说', pinyin: 'zài shuō', translation: 'Поговорить позже'},
                {chinese: '再见吧', pinyin: 'zài jiàn ba', translation: 'Пока, до свидания'}
            ]
        },
        {
            char: '爱',
            pinyin: 'ài',
            meaning: 'любовь, любить',
            examples: [
                {chinese: '我爱你', pinyin: 'wǒ ài nǐ', translation: 'Я тебя люблю'},
                {chinese: '爱心', pinyin: 'ài xīn', translation: 'Доброе сердце'},
                {chinese: '爱好', pinyin: 'ài hào', translation: 'Хобби'},
                {chinese: '可爱', pinyin: 'kě ài', translation: 'Милый'},
                {chinese: '爱情', pinyin: 'ài qíng', translation: 'Любовь (чувство)'}
            ]
        }
    ];
    
    let currentCharIndex = 0;
    let learnedCharacters = 1; // Начинаем с 1, так как первый иероглиф уже показан
    
    const mainCharacter = document.getElementById('main-character');
    const characterPinyin = document.getElementById('character-pinyin');
    const characterMeaning = document.getElementById('character-meaning');
    const characterCount = document.getElementById('character-count');
    const nextBtn = document.getElementById('next-btn');
    const examplesContainer = document.querySelector('.character-examples');
    
    function updateCharacter() {
        const char = characters[currentCharIndex];
        
        mainCharacter.textContent = char.char;
        characterPinyin.textContent = char.pinyin;
        characterMeaning.textContent = char.meaning;
        characterCount.textContent = learnedCharacters;
        
        // Обновляем примеры
        const exampleItems = examplesContainer.querySelectorAll('.example-item');
        char.examples.forEach((example, index) => {
            if (exampleItems[index]) {
                exampleItems[index].querySelector('.example-chinese').textContent = example.chinese;
                exampleItems[index].querySelector('.example-pinyin').textContent = example.pinyin;
                exampleItems[index].querySelector('.example-translation').textContent = example.translation;
            }
        });
        
        // Обновляем прогресс
        updateProgressBasedOnCharacters();
    }
    
    function updateProgressBasedOnCharacters() {
        let percentage = 25;
        let completedStep = 1;
        
        if (learnedCharacters >= 3 && learnedCharacters < 5) {
            percentage = 50;
            completedStep = 2;
        } else if (learnedCharacters >= 5) {
            percentage = 75;
            completedStep = 3;
        }
        
        updateProgress(percentage, completedStep);
    }
    
    function updateProgress(percentage, completedStep) {
        const progressFill = document.getElementById('progress-fill');
        const progressPercent = document.getElementById('progress-percent');
        const steps = document.querySelectorAll('.step');
        
        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }
        
        if (progressPercent) {
            progressPercent.textContent = `${percentage}%`;
        }
        
        // Отмечаем завершенные шаги
        steps.forEach(step => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            if (stepNum <= completedStep) {
                step.classList.add('completed');
            } else {
                step.classList.remove('completed');
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentCharIndex = (currentCharIndex + 1) % characters.length;
            learnedCharacters = Math.min(learnedCharacters + 1, 5);
            updateCharacter();
            
            // Анимация перехода
            mainCharacter.style.animation = 'none';
            setTimeout(() => {
                mainCharacter.style.animation = 'fadeIn 0.5s';
            }, 10);
        });
    }
    
    // Инициализация первого иероглифа
    updateCharacter();
}

initQuickStartCharacters();

    // ====================
    // 8. Слайдер "Изучайте китайский для любых целей"
    // ====================
    function initSlider() {
        const sliderTrack = document.querySelector('.slider-track');
        const slides = document.querySelectorAll('.slider-slide');
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        
        if (!sliderTrack || !slides.length) return;
        
        let currentIndex = 0;
        const totalSlides = slides.length;
        
        function updateSlider() {
            sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
        
        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        }
        
        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        }
        
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        // Автопрокрутка каждые 5 секунд
        let slideInterval = setInterval(nextSlide, 5000);
        
        // Остановка автопрокрутки при наведении
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            sliderContainer.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
        
        // Обработчики для кликов по слайдам
        slides.forEach((slide, index) => {
            slide.addEventListener('click', function() {
                const character = this.dataset.character;
                const title = this.querySelector('h3').textContent;
                showGoalInfo(character, title);
            });
        });
    }
    
    initSlider();

    // ====================
    // 9. Слайдер отзывов
    // ====================
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewPrevBtn = document.querySelector('.review-slider-prev');
    const reviewNextBtn = document.querySelector('.review-slider-next');
    let currentReviewIndex = 0;

    function showReview(index) {
        reviewCards.forEach(card => {
            card.classList.remove('active');
        });
        
        reviewCards[index].classList.add('active');
        currentReviewIndex = index;
    }

    if (reviewCards.length > 0) {
        showReview(0);
    }

    if (reviewPrevBtn) {
        reviewPrevBtn.addEventListener('click', function() {
            let newIndex = currentReviewIndex - 1;
            if (newIndex < 0) newIndex = reviewCards.length - 1;
            showReview(newIndex);
        });
    }

    if (reviewNextBtn) {
        reviewNextBtn.addEventListener('click', function() {
            let newIndex = currentReviewIndex + 1;
            if (newIndex >= reviewCards.length) newIndex = 0;
            showReview(newIndex);
        });
    }

    // Автоматическая прокрутка отзывов
    let reviewInterval = setInterval(() => {
        if (reviewNextBtn) reviewNextBtn.click();
    }, 5000);

    // ====================
    // 10. Аккордеон "Вопрос-ответ"
    // ====================
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            answer.classList.toggle('active');
            
            if (answer.classList.contains('active')) {
                icon.className = 'fas fa-chevron-up';
            } else {
                icon.className = 'fas fa-chevron-down';
            }
            
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== this) {
                    const otherAnswer = otherQuestion.nextElementSibling;
                    const otherIcon = otherQuestion.querySelector('i');
                    
                    otherAnswer.classList.remove('active');
                    otherIcon.className = 'fas fa-chevron-down';
                }
            });
        });
    });

    // ====================
    // 11. Плавный скролл для якорных ссылок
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
    // 12. Анимация появления элементов при скролле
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

    document.querySelectorAll('.advantage-card, .slider-slide, .review-card, .teacher-card').forEach(el => {
        observer.observe(el);
    });

    // ====================
    // 13. Анимация при наведении на преимущества
    // ====================
    const advantageCards = document.querySelectorAll('.advantage-card.new-design');
    
    advantageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.advantage-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.advantage-icon i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });

    // ====================
    // 14. Подсветка активного раздела в навигации при скролле
    // ====================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavOnScroll() {
        let scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-list a[href="#${sectionId}"]`);
            
            if (navLink && scrollPos >= sectionTop && scrollPos <= sectionBottom) {
                navLink.classList.add('active');
            } else if (navLink) {
                navLink.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavOnScroll);
    
    // ====================
    // 15. Инициализация при загрузке
    // ====================
    console.log('Главная страница Hanzi Flow успешно инициализирована!');
    
    // Добавляем стили для анимаций
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .animate {
            animation: fadeInUp 0.8s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .advantage-card:nth-child(1) { animation-delay: 0.1s; }
        .advantage-card:nth-child(2) { animation-delay: 0.2s; }
        .advantage-card:nth-child(3) { animation-delay: 0.3s; }
        
        /* Анимация для стрелок */
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
            40% {transform: translateY(-10px);}
            60% {transform: translateY(-5px);}
        }
    `;
    document.head.appendChild(animationStyles);
});