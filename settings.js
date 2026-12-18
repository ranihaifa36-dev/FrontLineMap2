document.addEventListener("DOMContentLoaded", () => {
    const DEFAULT_SETTINGS = {
        theme: "dark",
        mapLayer: "standard",
        countryBorders: true,
        mapLabels: true,
        incidentMarkers: true,
        compactNews: false,
        newsImages: true,
        newArticleNotifications: false,
        language: "en"
    };

    const STORAGE_KEY = "kiryatEmpireSettings";

    // Public browser-side configuration. These are not private server secrets.
    const SUPABASE_URL = "https://qeiospslkykwdrbgflzb.supabase.co";
    const SUPABASE_PUBLIC_KEY = "sb_publishable_HuG7VQQDL5hbhM3zwvOJIA_w0sE5H1V";
    const VAPID_PUBLIC_KEY = "BLQsePpYMGNWox4fg_cPwZAef7S5szqGVCeQXh0uDkXFUpCoKEykFF5KwXtSY9MMYLgvzXdObMeDdUMjy4NcpJg";

    const elements = {
        theme: document.getElementById("theme-setting"),
        mapLayer: document.getElementById("map-layer-setting"),
        countryBorders: document.getElementById("country-borders-setting"),
        mapLabels: document.getElementById("map-labels-setting"),
        incidentMarkers: document.getElementById("incident-markers-setting"),
        compactNews: document.getElementById("compact-news-setting"),
        newsImages: document.getElementById("news-images-setting"),
        newArticleNotifications: document.getElementById("new-article-notifications-setting"),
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
            notificationsSettings: "NOTIFICATIONS",
            newArticleNotifications: "New Article Notifications",
            newArticleNotificationsDescription: "Receive a browser notification when a new news article is published. Requires notification permission.",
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
            notificationsSettings: "УВЕДОМЛЕНИЯ",
            newArticleNotifications: "Уведомления о новых новостях",
            newArticleNotificationsDescription: "Получать уведомление браузера при публикации новой новости. Требуется разрешение на уведомления.",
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
            notificationsSettings: "התראות",
            newArticleNotifications: "התראות על כתבות חדשות",
            newArticleNotificationsDescription: "קבל התראת דפדפן כאשר מתפרסמת כתבה חדשה. נדרש אישור להתראות.",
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
            return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : { ...DEFAULT_SETTINGS };
        } catch (error) {
            console.error("Could not load settings:", error);
            return { ...DEFAULT_SETTINGS };
        }
    }

    function saveSettings(settings) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
            window.dispatchEvent(new Event("kiryatEmpireSettingsChanged"));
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
        if (elements.newArticleNotifications) {
            elements.newArticleNotifications.checked = settings.newArticleNotifications;
        }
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
            newArticleNotifications: currentSettings.newArticleNotifications,
            language: elements.language.value
        };
    }

    function applyTranslations(language) {
        const lang = SETTINGS_TEXT[language] ? language : "en";
        const dictionary = SETTINGS_TEXT[lang];

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (dictionary[key]) element.textContent = dictionary[key];
        });

        document.title = {
            en: "Settings | Kiryat Eliezer Empire",
            ru: "Настройки | Империя Кирьят-Элиэзер",
            he: "הגדרות | אימפריית קריית אליעזר"
        }[lang];
    }

    function urlBase64ToUint8Array(base64String) {
        const padding = "=".repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
        const raw = atob(base64);
        return Uint8Array.from(raw, char => char.charCodeAt(0));
    }

    async function updateServerSubscription(action, payload) {
        const response = await fetch(`${SUPABASE_URL}/functions/v1/save-push-subscription`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": SUPABASE_PUBLIC_KEY,
                "Authorization": `Bearer ${SUPABASE_PUBLIC_KEY}`
            },
            body: JSON.stringify({ action, ...payload })
        });

        if (!response.ok) {
            const message = await response.text();
            throw new Error(`Subscription server returned ${response.status}: ${message}`);
        }
        return response.json();
    }

    async function enablePushNotifications() {
        if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
            throw new Error("This browser does not support push notifications.");
        }
        if (!window.isSecureContext) {
            throw new Error("Push notifications require HTTPS (or localhost).");
        }

        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
            throw new Error("Browser notification permission was not granted.");
        }

        const registration = await navigator.serviceWorker.register("/service-worker.js");
        await navigator.serviceWorker.ready;

        let subscription = await registration.pushManager.getSubscription();
        if (!subscription) {
            subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
            });
        }

        try {
            await updateServerSubscription("subscribe", {
                subscription: subscription.toJSON()
            });
        } catch (error) {
            // Do not leave a browser subscription behind if the server did not save it.
            await subscription.unsubscribe().catch(() => {});
            throw error;
        }
    }

    async function disablePushNotifications() {
        if (!("serviceWorker" in navigator)) return;
        const registration = await navigator.serviceWorker.getRegistration("/");
        if (!registration) return;

        const subscription = await registration.pushManager.getSubscription();
        if (!subscription) return;

        await updateServerSubscription("unsubscribe", {
            endpoint: subscription.endpoint
        });
        await subscription.unsubscribe();
    }

    let currentSettings = loadSettings();

    updateControls(currentSettings);
    saveSettings(currentSettings);
    applyTranslations(currentSettings.language);

    Object.entries(elements).forEach(([key, element]) => {
        if (!element || key === "reset" || key === "newArticleNotifications") return;

        element.addEventListener("change", () => {
            currentSettings = getSettingsFromControls();
            saveSettings(currentSettings);
            applyTranslations(currentSettings.language);
        });
    });

    if (elements.newArticleNotifications) {
        elements.newArticleNotifications.addEventListener("change", async () => {
            const checkbox = elements.newArticleNotifications;
            checkbox.disabled = true;

            try {
                if (checkbox.checked) {
                    await enablePushNotifications();
                    currentSettings.newArticleNotifications = true;
                    saveSettings(currentSettings);
                    alert("Notifications enabled. You will receive alerts when new articles are published.");
                } else {
                    await disablePushNotifications();
                    currentSettings.newArticleNotifications = false;
                    saveSettings(currentSettings);
                    alert("New article notifications have been disabled.");
                }
            } catch (error) {
                console.error("Push notification setup failed:", error);
                checkbox.checked = currentSettings.newArticleNotifications;
                alert(`Could not update notifications: ${error.message}`);
            } finally {
                checkbox.disabled = false;
            }
        });
    }

    elements.reset.addEventListener("click", async () => {
        const hadNotifications = currentSettings.newArticleNotifications;
        if (hadNotifications) {
            try {
                await disablePushNotifications();
            } catch (error) {
                console.error("Could not disable push notifications during reset:", error);
                alert("Could not disable notifications. Other settings were not reset.");
                return;
            }
        }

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
