let currentCourse = null;

function loadCourseDetail() {
    if (!checkAuth()) {
        window.location.href = 'login.html';
        return;
        console.log('Пользователь не авторизован, но может просматривать курс');
    }

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');
    
    if (!courseId) {
        window.location.href = 'courses.html';
        return;
    }

    currentCourse = AppData.getCourseById(courseId);
    if (!currentCourse) {
        window.location.href = 'courses.html';
        return;
    }

    displayCourseHeader();
    displayLessons();
    updateProgress();
    displayTeacherInfo();
    updateCourseDetails();
}

function displayCourseHeader() {
    const container = document.getElementById('courseHeader');
    const user = AppData.getCurrentUser();
    const isEnrolled = user.enrolledCourses && user.enrolledCourses.includes(currentCourse.id);

    container.innerHTML = `
        <div class="row align-items-center">
            <div class="col-lg-8">
                <div class="badge bg-light text-accent mb-3 px-3 py-2 rounded-pill">
                    <i class="fas fa-graduation-cap me-2"></i>${currentCourse.language}
                </div>
                <h1 class="display-5 fw-bold mb-3 gradient-text">${currentCourse.title}</h1>
                <p class="lead mb-4 fs-5 text-muted">${currentCourse.description}</p>
                
                <div class="d-flex flex-wrap gap-3 mb-4">
                    <span class="badge bg-accent text-white fs-6">${getLevelText(currentCourse.level)}</span>
                    <span class="badge bg-accent-light text-accent fs-6">${currentCourse.lessons} уроков</span>
                    <span class="badge bg-accent-light text-accent fs-6">${currentCourse.duration}</span>
                </div>

                <div class="d-flex align-items-center mb-4">
                    <div class="rating me-3">
                        ${generateStars(currentCourse.rating)}
                        <span class="ms-2 fw-semibold">${currentCourse.rating}</span>
                    </div>
                    <small class="text-muted">${currentCourse.students} студентов</small>
                </div>

                ${!isEnrolled ? `
                    <div class="d-flex flex-wrap gap-3">
                        <button class="btn btn-gradient btn-lg px-5 py-3" onclick="enrollInCourse(${currentCourse.id})">
                            <i class="fas fa-shopping-cart me-2"></i>
                            ${currentCourse.price === 0 ? 'Начать бесплатно' : `Купить за ${currentCourse.price.toLocaleString()}₽`}
                        </button>
                        <button class="btn btn-outline-accent btn-lg px-5 py-3" onclick="watchCourseDemo()">
                            <i class="fas fa-play-circle me-2"></i>Смотреть демо
                        </button>
                    </div>
                ` : `
                    <div class="d-flex flex-wrap gap-3">
                        <button class="btn btn-accent btn-lg px-5 py-3" onclick="startLearning()">
                            <i class="fas fa-play me-2"></i>Продолжить обучение
                        </button>
                    </div>
                `}
            </div>
            
            <div class="col-lg-4 text-center">
                <div class="floating-card bg-white p-4 rounded-4 shadow-lg">
                    <img src="${currentCourse.image}" class="img-fluid rounded-4 mb-4" alt="${currentCourse.title}">
                    <div class="stats-grid">
                        <div class="stat-item text-center">
                            <div class="h4 fw-bold text-accent mb-1">${currentCourse.lessons}</div>
                            <div class="text-muted">уроков</div>
                        </div>
                        <div class="stat-item text-center">
                            <div class="h4 fw-bold text-accent mb-1">${currentCourse.rating}</div>
                            <div class="text-muted">рейтинг</div>
                        </div>
                        <div class="stat-item text-center">
                            <div class="h4 fw-bold text-accent mb-1">${currentCourse.students}+</div>
                            <div class="text-muted">студентов</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function displayLessons() {
    const container = document.getElementById('lessonsList');
    const user = AppData.getCurrentUser();
    const progress = user.progress && user.progress[currentCourse.id];
    const completedLessons = progress ? progress.completedLessons : [];

    if (!currentCourse.lessonsList || currentCourse.lessonsList.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-book fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">Уроки скоро будут добавлены</h5>
                <p class="text-muted">Мы активно работаем над созданием контента</p>
            </div>
        `;
        return;
    }

    container.innerHTML = currentCourse.lessonsList.map((lesson, index) => {
        const isCompleted = completedLessons.includes(lesson.id);
        const isCurrent = progress && progress.currentLesson === lesson.id;

        return `
            <div class="lesson-item d-flex align-items-center p-4 border-bottom ${isCurrent ? 'bg-accent-extra-light' : ''}">
                <div class="lesson-order me-4">
                    <div class="lesson-number bg-${isCompleted ? 'accent' : 'light'} text-${isCompleted ? 'white' : 'muted'} rounded-circle d-flex align-items-center justify-content-center"
                         style="width: 40px; height: 40px; font-weight: 600;">
                        ${isCompleted ? '<i class="fas fa-check"></i>' : index + 1}
                    </div>
                </div>
                <div class="flex-grow-1">
                    <h6 class="mb-2 ${isCompleted ? 'text-muted' : 'fw-semibold'}">
                        ${lesson.title}
                        ${isCurrent ? '<span class="badge bg-accent ms-2">Текущий</span>' : ''}
                    </h6>
                    <div class="d-flex align-items-center text-muted">
                        <small class="me-3">
                            <i class="fas fa-clock me-1"></i>${lesson.duration}
                        </small>
                        <small>
                            <i class="fas fa-${getLessonIcon(lesson.type)} me-1"></i>${getLessonType(lesson.type)}
                        </small>
                    </div>
                </div>
                <div>
                    <button class="btn btn-sm ${isCompleted ? 'btn-outline-accent' : 'btn-accent'} px-4" 
                            onclick="startLesson(${lesson.id})" 
                            ${!user.enrolledCourses.includes(currentCourse.id) ? 'disabled' : ''}>
                        ${isCompleted ? '<i class="fas fa-redo me-1"></i>Повторить' : '<i class="fas fa-play me-1"></i>Начать'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getLessonIcon(type) {
    const icons = {
        'video': 'play-circle',
        'practice': 'tasks',
        'test': 'question-circle',
        'conversation': 'comments'
    };
    return icons[type] || 'file-alt';
}

function getLessonType(type) {
    const types = {
        'video': 'Видеоурок',
        'practice': 'Практика', 
        'test': 'Тестирование',
        'conversation': 'Разговорная практика'
    };
    return types[type] || 'Урок';
}

function updateProgress() {
    const user = AppData.getCurrentUser();
    const progress = user.progress && user.progress[currentCourse.id];
    
    if (progress) {
        const progressPercent = Math.round((progress.completedLessons.length / currentCourse.lessons) * 100);
        document.getElementById('courseProgress').style.width = `${progressPercent}%`;
        document.getElementById('progressText').textContent = `${progressPercent}% завершено`;
    }
}

function displayTeacherInfo() {
    const container = document.getElementById('teacherInfo');
    container.innerHTML = `
        <div class="d-flex align-items-start">
            <div class="teacher-avatar bg-accent text-white rounded-3 d-flex align-items-center justify-content-center me-4 flex-shrink-0"
                 style="width: 70px; height: 70px; font-size: 1.5rem; font-weight: 600;">
                ${currentCourse.teacher.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
                <h6 class="fw-bold mb-2">${currentCourse.teacher}</h6>
                <p class="text-muted mb-3">${currentCourse.teacherBio || 'Опытный преподаватель с международной сертификацией'}</p>
                <div class="d-flex align-items-center text-muted">
                    <small><i class="fas fa-star text-warning me-1"></i>4.9</small>
                    <small class="ms-3"><i class="fas fa-user-graduate me-1"></i>500+ студентов</small>
                </div>
            </div>
        </div>
    `;
}

function updateCourseDetails() {
    document.getElementById('courseDuration').textContent = currentCourse.duration;
    document.getElementById('courseLessons').textContent = currentCourse.lessons;
    document.getElementById('courseLevel').textContent = getLevelText(currentCourse.level);
    document.getElementById('courseStudents').textContent = currentCourse.students + '+';
}

function enrollInCourse(courseId) {
    if (AppData.enrollUser(courseId)) {
        showNotification('Вы успешно записались на курс!', 'success');
        setTimeout(() => {
            loadCourseDetail(); 
        }, 1500);
    }
}

function startLesson(lessonId) {
    const user = AppData.getCurrentUser();
    if (!user.enrolledCourses.includes(currentCourse.id)) {
        showNotification('Сначала запишитесь на курс!', 'warning');
        return;
    }

    const lesson = currentCourse.lessonsList.find(l => l.id === lessonId);
    showNotification(`Начало урока: "${lesson.title}"`, 'info');
    
    
    setTimeout(() => {
        if (AppData.completeLesson(currentCourse.id, lessonId)) {
            showNotification('Урок завершен!', 'success');
            displayLessons();
            updateProgress();
        }
    }, 2000);
}

function getLessonTitle(lessonId) {
    const lesson = currentCourse.lessonsList.find(l => l.id === lessonId);
    return lesson ? lesson.title : 'Урок';
}

function startLearning() {
    const user = AppData.getCurrentUser();
    if (!user.enrolledCourses.includes(currentCourse.id)) {
        enrollInCourse(currentCourse.id);
        return;
    }

    
    const progress = user.progress[currentCourse.id];
    const nextLesson = currentCourse.lessonsList.find(lesson => 
        !progress.completedLessons.includes(lesson.id)
    );

    if (nextLesson) {
        startLesson(nextLesson.id);
    } else {
        showNotification('Поздравляем! Все уроки пройдены! 🎉', 'success');
    }
}

function watchCourseDemo() {
    const demoHTML = `
        <div class="modal fade" id="demoModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Демо урока: ${currentCourse.title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <img src="${currentCourse.image}" class="img-fluid rounded-3 mb-3" alt="Демо урока">
                        <p class="text-muted">Ознакомьтесь с форматом наших интерактивных уроков</p>
                        <div class="d-flex justify-content-center gap-3 mt-4">
                            <button class="btn btn-gradient" onclick="enrollInCourse(${currentCourse.id})">
                                <i class="fas fa-play me-2"></i>Начать обучение
                            </button>
                            <button class="btn btn-outline-accent" data-bs-dismiss="modal">
                                Позже
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    if (!document.getElementById('demoModal')) {
        document.body.insertAdjacentHTML('beforeend', demoHTML);
    }
    
    const demoModal = new bootstrap.Modal(document.getElementById('demoModal'));
    demoModal.show();
}

function goBack() {
    window.location.href = 'courses.html';
}

function getLevelText(level) {
    const levels = {
        'beginner': 'Начальный (A1-A2)',
        'intermediate': 'Средний (B1-B2)', 
        'advanced': 'Продвинутый (C1-C2)'
    };
    return levels[level] || level;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '<i class="far fa-star text-warning"></i>';
    }
    return stars;
}

function initCourseDetailAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.floating-card, .lesson-item, .card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    loadCourseDetail();
    setTimeout(initCourseDetailAnimations, 100);
});