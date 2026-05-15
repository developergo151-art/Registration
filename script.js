// Ждём загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== ЛОГИКА РЕГИСТРАЦИИ ==========
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем значения из полей
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            
            // Проверка имени
            if (name === '') {
                alert('Введите имя');
                return;
            }
            
            if (name.length < 2) {
                alert('Имя слишком короткое (минимум 2 символа)');
                return;
            }
            
            // Проверка email
            if (email === '') {
                alert('Введите email');
                return;
            }
            
            // Проверка пароля
            if (password === '') {
                alert('Введите пароль');
                return;
            }
            
            if (password.length < 4) {
                alert('Пароль должен быть минимум 4 символа');
                return;
            }
            
            // Проверка подтверждения пароля
            if (password !== confirmPassword) {
                alert('Пароли не совпадают');
                return;
            }
            
            // Сохраняем пользователя в localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Проверяем, не существует ли уже такой email
            const userExists = users.some(user => user.email === email);
            if (userExists) {
                alert('Пользователь с таким email уже существует');
                return;
            }
            
            // Добавляем нового пользователя
            users.push({
                name: name,
                email: email,
                password: password // В реальном проекте нужно хешировать!
            });
            
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Регистрация успешна! Теперь войдите в аккаунт.');
            
            // Перенаправляем на страницу входа
            window.location.href = 'index.html';
        });
    }
    
    // ========== ЛОГИКА ВХОДА ==========
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем значения из полей
            const name = document.getElementById('loginName').value.trim();
            const password = document.getElementById('loginPassword').value;
            
            // Проверка полей
            if (name === '') {
                alert('Введите имя');
                return;
            }
            
            if (password === '') {
                alert('Введите пароль');
                return;
            }
            
            // Получаем список пользователей
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Ищем пользователя
            const user = users.find(user => user.name === name && user.password === password);
            
            if (user) {
                // Сохраняем информацию о текущем пользователе
                localStorage.setItem('currentUser', JSON.stringify(user));
                alert('Добро пожаловать, ' + user.name + '!');
                
                // Перенаправляем на страницу успеха
                window.location.href = 'about.html';
            } else {
                alert('Неверное имя или пароль');
            }
        });
    }
    
    // ========== ИНФОРМАЦИЯ НА СТРАНИЦЕ УСПЕХА ==========
    const successGrid = document.querySelector('.grid');
    if (successGrid && window.location.pathname.includes('about.html')) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (currentUser) {
            const h1 = successGrid.querySelector('h1');
            if (h1) {
                h1.innerHTML = `✅ Welcome, ${currentUser.name}!<br>You have successfully logged into your account.`;
            }
        }
    }
});