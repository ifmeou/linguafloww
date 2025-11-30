const AppData = {
    courses: [
        // АНГЛИЙСКИЙ ЯЗЫК
        {
            id: 1,
            title: "Английский для начинающих",
            description: "Основы грамматики и лексики для старта. Идеально для тех, кто только начинает изучать язык.",
            price: 0,
            level: "beginner",
            type: "general",
            language: "Английский",
            languageCode: "en",
            lessons: 24,
            duration: "12 недель",
            image: "img/lang/англ.jpg",
            teacher: "Анна Иванова",
            teacherBio: "Опытный преподаватель с 10-летним стажем",
            rating: 4.8,
            students: 1250,
            lessonsList: [
                { id: 1, title: "Алфавит и произношение", duration: "15 мин", type: "video", completed: false },
                { id: 2, title: "Основные глаголы", duration: "20 мин", type: "video", completed: false }
            ]
        },
        {
            id: 2,
            title: "Бизнес английский",
            description: "Деловая переписка, переговоры и презентации на английском языке.",
            price: 14900,
            level: "intermediate",
            type: "business",
            language: "Английский",
            languageCode: "en",
            lessons: 36,
            duration: "16 недель",
            image: "img/lang/англ.jpg",
            teacher: "Майкл Джонсон",
            teacherBio: "Бизнес-тренер с международным опытом",
            rating: 4.9,
            students: 890,
            lessonsList: []
        },

        // ИСПАНСКИЙ ЯЗЫК
        {
            id: 3,
            title: "Испанский с нуля",
            description: "Изучите красивый испанский язык с преподавателем-носителем из Мадрида.",
            price: 0,
            level: "beginner",
            type: "general",
            language: "Испанский",
            languageCode: "es",
            lessons: 30,
            duration: "15 недель",
            image: "img/lang/испанский.jpg",
            teacher: "Карлос Санчес",
            teacherBio: "Носитель языка из Мадрида",
            rating: 4.7,
            students: 720,
            lessonsList: [
                { id: 1, title: "Испанский алфавит", duration: "18 мин", type: "video", completed: false },
                { id: 2, title: "Основные приветствия", duration: "22 мин", type: "video", completed: false }
            ]
        },
        {
            id: 4,
            title: "Разговорный испанский",
            description: "Научитесь свободно общаться на повседневные темы на испанском языке.",
            price: 12900,
            level: "intermediate",
            type: "conversation",
            language: "Испанский",
            languageCode: "es",
            lessons: 28,
            duration: "14 недель",
            image: "img/lang/испанский.jpg",
            teacher: "Мария Гарсия",
            teacherBio: "Преподаватель из Барселоны",
            rating: 4.8,
            students: 540,
            lessonsList: []
        },

        // ФРАНЦУЗСКИЙ ЯЗЫК
        {
            id: 5,
            title: "Французский для начинающих",
            description: "Окунитесь в мир французского языка и культуры с нашим базовым курсом.",
            price: 0,
            level: "beginner",
            type: "general",
            language: "Французский",
            languageCode: "fr",
            lessons: 32,
            duration: "16 недель",
            image: "img/lang/франц.jpg",
            teacher: "Софи Дюпон",
            teacherBio: "Преподаватель из Парижа",
            rating: 4.6,
            students: 610,
            lessonsList: [
                { id: 1, title: "Французское произношение", duration: "20 мин", type: "video", completed: false },
                { id: 2, title: "Базовые фразы", duration: "25 мин", type: "video", completed: false }
            ]
        },
        {
            id: 6,
            title: "Французский для путешествий",
            description: "Подготовьтесь к поездке во Францию - основные фразы и культурные особенности.",
            price: 8900,
            level: "beginner",
            type: "travel",
            language: "Французский",
            languageCode: "fr",
            lessons: 20,
            duration: "10 недель",
            image: "img/lang/франц.jpg",
            teacher: "Пьер Леблан",
            teacherBio: "Гид-переводчик с 8-летним опытом",
            rating: 4.9,
            students: 380,
            lessonsList: []
        },

        // НЕМЕЦКИЙ ЯЗЫК
        {
            id: 7,
            title: "Немецкий с нуля",
            description: "Освойте немецкий язык - от алфавита до базовых диалогов.",
            price: 0,
            level: "beginner",
            type: "general",
            language: "Немецкий",
            languageCode: "de",
            lessons: 26,
            duration: "13 недель",
            image: "img/lang/немецкий.jpg",
            teacher: "Томас Мюллер",
            teacherBio: "Преподаватель из Берлина",
            rating: 4.5,
            students: 490,
            lessonsList: [
                { id: 1, title: "Немецкий алфавит", duration: "16 мин", type: "video", completed: false },
                { id: 2, title: "Артикли и падежи", duration: "28 мин", type: "video", completed: false }
            ]
        },
        {
            id: 8,
            title: "Немецкий для карьеры",
            description: "Специализированный курс для работы в немецких компаниях.",
            price: 16900,
            level: "intermediate",
            type: "business",
            language: "Немецкий",
            languageCode: "de",
            lessons: 40,
            duration: "20 недель",
            image: "img/lang/немецкий.jpg",
            teacher: "Юлия Шмидт",
            teacherBio: "HR специалист с опытом в международных компаниях",
            rating: 4.7,
            students: 290,
            lessonsList: []
        },

        // КИТАЙСКИЙ ЯЗЫК
        {
            id: 9,
            title: "Китайский для начинающих",
            description: "Погрузитесь в изучение одного из самых востребованных языков мира.",
            price: 11900,
            level: "beginner",
            type: "general",
            language: "Китайский",
            languageCode: "zh",
            lessons: 35,
            duration: "18 недель",
            image: "img/lang/китай.jpg",
            teacher: "Ли Вэй",
            teacherBio: "Носитель языка из Пекина",
            rating: 4.8,
            students: 320,
            lessonsList: [
                { id: 1, title: "Основы иероглифов", duration: "30 мин", type: "video", completed: false },
                { id: 2, title: "Тоны в китайском", duration: "25 мин", type: "video", completed: false }
            ]
        },

        // ЯПОНСКИЙ ЯЗЫК
        {
            id: 10,
            title: "Японский язык: основы",
            description: "Изучите японскую письменность и базовые разговорные фразы.",
            price: 13900,
            level: "beginner",
            type: "general",
            language: "Японский",
            languageCode: "ja",
            lessons: 38,
            duration: "19 недель",
            image: "img/lang/япон.jpg",
            teacher: "Юки Танака",
            teacherBio: "Преподаватель из Токио",
            rating: 4.9,
            students: 270,
            lessonsList: [
                { id: 1, title: "Хирагана и катакана", duration: "35 мин", type: "video", completed: false },
                { id: 2, title: "Базовые иероглифы", duration: "28 мин", type: "video", completed: false }
            ]
        }
    ],
    getAvailableLanguages() {
        const languages = [...new Set(this.courses.map(course => course.language))];
        return languages;
    },
    getCoursesByLanguage(language) {
        return this.courses.filter(course => course.language === language);
    },

    getCoursesByLevel(level) {
        return this.courses.filter(course => course.level === level);
    },

    getUsers() {
        return JSON.parse(localStorage.getItem('linguaUsers') || '[]');
    },
    
    setUsers(users) {
        localStorage.setItem('linguaUsers', JSON.stringify(users));
    },
    
    getCourseById(id) {
        return this.courses.find(course => course.id === parseInt(id));
    },

    enrollUser(courseId) {
        const user = this.getCurrentUser();
        if (!user) return false;

        if (!user.enrolledCourses) user.enrolledCourses = [];
        if (!user.enrolledCourses.includes(courseId)) {
            user.enrolledCourses.push(courseId);
            if (!user.progress) user.progress = {};
            user.progress[courseId] = {
                completedLessons: [],
                currentLesson: 1,
                startedAt: new Date().toISOString()
            };
            this.updateUser(user);
            return true;
        }
        return false;
    },

    completeLesson(courseId, lessonId) {
        const user = this.getCurrentUser();
        if (!user || !user.progress || !user.progress[courseId]) return false;

        const progress = user.progress[courseId];
        if (!progress.completedLessons.includes(lessonId)) {
            progress.completedLessons.push(lessonId);
            this.updateUser(user);
            return true;
        }
        return false;
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },

    updateUser(updatedUser) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            users[index] = updatedUser;
            this.setUsers(users);
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        }
    },

    getUserCourses() {
        const user = this.getCurrentUser();
        if (!user || !user.enrolledCourses) return [];
        return user.enrolledCourses.map(courseId => 
            this.getCourseById(courseId)
        ).filter(course => course !== undefined);
    }
};