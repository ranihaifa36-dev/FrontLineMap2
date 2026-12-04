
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

// Minimum zoom prevents excessive zooming out.
const map = L.map('map', {
    minZoom: 3,
    maxZoom: 19,
    maxBounds: [
        [-85, -180],
        [85, 180]
    ],
    maxBoundsViscosity: 1.0
}).setView([33.8, 35.8], 8);


// noWrap prevents repeated copies of the world.
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    noWrap: true,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// ========================================
// FRONTLINE DATE ARCHIVE + INCIDENT SNAPSHOTS
// ========================================

const mapDateSelect = document.getElementById('map-date-select');
const mapDateLabel = document.getElementById('map-date-label');
const mapArchiveStatus = document.getElementById('map-archive-status');

let frontlineLayer = null;
let incidentSnapshotLayer = L.layerGroup().addTo(map);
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

function getIncidentType(type) {
    return INCIDENT_TYPES[type] || INCIDENT_TYPES.other;
}

function formatMapDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);
    if (Number.isNaN(date.getTime())) return dateString;

    return date.toLocaleDateString('en-US', {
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

    // Keep loading older pages until the matching news card is found.
    while (!card && hasMoreNews) {
        const previousOffset = currentNewsOffset;
        await loadMoreNews();

        card = newsList.querySelector(
            `.news-card[data-news-id="${CSS.escape(targetId)}"]`
        );

        // Avoid a loop if a page request is already in progress or fails.
        if (!card && currentNewsOffset === previousOffset) break;
    }

    if (!card) {
        showMapArchiveStatus('The related news is not available in the loaded feed.');
        return;
    }

    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

    // Highlight every marker belonging to this news item.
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
        map.setView(markers[0].marker.getLatLng(), Math.max(map.getZoom(), 11));
    } else {
        map.fitBounds(bounds, { padding: [55, 55], maxZoom: 12 });
    }

    scrollToNewsItem(key);
}

function renderIncidentSnapshots(records) {
    incidentSnapshotLayer.clearLayers();
    incidentMarkersByNewsId.clear();

    (records || []).forEach(record => {
        const marker = L.marker(
            [Number(record.latitude), Number(record.longitude)],
            { icon: makePublicIncidentIcon(record.incident_type) }
        );

        marker.on('click', () => {
            selectIncidentNewsGroup(record.news_id);
        });

        marker.addTo(incidentSnapshotLayer);

        const key = String(record.news_id);
        if (!incidentMarkersByNewsId.has(key)) {
            incidentMarkersByNewsId.set(key, []);
        }
        incidentMarkersByNewsId.get(key).push({ marker, record });
    });

    // Reapply the selected outline when the marker layer is redrawn.
    if (selectedIncidentNewsId) {
        const selected = incidentMarkersByNewsId.get(selectedIncidentNewsId) || [];
        selected.forEach(item => {
            const shell = item.marker.getElement()?.querySelector('.incident-marker-shell');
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
    showMapArchiveStatus('Loading map and incident markers...');

    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();

    try {
        const mapVersion = (selected.frontline_map_id
            ? frontlineMapsById.get(selected.frontline_map_id)
            : null) || frontlineMapsByDate.get(selected.archive_date) || null;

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
                throw new Error(
                    'The archived frontline file is not a valid GeoJSON FeatureCollection.'
                );
            }

            if (requestToken !== archiveLoadToken) return;
            renderFrontline(geojson);
        } else {
            if (frontlineLayer) {
                map.removeLayer(frontlineLayer);
                frontlineLayer = null;
            }
        }

        // Restore the exact same map position and zoom after changing the frontline.
        map.setView(currentCenter, currentZoom, { animate: false });

        const { data: snapshots, error: snapshotError } = await db
            .from('incident_snapshots')
            .select('id, news_id, snapshot_date, incident_type, latitude, longitude, news_title, news_content, news_image_url')
            .eq('snapshot_date', selected.archive_date)
            .order('news_title', { ascending: true });

        if (snapshotError) throw snapshotError;
        if (requestToken !== archiveLoadToken) return;

        renderIncidentSnapshots(snapshots || []);

        mapDateLabel.textContent = formatMapDate(selected.archive_date);

        const markerCount = (snapshots || []).length;
        const mapStatus = mapVersion
            ? 'frontline map loaded'
            : 'no frontline map linked to this day';

        showMapArchiveStatus(
            `Showing ${formatMapDate(selected.archive_date)} · ${mapStatus} · ${markerCount} incident marker(s)`
        );

    } catch (error) {
        if (requestToken !== archiveLoadToken) return;

        console.error('Could not load archived map day:', error);
        showMapArchiveStatus(
            'Could not load this archive day: ' + error.message
        );
    } finally {
        if (requestToken === archiveLoadToken) {
            mapDateSelect.disabled = savedArchiveDays.length === 0;
        }
    }
}

async function loadFrontlineArchive() {
    try {
        // Load the full day timeline and every uploaded GeoJSON version.
        // Older uploads may not have a matching archive_days row.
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
            // Results are newest-first; retain the newest upload for a date.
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

        // Add uploaded map dates even if no archive_days row exists for them.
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
            .sort((a, b) => b.archive_date.localeCompare(a.archive_date));

        mapDateSelect.replaceChildren();

        if (savedArchiveDays.length === 0) {
            mapDateLabel.textContent = 'No archive days yet';
            showMapArchiveStatus('The archive is waiting for its first day.');
            mapDateSelect.disabled = true;

            const option = document.createElement('option');
            option.textContent = 'No saved dates';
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

        // The newest available date is first because the list is descending.
        mapDateSelect.value = savedArchiveDays[0].archive_date;
        mapDateSelect.disabled = false;

        await showSelectedArchiveDay();

    } catch (error) {
        console.error('Error loading frontline archive:', error);
        mapDateLabel.textContent = 'Map archive unavailable';
        showMapArchiveStatus(
            'Could not load archive dates: ' + error.message
        );
        mapDateSelect.disabled = true;
    }
}

mapDateSelect.addEventListener('change', showSelectedArchiveDay);

loadFrontlineArchive();


// ========================================
// IMAGE LIGHTBOX
// ========================================

const lightbox = document.createElement('div');

lightbox.id = 'image-lightbox';
lightbox.setAttribute('role', 'dialog');
lightbox.setAttribute('aria-modal', 'true');
lightbox.setAttribute('aria-label', 'Image viewer');

const lightboxImage = document.createElement('img');

lightboxImage.id = 'lightbox-image';
lightboxImage.alt = '';

const closeButton = document.createElement('button');

closeButton.id = 'lightbox-close';
closeButton.type = 'button';
closeButton.textContent = '×';
closeButton.setAttribute('aria-label', 'Close image viewer');

const lightboxHint = document.createElement('div');

lightboxHint.id = 'lightbox-hint';
lightboxHint.textContent =
    'Press ESC or click outside the image to close';

lightbox.appendChild(lightboxImage);
lightbox.appendChild(closeButton);
lightbox.appendChild(lightboxHint);

document.body.appendChild(lightbox);


function openImageViewer(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt || 'News image';

    lightbox.classList.add('active');

    document.body.style.overflow = 'hidden';

    closeButton.focus();
}

function closeImageViewer() {
    lightbox.classList.remove('active');

    lightboxImage.removeAttribute('src');

    document.body.style.overflow = '';
}

closeButton.addEventListener('click', closeImageViewer);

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

    return date.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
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
    title.textContent = news.title || 'Untitled news';


    card.appendChild(date);
    card.appendChild(title);


    // IMAGE

    if (news.image_url) {
        const image = document.createElement('img');

        image.className = 'news-image';
        image.src = news.image_url;
        image.alt = news.title || 'News image';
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
    button.textContent = 'LOAD MORE';

    button.style.padding = '11px 22px';
    button.style.background = '#252d36';
    button.style.color = '#e8edf2';
    button.style.border = '1px solid #48525e';
    button.style.borderRadius = '3px';
    button.style.fontSize = '10px';
    button.style.letterSpacing = '1px';
    button.style.cursor = 'pointer';

    button.addEventListener('click', loadMoreNews);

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
        button.textContent = 'LOADING...';
    }

    if (currentNewsOffset === 0) {
        showNewsStatus('Loading news...');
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

        if (currentNewsOffset === 0 && newsItems.length === 0) {
            showNewsStatus('No news published yet.');
            hasMoreNews = false;
            return;
        }

        newsItems.forEach(news => {
            newsList.appendChild(createNewsCard(news));
        });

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
                'Could not load news: ' + error.message
            );
        } else {
            const oldWrapper =
                document.getElementById('load-more-wrapper');

            if (oldWrapper) {
                oldWrapper.remove();
            }

            const retryWrapper = createLoadMoreButton();

            const retryButton =
                retryWrapper.querySelector('button');

            retryButton.textContent = 'RETRY LOADING';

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
    if (newsRefreshInProgress || isLoadingNews) {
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
                showNewsStatus('No news published yet.');
                hasMoreNews = false;
                return;
            }

            newestItems.forEach(news => {
                newsList.appendChild(createNewsCard(news));
            });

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

            currentNewsOffset += newItems.length;
        }

    } catch (error) {
        console.error('Could not refresh news:', error);

    } finally {
        newsRefreshInProgress = false;
    }
}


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
