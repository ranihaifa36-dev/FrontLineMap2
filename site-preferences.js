(function () {
    const STORAGE_KEY = "kiryatEmpireSettings";

    const DEFAULT_SETTINGS = {
        theme: "dark",
        mapLayer: "standard",
        incidentMarkers: true,
        compactNews: false,
        newsImages: true,
        language: "en"
    };

    const TRANSLATIONS = {
        en: {
            backToMap: "BACK TO MAP",
            aboutUs: "ABOUT US",
            settings: "SETTINGS",
            videos: "VIDEOS",
            admin: "ADMIN",
            frontlineArchive: "FRONTLINE ARCHIVE",
            loadingMapDate: "Loading map date...",
            viewMapAsOf: "VIEW MAP AS OF",
            loadingDates: "Loading dates...",
            loadingMapArchive: "Loading map archive...",
            mapLegend: "MAP LEGEND",
            empireTerritories: "Empire Territories",
            frozenThunderTerritories: "Territories captured in Operation Frozen Thunder",
            bronikGroup: "Bronik Group",
            originalKiryatEliezer: "Original Kiryat Eliezer",
            horev16: "Horev 16 (Wrap Station)",
            newsFeed: "NEWS FEED",
            latestDevelopments: "LATEST DEVELOPMENTS",
            live: "LIVE",
            loadingNews: "Loading news..."
        },

        ru: {
            backToMap: "НАЗАД К КАРТЕ",
            aboutUs: "ОБ ИМПЕРИИ",
            settings: "НАСТРОЙКИ",
            videos: "ВИДЕО",
            admin: "АДМИН",
            frontlineArchive: "АРХИВ ЛИНИИ ФРОНТА",
            loadingMapDate: "Загрузка даты карты...",
            viewMapAsOf: "ПОКАЗАТЬ КАРТУ НА ДАТУ",
            loadingDates: "Загрузка дат...",
            loadingMapArchive: "Загрузка архива карт...",
            mapLegend: "УСЛОВНЫЕ ОБОЗНАЧЕНИЯ",
            empireTerritories: "Территории Империи",
            frozenThunderTerritories: "Территории, захваченные в ходе операции «Ледяной гром»",
            bronikGroup: "Группа Броника",
            originalKiryatEliezer: "Первоначальный Кирьят-Элиэзер",
            horev16: "Хорев 16 (станция шаурмы)",
            newsFeed: "ЛЕНТА НОВОСТЕЙ",
            latestDevelopments: "ПОСЛЕДНИЕ СОБЫТИЯ",
            live: "В ЭФИРЕ",
            loadingNews: "Загрузка новостей..."
        },

        he: {
            backToMap: "חזרה למפה",
            aboutUs: "על האימפריה",
            settings: "הגדרות",
            videos: "סרטונים",
            admin: "מנהל",
            frontlineArchive: "ארכיון קו החזית",
            loadingMapDate: "טוען תאריך מפה...",
            viewMapAsOf: "הצגת המפה לתאריך",
            loadingDates: "טוען תאריכים...",
            loadingMapArchive: "טוען ארכיון מפות...",
            mapLegend: "מקרא מפה",
            empireTerritories: "שטחי האימפריה",
            frozenThunderTerritories: "שטחים שנכבשו במבצע רעם קפוא",
            bronikGroup: "קבוצת ברוניק",
            originalKiryatEliezer: "קריית אליעזר המקורית",
            horev16: "חורב 16 (תחנת שווארמה)",
            newsFeed: "עדכוני חדשות",
            latestDevelopments: "ההתפתחויות האחרונות",
            live: "בשידור חי",
            loadingNews: "טוען חדשות..."
        }
    };

    function getSettings() {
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
            console.error("Could not read site settings:", error);
            return { ...DEFAULT_SETTINGS };
        }
    }

    function getLanguage() {
        const settings = getSettings();

        return ["en", "ru", "he"].includes(settings.language)
            ? settings.language
            : "en";
    }

    function translatePage() {
        const language = getLanguage();
        const dictionary = TRANSLATIONS[language];

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (dictionary[key] !== undefined) {
                element.textContent = dictionary[key];
            }
        });
    }

    function applySettings() {
        const settings = getSettings();
        const language = getLanguage();

        document.documentElement.dataset.theme =
            settings.theme === "light" ? "light" : "dark";

        document.documentElement.lang = language;
        document.documentElement.dir = language === "he" ? "rtl" : "ltr";

        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", translatePage, {
                once: true
            });
        } else {
            translatePage();
        }
    }

    window.getKiryatEmpireSettings = getSettings;
    window.applyKiryatEmpireSettings = applySettings;
    window.translateKiryatEmpire = translatePage;

    window.kiryatEmpireTranslate = function (key) {
        const language = getLanguage();

        return TRANSLATIONS[language][key] ??
            TRANSLATIONS.en[key] ??
            key;
    };

    applySettings();

    window.addEventListener("kiryatEmpireSettingsChanged", applySettings);

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            applySettings();
        }
    });
})();
