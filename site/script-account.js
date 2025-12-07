document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница аккаунта Hanzi Flow загружена');
    
    // Переключение между формами входа и регистрации
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const switchToRegister = document.getElementById('switch-to-register');
    const switchToLogin = document.getElementById('switch-to-login');
    
    if (switchToRegister && loginForm && registerForm) {
        switchToRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
    }
    
    if (switchToLogin && loginForm && registerForm) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }
    
    // Валидация форм
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Простая валидация
            if (!email || !password) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            // Имитация отправки данных
            console.log('Вход с:', { email, password });
            
            // Показываем сообщение об успешном входе
            showNotification('Успешный вход! Перенаправляем в личный кабинет...', 'success');
            
            // Через 2 секунды перенаправляем на главную
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm').value;
            const agreement = document.getElementById('register-agreement').checked;
            
            // Валидация
            if (!name || !email || !password || !confirmPassword) {
                showNotification('Пожалуйста, заполните все поля', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Пароли не совпадают', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Пароль должен быть не менее 6 символов', 'error');
                return;
            }
            
            if (!agreement) {
                showNotification('Необходимо согласие на обработку данных', 'error');
                return;
            }
            
            // Имитация отправки данных
            console.log('Регистрация:', { name, email, password });
            
            // Показываем сообщение об успешной регистрации
            showNotification('Регистрация успешна! Добро пожаловать в Hanzi Flow!', 'success');
            
            // Через 2 секунды переключаем на форму входа
            setTimeout(() => {
                registerForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
                registerForm.reset();
            }, 2000);
        });
    }
    
    // Социальный вход
    document.querySelectorAll('.btn-social').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('btn-google') ? 'Google' : 'VK';
            showNotification(`Вход через ${provider} временно недоступен. Используйте форму регистрации.`, 'info');
        });
    });
    
    // Восстановление пароля
    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = prompt('Введите ваш email для восстановления пароля:');
            if (email) {
                showNotification('Инструкции по восстановлению пароля отправлены на ' + email, 'success');
            }
        });
    }
    
    // Функция показа уведомлений
    function showNotification(message, type = 'info') {
        // Удаляем старое уведомление, если есть
        const oldNotification = document.querySelector('.notification');
        if (oldNotification) {
            oldNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            </div>
        `;
        
        // Стили для уведомления
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 10000;
                animation: slideIn 0.3s ease-out;
            }
            
            .notification-content {
                background-color: var(--primary-bg);
                border-radius: 10px;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                border: 1px solid rgba(124, 10, 2, 0.3);
                display: flex;
                align-items: center;
                gap: 15px;
                max-width: 400px;
                backdrop-filter: blur(10px);
            }
            
            .notification-success .notification-content {
                border-left: 4px solid #4CAF50;
            }
            
            .notification-error .notification-content {
                border-left: 4px solid #f44336;
            }
            
            .notification-info .notification-content {
                border-left: 4px solid #2196F3;
            }
            
            .notification i {
                font-size: 1.5rem;
                flex-shrink: 0;
            }
            
            .notification-success i {
                color: #4CAF50;
            }
            
            .notification-error i {
                color: #f44336;
            }
            
            .notification-info i {
                color: #2196F3;
            }
            
            .notification span {
                color: var(--text-primary);
                flex: 1;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                font-size: 1rem;
                transition: color 0.3s;
            }
            
            .notification-close:hover {
                color: var(--accent-color);
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(notification);
        
        // Закрытие уведомления
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
            style.remove();
        });
        
        // Автоматическое закрытие через 5 секунд
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
                style.remove();
            }
        }, 5000);
    }
    
    // Мобильное меню (если используется общий header)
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
    
    console.log('Страница аккаунта успешно инициализирована');
});