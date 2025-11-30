function startFreeTrial() {
    window.location.href = 'register.html';
}

function viewTeacher(teacherId) {
    if (!checkAuth()) {
        window.location.href = 'login.html';
        return;
    }
    window.location.href = `teacher-detail.html?id=${teacherId}`;
}

function watchDemo() {
    const demoHTML = `
        <div class="modal fade" id="demoModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Пример урока</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center">
                        <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=450&fit=crop" 
                             class="img-fluid rounded-3 mb-3" alt="Пример урока">
                        <p class="text-muted">Так выглядят наши интерактивные уроки с репетиторами</p>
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

function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        console.log('Showing slide:', index);
        
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) {
            next = 0;
        }
        showSlide(next);
    }

    function startSlider() {
        console.log('Starting slider...');
        slideInterval = setInterval(nextSlide, 3000);
    }

    function stopSlider() {
        console.log('Stopping slider...');
        clearInterval(slideInterval);
    }

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            console.log('Indicator clicked:', index);
            stopSlider();
            showSlide(index);
            startSlider();
        });
    });

    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopSlider);
        sliderContainer.addEventListener('mouseleave', startSlider);
    }

    console.log('Initializing slider with', slides.length, 'slides');
    showSlide(0);
    startSlider();
}

    function initHomePage() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

    initHeroSlider();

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

    const animatedElements = document.querySelectorAll('.teacher-card, .step-card, .feature-highlight, .floating-card, .course-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });

    document.querySelectorAll('.btn-outline-accent').forEach(btn => {
        if (btn.textContent.includes('демо') || btn.textContent.includes('Демо')) {
            btn.addEventListener('click', watchDemo);
        }
    });

    document.querySelectorAll('.teacher-card, .course-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.transition = 'transform 0.3s ease';
        });
    });
}


let currentViewMode = 'grid';
function loadCourses() {
    const selectedLanguage = sessionStorage.getItem('selectedLanguage');
    let coursesToShow = AppData.courses;

    if (selectedLanguage) {
        coursesToShow = AppData.getCoursesByLanguage(selectedLanguage);
        const pageTitle = document.getElementById('pageTitle');
        const pageDescription = document.getElementById('pageDescription');
        
        if (pageTitle) {
            pageTitle.textContent = `Курсы ${selectedLanguage} языка`;
        }
        if (pageDescription) {
            pageDescription.textContent = `Все программы по изучению ${selectedLanguage}`;
        }
        const languageFilterHeader = document.getElementById('languageFilterHeader');
        if (languageFilterHeader) {
            languageFilterHeader.innerHTML = `
                <div class="row">
                    <div class="col-12 text-center">
                        <button class="btn btn-outline-accent btn-lg" onclick="showAllLanguages()">
                            <i class="fas fa-globe me-2"></i>Показать все языки
                        </button>
                    </div>
                </div>
            `;
        }

        const languageFilter = document.getElementById('languageFilter');
        if (languageFilter) {
            languageFilter.value = selectedLanguage;
        }
    }

    displayCourses(coursesToShow);
    setupFilters();
    updateResultsCount(coursesToShow.length);
    
    initCoursesPageAnimations();
}

function initCoursesPageAnimations() {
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
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
}

function displayCourses(courses) {
    const container = document.getElementById('coursesContainer');
    if (!container) return;
    
    if (!courses || courses.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="fw-bold text-accent mb-3">Курсы не найдены</h4>
                <p class="text-muted mb-4">Попробуйте изменить параметры фильтрации</p>
                <button class="btn btn-gradient px-4 py-2" onclick="resetFilters()">
                    <i class="fas fa-redo me-2"></i>Сбросить фильтры
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = courses.map(course => {
        const user = AppData.getCurrentUser();
        const isEnrolled = user && user.enrolledCourses && user.enrolledCourses.includes(course.id);
        const progress = user && user.progress && user.progress[course.id];
        const progressPercent = progress ? 
            Math.round((progress.completedLessons.length / course.lessons) * 100) : 0;

        if (currentViewMode === 'grid') {
            return `
                <div class="col-lg-4 col-md-6">
                    <div class="card course-card border-0 shadow-sm h-100 hover-lift">
                        <div class="course-image rounded-top" style="background-image: url('${course.image}')"></div>
                        <div class="card-body p-4">
                            <div class="d-flex justify-content-between align-items-start mb-3">
                                <span class="badge bg-accent text-white">${course.language}</span>
                                <span class="badge bg-accent-light text-accent">${getLevelText(course.level)}</span>
                            </div>
                            <h5 class="card-title fw-bold mb-3">${course.title}</h5>
                            <p class="card-text text-muted mb-4">${course.description}</p>
                            
                            <div class="course-meta mb-4">
                                <div class="d-flex align-items-center mb-2">
                                    <i class="fas fa-user-graduate text-accent me-2"></i>
                                    <small class="text-muted">${course.teacher}</small>
                                </div>
                                <div class="d-flex align-items-center">
                                    <i class="fas fa-play-circle text-accent me-2"></i>
                                    <small class="text-muted">${course.lessons} уроков • ${course.duration}</small>
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center mb-4">
                                <div class="rating">
                                    ${generateStars(course.rating)}
                                    <span class="ms-1 small fw-medium">${course.rating}</span>
                                </div>
                                <small class="text-muted">${course.students} студентов</small>
                            </div>

                            ${isEnrolled ? `
                                <div class="progress mb-3" style="height: 6px;">
                                    <div class="progress-bar bg-accent" style="width: ${progressPercent}%"></div>
                                </div>
                                <small class="text-muted d-block mb-3">Прогресс: ${progressPercent}%</small>
                            ` : ''}

                            <div class="d-flex justify-content-between align-items-center">
                                <strong class="text-accent fs-5">
                                    ${course.price === 0 ? 'Бесплатно' : course.price.toLocaleString() + '₽'}
                                </strong>
                                ${isEnrolled ? 
                                    `<button class="btn btn-accent btn-sm px-4" onclick="continueCourse(${course.id})">
                                        <i class="fas fa-play me-1"></i>Продолжить
                                    </button>` :
                                    `<button class="btn btn-accent btn-sm px-4" onclick="viewCourseDetail(${course.id})">
                                        ${course.price === 0 ? 'Начать' : 'Подробнее'}
                                    </button>`
                                }
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="col-12">
                    <div class="card course-card border-0 shadow-sm hover-lift">
                        <div class="row g-0">
                            <div class="col-md-3">
                                <div class="course-image h-100 rounded-start" style="background-image: url('${course.image}')"></div>
                            </div>
                            <div class="col-md-9">
                                <div class="card-body p-4">
                                    <div class="row h-100">
                                        <div class="col-md-8 d-flex flex-column">
                                            <div class="d-flex justify-content-between align-items-start mb-3">
                                                <span class="badge bg-accent text-white">${course.language}</span>
                                                <span class="badge bg-accent-light text-accent">${getLevelText(course.level)}</span>
                                            </div>
                                            <h5 class="card-title fw-bold mb-3">${course.title}</h5>
                                            <p class="card-text text-muted mb-4 flex-grow-1">${course.description}</p>
                                            
                                            <div class="course-meta mb-3">
                                                <div class="d-flex align-items-center mb-2">
                                                    <i class="fas fa-user-graduate text-accent me-2"></i>
                                                    <small class="text-muted">${course.teacher}</small>
                                                </div>
                                                <div class="d-flex align-items-center">
                                                    <i class="fas fa-play-circle text-accent me-2"></i>
                                                    <small class="text-muted">${course.lessons} уроков • ${course.duration}</small>
                                                </div>
                                            </div>

                                            <div class="d-flex align-items-center mt-auto">
                                                <div class="rating me-4">
                                                    ${generateStars(course.rating)}
                                                    <span class="ms-1 small fw-medium">${course.rating}</span>
                                                </div>
                                                <small class="text-muted">${course.students} студентов</small>
                                            </div>
                                        </div>
                                        <div class="col-md-4 d-flex flex-column justify-content-between text-end">
                                            ${isEnrolled ? `
                                                <div>
                                                    <div class="progress mb-2" style="height: 6px;">
                                                        <div class="progress-bar bg-accent" style="width: ${progressPercent}%"></div>
                                                    </div>
                                                    <small class="text-muted d-block mb-3">Прогресс: ${progressPercent}%</small>
                                                </div>
                                            ` : ''}
                                            
                                            <div class="mb-4">
                                                <strong class="text-accent fs-4">
                                                    ${course.price === 0 ? 'Бесплатно' : course.price.toLocaleString() + '₽'}
                                                </strong>
                                            </div>
                                            
                                            ${isEnrolled ? 
                                                `<button class="btn btn-accent w-100 py-2" onclick="continueCourse(${course.id})">
                                                    <i class="fas fa-play me-1"></i>Продолжить обучение
                                                </button>` :
                                                `<button class="btn btn-accent w-100 py-2" onclick="viewCourseDetail(${course.id})">
                                                    ${course.price === 0 ? 'Начать обучение' : 'Записаться на курс'}
                                                </button>`
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }).join('');
}

function getLevelText(level) {
    const levels = {
        'beginner': 'Начальный',
        'intermediate': 'Средний', 
        'advanced': 'Продвинутый'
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

function setupFilters() {
    const filters = ['languageFilter', 'levelFilter', 'typeFilter', 'priceFilter', 'sortFilter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function applyFilters() {
    const language = document.getElementById('languageFilter')?.value || '';
    const level = document.getElementById('levelFilter')?.value || '';
    const type = document.getElementById('typeFilter')?.value || '';
    const price = document.getElementById('priceFilter')?.value || '';
    const sort = document.getElementById('sortFilter')?.value || 'popular';

    let filteredCourses = AppData.courses;
    if (language) {
        filteredCourses = filteredCourses.filter(course => course.language === language);
    }

    if (level) {
        filteredCourses = filteredCourses.filter(course => course.level === level);
    }

    if (type) {
        filteredCourses = filteredCourses.filter(course => course.type === type);
    }

    if (price === 'free') {
        filteredCourses = filteredCourses.filter(course => course.price === 0);
    } else if (price === 'paid') {
        filteredCourses = filteredCourses.filter(course => course.price > 0);
    }

    if (sort === 'new') {
        filteredCourses.sort((a, b) => b.id - a.id);
    } else if (sort === 'price-low') {
        filteredCourses.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        filteredCourses.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
        filteredCourses.sort((a, b) => b.rating - a.rating);
    }

    displayCourses(filteredCourses);
    updateResultsCount(filteredCourses.length);
}

function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Найдено курсов: ${count}`;
    }
}

function resetFilters() {
    const languageFilter = document.getElementById('languageFilter');
    const levelFilter = document.getElementById('levelFilter');
    const typeFilter = document.getElementById('typeFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (languageFilter) languageFilter.value = '';
    if (levelFilter) levelFilter.value = '';
    if (typeFilter) typeFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (sortFilter) sortFilter.value = 'popular';
    
    applyFilters();
}

function setViewMode(mode) {
    currentViewMode = mode;
    document.querySelectorAll('.btn-group .btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    applyFilters();
}

function viewCourseDetail(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

function continueCourse(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

function showAllLanguages() {
    sessionStorage.removeItem('selectedLanguage');
    window.location.reload();
}

if (window.location.pathname.includes('courses.html')) {
    document.addEventListener('DOMContentLoaded', loadCourses);
}

// Автоматическая инициализация при загрузке страницы
if (document.querySelector('.hero-slider')) {
    document.addEventListener('DOMContentLoaded', initHomePage);
}

