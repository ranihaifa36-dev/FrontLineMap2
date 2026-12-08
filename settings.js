
document.addEventListener("DOMContentLoaded", () => {
    const DEFAULT_SETTINGS = {
        theme: "dark",
        mapLayer: "standard",
        countryBorders: true,
        mapLabels: true,
        incidentMarkers: true,
        compactNews: false,
        newsImages: true,
        language: "en"
    };

    const STORAGE_KEY = "kiryatEmpireSettings";

    const elements = {
        theme: document.getElementById("theme-setting"),
        mapLayer: document.getElementById("map-layer-setting"),
        countryBorders: document.getElementById("country-borders-setting"),
        mapLabels: document.getElementById("map-labels-setting"),
        incidentMarkers: document.getElementById("incident-markers-setting"),
        compactNews: document.getElementById("compact-news-setting"),
        newsImages: document.getElementById("news-images-setting"),
        language: document.getElementById("language-setting"),
        reset: document.getElementById("reset-settings")
    };

    const SETTINGS_TEXT = {
        en: {
            backToMap: "BACK TO MAP",
            aboutUs: "ABOUT US",
            admin: "ADMIN",
            preferences: "PREFERENCES",
            settings: "SETTINGS",
            settingsDescription: "Customize your Kiryat Eliezer Empire experience.",
            appearance: "APPEARANCE",
            websiteTheme: "Website Theme",
            websiteThemeDescription: "Choose the appearance of the website.",
            dark: "Dark",
            light: "Light",
            mapSettings: "MAP SETTINGS",
            mapLayer: "Map Layer",
            mapLayerDescription: "Choose the map's visual style.",
            standard: "Standard",
            satellite: "Satellite",
            countryBorders: "Country Borders & Names",
            countryBordersDescription: "Show or hide country borders and country names on the map.",
            mapLabels: "Map Labels",
            mapLabelsDescription: "Show or hide all map labels, including cities, roads and place names.",
            incidentMarkers: "Incident Markers",
            incidentMarkersDescription: "Show or hide incident icons on the map.",
            newsFeed: "NEWS FEED",
            compactNewsFeed: "Compact News Feed",
            compactNewsFeedDescription: "Use a more compact layout for news cards.",
            newsImages: "News Images",
            newsImagesDescription: "Show or hide images in news articles.",
            language: "LANGUAGE",
            interfaceLanguage: "Interface Language",
            interfaceLanguageDescription: "Choose the language used for website interface elements.",
            languageNote: "This changes the interface language only. News articles and other user-created content will remain unchanged.",
            resetSettings: "RESET TO DEFAULT"
        },

        ru: {
            backToMap: "НАЗАД К КАРТЕ",
            aboutUs: "О НАС",
            admin: "АДМИН",
            preferences: "ПРЕДПОЧТЕНИЯ",
            settings: "НАСТРОЙКИ",
            settingsDescription: "Настройте сайт Империи Кирьят-Элиэзер под себя.",
            appearance: "ВНЕШНИЙ ВИД",
            websiteTheme: "Тема сайта",
            websiteThemeDescription: "Выберите внешний вид сайта.",
            dark: "Тёмная",
            light: "Светлая",
            mapSettings: "НАСТРОЙКИ КАРТЫ",
            mapLayer: "Слой карты",
            mapLayerDescription: "Выберите стиль отображения карты.",
            standard: "Стандартный",
            satellite: "Спутник",
            countryBorders: "Границы и названия стран",
            countryBordersDescription: "Показывать или скрывать границы и названия стран на карте.",
            mapLabels: "Подписи на карте",
            mapLabelsDescription: "Показывать или скрывать все подписи, включая города, дороги и названия мест.",
            incidentMarkers: "Маркеры происшествий",
            incidentMarkersDescription: "Показывать или скрывать значки происшествий на карте.",
            newsFeed: "ЛЕНТА НОВОСТЕЙ",
            compactNewsFeed: "Компактная лента новостей",
            compactNewsFeedDescription: "Использовать более компактный вид карточек новостей.",
            newsImages: "Изображения в новостях",
            newsImagesDescription: "Показывать или скрывать изображения в новостных статьях.",
            language: "ЯЗЫК",
            interfaceLanguage: "Язык интерфейса",
            interfaceLanguageDescription: "Выберите язык элементов интерфейса сайта.",
            languageNote: "Изменяется только язык интерфейса. Новости и другой пользовательский контент останутся без изменений.",
            resetSettings: "СБРОСИТЬ НАСТРОЙКИ"
        },

        he: {
            backToMap: "חזרה למפה",
            aboutUs: "עלינו",
            admin: "ניהול",
            preferences: "העדפות",
            settings: "הגדרות",
            settingsDescription: "התאם אישית את חוויית השימוש באימפריית קריית אליעזר.",
            appearance: "מראה",
            websiteTheme: "ערכת נושא",
            websiteThemeDescription: "בחר את מראה האתר.",
            dark: "כהה",
            light: "בהירה",
            mapSettings: "הגדרות מפה",
            mapLayer: "שכבת מפה",
            mapLayerDescription: "בחר את הסגנון החזותי של המפה.",
            standard: "רגילה",
            satellite: "לוויין",
            countryBorders: "גבולות ושמות מדינות",
            countryBordersDescription: "הצג או הסתר גבולות ושמות של מדינות במפה.",
            mapLabels: "תוויות במפה",
            mapLabelsDescription: "הצג או הסתר את כל התוויות, כולל ערים, כבישים ושמות מקומות.",
            incidentMarkers: "סמני אירועים",
            incidentMarkersDescription: "הצג או הסתר סמלי אירועים במפה.",
            newsFeed: "עדכוני חדשות",
            compactNewsFeed: "תצוגת חדשות קומפקטית",
            compactNewsFeedDescription: "השתמש בתצוגה קומפקטית יותר של כרטיסי החדשות.",
            newsImages: "תמונות בחדשות",
            newsImagesDescription: "הצג או הסתר תמונות בכתבות.",
            language: "שפה",
            interfaceLanguage: "שפת הממשק",
            interfaceLanguageDescription: "בחר את השפה של רכיבי הממשק באתר.",
            languageNote: "שינוי זה משפיע על שפת הממשק בלבד. כתבות חדשות ותוכן שנוצר על ידי משתמשים יישארו ללא שינוי.",
            resetSettings: "איפוס לברירת מחדל"
        }
    };

    function loadSettings() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) {
                return { ...DEFAULT_SETTINGS };
            }

            return {
                ...DEFAULT_SETTINGS,
                ...JSON.parse(saved)
            };
        } catch (error) {
            console.error("Could not load settings:", error);
            return { ...DEFAULT_SETTINGS };
        }
    }

    function saveSettings(settings) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));

            window.dispatchEvent(
                new Event("kiryatEmpireSettingsChanged")
            );
        } catch (error) {
            console.error("Could not save settings:", error);
        }
    }

    function updateControls(settings) {
        elements.theme.value = settings.theme;
        elements.mapLayer.value = settings.mapLayer;
        elements.countryBorders.checked = settings.countryBorders;
        elements.mapLabels.checked = settings.mapLabels;
        elements.incidentMarkers.checked = settings.incidentMarkers;
        elements.compactNews.checked = settings.compactNews;
        elements.newsImages.checked = settings.newsImages;
        elements.language.value = settings.language;
    }

    function getSettingsFromControls() {
        return {
            theme: elements.theme.value,
            mapLayer: elements.mapLayer.value,
            countryBorders: elements.countryBorders.checked,
            mapLabels: elements.mapLabels.checked,
            incidentMarkers: elements.incidentMarkers.checked,
            compactNews: elements.compactNews.checked,
            newsImages: elements.newsImages.checked,
            language: elements.language.value
        };
    }

    function applyTranslations(language) {
        const lang = SETTINGS_TEXT[language] ? language : "en";
        const dictionary = SETTINGS_TEXT[lang];

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.title = {
            en: "Settings | Kiryat Eliezer Empire",
            ru: "Настройки | Империя Кирьят-Элиэзер",
            he: "הגדרות | אימפריית קריית אליעזר"
        }[lang];
    }

    let currentSettings = loadSettings();

    updateControls(currentSettings);
    saveSettings(currentSettings);
    applyTranslations(currentSettings.language);

    Object.values(elements).forEach(element => {
        if (!element || element === elements.reset) return;

        element.addEventListener("change", () => {
            currentSettings = getSettingsFromControls();

            saveSettings(currentSettings);
            applyTranslations(currentSettings.language);
        });
    });

    elements.reset.addEventListener("click", () => {
        currentSettings = { ...DEFAULT_SETTINGS };

        updateControls(currentSettings);
        saveSettings(currentSettings);
        applyTranslations(currentSettings.language);
    });

    window.addEventListener("kiryatEmpireSettingsChanged", () => {
        currentSettings = loadSettings();
        applyTranslations(currentSettings.language);
    });

    window.addEventListener("storage", event => {
        if (event.key === STORAGE_KEY) {
            currentSettings = loadSettings();
            updateControls(currentSettings);
            applyTranslations(currentSettings.language);
        }
    });
});
