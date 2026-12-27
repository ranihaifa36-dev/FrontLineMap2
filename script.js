
// ========================================
// TRANSLATIONS
// ========================================

const UI_TEXT = {
    en: {
        incidentTypes: {
            firefight: 'Firefight',
            bombardment: 'Bombardment / shelling',
            capture: 'Territory captured',
            announcement: 'Government announcement',
            aircraft: 'Aircraft / airstrike',
            armored: 'Tanks / armored vehicles',
            arrest: 'Arrests',
            explosion: 'Explosion',
            drone: 'Drone activity',
            missile: 'Missile launch / impact',
            air_defense: 'Air defense',
            infrastructure: 'Infrastructure damage',
            humanitarian: 'Humanitarian / evacuation',
            other: 'Other'
        },
        relatedNewsUnavailable: 'The related news is not available in the loaded feed.',
        loadingMap: 'Loading map and incident markers...',
        invalidGeoJSON: 'The archived frontline file is not a valid GeoJSON FeatureCollection.',
        frontlineLoaded: 'frontline map loaded',
        noFrontline: 'no frontline map linked to this day',
        showing: 'Showing',
        incidentMarkers: 'incident marker(s)',
        couldNotLoadDay: 'Could not load this archive day: ',
        noArchiveDays: 'No archive days yet',
        archiveWaiting: 'The archive is waiting for its first day.',
        noSavedDates: 'No saved dates',
        mapUnavailable: 'Map archive unavailable',
        couldNotLoadDates: 'Could not load archive dates: ',
        imageViewer: 'Image viewer',
        closeImageViewer: 'Close image viewer',
        closeHint: 'Press ESC or click outside the image to close',
        newsImage: 'News image',
        loadMore: 'LOAD MORE',
        loading: 'LOADING...',
        loadingNews: 'Loading news...',
        noNews: 'No news published yet.',
        couldNotLoadNews: 'Could not load news: ',
        retry: 'RETRY LOADING',
        untitledNews: 'Untitled news',
        viewOnMap: 'VIEW ON MAP',
        noLinkedMarkers: 'No map markers are linked to this news item.',
        archiveDateUnavailable: 'The archive date for this news item is unavailable.'
    },

    ru: {
        incidentTypes: {
            firefight: 'Перестрелка',
            bombardment: 'Обстрел',
            capture: 'Захват территории',
            announcement: 'Заявление правительства',
            aircraft: 'Авиация / авиаудар',
            armored: 'Танки / бронетехника',
            arrest: 'Аресты',
            explosion: 'Взрыв',
            drone: 'Активность беспилотников',
            missile: 'Пуск / попадание ракеты',
            air_defense: 'ПВО',
            infrastructure: 'Повреждение инфраструктуры',
            humanitarian: 'Гуманитарная ситуация / эвакуация',
            other: 'Другое'
        },
        relatedNewsUnavailable: 'Связанная новость отсутствует в загруженной ленте.',
        loadingMap: 'Загрузка карты и маркеров событий...',
        invalidGeoJSON: 'Архивный файл линии фронта не является корректной GeoJSON FeatureCollection.',
        frontlineLoaded: 'карта линии фронта загружена',
        noFrontline: 'для этого дня нет связанной карты линии фронта',
        showing: 'Показано:',
        incidentMarkers: 'маркеров событий',
        couldNotLoadDay: 'Не удалось загрузить архив за этот день: ',
        noArchiveDays: 'Архив пока пуст',
        archiveWaiting: 'Архив ожидает добавления первого дня.',
        noSavedDates: 'Нет сохранённых дат',
        mapUnavailable: 'Архив карт недоступен',
        couldNotLoadDates: 'Не удалось загрузить даты архива: ',
        imageViewer: 'Просмотр изображения',
        closeImageViewer: 'Закрыть просмотр изображения',
        closeHint: 'Нажмите ESC или щёлкните за пределами изображения, чтобы закрыть',
        newsImage: 'Изображение новости',
        loadMore: 'ЗАГРУЗИТЬ ЕЩЁ',
        loading: 'ЗАГРУЗКА...',
        loadingNews: 'Загрузка новостей...',
        noNews: 'Пока нет опубликованных новостей.',
        couldNotLoadNews: 'Не удалось загрузить новости: ',
        retry: 'ПОВТОРИТЬ ЗАГРУЗКУ',
        untitledNews: 'Новость без заголовка',
        viewOnMap: 'ПОКАЗАТЬ НА КАРТЕ',
        noLinkedMarkers: 'С этой новостью не связаны маркеры на карте.',
        archiveDateUnavailable: 'Дата события отсутствует в архиве.'
    },

    he: {
        incidentTypes: {
            firefight: 'חילופי אש',
            bombardment: 'הפגזה / ירי ארטילרי',
            capture: 'כיבוש שטח',
            announcement: 'הודעת ממשלה',
            aircraft: 'מטוסים / תקיפה אווירית',
            armored: 'טנקים / כלי רכב משוריינים',
            arrest: 'מעצרים',
            explosion: 'פיצוץ',
            drone: 'פעילות כטב״מים',
            missile: 'שיגור / פגיעת טיל',
            air_defense: 'הגנה אווירית',
            infrastructure: 'נזק לתשתיות',
            humanitarian: 'מצב הומניטרי / פינוי',
            other: 'אחר'
        },
        relatedNewsUnavailable: 'החדשות הקשורות אינן זמינות בעדכון הטעון.',
        loadingMap: 'טוען מפה וסמני אירועים...',
        invalidGeoJSON: 'קובץ קו החזית בארכיון אינו GeoJSON FeatureCollection תקין.',
        frontlineLoaded: 'מפת קו החזית נטענה',
        noFrontline: 'אין מפת קו חזית המקושרת ליום זה',
        showing: 'מוצג:',
        incidentMarkers: 'סמני אירועים',
        couldNotLoadDay: 'לא ניתן לטעון את יום הארכיון: ',
        noArchiveDays: 'אין עדיין ימים בארכיון',
        archiveWaiting: 'הארכיון ממתין להוספת היום הראשון.',
        noSavedDates: 'אין תאריכים שמורים',
        mapUnavailable: 'ארכיון המפות אינו זמין',
        couldNotLoadDates: 'לא ניתן לטעון את תאריכי הארכיון: ',
        imageViewer: 'מציג תמונות',
        closeImageViewer: 'סגירת מציג התמונות',
        closeHint: 'לחצו על ESC או מחוץ לתמונה כדי לסגור',
        newsImage: 'תמונת חדשות',
        loadMore: 'טען עוד',
        loading: 'טוען...',
        loadingNews: 'טוען חדשות...',
        noNews: 'עדיין לא פורסמו חדשות.',
        couldNotLoadNews: 'לא ניתן לטעון חדשות: ',
        retry: 'נסה לטעון שוב',
        untitledNews: 'חדשות ללא כותרת',
        viewOnMap: 'הצג במפה',
        noLinkedMarkers: 'לא מקושרים סמני מפה לידיעה זו.',
        archiveDateUnavailable: 'תאריך הארכיון של ידיעה זו אינו זמין.'
    }
};

function getCurrentLanguage() {
    const settings = window.getKiryatEmpireSettings
        ? window.getKiryatEmpireSettings()
        : { language: 'en' };

    return ['en', 'ru', 'he'].includes(settings.language)
        ? settings.language
        : 'en';
}

function t(key) {
    const language = getCurrentLanguage();
    return UI_TEXT[language][key] ?? UI_TEXT.en[key] ?? key;
}

function getIncidentType(type) {
    const language = getCurrentLanguage();
    const labels = UI_TEXT[language].incidentTypes;

    return {
        label: labels[type] || labels.other,
        icon: INCIDENT_TYPES[type]?.icon || INCIDENT_TYPES.other.icon
    };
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
// CREATE MAP
// ========================================

// ========================================
// RIGHT-TO-LEFT MAP LABEL SUPPORT (HEBREW / ARABIC)
// ========================================

// Load MapLibre's RTL text plugin before creating any MapLibre layers.
// Lazy loading keeps the plugin from downloading unless RTL text is needed.
if (
    window.maplibregl &&
    typeof window.maplibregl.setRTLTextPlugin === 'function'
) {
    window.maplibregl.setRTLTextPlugin(
        'https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js',
        true
    ).catch(error => {
        console.error('Could not load MapLibre RTL text plugin:', error);
    });
}


const map = L.map('map', {
    minZoom: 3,
    maxZoom: 19,
    maxBounds: [
        [-85, -180],
        [85, 180]
    ],
    maxBoundsViscosity: 1.0
}).setView([33.8, 35.8], 8);



// ========================================
// MAP BASE LAYERS - MAPLIBRE + LEAFLET
// ========================================

const OPENFREEMAP_STYLES = {
    standard: 'https://tiles.openfreemap.org/styles/liberty',
    dark: 'https://tiles.openfreemap.org/styles/dark'
};

const MAP_ATTRIBUTION =
    '© <a href="https://openfreemap.org/">OpenFreeMap</a> · © OpenStreetMap contributors';

const satelliteBaseLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        maxZoom: 19,
        noWrap: true,
        attribution: 'Tiles &copy; Esri'
    }
);

let activeBaseLayer = null;
let activeBaseKey = null;
let activeReferenceLayer = null;

let satelliteOverlayStylePromise = null;
let mapLayerApplyToken = 0;


// ========================================
// IDENTIFY MAP LAYERS
// ========================================

function isCountryBorderLayer(layer) {

    const id = String(layer.id || '').toLowerCase();

    const sourceLayer = String(
        layer['source-layer'] || ''
    ).toLowerCase();

    const filter = JSON.stringify(
        layer.filter || []
    ).toLowerCase();

    if (layer.type !== 'line') return false;

    if (sourceLayer !== 'boundary') return false;

    const hasAdminLevel2 =
        filter.includes('admin_level') &&
        (
            /admin_level.{0,40}\b2\b/.test(filter) ||
            /"admin_level"\s*,\s*2/.test(filter)
        );

    return id.includes('country') || hasAdminLevel2;
}


function isCountryLabelLayer(layer) {

    const id = String(layer.id || '').toLowerCase();

    const sourceLayer = String(
        layer['source-layer'] || ''
    ).toLowerCase();

    const filter = JSON.stringify(
        layer.filter || []
    ).toLowerCase();

    return (
        layer.type === 'symbol' &&
        sourceLayer === 'place' &&
        (
            id.includes('country') ||
            filter.includes('country')
        )
    );
}


// ========================================
// APPLY VISIBILITY TO MAPLIBRE LAYERS
// ========================================

function updateMapLibreVisibility(
    layer,
    countryBordersVisible,
    mapLabelsVisible
) {

    if (!layer) return;

    const glMap = layer.getMaplibreMap();

    if (!glMap) return;

    function applyVisibility() {

        if (!glMap.getStyle()) return;

        const styleLayers = glMap.getStyle().layers || [];

        styleLayers.forEach(styleLayer => {

            const isCountryBorder =
                isCountryBorderLayer(styleLayer);

            const isCountryLabel =
                isCountryLabelLayer(styleLayer);

            const isAnyLabel =
                styleLayer.type === 'symbol';

            let visible = true;

            if (isCountryBorder) {
                visible = countryBordersVisible;
            } else if (isCountryLabel) {
                visible =
                    countryBordersVisible &&
                    mapLabelsVisible;
            } else if (isAnyLabel) {
                visible = mapLabelsVisible;
            }

            glMap.setLayoutProperty(
                styleLayer.id,
                'visibility',
                visible ? 'visible' : 'none'
            );
        });
    }

    if (glMap.isStyleLoaded()) {
        applyVisibility();
    } else {
        glMap.once('load', applyVisibility);
    }
}


// ========================================
// BUILD SATELLITE OVERLAY STYLE
// ========================================

// Keep all text/icon layers and country borders.
// Remove backgrounds, roads, land and other map fills.
// This makes the overlay transparent over satellite imagery.

async function getSatelliteOverlayStyle() {

    if (!satelliteOverlayStylePromise) {

        satelliteOverlayStylePromise = fetch(
            OPENFREEMAP_STYLES.standard
        )
        .then(response => {

            if (!response.ok) {
                throw new Error(
                    'Could not download OpenFreeMap style.'
                );
            }

            return response.json();
        })
        .then(style => {

            // OpenFreeMap contains numeric filters that can encounter null
            // vector-tile properties. MapLibre expects a number in these
            // comparisons, so convert numeric properties safely before use.
            const NUMERIC_FIELDS = new Set([
                'rank',
                'ref_length',
                'admin_level',
                'min_zoom',
                'max_zoom',
                'minzoom',
                'maxzoom',
                'sort_key',
                'layer',
                'height',
                'ele',
                'population'
            ]);

            const NUMERIC_COMPARATORS = new Set([
                '==', '!=', '>', '>=', '<', '<='
            ]);

            function isGetExpression(value) {
                return (
                    Array.isArray(value) &&
                    value[0] === 'get' &&
                    typeof value[1] === 'string'
                );
            }

            function safeNumber(value) {
                return [
                    'to-number',
                    value,
                    -999999
                ];
            }

            function sanitizeExpression(expression) {
                if (Array.isArray(expression)) {
                    // Continue below with a MapLibre expression.
                } else if (
                    expression &&
                    typeof expression === 'object'
                ) {
                    const safeObject = {};
                    Object.entries(expression).forEach(([key, value]) => {
                        safeObject[key] = sanitizeExpression(value);
                    });
                    return safeObject;
                } else {
                    return expression;
                }

                const result = expression.map(sanitizeExpression);
                const operator = result[0];

                // Older style filters use a property name directly:
                // ['>=', 'rank', 3]. Convert them to safe expressions.
                if (
                    NUMERIC_COMPARATORS.has(operator) &&
                    typeof result[1] === 'string' &&
                    typeof result[2] === 'number' &&
                    NUMERIC_FIELDS.has(result[1])
                ) {
                    return [
                        operator,
                        safeNumber(['get', result[1]]),
                        result[2]
                    ];
                }

                // Expression-style comparisons:
                // ['>=', ['get', 'rank'], 3].
                if (NUMERIC_COMPARATORS.has(operator)) {
                    if (
                        isGetExpression(result[1]) &&
                        typeof result[2] === 'number'
                    ) {
                        result[1] = safeNumber(result[1]);
                    } else if (
                        isGetExpression(result[2]) &&
                        typeof result[1] === 'number'
                    ) {
                        result[2] = safeNumber(result[2]);
                    }
                }

                // Numeric vector properties can also be used as the input
                // to zoom/range expressions. Protect those from null values.
                if (
                    result[0] === 'get' &&
                    NUMERIC_FIELDS.has(result[1])
                ) {
                    return safeNumber(result);
                }

                if (
                    (operator === 'step' || operator === 'interpolate') &&
                    isGetExpression(result[1]) &&
                    NUMERIC_FIELDS.has(result[1][1])
                ) {
                    result[1] = safeNumber(result[1]);
                }

                return result;
            }

            function sanitizeLayer(layer) {
                const safeLayer = { ...layer };

                if (safeLayer.filter) {
                    safeLayer.filter = sanitizeExpression(safeLayer.filter);
                }

                if (safeLayer.layout) {
                    safeLayer.layout = sanitizeExpression(safeLayer.layout);
                }

                if (safeLayer.paint) {
                    safeLayer.paint = sanitizeExpression(safeLayer.paint);
                }

                return safeLayer;
            }

            // Keep only layers that actually draw text, plus country borders.
            // Icon-only layers require sprite images and are unnecessary here.
            const overlayLayers = (style.layers || [])
                .filter(layer => {
                    if (isCountryBorderLayer(layer)) return true;
                    if (layer.type !== 'symbol') return false;

                    const layout = layer.layout || {};
                    return Object.prototype.hasOwnProperty.call(
                        layout,
                        'text-field'
                    );
                })
                .map(layer => {
                    const safeLayer = sanitizeLayer(layer);

                    if (safeLayer.type === 'symbol') {
                        safeLayer.layout = {
                            ...(safeLayer.layout || {})
                        };

                        delete safeLayer.layout['icon-image'];
                        delete safeLayer.layout['icon-size'];
                        delete safeLayer.layout['icon-offset'];
                        delete safeLayer.layout['icon-rotate'];
                        delete safeLayer.layout['icon-allow-overlap'];
                        delete safeLayer.layout['icon-ignore-placement'];

                        safeLayer.paint = {
                            ...(safeLayer.paint || {}),
                            'text-color': '#ffffff',
                            'text-opacity': 1,
                            'text-halo-color': 'rgba(0, 0, 0, 0.9)',
                            'text-halo-width': 1.5,
                            'text-halo-blur': 0.4
                        };
                    } else if (isCountryBorderLayer(safeLayer)) {
                        safeLayer.paint = {
                            ...(safeLayer.paint || {}),
                            'line-color': '#f4f4f4',
                            'line-opacity': 0.85,
                            'line-width': 1.2
                        };
                    }

                    return safeLayer;
                });

            if (overlayLayers.length === 0) {
                throw new Error(
                    'No text label or country border layers found.'
                );
            }

            return {
                version: style.version,
                name: 'Satellite Text Labels and Country Borders',
                glyphs: style.glyphs,
                // Sprite icons are intentionally omitted from this text-only overlay.
                sources: style.sources,
                layers: overlayLayers
            };
        })
        .catch(error => {

            satelliteOverlayStylePromise = null;

            throw error;
        });
    }

    return satelliteOverlayStylePromise;
}


// ========================================
// SATELLITE OVERLAY
// ========================================

function removeReferenceLayer() {

    if (!activeReferenceLayer) return;

    map.removeLayer(activeReferenceLayer);

    activeReferenceLayer = null;
}


async function addSatelliteCountryOverlay(token) {

    if (activeReferenceLayer) return;

    try {

        const style = await getSatelliteOverlayStyle();

        if (token !== mapLayerApplyToken) return;

        const settings = window.getKiryatEmpireSettings
            ? window.getKiryatEmpireSettings()
            : {
                countryBorders: true,
                mapLabels: true
            };

        if (
            !settings.countryBorders &&
            !settings.mapLabels
        ) {
            return;
        }

        // Put the transparent label canvas above satellite tiles but below
        // frontline polygons and incident markers.
        let labelsPane = map.getPane('satelliteLabelsPane');

        if (!labelsPane) {
            labelsPane = map.createPane('satelliteLabelsPane');
            labelsPane.style.zIndex = '350';
            labelsPane.style.pointerEvents = 'none';
        }

        const overlay = L.maplibreGL({
            style: style,
            pane: 'satelliteLabelsPane',
            interactive: false,
            attribution: MAP_ATTRIBUTION
        });

        activeReferenceLayer = overlay;

        overlay.addTo(map);

        const glMap = overlay.getMaplibreMap();

        if (glMap) {
            // Keep the MapLibre canvas dimensions in sync with Leaflet.
            const resizeOverlay = () => {
                if (
                    activeReferenceLayer === overlay &&
                    glMap &&
                    typeof glMap.resize === 'function'
                ) {
                    glMap.resize();
                }
            };

            overlay.once('load', resizeOverlay);
            map.on('resize', resizeOverlay);
            map.on('zoomend moveend', resizeOverlay);

            overlay.once('remove', () => {
                map.off('resize', resizeOverlay);
                map.off('zoomend moveend', resizeOverlay);
            });
        }

        updateMapLibreVisibility(
            overlay,
            settings.countryBorders !== false,
            settings.mapLabels !== false
        );

    } catch (error) {

        console.error(
            'Could not load satellite vector overlay:',
            error
        );
    }
}


// ========================================
// APPLY MAP SETTINGS
// ========================================

async function applyMapLayer() {

    const token = ++mapLayerApplyToken;

    const settings = window.getKiryatEmpireSettings
        ? window.getKiryatEmpireSettings()
        : {
            mapLayer: 'standard',
            countryBorders: true,
            mapLabels: true
        };

    const selectedLayer = [
        'standard',
        'dark',
        'satellite'
    ].includes(settings.mapLayer)
        ? settings.mapLayer
        : 'standard';

    const showCountries =
        settings.countryBorders !== false;

    const showLabels =
        settings.mapLabels !== false;


    // SAME BASE LAYER: update visibility only.
    if (activeBaseKey === selectedLayer) {

        if (
            selectedLayer === 'standard' ||
            selectedLayer === 'dark'
        ) {

            updateMapLibreVisibility(
                activeBaseLayer,
                showCountries,
                showLabels
            );

            return;
        }

        if (selectedLayer === 'satellite') {

            const needsOverlay =
                showCountries || showLabels;

            if (!needsOverlay) {
                removeReferenceLayer();
                return;
            }

            if (!activeReferenceLayer) {
                await addSatelliteCountryOverlay(token);
            } else {
                updateMapLibreVisibility(
                    activeReferenceLayer,
                    showCountries,
                    showLabels
                );
            }

            return;
        }
    }


    // REMOVE PREVIOUS LAYERS.
    removeReferenceLayer();

    if (activeBaseLayer) {
        map.removeLayer(activeBaseLayer);
    }

    activeBaseLayer = null;
    activeBaseKey = selectedLayer;


    // STANDARD MAP.
    if (selectedLayer === 'standard') {

        activeBaseLayer = L.maplibreGL({
            style: OPENFREEMAP_STYLES.standard,
            interactive: false,
            attribution: MAP_ATTRIBUTION
        });

        activeBaseLayer.addTo(map);

        updateMapLibreVisibility(
            activeBaseLayer,
            showCountries,
            showLabels
        );

        return;
    }


    // DARK MAP.
    if (selectedLayer === 'dark') {

        activeBaseLayer = L.maplibreGL({
            style: OPENFREEMAP_STYLES.dark,
            interactive: false,
            attribution: MAP_ATTRIBUTION
        });

        activeBaseLayer.addTo(map);

        updateMapLibreVisibility(
            activeBaseLayer,
            showCountries,
            showLabels
        );

        return;
    }


    // SATELLITE MAP.
    if (selectedLayer === 'satellite') {

        activeBaseLayer = satelliteBaseLayer;

        satelliteBaseLayer.addTo(map);

        if (showCountries || showLabels) {
            await addSatelliteCountryOverlay(token);
        }
    }
}


// ========================================
// INITIALIZE MAP SETTINGS
// ========================================

applyMapLayer();


// Listen for Settings changes.
window.addEventListener(
    'kiryatEmpireSettingsChanged',
    applyMapLayer
);


// Listen for changes from another browser tab.
window.addEventListener('storage', function(event) {

    if (
        event.key === 'kiryatEmpireSettings' ||
        event.key === null
    ) {
        applyMapLayer();
    }
});



// ========================================
// FRONTLINE DATE ARCHIVE + INCIDENT SNAPSHOTS
// ========================================

const mapDateSelect = document.getElementById('map-date-select');
const mapDateLabel = document.getElementById('map-date-label');
const mapArchiveStatus = document.getElementById('map-archive-status');

let frontlineLayer = null;
let incidentSnapshotLayer = L.layerGroup().addTo(map);

// Apply the Incident Markers preference to the map layer.
function updateIncidentMarkersVisibility() {
    const settings = window.getKiryatEmpireSettings
        ? window.getKiryatEmpireSettings()
        : (() => {
            try {
                return JSON.parse(
                    localStorage.getItem('kiryatEmpireSettings') || '{}'
                );
            } catch (error) {
                return {};
            }
        })();

    const shouldShowMarkers = settings.incidentMarkers !== false;
    const isLayerVisible = map.hasLayer(incidentSnapshotLayer);

    if (shouldShowMarkers && !isLayerVisible) {
        incidentSnapshotLayer.addTo(map);
    } else if (!shouldShowMarkers && isLayerVisible) {
        map.removeLayer(incidentSnapshotLayer);
    }
}

// Apply the saved preference immediately and whenever Settings change.
updateIncidentMarkersVisibility();

window.addEventListener(
    'kiryatEmpireSettingsChanged',
    updateIncidentMarkersVisibility
);

window.addEventListener('storage', function(event) {
    if (
        event.key === 'kiryatEmpireSettings' ||
        event.key === null
    ) {
        updateIncidentMarkersVisibility();
    }
});

let savedArchiveDays = [];
let frontlineMapsById = new Map();
let incidentMarkersByNewsId = new Map();
let frontlineMapsByDate = new Map();
let selectedIncidentNewsId = null;
let archiveLoadToken = 0;

const INCIDENT_TYPES = {
    firefight: { label: 'Firefight', icon: '⚔️' },
    bombardment: { label: 'Bombardment / shelling', icon: '💥' },
    capture: { label: 'Territory captured', icon: '🚩' },
    announcement: { label: 'Government announcement', icon: '📢' },
    aircraft: { label: 'Aircraft / airstrike', icon: '✈️' },
    armored: { label: 'Tanks / armored vehicles', icon: '🛡️' },
    arrest: { label: 'Arrests', icon: '🚔' },
    explosion: { label: 'Explosion', icon: '💣' },
    drone: { label: 'Drone activity', icon: '🛸' },
    missile: { label: 'Missile launch / impact', icon: '🚀' },
    air_defense: { label: 'Air defense', icon: '🎯' },
    infrastructure: { label: 'Infrastructure damage', icon: '🏚️' },
    humanitarian: { label: 'Humanitarian / evacuation', icon: '🆘' },
    other: { label: 'Other', icon: '📍' }
};


function formatMapDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return dateString;
    }

    const locales = {
        en: 'en-US',
        ru: 'ru-RU',
        he: 'he-IL'
    };

    return date.toLocaleDateString(locales[getCurrentLanguage()], {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}


function showMapArchiveStatus(message) {
    if (mapArchiveStatus) {
        mapArchiveStatus.textContent = message;
    }
}


function renderFrontline(data) {

    if (frontlineLayer) {
        map.removeLayer(frontlineLayer);
    }

    frontlineLayer = L.geoJSON(data, {
        style: function(feature) {
            const properties = feature.properties || {};

            return {
                color: properties.stroke || '#ff3333',
                weight: 3,
                fillColor: properties.fill || '#ff3333',
                fillOpacity: properties['fill-opacity'] ?? 0.3
            };
        },

        onEachFeature: function(feature, layer) {
            const properties = feature.properties || {};
            const name = properties.name || properties.Name;

            if (name) {
                layer.bindPopup(name);
            }
        }
    }).addTo(map);
}


function makePublicIncidentIcon(type) {

    const meta = getIncidentType(type);

    return L.divIcon({
        className: 'incident-div-icon',
        html: `<div class="incident-marker-shell" style="
            width:32px;
            height:32px;
            display:flex;
            align-items:center;
            justify-content:center;
            border:2px solid #fff;
            border-radius:50%;
            background:#263746;
            box-shadow:0 1px 5px #000a;
            font-size:17px;
            line-height:1;
            transition:outline 120ms ease, box-shadow 120ms ease, transform 120ms ease;
        ">${meta.icon}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });
}


async function scrollToNewsItem(newsId) {

    const targetId = String(newsId);

    let card = newsList.querySelector(
        `.news-card[data-news-id="${CSS.escape(targetId)}"]`
    );

    while (!card && hasMoreNews) {

        const previousOffset = currentNewsOffset;

        await loadMoreNews();

        card = newsList.querySelector(
            `.news-card[data-news-id="${CSS.escape(targetId)}"]`
        );

        if (!card && currentNewsOffset === previousOffset) {
            break;
        }
    }

    if (!card) {
        showMapArchiveStatus(t('relatedNewsUnavailable'));
        return;
    }

    card.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });

    card.style.outline = '2px solid #d5a642';
    card.style.outlineOffset = '3px';

    setTimeout(() => {
        card.style.outline = '';
        card.style.outlineOffset = '';
    }, 3000);
}


function selectIncidentNewsGroup(newsId) {

    const key = String(newsId);
    const markers = incidentMarkersByNewsId.get(key) || [];

    if (!markers.length) return;

    selectedIncidentNewsId = key;

    incidentMarkersByNewsId.forEach((group, groupNewsId) => {

        group.forEach(item => {

            const element = item.marker.getElement();
            const shell = element?.querySelector('.incident-marker-shell');

            if (!shell) return;

            if (groupNewsId === key) {

                shell.style.outline = '3px solid #f4c542';
                shell.style.outlineOffset = '2px';
                shell.style.boxShadow = '0 0 0 5px rgba(244,197,66,0.22)';
                shell.style.transform = 'scale(1.12)';
                shell.style.zIndex = '1000';

            } else {

                shell.style.outline = '';
                shell.style.outlineOffset = '';
                shell.style.boxShadow = '0 1px 5px #000a';
                shell.style.transform = '';
                shell.style.zIndex = '';
            }
        });
    });

    const bounds = L.latLngBounds(
        markers.map(item => item.marker.getLatLng())
    );

    if (markers.length === 1) {

        map.setView(
            markers[0].marker.getLatLng(),
            Math.max(map.getZoom(), 11)
        );

    } else {

        map.fitBounds(bounds, {
            padding: [55, 55],
            maxZoom: 12
        });
    }

    scrollToNewsItem(key);
}


// ========================================
// OPEN A NEWS ITEM'S INCIDENTS ON THE MAP
// ========================================

async function showNewsOnMap(newsId) {

    showMapArchiveStatus(t('loadingMap'));

    try {
        // Each snapshot is a dated copy of the linked incident marker.
        // The newest available snapshot lets this work for older news too.
        const { data, error } = await db
            .from('incident_snapshots')
            .select('snapshot_date')
            .eq('news_id', newsId)
            .order('snapshot_date', { ascending: false })
            .limit(1);

        if (error) throw error;

        const snapshot = data && data.length ? data[0] : null;

        if (!snapshot || !snapshot.snapshot_date) {
            showMapArchiveStatus(t('noLinkedMarkers'));
            return;
        }

        const archiveDay = savedArchiveDays.find(
            day => day.archive_date === snapshot.snapshot_date
        );

        if (!archiveDay) {
            showMapArchiveStatus(t('archiveDateUnavailable'));
            return;
        }

        selectedIncidentNewsId = String(newsId);
        mapDateSelect.value = archiveDay.archive_date;

        await showSelectedArchiveDay();

        // A failed/stale archive load will leave no matching markers.
        const markers = incidentMarkersByNewsId.get(String(newsId)) || [];

        if (!markers.length) {
            showMapArchiveStatus(t('noLinkedMarkers'));
            return;
        }

        selectIncidentNewsGroup(newsId);
    } catch (error) {
        console.error('Could not open news incidents on map:', error);
        showMapArchiveStatus(t('couldNotLoadDay') + error.message);
    }
}


function renderIncidentSnapshots(records) {

    incidentSnapshotLayer.clearLayers();
    incidentMarkersByNewsId.clear();

    (records || []).forEach(record => {

        const marker = L.marker(
            [
                Number(record.latitude),
                Number(record.longitude)
            ],
            {
                icon: makePublicIncidentIcon(record.incident_type)
            }
        );

        marker.on('click', () => {
            selectIncidentNewsGroup(record.news_id);
        });

        marker.addTo(incidentSnapshotLayer);

        const key = String(record.news_id);

        if (!incidentMarkersByNewsId.has(key)) {
            incidentMarkersByNewsId.set(key, []);
        }

        incidentMarkersByNewsId.get(key).push({
            marker,
            record
        });
    });

    if (selectedIncidentNewsId) {

        const selected =
            incidentMarkersByNewsId.get(selectedIncidentNewsId) || [];

        selected.forEach(item => {

            const shell = item.marker
                .getElement()
                ?.querySelector('.incident-marker-shell');

            if (shell) {
                shell.style.outline = '3px solid #f4c542';
                shell.style.outlineOffset = '2px';
                shell.style.boxShadow = '0 0 0 5px rgba(244,197,66,0.22)';
                shell.style.transform = 'scale(1.12)';
            }
        });
    }
}


async function showSelectedArchiveDay() {

    const selected = savedArchiveDays.find(
        item => item.archive_date === mapDateSelect.value
    );

    if (!selected) return;

    const requestToken = ++archiveLoadToken;

    mapDateSelect.disabled = true;

    showMapArchiveStatus(t('loadingMap'));

    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();

    try {

        const mapVersion = (
            selected.frontline_map_id
                ? frontlineMapsById.get(selected.frontline_map_id)
                : null
        ) || frontlineMapsByDate.get(selected.archive_date) || null;

        if (mapVersion) {

            const { data, error } = await db.storage
                .from('frontline-maps')
                .download(mapVersion.storage_path);

            if (error) throw error;

            const geojson = JSON.parse(await data.text());

            if (
                !geojson ||
                geojson.type !== 'FeatureCollection' ||
                !Array.isArray(geojson.features)
            ) {
                throw new Error(t('invalidGeoJSON'));
            }

            if (requestToken !== archiveLoadToken) return;

            renderFrontline(geojson);

        } else {

            if (frontlineLayer) {
                map.removeLayer(frontlineLayer);
                frontlineLayer = null;
            }
        }

        map.setView(currentCenter, currentZoom, {
            animate: false
        });

        const {
            data: snapshots,
            error: snapshotError
        } = await db
            .from('incident_snapshots')
            .select('id, news_id, snapshot_date, incident_type, latitude, longitude, news_title, news_content, news_image_url')
            .eq('snapshot_date', selected.archive_date)
            .order('news_title', { ascending: true });

        if (snapshotError) throw snapshotError;

        if (requestToken !== archiveLoadToken) return;

        renderIncidentSnapshots(snapshots || []);

        mapDateLabel.textContent =
            formatMapDate(selected.archive_date);

        const markerCount = (snapshots || []).length;

        const mapStatus = mapVersion
            ? t('frontlineLoaded')
            : t('noFrontline');

        showMapArchiveStatus(
            `${t('showing')} ${formatMapDate(selected.archive_date)} · ${mapStatus} · ${markerCount} ${t('incidentMarkers')}`
        );

    } catch (error) {

        if (requestToken !== archiveLoadToken) return;

        console.error('Could not load archived map day:', error);

        showMapArchiveStatus(
            t('couldNotLoadDay') + error.message
        );

    } finally {

        if (requestToken === archiveLoadToken) {
            mapDateSelect.disabled =
                savedArchiveDays.length === 0;
        }
    }
}


async function loadFrontlineArchive() {

    try {

        const [daysResult, mapsResult] = await Promise.all([

            db.from('archive_days')
                .select('archive_date, frontline_map_id')
                .order('archive_date', { ascending: false }),

            db.from('frontline_maps')
                .select('id, map_date, title, storage_path')
                .order('map_date', { ascending: false })
        ]);

        if (daysResult.error) throw daysResult.error;
        if (mapsResult.error) throw mapsResult.error;

        const days = daysResult.data || [];
        const maps = mapsResult.data || [];

        frontlineMapsById.clear();
        frontlineMapsByDate.clear();

        maps.forEach(item => {

            frontlineMapsById.set(item.id, item);

            if (!frontlineMapsByDate.has(item.map_date)) {
                frontlineMapsByDate.set(item.map_date, item);
            }
        });

        const mergedDays = new Map();

        days.forEach(day => {

            mergedDays.set(day.archive_date, {
                archive_date: day.archive_date,
                frontline_map_id: day.frontline_map_id || null
            });
        });

        maps.forEach(item => {

            if (!mergedDays.has(item.map_date)) {

                mergedDays.set(item.map_date, {
                    archive_date: item.map_date,
                    frontline_map_id: item.id
                });

            } else if (!mergedDays.get(item.map_date).frontline_map_id) {

                mergedDays.get(item.map_date).frontline_map_id = item.id;
            }
        });

        savedArchiveDays = Array.from(mergedDays.values())
            .sort((a, b) =>
                b.archive_date.localeCompare(a.archive_date)
            );

        mapDateSelect.replaceChildren();

        if (savedArchiveDays.length === 0) {

            mapDateLabel.textContent = t('noArchiveDays');

            showMapArchiveStatus(t('archiveWaiting'));

            mapDateSelect.disabled = true;

            const option = document.createElement('option');

            option.textContent = t('noSavedDates');

            mapDateSelect.appendChild(option);

            incidentSnapshotLayer.clearLayers();
            incidentMarkersByNewsId.clear();

            return;
        }

        savedArchiveDays.forEach(day => {

            const option = document.createElement('option');

            option.value = day.archive_date;
            option.textContent = formatMapDate(day.archive_date);

            mapDateSelect.appendChild(option);
        });

        mapDateSelect.value =
            savedArchiveDays[0].archive_date;

        mapDateSelect.disabled = false;

        await showSelectedArchiveDay();

    } catch (error) {

        console.error('Error loading frontline archive:', error);

        mapDateLabel.textContent = t('mapUnavailable');

        showMapArchiveStatus(
            t('couldNotLoadDates') + error.message
        );

        mapDateSelect.disabled = true;
    }
}


mapDateSelect.addEventListener(
    'change',
    showSelectedArchiveDay
);

loadFrontlineArchive();


// ========================================
// IMAGE LIGHTBOX
// ========================================

const lightbox = document.createElement('div');

lightbox.id = 'image-lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', t('imageViewer'));

const lightboxImage = document.createElement('img');

lightboxImage.id = 'lightbox-image';
lightboxImage.alt = '';

const closeButton = document.createElement('button');

closeButton.id = 'lightbox-close';
closeButton.type = 'button';
closeButton.textContent = '×';

closeButton.setAttribute(
    'aria-label',
    t('closeImageViewer')
);

const lightboxHint = document.createElement('div');

lightboxHint.id = 'lightbox-hint';
lightboxHint.textContent = t('closeHint');

lightbox.appendChild(lightboxImage);
lightbox.appendChild(closeButton);
lightbox.appendChild(lightboxHint);

document.body.appendChild(lightbox);


function openImageViewer(src, alt) {

    lightboxImage.src = src;
    lightboxImage.alt = alt || t('newsImage');

    lightbox.classList.add('active');

    document.body.style.overflow = 'hidden';

    closeButton.focus();
}


function closeImageViewer() {

    lightbox.classList.remove('active');

    lightboxImage.removeAttribute('src');

    document.body.style.overflow = '';
}


closeButton.addEventListener(
    'click',
    closeImageViewer
);


lightbox.addEventListener('click', function(event) {

    if (
        event.target === lightbox ||
        event.target === lightboxHint
    ) {
        closeImageViewer();
    }
});


document.addEventListener('keydown', function(event) {

    if (
        event.key === 'Escape' &&
        lightbox.classList.contains('active')
    ) {
        closeImageViewer();
    }
});


// ========================================
// NEWS FEED - PAGINATION
// ========================================

const newsList = document.getElementById('news-list');

// ========================================
// NEWS DISPLAY PREFERENCES
// ========================================

function getNewsDisplaySettings() {
    if (window.getKiryatEmpireSettings) {
        return window.getKiryatEmpireSettings();
    }

    try {
        return JSON.parse(
            localStorage.getItem('kiryatEmpireSettings') || '{}'
        );
    } catch (error) {
        return {};
    }
}

function applyNewsDisplaySettings() {
    if (!newsList) return;

    const settings = getNewsDisplaySettings();

    newsList.classList.toggle(
        'news-list-compact',
        settings.compactNews === true
    );

    newsList.classList.toggle(
        'news-images-hidden',
        settings.newsImages === false
    );
}

// Apply saved preferences and react immediately to Settings changes.
applyNewsDisplaySettings();

window.addEventListener(
    'kiryatEmpireSettingsChanged',
    applyNewsDisplaySettings
);

window.addEventListener('storage', function(event) {
    if (
        event.key === 'kiryatEmpireSettings' ||
        event.key === null
    ) {
        applyNewsDisplaySettings();
    }
});

// Keep the compact mode scoped to the news feed only.
const newsDisplayStyle = document.createElement('style');
newsDisplayStyle.textContent = `
    #news-list.news-list-compact .news-card {
        padding: 9px 11px !important;
        margin-bottom: 7px !important;
    }

    #news-list.news-list-compact .news-date {
        margin-bottom: 3px !important;
        font-size: 9px !important;
    }

    #news-list.news-list-compact .news-title {
        margin-top: 3px !important;
        margin-bottom: 5px !important;
        line-height: 1.25 !important;
    }

    #news-list.news-list-compact .news-content {
        line-height: 1.35 !important;
    }

    #news-list.news-list-compact .news-image {
        max-height: 145px !important;
        object-fit: cover !important;
        margin-top: 5px !important;
        margin-bottom: 5px !important;
    }

    #news-list.news-images-hidden .news-image {
        display: none !important;
    }
`;
document.head.appendChild(newsDisplayStyle);

const NEWS_PAGE_SIZE = 10;

let isLoadingNews = false;
let currentNewsOffset = 0;
let hasMoreNews = true;
let newsRefreshInProgress = false;


// ========================================
// NEWS STATUS
// ========================================

function showNewsStatus(message) {

    newsList.replaceChildren();

    const status = document.createElement('div');

    status.className = 'news-status';
    status.textContent = message;

    newsList.appendChild(status);
}


// ========================================
// FORMAT DATE
// ========================================

function formatNewsDate(dateString) {

    if (!dateString) {
        return '';
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return '';
    }

    const locales = {
        en: 'en-US',
        ru: 'ru-RU',
        he: 'he-IL'
    };

    return date.toLocaleString(
        locales[getCurrentLanguage()],
        {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }
    );
}


// ========================================
// NEWS REACTIONS
// ========================================

const NEWS_REACTION_EMOJIS = [
    { name: 'Smileys', emojis: '😀 😃 😄 😁 😆 😅 😂 🙂 🙃 🫠 😉 😊 😇 🥰 😍 🤩 😘 😗 ☺️ 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🫣 🤭 🫢 🤫 🤔 🫡 🤐 🤨 😐 😑 😶 🫥 😏 😒 🙄 😬 🤥 🫨 🙂‍↔️ 🙂‍↕️ 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 😵‍💫 🤯 🤠 🥳 🥸 😎 🤓 🧐' },
    { name: 'Emotions', emojis: '😕 🫤 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👺 👻 👽 👾 🤖 🎃' },
    { name: 'Hands', emojis: '👋 🤚 🖐️ ✋ 🖖 🫱 🫲 🫳 🫴 🫷 🫸 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 🫶 👐 🤲 🤝 🙏 ✍️ 💅' },
    { name: 'People', emojis: '👶 🧒 👦 👧 🧑 👨 👩 🧔‍♂️ 🧔‍♀️ 👴 👵 🙍 🙎 🙅 🙆 💁 🙋 🧏 🙇 🤦 🤷 👮 🕵️ 💂 🥷 👷 🤴 👸 👳 🧕 🤵 👰 🤰 🫃 🫄 🤱 👼 🎅 🤶 🦸 🦹 🧙 🧚 🧛 🧜 🧝 🧞 🧟' },
    { name: 'Animals', emojis: '🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🙈 🙉 🙊 🐒 🐔 🐧 🐦 🐤 🐣 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🪱 🦋 🐌 🐞 🐜 🪰 🪲 🪳 🦟 🦗 🕷️ 🦂 🐢 🐍 🦎 🦖 🦕 🐙 🦑 🦐 🦞 🦀 🐡 🐠 🐟 🐬 🐳 🦈 🐊 🐅 🐆 🦓 🦍 🦧 🐘 🦛 🦏 🐪 🐫 🦒 🦘 🦬 🐃 🐂 🐄 🐎 🐖 🐏 🐑 🦙 🐐 🦌 🐕 🐩 🦮 🐈 🐓 🦃 🦚 🦜 🦢 🦩 🕊️ 🐇 🦝 🦨 🦡 🦦 🦥 🐁 🐀 🐿️ 🦔' },
    { name: 'Food', emojis: '🍏 🍎 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍈 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🫒 🥑 🍆 🥔 🥕 🌽 🌶️ 🫑 🥒 🥬 🥦 🧄 🧅 🍄 🥜 🫘 🌰 🍞 🥐 🥖 🫓 🥨 🥯 🥞 🧇 🧀 🍖 🍗 🥩 🥓 🍔 🍟 🍕 🌭 🥪 🌮 🌯 🫔 🥙 🧆 🥚 🍳 🥘 🍲 🫕 🥣 🥗 🍿 🧈 🧂 🥫 🍱 🍘 🍙 🍚 🍛 🍜 🍝 🍠 🍢 🍣 🍤 🍥 🥮 🍡 🥟 🥠 🥡 🦪 🍦 🍧 🍨 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🍮 🍯 🍼 🥛 ☕ 🫖 🍵 🍶 🍾 🍷 🍸 🍹 🍺 🍻 🥂 🥃 🫗 🧋 🧃 🧉' },
    { name: 'Activities', emojis: '⚽ 🏀 🏈 ⚾ 🥎 🎾 🏐 🏉 🥏 🎱 🪀 🏓 🏸 🏒 🏑 🥍 🏏 🪃 🥅 ⛳ 🪁 🏹 🎣 🤿 🥊 🥋 🎽 🛹 🛼 🛷 ⛸️ 🥌 🎿 ⛷️ 🏂 🏋️ 🤼 🤸 ⛹️ 🤺 🏇 🧘 🏄 🏊 🤽 🚣 🧗 🚵 🚴 🏆 🥇 🥈 🥉 🏅 🎖️ 🏵️ 🎗️ 🎫 🎟️ 🎪 🤹 🎭 🩰 🎨 🎬 🎤 🎧 🎼 🎹 🥁 🪘 🎷 🎺 🎸 🪕 🎻 🪇 🎲 ♟️ 🎯 🎳 🎮 🎰 🧩' },
    { name: 'Travel', emojis: '🚗 🚕 🚙 🚌 🚎 🏎️ 🚓 🚑 🚒 🚐 🛻 🚚 🚛 🚜 🛵 🏍️ 🛺 🚲 🛴 🛹 🛼 🚏 🛣️ 🛤️ ⛽ 🛞 🚨 🚥 🚦 🛑 🚧 ⚓ 🛟 ⛵ 🚤 🛳️ ⛴️ 🛥️ 🚢 ✈️ 🛩️ 🛫 🛬 🪂 💺 🚁 🚟 🚠 🚡 🚀 🛸 🌍 🌎 🌏 🗺️ 🧭 🏔️ ⛰️ 🌋 🗻 🏕️ 🏖️ 🏜️ 🏝️ 🏞️ 🏟️ 🏛️ 🏗️ 🧱 🏘️ 🏚️ 🏠 🏡 🏢 🏣 🏤 🏥 🏦 🏨 🏩 🏪 🏫 🏬 🏭 🏯 🏰 💒 🗼 🗽 ⛪ 🕌 🛕 🕍 ⛩️' },
    { name: 'Nature', emojis: '🌱 🪴 🌲 🌳 🌴 🌵 🌾 🌿 ☘️ 🍀 🍁 🍂 🍃 🪹 🪺 🍄 🌷 🌸 💐 🌹 🥀 🌺 🌻 🌼 🌞 🌝 🌛 🌜 🌚 🌕 🌖 🌗 🌘 🌑 🌒 🌓 🌔 🌙 🌎 💫 ⭐ 🌟 ✨ ⚡ ☄️ 💥 🔥 🌪️ 🌈 ☀️ 🌤️ ⛅ 🌥️ ☁️ 🌦️ 🌧️ ⛈️ 🌩️ 🌨️ ❄️ ☃️ ⛄ 🌬️ 💨 💧 💦 ☔ ☂️ 🌊' },
    { name: 'Objects', emojis: '⌚ 📱 📲 💻 ⌨️ 🖥️ 🖨️ 🖱️ 🖲️ 💽 💾 💿 📀 📷 📸 📹 🎥 📽️ 🎞️ 📞 ☎️ 📟 📠 📺 📻 🎙️ 🎚️ 🎛️ 🧭 ⏱️ ⏲️ ⏰ 🕰️ ⌛ ⏳ 📡 🔋 🪫 🔌 💡 🔦 🕯️ 🪔 🧯 🛢️ 💸 💵 💴 💶 💷 💰 💳 🪙 💎 ⚖️ 🪜 🧰 🔧 🔨 ⚒️ 🛠️ ⛏️ 🪚 🔩 ⚙️ 🧱 ⛓️ 🧲 🔫 💣 🧨 🪓 🔪 🗡️ ⚔️ 🛡️ 🚬 ⚰️ 🪦 ⚱️ 🏺 🔮 📿 🧿 💈 ⚗️ 🔭 🔬 🕳️ 🩹 🩺 💊 💉 🧬 🦠 🧫 🧪 🌡️ 🧹 🪠 🧺 🧻 🚽 🚿 🛁 🧼 🪥 🪒 🧽 🪣 🧴 🛎️ 🔑 🗝️ 🚪 🪑 🛋️ 🛏️ 🛌 🧸 🪆 🖼️ 🛍️ 🎁 🎈 🎏 🎀 🪄 🪅 🪩 🎊 🎉 🎎 🏮' },
    { name: 'Symbols', emojis: '❤️ 🧡 💛 💚 💙 💜 🖤 🩶 🤍 🤎 💔 ❤️‍🔥 ❤️‍🩹 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉️ ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ 🉑 ☢️ ☣️ 📴 📳 🈶 🈚 🈸 🈺 🈷️ ✴️ 🆚 💮 🉐 ㊙️ ㊗️ 🈴 🈵 🈹 🈲 🅰️ 🅱️ 🆎 🆑 🅾️ 🆘 ❌ ⭕ 🚫 🚭 🚯 🚱 🚷 📵 🔞 ☢️ ☣️ ⬆️ ↗️ ➡️ ↘️ ⬇️ ↙️ ⬅️ ↖️ ↕️ ↔️ 🔃 🔄 🔙 🔚 🔛 🔜 🔝 ✔️ ☑️ ➕ ➖ ➗ ✖️ ♾️ 💲 💱 ™️ ©️ ®️ 〰️ ➰ ➿ 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ 🟤 🔺 🔻 🔸 🔹 🔶 🔷 🔳 🔲' }
];

const REACTION_VISITOR_KEY = 'kiryatEmpireReactionVisitorId';
const reactionCountsByNews = new Map();
let reactionChannel = null;

function getReactionVisitorId() {
    let visitorId = localStorage.getItem(REACTION_VISITOR_KEY);
    if (!visitorId) {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            visitorId = window.crypto.randomUUID();
        } else {
            visitorId = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, char => {
                const random = Math.random() * 16 | 0;
                return (char === 'x' ? random : (random & 0x3 | 0x8)).toString(16);
            });
        }
        localStorage.setItem(REACTION_VISITOR_KEY, visitorId);
    }
    return visitorId;
}

function getSavedNewsReaction(newsId) {
    try {
        const saved = JSON.parse(localStorage.getItem('kiryatEmpireNewsReactions') || '{}');
        return saved[String(newsId)] || null;
    } catch (_) { return null; }
}

function saveNewsReaction(newsId, emoji) {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('kiryatEmpireNewsReactions') || '{}'); } catch (_) {}
    if (emoji) saved[String(newsId)] = emoji;
    else delete saved[String(newsId)];
    localStorage.setItem('kiryatEmpireNewsReactions', JSON.stringify(saved));
}

const CUSTOM_NEWS_REACTIONS = {
    ':empire_flag:': { label: 'Kiryat Eliezer Empire', src: '/reaction-emojis/empire-flag.webp' },
    ':bronik_group:': { label: 'Bronik Group', src: '/reaction-emojis/bronik-group.webp' },
    ':wrap_station:': { label: 'Wrap Station / Horev 16', src: '/reaction-emojis/wrap-station.webp' }
};


// Render country flags as Twemoji images so they appear correctly on Windows,
// where flag glyphs are often shown as two-letter regional-indicator characters.
function getTwemojiAssetUrl(emoji) {
    const codepoints = Array.from(emoji)
        .map(char => char.codePointAt(0).toString(16))
        .filter(code => code !== 'fe0f')
        .join('-');
    return `https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/${codepoints}.png`;
}

function isFlagEmoji(value) {
    const points = Array.from(value).map(char => char.codePointAt(0));
    return (
        (points.length >= 2 && points[0] >= 0x1F1E6 && points[0] <= 0x1F1FF &&
            points[1] >= 0x1F1E6 && points[1] <= 0x1F1FF) ||
        points[0] === 0x1F3F4
    );
}

function loadTwemojiLibrary() {
    if (window.twemoji) return Promise.resolve();
    if (window.__kiryatTwemojiPromise) return window.__kiryatTwemojiPromise;

    window.__kiryatTwemojiPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-kiryat-twemoji]');
        if (existing) {
            existing.addEventListener('load', resolve, { once: true });
            existing.addEventListener('error', reject, { once: true });
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@twemoji/api@latest/dist/twemoji.min.js';
        script.dataset.kiryatTwemoji = 'true';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Could not load Twemoji flag images.'));
        document.head.appendChild(script);
    });
    return window.__kiryatTwemojiPromise;
}

function applyTwemojiToPicker(picker) {
    // Keep the picker's original emoji artwork. Only replace country-flag
    // glyphs with Twemoji images because Windows may render them as letters.
    // Explicitly remove the Palestine flag from the picker.
    const palestineFlag = '🇵🇸';
    const flagPattern = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;

    const renderFlags = () => {
        const root = picker.shadowRoot;
        if (!root) return;

        root.querySelectorAll('button').forEach(button => {
            const description = [
                button.getAttribute('aria-label') || '',
                button.getAttribute('title') || '',
                button.getAttribute('data-emoji-name') || '',
                button.textContent || ''
            ].join(' ').toLowerCase();

            if (description.includes('palestine') || description.includes(palestineFlag)) {
                button.remove();
                return;
            }

            const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
            const textNodes = [];
            while (walker.nextNode()) textNodes.push(walker.currentNode);

            textNodes.forEach(node => {
                const value = node.nodeValue || '';
                if (!flagPattern.test(value)) {
                    flagPattern.lastIndex = 0;
                    return;
                }
                flagPattern.lastIndex = 0;
                const fragment = document.createDocumentFragment();
                let lastIndex = 0;
                for (const match of value.matchAll(flagPattern)) {
                    const flag = match[0];
                    const index = match.index || 0;
                    fragment.appendChild(document.createTextNode(value.slice(lastIndex, index)));
                    if (flag === palestineFlag) {
                        // Do not offer the Palestine flag as a reaction.
                    } else {
                        const image = document.createElement('img');
                        image.className = 'emoji';
                        image.alt = flag;
                        image.draggable = false;
                        image.src = getTwemojiAssetUrl(flag);
                        image.style.width = '1.25em';
                        image.style.height = '1.25em';
                        image.style.objectFit = 'contain';
                        image.style.verticalAlign = '-0.2em';
                        fragment.appendChild(image);
                    }
                    lastIndex = index + flag.length;
                }
                fragment.appendChild(document.createTextNode(value.slice(lastIndex)));
                node.parentNode.replaceChild(fragment, node);
            });
        });
    };

    const attach = () => {
        if (!picker.shadowRoot) {
            requestAnimationFrame(attach);
            return;
        }
        renderFlags();
        const observer = new MutationObserver(renderFlags);
        observer.observe(picker.shadowRoot, { childList: true, subtree: true });
        picker.__kiryatTwemojiObserver = observer;
    };
    attach();
}

function createReactionVisual(value) {
    const custom = CUSTOM_NEWS_REACTIONS[value];
    if (custom) {
        const image = document.createElement('img');
        image.className = 'news-reaction-custom-image';
        image.src = custom.src;
        image.alt = custom.label;
        image.title = custom.label;
        return image;
    }

    if (isFlagEmoji(value)) {
        const image = document.createElement('img');
        image.className = 'news-reaction-flag-image';
        image.src = getTwemojiAssetUrl(value);
        image.alt = value;
        image.title = value;
        return image;
    }

    const span = document.createElement('span');
    span.className = 'news-reaction-emoji';
    span.textContent = value;
    return span;
}

function renderNewsReactions(card, newsId) {
    const container = card.querySelector('.news-reactions');
    if (!container) return;
    const counts = reactionCountsByNews.get(String(newsId)) || {};
    const selected = getSavedNewsReaction(newsId);
    container.replaceChildren();

    Object.entries(counts).forEach(([emoji, count]) => {
        if (!count && selected !== emoji) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'news-reaction' + (selected === emoji ? ' is-selected' : '');
        button.setAttribute('aria-label', `${emoji}: ${count}`);
        button.setAttribute('aria-pressed', selected === emoji ? 'true' : 'false');
        button.appendChild(createReactionVisual(emoji));
        const countElement = document.createElement('span');
        countElement.className = 'news-reaction-count';
        countElement.textContent = count;
        button.appendChild(countElement);
        button.addEventListener('click', () => changeNewsReaction(newsId, emoji, button));
        container.appendChild(button);
    });

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'news-reaction-add';
    addButton.textContent = '+';
    addButton.setAttribute('aria-label', 'Add reaction');
    addButton.title = 'Add reaction';
    addButton.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        openReactionPicker(container, newsId);
    });
    container.appendChild(addButton);
}

let emojiPickerLibraryPromise = null;

function loadEmojiPickerLibrary() {
    if (customElements.get('emoji-picker')) return Promise.resolve();

    if (!emojiPickerLibraryPromise) {
        emojiPickerLibraryPromise = new Promise((resolve, reject) => {
            const existing = document.querySelector('script[data-emoji-picker-library]');
            if (existing) {
                existing.addEventListener('load', () => customElements.whenDefined('emoji-picker').then(resolve), { once: true });
                existing.addEventListener('error', reject, { once: true });
                return;
            }

            const libraryScript = document.createElement('script');
            libraryScript.type = 'module';
            libraryScript.src = 'https://cdn.jsdelivr.net/npm/emoji-picker-element@1/index.js';
            libraryScript.dataset.emojiPickerLibrary = 'true';
            libraryScript.onload = () => customElements.whenDefined('emoji-picker').then(resolve);
            libraryScript.onerror = () => reject(new Error('Could not load the full emoji library.'));
            document.head.appendChild(libraryScript);
        });
    }

    return emojiPickerLibraryPromise;
}

function openReactionPicker(container, newsId) {
    const existing = document.querySelector('.news-emoji-picker');
    if (existing) {
        existing.remove();
        return;
    }

    const addButton = container.querySelector('.news-reaction-add');
    if (!addButton) return;

    const pickerPanel = document.createElement('div');
    pickerPanel.className = 'news-emoji-picker';
    pickerPanel.addEventListener('click', event => event.stopPropagation());

    const loading = document.createElement('div');
    loading.className = 'news-emoji-loading';
    loading.textContent = 'Loading all emojis…';
    pickerPanel.appendChild(loading);

    // Mount directly under <body> so news-card/news-list overflow cannot crop it.
    document.body.appendChild(pickerPanel);

    const buttonRect = addButton.getBoundingClientRect();
    const panelWidth = Math.min(360, window.innerWidth - 24);
    const panelHeight = Math.min(390, window.innerHeight - 24);
    const left = Math.max(12, Math.min(buttonRect.left, window.innerWidth - panelWidth - 12));
    const spaceAbove = buttonRect.top - 12;
    const top = spaceAbove >= Math.min(panelHeight, 300)
        ? Math.max(12, buttonRect.top - panelHeight - 8)
        : Math.max(12, Math.min(buttonRect.bottom + 8, window.innerHeight - panelHeight - 12));

    pickerPanel.style.position = 'fixed';
    pickerPanel.style.left = `${left}px`;
    pickerPanel.style.top = `${top}px`;
    pickerPanel.style.width = `${panelWidth}px`;
    pickerPanel.style.height = `${panelHeight}px`;
    pickerPanel.style.bottom = 'auto';
    pickerPanel.style.zIndex = '2147483000';

    const closePicker = event => {
        if (!pickerPanel.contains(event.target) && event.target !== addButton) {
            pickerPanel.remove();
            document.removeEventListener('pointerdown', closePicker, true);
            document.removeEventListener('keydown', onEscape, true);
        }
    };
    const onEscape = event => {
        if (event.key === 'Escape') {
            pickerPanel.remove();
            document.removeEventListener('pointerdown', closePicker, true);
            document.removeEventListener('keydown', onEscape, true);
        }
    };
    setTimeout(() => {
        document.addEventListener('pointerdown', closePicker, true);
        document.addEventListener('keydown', onEscape, true);
    }, 0);

    Promise.all([loadEmojiPickerLibrary(), loadTwemojiLibrary()]).then(() => {
        if (!pickerPanel.isConnected) return;

        pickerPanel.replaceChildren();

        const customRow = document.createElement('div');
        customRow.className = 'news-custom-emoji-row';
        const customHeading = document.createElement('div');
        customHeading.className = 'news-custom-emoji-heading';
        customHeading.textContent = 'Kiryat Eliezer Empire — Custom';
        customRow.appendChild(customHeading);

        Object.entries(CUSTOM_NEWS_REACTIONS).forEach(([token, item]) => {
            const customButton = document.createElement('button');
            customButton.type = 'button';
            customButton.className = 'news-custom-emoji-option';
            customButton.title = item.label;
            customButton.setAttribute('aria-label', item.label);
            const image = document.createElement('img');
            image.src = item.src;
            image.alt = item.label;
            customButton.appendChild(image);
            customButton.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                pickerPanel.remove();
                document.removeEventListener('pointerdown', closePicker, true);
                document.removeEventListener('keydown', onEscape, true);
                changeNewsReaction(newsId, token, addButton);
            });
            customRow.appendChild(customButton);
        });

        const picker = document.createElement('emoji-picker');
        picker.className = 'news-full-emoji-picker';
        picker.setAttribute('locale', 'en');
        picker.addEventListener('emoji-click', event => {
            // Do not rewrite/remove flag buttons inside the picker's shadow DOM:
            // doing so can interfere with its internal selection event handling.
            const emoji = event.detail && event.detail.unicode;
            if (!emoji) return;

            pickerPanel.remove();
            document.removeEventListener('pointerdown', closePicker, true);
            document.removeEventListener('keydown', onEscape, true);
            changeNewsReaction(newsId, emoji, addButton);
        });

        pickerPanel.appendChild(customRow);
        pickerPanel.appendChild(picker);
        applyTwemojiToPicker(picker);

    }).catch(error => {
        console.error('Could not load emoji picker:', error);
        loading.textContent = 'Could not load the emoji library. Check your internet connection and reload.';
    });
}
async function loadNewsReactions(newsIds) {
    const ids = [...new Set((newsIds || []).map(String))];
    if (!ids.length) return;

    const { data, error } = await db
        .from('news_reactions')
        .select('news_id, emoji')
        .in('news_id', ids);

    if (error) {
        console.error('Could not load news reactions:', error);
        return;
    }

    ids.forEach(id => reactionCountsByNews.set(id, {}));
    (data || []).forEach(row => {
        const key = String(row.news_id);
        const counts = reactionCountsByNews.get(key) || {};
        counts[row.emoji] = (counts[row.emoji] || 0) + 1;
        reactionCountsByNews.set(key, counts);
    });

    ids.forEach(id => {
        const card = newsList.querySelector(`.news-card[data-news-id="${CSS.escape(id)}"]`);
        if (card) renderNewsReactions(card, id);
    });
}

async function changeNewsReaction(newsId, emoji, button) {
    if (!button || button.dataset.busy === 'true') return;
    button.dataset.busy = 'true';
    button.disabled = true;

    const previous = getSavedNewsReaction(newsId);
    const next = previous === emoji ? null : emoji;

    try {
        const { error } = await db.rpc('set_news_reaction', {
            // PostgREST expects text here; news.id may be numeric in Supabase.
            p_news_id: String(newsId),
            p_visitor_id: getReactionVisitorId(),
            p_emoji: next
        });
        if (error) throw error;

        saveNewsReaction(newsId, next);
        await loadNewsReactions([newsId]);
    } catch (error) {
        console.error('Could not save news reaction:', error);
        button.title = `Could not save reaction: ${error.message || 'Unknown error'}`;
        alert(`Could not save reaction.\n${error.message || error.details || 'Check the browser console and Supabase SQL setup.'}`);
    } finally {
        button.disabled = false;
        delete button.dataset.busy;
    }
}

function subscribeToNewsReactions() {
    if (reactionChannel) return;

    reactionChannel = db
        .channel('public-news-reactions')
        .on('postgres_changes', {
            event: '*',
            schema: 'public',
            table: 'news_reactions'
        }, payload => {
            const newsId = payload.new?.news_id || payload.old?.news_id;
            if (newsId == null) return;
            loadNewsReactions([newsId]);
        })
        .subscribe();
}

// ========================================
// CREATE NEWS CARD
// ========================================

function createNewsCard(news) {

    const card = document.createElement('article');

    card.className = 'news-card';
    card.dataset.newsId = news.id;


    // DATE

    const date = document.createElement('div');

    date.className = 'news-date';
    date.textContent = formatNewsDate(news.created_at);


    // TITLE

    const title = document.createElement('h3');

    title.className = 'news-title';
    title.textContent = news.title || t('untitledNews');


    card.appendChild(date);
    card.appendChild(title);


    // IMAGE

    if (news.image_url) {

        const image = document.createElement('img');

        image.className = 'news-image';
        image.src = news.image_url;
        image.alt = news.title || t('newsImage');
        image.loading = 'lazy';

        image.addEventListener('click', function() {

            openImageViewer(
                news.image_url,
                news.title
            );
        });

        image.addEventListener('error', function() {
            image.remove();
        });

        card.appendChild(image);
    }


    // CONTENT

    const content = document.createElement('div');

    content.className = 'news-content';
    content.textContent = news.content || '';

    card.appendChild(content);

    // VIEW ON MAP
    const mapButton = document.createElement('button');
    mapButton.type = 'button';
    mapButton.className = 'news-view-on-map';
    mapButton.textContent = t('viewOnMap');
    mapButton.style.cssText = `
        display:inline-block;
        margin-top:12px;
        padding:8px 12px;
        background:#252d36;
        color:#e8edf2;
        border:1px solid #596675;
        border-radius:3px;
        font-size:10px;
        letter-spacing:.6px;
        cursor:pointer;
    `;
    mapButton.addEventListener('click', function() {
        showNewsOnMap(news.id);
    });
    card.appendChild(mapButton);

    // REACTIONS
    const reactions = document.createElement('div');
    reactions.className = 'news-reactions';
    reactions.setAttribute('aria-label', 'Reactions');
    card.appendChild(reactions);
    renderNewsReactions(card, news.id);

    return card;
}


// ========================================
// LOAD MORE BUTTON
// ========================================

function createLoadMoreButton() {

    const wrapper = document.createElement('div');

    wrapper.id = 'load-more-wrapper';
    wrapper.style.textAlign = 'center';
    wrapper.style.padding = '15px 5px';

    const button = document.createElement('button');

    button.id = 'load-more-news';
    button.type = 'button';
    button.textContent = t('loadMore');

    button.style.padding = '11px 22px';
    button.style.background = '#252d36';
    button.style.color = '#e8edf2';
    button.style.border = '1px solid #48525e';
    button.style.borderRadius = '3px';
    button.style.fontSize = '10px';
    button.style.letterSpacing = '1px';
    button.style.cursor = 'pointer';

    button.addEventListener(
        'click',
        loadMoreNews
    );

    wrapper.appendChild(button);

    return wrapper;
}


// ========================================
// LOAD NEWS FROM SUPABASE
// ========================================

async function loadMoreNews() {

    if (isLoadingNews || !hasMoreNews) {
        return;
    }

    isLoadingNews = true;

    const existingButton =
        document.getElementById('load-more-wrapper');

    const button = existingButton
        ? existingButton.querySelector('button')
        : null;

    if (button) {
        button.disabled = true;
        button.textContent = t('loading');
    }

    if (currentNewsOffset === 0) {
        showNewsStatus(t('loadingNews'));
    }

    try {

        const start = currentNewsOffset;
        const end = start + NEWS_PAGE_SIZE - 1;

        const { data, error } = await db
            .from('news')
            .select('id, title, content, image_url, created_at')
            .order('created_at', { ascending: false })
            .order('id', { ascending: false })
            .range(start, end);

        if (error) {
            throw error;
        }

        const newsItems = data || [];

        const oldStatus =
            newsList.querySelector('.news-status');

        if (oldStatus) {
            oldStatus.remove();
        }

        if (
            currentNewsOffset === 0 &&
            newsItems.length === 0
        ) {
            showNewsStatus(t('noNews'));
            hasMoreNews = false;
            return;
        }

        newsItems.forEach(news => {
            newsList.appendChild(createNewsCard(news));
        });

        loadNewsReactions(newsItems.map(news => news.id));

        currentNewsOffset += newsItems.length;

        hasMoreNews =
            newsItems.length === NEWS_PAGE_SIZE;

        const oldWrapper =
            document.getElementById('load-more-wrapper');

        if (oldWrapper) {
            oldWrapper.remove();
        }

        if (hasMoreNews) {
            newsList.appendChild(createLoadMoreButton());
        }

    } catch (error) {

        console.error(
            'Error loading news from Supabase:',
            error
        );

        if (currentNewsOffset === 0) {

            showNewsStatus(
                t('couldNotLoadNews') + error.message
            );

        } else {

            const oldWrapper =
                document.getElementById('load-more-wrapper');

            if (oldWrapper) {
                oldWrapper.remove();
            }

            const retryWrapper =
                createLoadMoreButton();

            const retryButton =
                retryWrapper.querySelector('button');

            retryButton.textContent = t('retry');

            newsList.appendChild(retryWrapper);
        }

    } finally {

        isLoadingNews = false;
    }
}


// ========================================
// REFRESH NEWEST NEWS
// ========================================

async function refreshNews() {

    if (
        newsRefreshInProgress ||
        isLoadingNews
    ) {
        return;
    }

    newsRefreshInProgress = true;

    try {

        const { data, error } = await db
            .from('news')
            .select('id, title, content, image_url, created_at')
            .order('created_at', { ascending: false })
            .order('id', { ascending: false })
            .limit(NEWS_PAGE_SIZE);

        if (error) throw error;

        const newestItems = data || [];

        if (currentNewsOffset === 0) {

            newsList.replaceChildren();

            if (newestItems.length === 0) {
                showNewsStatus(t('noNews'));
                hasMoreNews = false;
                return;
            }

            newestItems.forEach(news => {
                newsList.appendChild(createNewsCard(news));
            });

            loadNewsReactions(newestItems.map(news => news.id));

            currentNewsOffset = newestItems.length;

            hasMoreNews =
                newestItems.length === NEWS_PAGE_SIZE;

            if (hasMoreNews) {
                newsList.appendChild(createLoadMoreButton());
            }

            return;
        }

        const existingIds = new Set(
            Array.from(
                newsList.querySelectorAll('.news-card')
            ).map(card => card.dataset.newsId)
        );

        const newItems = newestItems.filter(
            news => !existingIds.has(String(news.id))
        );

        if (newItems.length > 0) {

            const firstCard =
                newsList.querySelector('.news-card');

            newItems.reverse().forEach(news => {

                const card = createNewsCard(news);

                if (firstCard) {
                    newsList.insertBefore(card, firstCard);
                } else {
                    newsList.prepend(card);
                }
            });

            loadNewsReactions(newItems.map(news => news.id));
            currentNewsOffset += newItems.length;
        }

    } catch (error) {

        console.error(
            'Could not refresh news:',
            error
        );

    } finally {

        newsRefreshInProgress = false;
    }
}


// ========================================
// UPDATE DYNAMIC TEXT AFTER LANGUAGE CHANGE
// ========================================

window.addEventListener(
    'kiryatEmpireSettingsChanged',
    function() {

        const button =
            document.getElementById('load-more-news');

        if (button) {

            if (button.disabled) {
                button.textContent = t('loading');
            } else {
                button.textContent = t('loadMore');
            }
        }

        const lightboxIsOpen =
            lightbox.classList.contains('active');

        lightbox.setAttribute(
            'aria-label',
            t('imageViewer')
        );

        closeButton.setAttribute(
            'aria-label',
            t('closeImageViewer')
        );

        lightboxHint.textContent = t('closeHint');

        if (lightboxIsOpen && !lightboxImage.alt) {
            lightboxImage.alt = t('newsImage');
        }
    }
);


// ========================================
// INITIAL NEWS LOAD
// ========================================

loadMoreNews();


// ========================================
// REALTIME NEWS UPDATES
// ========================================

db
    .channel('public-news-feed')
    .on(
        'postgres_changes',
        {
            event: '*',
            schema: 'public',
            table: 'news'
        },
        function() {
            refreshNews();
        }
    )
    .subscribe();


// Backup refresh every 60 seconds

setInterval(refreshNews, 60000);


/* Realtime reaction counts */
subscribeToNewsReactions();
