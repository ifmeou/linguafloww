async function loadProfile() {
    const user = AppData.getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    document.getElementById('userInitials').textContent = 
        (user.firstName[0] + user.lastName[0]).toUpperCase();
    document.getElementById('userName').textContent = 
        `${user.firstName} ${user.lastName}`;
    document.getElementById('userEmail').textContent = user.email;
    displayEnrolledCourses();
    updateUserStats();
}

function displayEnrolledCourses() {
    const container = document.getElementById('enrolledCourses');
    const userCourses = AppData.getUserCourses();
    
    if (userCourses.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-book fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">Вы еще не записались ни на один курс</h5>
                <p class="text-muted mb-4">Найдите подходящий курс и начните обучение</p>
                <a href="courses.html" class="btn btn-gradient">
                    <i class="fas fa-search me-2"></i>Найти курсы
                </a>
            </div>
        `;
        return;
    }

    container.innerHTML = userCourses.map(course => {
        const progress = AppData.getCurrentUser().progress[course.id];
        const progressPercent = progress ? 
            Math.round((progress.completedLessons.length / course.lessons) * 100) : 0;

        return `
            <div class="course-item card border-0 shadow-sm mb-3 hover-lift">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-md-2">
                            <img src="${course.image}" alt="${course.title}" 
                                 class="rounded-3 w-100" style="height: 80px; object-fit: cover;">
                        </div>
                        <div class="col-md-6">
                            <h6 class="fw-bold mb-1">${course.title}</h6>
                            <div class="d-flex flex-wrap gap-2 mb-2">
                                <span class="badge bg-primary">${course.language}</span>
                                <span class="badge bg-secondary">${getLevelText(course.level)}</span>
                            </div>
                            <small class="text-muted">
                                <i class="fas fa-user-graduate me-1"></i>${course.teacher} • 
                                <i class="fas fa-play-circle me-1"></i>${course.lessons} уроков
                            </small>
                        </div>
                        <div class="col-md-2 text-center">
                            <div class="progress mb-2 mx-auto" style="width: 60px; height: 6px;">
                                <div class="progress-bar bg-accent" style="width: ${progressPercent}%"></div>
                            </div>
                            <small class="text-muted d-block">${progressPercent}%</small>
                        </div>
                        <div class="col-md-2 text-end">
                            <button class="btn btn-accent btn-sm" onclick="continueCourse(${course.id})">
                                <i class="fas fa-play me-1"></i>Продолжить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateUserStats() {
    const userCourses = AppData.getUserCourses();
    const user = AppData.getCurrentUser();
    document.getElementById('coursesCount').textContent = userCourses.length;
    
    let totalLessons = 0;
    let completedLessons = 0;
    
    userCourses.forEach(course => {
        totalLessons += course.lessons;
        const progress = user.progress[course.id];
        if (progress) {
            completedLessons += progress.completedLessons.length;
        }
    });
    
    document.getElementById('lessonsCount').textContent = totalLessons;
    document.getElementById('totalLessons').textContent = totalLessons;
    document.getElementById('completedLessons').textContent = completedLessons;
    
    const progressAvg = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    document.getElementById('progressAvg').textContent = `${progressAvg}%`;
    document.getElementById('successRate').textContent = `${progressAvg}%`;
}

function getLevelText(level) {
    const levels = {
        'beginner': 'Начальный',
        'intermediate': 'Средний', 
        'advanced': 'Продвинутый'
    };
    return levels[level] || level;
}

function continueCourse(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

document.addEventListener('DOMContentLoaded', loadProfile);