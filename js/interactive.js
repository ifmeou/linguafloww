function loadLanguagesSection() {
    const container = document.getElementById('languagesContainer');
    if (!container) return;

    const languages = AppData.getAvailableLanguages();
    const languageStats = {
        'Английский': { students: 3250, courses: 4, color: '#2563eb' },
        'Испанский': { students: 1260, courses: 3, color: '#dc2626' },
        'Французский': { students: 990, courses: 2, color: '#7c3aed' },
        'Немецкий': { students: 780, courses: 2, color: '#059669' },
        'Китайский': { students: 320, courses: 1, color: '#ea580c' },
        'Японский': { students: 270, courses: 1, color: '#b91c1c' }
    };

    container.innerHTML = languages.map((language, index) => {
        const stats = languageStats[language] || { students: 0, courses: 0, color: '#6b7280' };
        const courses = AppData.getCoursesByLanguage(language);
        const freeCourses = courses.filter(course => course.price === 0).length;

        return `
            <div class="col-lg-4 col-md-6 fade-in" style="animation-delay: ${index * 0.1}s">
                <div class="card language-card border-0 shadow-sm h-100">
                    <div class="card-body text-center p-4">
                        <div class="language-icon mb-3" style="background: ${stats.color}">
                            ${getLanguageFlag(language)}
                        </div>
                        <h5 class="card-title">${language}</h5>
                        <p class="card-text text-muted small mb-3">
                            ${courses.length} курсов • ${freeCourses} бесплатных
                        </p>
                        <div class="language-stats mb-3">
                            <div class="d-flex justify-content-around small text-muted">
                                <span>${stats.students}+ студентов</span>
                                <span>${stats.courses} программ</span>
                            </div>
                        </div>
                        <button class="btn btn-outline-primary btn-sm w-100" onclick="viewLanguageCourses('${language}')">
                            Смотреть курсы
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}
function getLanguageFlag(language) {
    const flags = {
        'Английский': '🇬🇧',
        'Испанский': '🇪🇸',
        'Французский': '🇫🇷',
        'Немецкий': '🇩🇪',
        'Китайский': '🇨🇳',
        'Японский': '🇯🇵'
    };
    return flags[language] || '🌍';
}

function viewLanguageCourses(language) {
    sessionStorage.setItem('selectedLanguage', language);
    window.location.href = 'courses.html';
}
document.addEventListener('DOMContentLoaded', () => {
    new InteractiveUI();
    loadLanguagesSection(); 
});