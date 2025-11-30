const teachersData = [
    {
        id: 1,
        name: "Анна Иванова",
        language: "Английский",
        experience: "5 лет",
        image: "img/teachers/t2.jpg",
        price: 1500
    },
    {
        id: 2,
        name: "Мария Гарсия",
        language: "Испанский", 
        experience: "4 года",
        image: "img/teachers/t1.jpg",
        price: 1400
    },
    {
        id: 3,
        name: "Софи Дюпон",
        language: "Французский",
        experience: "6 лет",
        image: "img/teachers/t3.jpg",
        price: 1600
    },
    {
        id: 4,
        name: "Томас Мюллер",
        language: "Немецкий",
        experience: "3 года",
        image: "img/teachers/t5.jpg",
        price: 1300
    },
    {
        id: 5,
        name: "Ли Вэй",
        language: "Китайский",
        experience: "4 года",
        image: "img/teachers/t4.jpg",
        price: 1450
    }
];

function loadTeachers() {
    console.log('Loading teachers...');
    displayTeachers(teachersData);
}

function displayTeachers(teachers) {
    const container = document.getElementById('teachersContainer');
    if (!container) {
        console.log('Container not found, retrying...');
        setTimeout(() => displayTeachers(teachers), 100);
        return;
    }

    console.log('Displaying teachers...');
    container.innerHTML = teachers.map(teacher => {
        return `
            <div class="col-lg-6">
                <div class="card teacher-card border-0 shadow-sm h-100">
                    <div class="row g-0 h-100">
                        <div class="col-md-4">
                            <div class="teacher-photo h-100" style="background-image: url('${teacher.image}')">
                                <div class="teacher-country-badge">
                                    <small class="bg-dark text-white px-2 py-1 rounded">${teacher.language}</small>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-8">
                            <div class="card-body p-4 d-flex flex-column h-100">
                                <div class="mb-3">
                                    <h5 class="card-title fw-bold mb-2">${teacher.name}</h5>
                                    <span class="badge bg-accent text-white">${teacher.language}</span>
                                </div>
                                
                                <div class="teacher-stats mb-3">
                                    <div class="row text-center">
                                        <div class="col-6">
                                            <div class="h6 fw-bold text-accent mb-1">${teacher.experience}</div>
                                            <small class="text-muted">опыт</small>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="d-flex justify-content-between align-items-center mt-auto">
                                    <strong class="text-accent fs-5">${teacher.price}₽/урок</strong>
                                    <button class="btn btn-accent btn-sm" onclick="selectTeacher(${teacher.id})">
                                        <i class="fas fa-calendar me-1"></i>Записаться
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    console.log('Teachers displayed!');
}

function selectTeacher(teacherId) {
    const teacher = teachersData.find(t => t.id === teacherId);
    if (teacher) {
        showNotification(`Запись на урок с ${teacher.name}`, 'info');
    }
}

function showMoreTeachers() {
    showNotification('Скоро добавим больше преподавателей!', 'info');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 1060;
        min-width: 300px;
    `;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}


if (window.location.pathname.includes('teachers.html')) {

    loadTeachers();
    
    document.addEventListener('DOMContentLoaded', loadTeachers);
    
    if (document.readyState === 'complete') {
        loadTeachers();
    }
}
