
// Cache the permanent empire flag locally after its first successful download.
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(error => {
            console.warn('Flag cache service worker could not be registered:', error);
        });
    });
}

// ========================================
// SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL =
    'https://qeiospslkykwdrbgflzb.supabase.co';

const SUPABASE_KEY =
    'sb_publishable_HuG7VQQDL5hbhM3zwvOJIA_w0sE5H1V';

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// ========================================
// TRANSLATIONS
// ========================================

const ABOUT_TEXT = {
    en: {
        backToMap: 'BACK TO MAP',
        aboutUs: 'ABOUT US',
        heroHistory: 'THE HISTORY OF KIRYAT ELIEZER EMPIRE',
        heroFigures: 'IMPORTANT PEOPLE OF THE KIRYAT ELIEZER EMPIRE',
        heroProfile: 'OFFICIAL PROFILE OF THE KIRYAT ELIEZER EMPIRE',
        disclaimer: 'The Kiryat Eliezer Empire is entirely fictional. All news, events, borders and historical accounts presented on this website are imaginary and created for entertainment purposes only.',
        history: 'HISTORY',
        keyFigures: 'KEY FIGURES',
        stateProfile: 'STATE PROFILE',
        chronicles: 'THE CHRONICLES OF THE EMPIRE',
        loadingHistory: 'Loading history...',
        noHistory: 'The history of the empire has not been published yet.',
        previous: 'PREVIOUS',
        next: 'NEXT',
        page: 'PAGE',
        of: 'OF',
        chapter: 'CHAPTER',
        untitledChapter: 'Untitled chapter',
        published: 'PUBLISHED:',
        geography: 'GEOGRAPHY & DEMOGRAPHICS',
        capital: 'Capital',
        population: 'Population',
        area: 'Area',
        officialLanguages: 'OFFICIAL LANGUAGES',
        nationalAnthem: 'NATIONAL ANTHEM',
        anthemTitle: 'National Anthem',
        anthemLyrics: 'NATIONAL ANTHEM LYRICS',
        noAnthem: 'The national anthem has not been uploaded yet.',
        loadingProfile: 'Loading state profile...',
        noProfile: 'The state profile has not been configured yet.',
        loadingFigures: 'Loading key figures...',
        figuresSubtitle: 'IMPORTANT PEOPLE OF THE KIRYAT ELIEZER EMPIRE',
        noFigures: 'No key figures have been published yet.',
        politicalFriend: 'Friend of the Empire',
        politicalEnemy: 'Enemy of the Empire',
        politicalNeutral: 'Neutral status',
        deceased: 'Deceased',
        unnamedFigure: 'Unnamed figure',
        keyFigurePortrait: 'Key figure portrait',
        chapterImage: 'Chapter image',
        close: 'Close',
        couldNotLoadHistory: 'Could not load history: ',
        couldNotLoadProfile: 'Could not load state profile: ',
        couldNotLoadFigures: 'Could not load key figures: '
    ,
        profileCardsLoading: 'Loading...',
        profileCardsEmpty: 'No additional state profile information has been added yet.',
        profileCardsError: 'Could not load additional state profile information.',
        categoryGovernment: 'Government & Institutions',
        categoryCurrency: 'National Currency',
        categoryDocuments: 'State Documents',
        categoryAwards: 'National Awards & Decorations',
        categoryAdministration: 'Administrative Divisions',
        categoryInfrastructure: 'National Infrastructure',
        categoryEconomy: 'Economy & Finance',
    },

    ru: {
        backToMap: 'НАЗАД К КАРТЕ',
        aboutUs: 'О НАС',
        heroHistory: 'ИСТОРИЯ ИМПЕРИИ КИРЬЯТ-ЭЛИЕЗЕР',
        heroFigures: 'ВАЖНЫЕ ЛИЧНОСТИ ИМПЕРИИ КИРЬЯТ-ЭЛИЕЗЕР',
        heroProfile: 'ОФИЦИАЛЬНЫЙ ПРОФИЛЬ ИМПЕРИИ КИРЬЯТ-ЭЛИЕЗЕР',
        disclaimer: 'Империя Кирьят-Элиэзер полностью вымышлена. Все новости, события, границы и исторические сведения, представленные на этом сайте, являются вымышленными и созданы исключительно в развлекательных целях.',
        history: 'ИСТОРИЯ',
        keyFigures: 'КЛЮЧЕВЫЕ ФИГУРЫ',
        stateProfile: 'ПРОФИЛЬ ГОСУДАРСТВА',
        chronicles: 'ЛЕТОПИСЬ ИМПЕРИИ',
        loadingHistory: 'Загрузка истории...',
        noHistory: 'История империи пока не опубликована.',
        previous: 'НАЗАД',
        next: 'ДАЛЕЕ',
        page: 'СТРАНИЦА',
        of: 'ИЗ',
        chapter: 'ГЛАВА',
        untitledChapter: 'Глава без названия',
        published: 'ОПУБЛИКОВАНО:',
        geography: 'ГЕОГРАФИЯ И ДЕМОГРАФИЯ',
        capital: 'Столица',
        population: 'Население',
        area: 'Площадь',
        officialLanguages: 'ОФИЦИАЛЬНЫЕ ЯЗЫКИ',
        nationalAnthem: 'ГОСУДАРСТВЕННЫЙ ГИМН',
        anthemTitle: 'Государственный гимн',
        anthemLyrics: 'ТЕКСТ ГОСУДАРСТВЕННОГО ГИМНА',
        noAnthem: 'Государственный гимн ещё не загружен.',
        loadingProfile: 'Загрузка профиля государства...',
        noProfile: 'Профиль государства ещё не настроен.',
        loadingFigures: 'Загрузка ключевых фигур...',
        figuresSubtitle: 'ВАЖНЫЕ ЛИЧНОСТИ ИМПЕРИИ КИРЬЯТ-ЭЛИЕЗЕР',
        noFigures: 'Ключевые фигуры пока не опубликованы.',
        politicalFriend: 'Друг империи',
        politicalEnemy: 'Враг империи',
        politicalNeutral: 'Нейтральный статус',
        deceased: 'Мёртв/а',
        unnamedFigure: 'Безымянная фигура',
        keyFigurePortrait: 'Портрет ключевой фигуры',
        chapterImage: 'Изображение главы',
        close: 'Закрыть',
        couldNotLoadHistory: 'Не удалось загрузить историю: ',
        couldNotLoadProfile: 'Не удалось загрузить профиль государства: ',
        couldNotLoadFigures: 'Не удалось загрузить ключевые фигуры: '
    ,
        profileCardsLoading: 'Загрузка...',
        profileCardsEmpty: 'Дополнительная информация пока не добавлена.',
        profileCardsError: 'Не удалось загрузить дополнительную информацию о государстве.',
        categoryGovernment: 'Государство и учреждения',
        categoryCurrency: 'Национальная валюта',
        categoryDocuments: 'Государственные документы',
        categoryAwards: 'Национальные награды и знаки отличия',
        categoryAdministration: 'Административное деление',
        categoryInfrastructure: 'Государственная инфраструктура',
        categoryEconomy: 'Экономика и финансы',
    },

    he: {
        backToMap: 'חזרה למפה',
        aboutUs: 'אודות',
        heroHistory: 'ההיסטוריה של אימפריית קריית אליעזר',
        heroFigures: 'אישים חשובים באימפריית קריית אליעזר',
        heroProfile: 'הפרופיל הרשמי של אימפריית קריית אליעזר',
        disclaimer: 'אימפריית קריית אליעזר היא בדיונית לחלוטין. כל החדשות, האירועים, הגבולות והתיאורים ההיסטוריים המוצגים באתר זה הם דמיוניים ונוצרו למטרות בידור בלבד.',
        history: 'היסטוריה',
        keyFigures: 'דמויות מפתח',
        stateProfile: 'פרופיל המדינה',
        chronicles: 'דברי ימי האימפריה',
        loadingHistory: 'טוען היסטוריה...',
        noHistory: 'ההיסטוריה של האימפריה עדיין לא פורסמה.',
        previous: 'הקודם',
        next: 'הבא',
        page: 'עמוד',
        of: 'מתוך',
        chapter: 'פרק',
        untitledChapter: 'פרק ללא כותרת',
        published: 'פורסם:',
        geography: 'גאוגרפיה ודמוגרפיה',
        capital: 'עיר בירה',
        population: 'אוכלוסייה',
        area: 'שטח',
        officialLanguages: 'שפות רשמיות',
        nationalAnthem: 'המנון לאומי',
        anthemTitle: 'המנון לאומי',
        anthemLyrics: 'מילות ההמנון הלאומי',
        noAnthem: 'ההמנון הלאומי עדיין לא הועלה.',
        loadingProfile: 'טוען פרופיל מדינה...',
        noProfile: 'פרופיל המדינה עדיין לא הוגדר.',
        loadingFigures: 'טוען דמויות מפתח...',
        figuresSubtitle: 'אישים חשובים באימפריית קריית אליעזר',
        noFigures: 'דמויות מפתח עדיין לא פורסמו.',
        politicalFriend: 'ידיד האימפריה',
        politicalEnemy: 'אויב האימפריה',
        politicalNeutral: 'מעמד ניטרלי',
        deceased: 'נפטר/ה',
        unnamedFigure: 'דמות ללא שם',
        keyFigurePortrait: 'דיוקן של דמות מפתח',
        chapterImage: 'תמונת פרק',
        close: 'סגור',
        couldNotLoadHistory: 'לא ניתן לטעון את ההיסטוריה: ',
        couldNotLoadProfile: 'לא ניתן לטעון את פרופיל המדינה: ',
        couldNotLoadFigures: 'לא ניתן לטעון את דמויות המפתח: '
    ,
        profileCardsLoading: 'טוען...',
        profileCardsEmpty: 'עדיין לא נוסף מידע נוסף על המדינה.',
        profileCardsError: 'לא ניתן לטעון מידע נוסף על המדינה.',
        categoryGovernment: 'ממשל ומוסדות',
        categoryCurrency: 'המטבע הלאומי',
        categoryDocuments: 'מסמכי מדינה',
        categoryAwards: 'עיטורים ופרסים לאומיים',
        categoryAdministration: 'חלוקה מנהלית',
        categoryInfrastructure: 'תשתיות לאומיות',
        categoryEconomy: 'כלכלה ופיננסים',
    }
};

function getCurrentLanguage() {
    const settings = window.getKiryatEmpireSettings
        ? window.getKiryatEmpireSettings()
        : {};

    const language = settings.language || 'en';

    return ABOUT_TEXT[language] ? language : 'en';
}

function t(key) {
    return ABOUT_TEXT[getCurrentLanguage()][key] || ABOUT_TEXT.en[key] || key;
}

function getDateLocale() {
    const language = getCurrentLanguage();

    return {
        en: 'en-US',
        ru: 'ru-RU',
        he: 'he-IL'
    }[language];
}

// ========================================
// SETTINGS
// ========================================

const PAGE_SIZE = 10;

let currentPage = 0;
let totalChapters = 0;
let isLoadingChapters = false;

let currentChapters = [];
let currentChapterImages = [];
let currentChapterStart = 0;
let currentKeyFigures = [];

// ========================================
// ELEMENTS
// ========================================

const chaptersContainer =
    document.getElementById('chapters');

const keyFiguresContainer =
    document.getElementById('key-figures');

const historySection =
    document.getElementById('history-section');

const keyFiguresSection =
    document.getElementById('key-figures-section');

const stateProfileSection =
    document.getElementById('state-profile-section');

const historyTab =
    document.getElementById('history-tab');

const keyFiguresTab =
    document.getElementById('key-figures-tab');

const stateProfileTab =
    document.getElementById('state-profile-tab');

const heroSubtitle =
    document.querySelector('.hero-subtitle');

let keyFiguresLoaded = false;
let stateProfileLoaded = false;

const pagination =
    document.getElementById('chapters-pagination');

const previousButton =
    document.getElementById('previous-page');

const nextButton =
    document.getElementById('next-page');

const pageIndicator =
    document.getElementById('page-indicator');

const lightbox =
    document.getElementById('lightbox');

const lightboxImage =
    document.getElementById('lightbox-image');

// ========================================
// TRANSLATE STATIC PAGE ELEMENTS
// ========================================

function translateAboutPage() {
    document.documentElement.lang = getCurrentLanguage();
    document.documentElement.dir =
        getCurrentLanguage() === 'he' ? 'rtl' : 'ltr';

    document.title = `${t('aboutUs')} | Kiryat Eliezer Empire`;

    document.querySelector('header a').textContent = t('backToMap');

    document.querySelector('.hero h2').textContent = t('aboutUs');
    document.querySelector('.fiction-disclaimer').textContent = t('disclaimer');

    historyTab.textContent = t('history');
    keyFiguresTab.textContent = t('keyFigures');
    stateProfileTab.textContent = t('stateProfile');

    document.querySelector('#history-section .section-heading h2').textContent =
        t('history');

    document.querySelector('#history-section .section-heading p').textContent =
        t('chronicles');

    document.querySelector('#key-figures-section .section-heading h2').textContent =
        t('keyFigures');

    document.querySelector('#key-figures-section .section-heading p').textContent =
        t('figuresSubtitle');

    document.querySelector('#state-profile-section .section-heading h2').textContent =
        t('stateProfile');

    document.querySelector('#state-profile-section .section-heading p').textContent =
        t('heroProfile');

    previousButton.textContent = t('previous');
    nextButton.textContent = t('next');

    // FIX: Select the first profile block directly.
    // The previous :nth-of-type(1) selector did not match the HTML structure.
    const geographyHeading = document.querySelector(
        '#state-profile-content .profile-block h3'
    );

    if (geographyHeading) {
        geographyHeading.textContent = t('geography');
    }

    const factLabels = document.querySelectorAll('.profile-fact span');
    if (factLabels[0]) factLabels[0].textContent = t('capital');
    if (factLabels[1]) factLabels[1].textContent = t('population');
    if (factLabels[2]) factLabels[2].textContent = t('area');

    const profileHeadings = document.querySelectorAll('#state-profile-content .profile-block h3');
    if (profileHeadings[1]) profileHeadings[1].textContent = t('officialLanguages');
    if (profileHeadings[2]) profileHeadings[2].textContent = t('nationalAnthem');

    const anthemLyricsHeading = document.querySelector('.anthem-lyrics h4');
    if (anthemLyricsHeading) {
        anthemLyricsHeading.textContent = t('anthemLyrics');
    }

    const languages = document.querySelector('.profile-languages');

    if (languages) {
        languages.textContent = getCurrentLanguage() === 'he'
            ? 'עברית · רוסית · אנגלית'
            : getCurrentLanguage() === 'ru'
                ? 'Иврит · Русский · Английский'
                : 'Hebrew · Russian · English';
    }

    const lightboxClose = document.getElementById('lightbox-close');
    if (lightboxClose) {
        lightboxClose.setAttribute('aria-label', t('close'));
    }

    const flag = document.querySelector('.profile-flag');

    if (flag) {
        flag.alt = getCurrentLanguage() === 'he'
            ? 'דגל אימפריית קריית אליעזר'
            : getCurrentLanguage() === 'ru'
                ? 'Флаг Империи Кирьят-Элиэзер'
                : 'Flag of the Kiryat Eliezer Empire';
    }

    const footer = document.querySelector('footer');
    if (footer) {
        footer.textContent = 'KIRYAT ELIEZER EMPIRE';
    }

    if (currentChapters.length > 0) {
        displayChapters(currentChapters, currentChapterImages, currentChapterStart);
        updatePagination();
    }

    if (currentKeyFigures.length > 0) {
        displayKeyFigures(currentKeyFigures);
    }

    updateHeroSubtitle();
}

function updateHeroSubtitle() {
    const activeTab = document.querySelector('.about-tab.active');

    if (activeTab === historyTab) {
        heroSubtitle.textContent = t('heroHistory');
    } else if (activeTab === keyFiguresTab) {
        heroSubtitle.textContent = t('heroFigures');
    } else {
        heroSubtitle.textContent = t('heroProfile');
    }
}

// ========================================
// IMAGE LIGHTBOX
// ========================================

function openImage(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt || t('chapterImage');

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeImage() {
    lightbox.classList.remove('active');
    lightboxImage.removeAttribute('src');

    document.body.style.overflow = '';
}

document.getElementById('lightbox-close')
    .addEventListener('click', closeImage);

lightbox.addEventListener('click', function(event) {
    if (event.target === lightbox) {
        closeImage();
    }
});

document.addEventListener('keydown', function(event) {
    if (
        event.key === 'Escape' &&
        lightbox.classList.contains('active')
    ) {
        closeImage();
    }
});

// ========================================
// FORMAT DATE
// ========================================

function formatDate(dateString) {
    if (!dateString) return '';

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return '';

    return date.toLocaleDateString(getDateLocale(), {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ========================================
// SHOW STATUS
// ========================================

function showStatus(message) {
    chaptersContainer.replaceChildren();

    const status = document.createElement('div');
    status.id = 'chapters-status';
    status.textContent = message;

    chaptersContainer.appendChild(status);
    pagination.hidden = true;
}

// ========================================
// DISPLAY CHAPTERS
// ========================================

function displayChapters(chapters, images, startNumber) {
    chaptersContainer.replaceChildren();

    if (!chapters || chapters.length === 0) {
        showStatus(t('noHistory'));
        return;
    }

    chapters.forEach((chapter, index) => {
        const chapterElement = document.createElement('article');
        chapterElement.className = 'chapter';

        const number = document.createElement('div');
        number.className = 'chapter-number';
        number.textContent =
            `${t('chapter')} ${String(startNumber + index + 1).padStart(2, '0')}`;

        const title = document.createElement('h2');
        title.textContent = chapter.title || t('untitledChapter');

        const content = document.createElement('div');
        content.className = 'chapter-content';
        content.textContent = chapter.content || '';

        chapterElement.appendChild(number);
        chapterElement.appendChild(title);
        chapterElement.appendChild(content);

        const chapterImages = images.filter(
            image => image.chapter_id === chapter.id
        );

        if (chapterImages.length > 0) {
            const imagesContainer = document.createElement('div');
            imagesContainer.className = 'chapter-images';

            chapterImages.forEach(imageData => {
                const image = document.createElement('img');
                image.src = imageData.image_url;
                image.alt = chapter.title || t('chapterImage');
                image.loading = 'lazy';

                image.addEventListener('click', function() {
                    openImage(imageData.image_url, chapter.title);
                });

                image.addEventListener('error', function() {
                    image.remove();
                });

                imagesContainer.appendChild(image);
            });

            chapterElement.appendChild(imagesContainer);
        }

        const date = document.createElement('div');
        date.style.color = '#71808e';
        date.style.fontSize = '10px';
        date.style.marginTop = '20px';
        date.textContent = `${t('published')} ${formatDate(chapter.created_at)}`;

        chapterElement.appendChild(date);
        chaptersContainer.appendChild(chapterElement);
    });
}

// ========================================
// UPDATE PAGINATION
// ========================================

function updatePagination() {
    const totalPages = Math.ceil(totalChapters / PAGE_SIZE);

    pagination.hidden = totalPages <= 1;

    pageIndicator.textContent =
        `${t('page')} ${currentPage + 1} ${t('of')} ${totalPages}`;

    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage >= totalPages - 1;
}

// ========================================
// LOAD HISTORY PAGE
// ========================================

async function loadChapters() {
    if (isLoadingChapters) return;

    isLoadingChapters = true;
    showStatus(t('loadingHistory'));

    try {
        const start = currentPage * PAGE_SIZE;
        const end = start + PAGE_SIZE - 1;

        const {
            data: chapters,
            error: chaptersError,
            count
        } = await db
            .from('chapters')
            .select('*', { count: 'exact' })
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: true })
            .range(start, end);

        if (chaptersError) throw chaptersError;

        totalChapters = count || 0;

        if (!chapters || chapters.length === 0) {
            currentChapters = [];
            currentChapterImages = [];
            displayChapters([], [], start);
            return;
        }

        const chapterIds = chapters.map(chapter => chapter.id);

        const {
            data: images,
            error: imagesError
        } = await db
            .from('chapter_images')
            .select('*')
            .in('chapter_id', chapterIds)
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: true });

        if (imagesError) throw imagesError;

        currentChapters = chapters;
        currentChapterImages = images || [];
        currentChapterStart = start;

        displayChapters(chapters, images || [], start);
        updatePagination();

    } catch (error) {
        console.error('Error loading empire history:', error);
        showStatus(t('couldNotLoadHistory') + error.message);
    } finally {
        isLoadingChapters = false;
    }
}

// ========================================
// PAGINATION BUTTONS
// ========================================

previousButton.addEventListener('click', function() {
    if (currentPage > 0 && !isLoadingChapters) {
        currentPage--;
        loadChapters();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

nextButton.addEventListener('click', function() {
    const totalPages = Math.ceil(totalChapters / PAGE_SIZE);

    if (
        currentPage < totalPages - 1 &&
        !isLoadingChapters
    ) {
        currentPage++;
        loadChapters();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ========================================
// ABOUT US SECTION TABS
// ========================================


// ========================================
// STATE PROFILE CATEGORY CARDS
// ========================================

const STATE_PROFILE_ITEMS_CACHE_KEY = 'kiryatEmpireStateProfileItemsV1';
const STATE_PROFILE_ITEMS_CACHE_TTL = 5 * 60 * 1000;

const STATE_PROFILE_CATEGORIES = [
    ['government', 'categoryGovernment'],
    ['currency', 'categoryCurrency'],
    ['documents', 'categoryDocuments'],
    ['awards', 'categoryAwards'],
    ['administration', 'categoryAdministration'],
    ['infrastructure', 'categoryInfrastructure'],
    ['economy', 'categoryEconomy']
];

let stateProfileItemsLoading = false;
let currentStateProfileItems = [];

function renderStateProfileItems(items) {
    const container = document.getElementById('state-profile-categories');
    if (!container) return;

    currentStateProfileItems = Array.isArray(items) ? items : [];
    container.replaceChildren();

    if (!currentStateProfileItems.length) {
        const empty = document.createElement('div');
        empty.id = 'state-profile-cards-status';
        empty.textContent = t('profileCardsEmpty');
        container.appendChild(empty);
        return;
    }

    STATE_PROFILE_CATEGORIES.forEach(([category, translationKey]) => {
        const categoryItems = currentStateProfileItems.filter(item => item.category === category);
        if (!categoryItems.length) return;

        const section = document.createElement('section');
        section.className = 'state-profile-category';

        const heading = document.createElement('h3');
        heading.className = 'state-profile-category-title';
        heading.textContent = t(translationKey);
        section.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'state-profile-card-grid';

        categoryItems.forEach(item => {
            const card = document.createElement('article');
            card.className = 'state-profile-card';

            if (item.image_url) {
                const image = document.createElement('img');
                image.className = 'state-profile-card-image';
                image.src = item.image_url;
                image.alt = item.title || '';
                image.loading = 'lazy';
                image.decoding = 'async';
                image.addEventListener('click', () => openImage(item.image_url, item.title || ''));
                card.appendChild(image);
            }

            const content = document.createElement('div');
            content.className = 'state-profile-card-content';

            const title = document.createElement('h4');
            title.className = 'state-profile-card-title';
            title.textContent = item.title || '';
            content.appendChild(title);

            if (item.description) {
                const description = document.createElement('p');
                description.className = 'state-profile-card-description';
                description.textContent = item.description;
                content.appendChild(description);
            }

            card.appendChild(content);
            grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
    });
}

function readStateProfileItemsCache() {
    try {
        const raw = localStorage.getItem(STATE_PROFILE_ITEMS_CACHE_KEY);
        if (!raw) return null;
        const cached = JSON.parse(raw);
        if (!cached || !Array.isArray(cached.items) || typeof cached.savedAt !== 'number') return null;
        return cached;
    } catch (error) {
        return null;
    }
}

async function loadStateProfileItems() {
    if (stateProfileItemsLoading) return;

    const container = document.getElementById('state-profile-categories');
    if (!container) return;

    const cached = readStateProfileItemsCache();
    if (cached) {
        renderStateProfileItems(cached.items);
        if (Date.now() - cached.savedAt < STATE_PROFILE_ITEMS_CACHE_TTL) return;
    } else {
        const status = document.getElementById('state-profile-cards-status');
        if (status) status.textContent = t('profileCardsLoading');
    }

    stateProfileItemsLoading = true;
    try {
        const { data, error } = await db
            .from('state_profile_items')
            .select('id,category,title,description,image_url,sort_order')
            .order('category', { ascending: true })
            .order('sort_order', { ascending: true })
            .order('id', { ascending: true });

        if (error) throw error;

        const items = Array.isArray(data) ? data : [];
        renderStateProfileItems(items);

        try {
            localStorage.setItem(STATE_PROFILE_ITEMS_CACHE_KEY, JSON.stringify({
                savedAt: Date.now(),
                items
            }));
        } catch (cacheError) {
            // Cache is optional; the page remains usable if storage is unavailable.
        }
    } catch (error) {
        console.error('Could not load state profile cards:', error);
        if (!cached) {
            const status = document.getElementById('state-profile-cards-status');
            if (status) status.textContent = t('profileCardsError');
        }
    } finally {
        stateProfileItemsLoading = false;
    }
}

function activateAboutTab(tabName) {
    const showHistory = tabName === 'history';
    const showKeyFigures = tabName === 'key-figures';

    historySection.hidden = !showHistory;
    keyFiguresSection.hidden = !showKeyFigures;
    stateProfileSection.hidden = tabName !== 'state-profile';

    historyTab.classList.toggle('active', showHistory);
    keyFiguresTab.classList.toggle('active', showKeyFigures);
    stateProfileTab.classList.toggle('active', tabName === 'state-profile');

    updateHeroSubtitle();

    if (showKeyFigures && !keyFiguresLoaded) loadKeyFigures();
    if (tabName === 'state-profile' && !stateProfileLoaded) loadStateProfile();
    if (tabName === 'state-profile') loadStateProfileItems();
}

historyTab.addEventListener('click', function() {
    activateAboutTab('history');
});

keyFiguresTab.addEventListener('click', function() {
    activateAboutTab('key-figures');
});

stateProfileTab.addEventListener('click', function() {
    activateAboutTab('state-profile');
});

// ========================================
// LOAD STATE PROFILE
// ========================================

async function loadStateProfile() {
    const status = document.getElementById('state-profile-status');
    const content = document.getElementById('state-profile-content');

    if (stateProfileLoaded) return;

    status.textContent = t('loadingProfile');

    try {
        const { data, error } = await db
            .from('empire_profile')
            .select('*')
            .eq('id', 1)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            status.textContent = t('noProfile');
            return;
        }

        document.getElementById('profile-country-name').textContent =
            data.country_name || 'Kiryat Eliezer Empire';

        document.getElementById('profile-capital').textContent =
            data.capital || 'Haifa';

        document.getElementById('profile-population').textContent =
            data.population == null
                ? '—'
                : Number(data.population).toLocaleString(getDateLocale());

        document.getElementById('profile-area').textContent =
            data.area_km2 == null
                ? '—'
                : Number(data.area_km2).toLocaleString(getDateLocale()) + ' km²';

        const audio = document.getElementById('profile-anthem-audio');
        const anthemTitle = document.getElementById('profile-anthem-title');

        if (data.anthem_url) {
            audio.src = data.anthem_url;
            audio.hidden = false;
            anthemTitle.textContent = data.anthem_title || t('anthemTitle');
        } else {
            audio.hidden = true;
            anthemTitle.textContent = t('noAnthem');
        }

        status.hidden = true;
        content.hidden = false;
        stateProfileLoaded = true;

    } catch (error) {
        console.error('Error loading state profile:', error);
        status.textContent = t('couldNotLoadProfile') + error.message;
    }
}

// ========================================
// DISPLAY KEY FIGURES
// ========================================

function showKeyFiguresStatus(message) {
    keyFiguresContainer.replaceChildren();

    const status = document.createElement('div');
    status.id = 'key-figures-status';
    status.textContent = message;

    keyFiguresContainer.appendChild(status);
}

function displayKeyFigures(figures) {
    keyFiguresContainer.replaceChildren();

    // Add the status badge styles once, without requiring changes to about.html.
    if (!document.getElementById('key-figure-status-styles')) {
        const style = document.createElement('style');
        style.id = 'key-figure-status-styles';
        style.textContent = `
            .key-figure-status-badges {
                display: flex;
                flex-wrap: wrap;
                gap: 7px;
                margin: 10px 0 12px;
            }
            .key-figure-status-badge {
                display: inline-flex;
                align-items: center;
                padding: 5px 10px;
                border-radius: 999px;
                font-size: 11px;
                font-weight: 700;
                line-height: 1.3;
                letter-spacing: 0.02em;
            }
            .key-figure-status-friend {
                color: #d9eaff;
                background: rgba(42, 119, 219, 0.22);
                border: 1px solid rgba(75, 151, 255, 0.55);
            }
            .key-figure-status-enemy {
                color: #ffe0e0;
                background: rgba(205, 55, 55, 0.22);
                border: 1px solid rgba(239, 85, 85, 0.55);
            }
            .key-figure-status-neutral {
                color: #e0e5eb;
                background: rgba(125, 137, 150, 0.2);
                border: 1px solid rgba(155, 166, 178, 0.45);
            }
            .key-figure-status-deceased {
                color: #f0d9ff;
                background: rgba(139, 77, 166, 0.2);
                border: 1px solid rgba(180, 112, 207, 0.5);
            }
        `;
        document.head.appendChild(style);
    }

    if (!figures || figures.length === 0) {
        showKeyFiguresStatus(t('noFigures'));
        return;
    }

    figures.forEach(figure => {
        const card = document.createElement('article');
        card.className = 'key-figure-card';

        if (figure.image_url) {
            const image = document.createElement('img');
            image.src = figure.image_url;
            image.alt = figure.name || t('keyFigurePortrait');
            image.loading = 'lazy';

            image.addEventListener('click', function() {
                openImage(
                    figure.image_url,
                    figure.name || t('keyFigurePortrait')
                );
            });

            image.addEventListener('error', function() {
                image.remove();
            });

            card.appendChild(image);
        }

        const content = document.createElement('div');
        content.className = 'key-figure-card-content';

        const name = document.createElement('h3');
        name.textContent = figure.name || t('unnamedFigure');
        content.appendChild(name);

        const statusBadges = document.createElement('div');
        statusBadges.className = 'key-figure-status-badges';

        const politicalStatus = ['friend', 'enemy', 'neutral'].includes(figure.political_status)
            ? figure.political_status
            : 'neutral';
        const politicalBadge = document.createElement('span');
        politicalBadge.className = `key-figure-status-badge key-figure-status-${politicalStatus}`;
        politicalBadge.textContent = t(
            politicalStatus === 'friend'
                ? 'politicalFriend'
                : politicalStatus === 'enemy'
                    ? 'politicalEnemy'
                    : 'politicalNeutral'
        );
        statusBadges.appendChild(politicalBadge);

        if (figure.is_deceased === true) {
            const deceasedBadge = document.createElement('span');
            deceasedBadge.className = 'key-figure-status-badge key-figure-status-deceased';
            deceasedBadge.textContent = t('deceased');
            statusBadges.appendChild(deceasedBadge);
        }

        content.appendChild(statusBadges);

        if (figure.position) {
            const position = document.createElement('div');
            position.className = 'key-figure-position';
            position.textContent = figure.position;
            content.appendChild(position);
        }

        if (figure.biography) {
            const biography = document.createElement('div');
            biography.className = 'key-figure-biography';
            biography.textContent = figure.biography;
            content.appendChild(biography);
        }

        card.appendChild(content);
        keyFiguresContainer.appendChild(card);
    });
}

// ========================================
// LOAD KEY FIGURES FROM SUPABASE
// ========================================

async function loadKeyFigures() {
    showKeyFiguresStatus(t('loadingFigures'));

    try {
        const { data: figures, error } = await db
            .from('key_figures')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: true });

        if (error) throw error;

        currentKeyFigures = figures || [];
        displayKeyFigures(currentKeyFigures);
        keyFiguresLoaded = true;

    } catch (error) {
        console.error('Error loading key figures:', error);
        showKeyFiguresStatus(t('couldNotLoadFigures') + error.message);
    }
}

// ========================================
// LANGUAGE CHANGE LISTENER
// ========================================

window.addEventListener('kiryatEmpireSettingsChanged', function() {
    translateAboutPage();

    if (!stateProfileLoaded) {
        const status = document.getElementById('state-profile-status');

        if (!status.hidden) {
            status.textContent = t('loadingProfile');
        }
    }
});

window.addEventListener('storage', function(event) {
    if (event.key === 'kiryatEmpireSettings') {
        translateAboutPage();
    }
});

// ========================================
// INITIALIZE
// ========================================

translateAboutPage();
loadChapters();


// STATE_PROFILE_ITEMS_LANGUAGE_REFRESH
window.addEventListener('kiryatEmpireSettingsChanged', () => {
    if (currentStateProfileItems.length) renderStateProfileItems(currentStateProfileItems);
});
window.addEventListener('storage', event => {
    if (event.key === 'kiryatEmpireSettings' && currentStateProfileItems.length) {
        renderStateProfileItems(currentStateProfileItems);
    }
});
