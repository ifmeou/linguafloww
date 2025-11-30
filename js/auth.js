function registerUser(userData) {
    const users = AppData.getUsers();
    
    if (users.find(user => user.email === userData.email)) {
        return { success: false, message: 'Пользователь с таким email уже существует' };
    }

    const newUser = {
        id: Date.now(),
        ...userData,
        createdAt: new Date().toISOString(),
        role: 'student',
        enrolledCourses: [],
        progress: {}
    };

    users.push(newUser);
    AppData.setUsers(users);
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    return { success: true, message: 'Регистрация успешна!', user: newUser };
}

function loginUser(email, password) {
    const users = AppData.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, message: 'Вход выполнен!', user };
    }
    
    return { success: false, message: 'Неверный email или пароль' };
}

function checkAuth() {
    return AppData.getCurrentUser();
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function validatePassword(password, confirmPassword) {
    if (password.length < 6) {
        return 'Пароль должен содержать минимум 6 символов';
    }
    if (password !== confirmPassword) {
        return 'Пароли не совпадают';
    }
    return null;
}

document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                firstName: document.getElementById('firstName').value.trim(),
                lastName: document.getElementById('lastName').value.trim(),
                email: document.getElementById('email').value.trim(),
                password: document.getElementById('password').value
            };
            
            const confirmPassword = document.getElementById('confirmPassword').value;
            const passwordError = validatePassword(formData.password, confirmPassword);
            
            if (passwordError) {
                showAlert(passwordError);
                return;
            }
            
            const result = registerUser(formData);
            
            if (result.success) {
                showAlert(result.message, 'success');
                setTimeout(() => {
                    window.location.href = 'profile.html';
                }, 1500);
            } else {
                showAlert(result.message);
            }
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const result = loginUser(email, password);
            
            if (result.success) {
                showAlert('Вход выполнен успешно!', 'success');
                console.log('User logged in:', result.user);
                
                setTimeout(() => {
                    const currentUser = AppData.getCurrentUser();
                    if (currentUser && currentUser.email === email) {
                        window.location.href = 'profile.html';
                    } else {
                        showAlert('Ошибка сохранения данных пользователя', 'danger');
                    }
                }, 1000);
            } else {
                showAlert(result.message);
            }
        });
    }
});

function showAlert(message, type = 'danger') {
    const container = document.getElementById('alertContainer') || document.body;
    const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    if (container.id === 'alertContainer') {
        container.innerHTML = alertHTML;
    } else {
        const div = document.createElement('div');
        div.innerHTML = alertHTML;
        container.appendChild(div.firstElementChild);
    }
}

function debugAuth() {
    console.log('Current user:', AppData.getCurrentUser());
    console.log('All users:', AppData.getUsers());
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}