(() => {
    'use strict';

    const SUPABASE_URL = 'https://qeiospslkykwdrbgflzb.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_HuG7VQQDL5hbhM3zwvOJIA_w0sE5H1V';

    const translations = {
        en: {
            back: 'BACK TO MAP', title: 'VIDEOS', subtitle: 'VIDEO REPORTS AND BROADCASTS',
            disclaimer: 'All content on this website is fictional and created for entertainment purposes only.',
            latest: 'LATEST VIDEOS', latestSubtitle: 'WATCH THE LATEST VIDEO REPORTS',
            loading: 'Loading videos...', empty: 'No videos have been published yet.',
            error: 'Could not load videos. Please refresh the page.'
        },
        ru: {
            back: 'НАЗАД К КАРТЕ', title: 'ВИДЕО', subtitle: 'ВИДЕОРЕПОРТАЖИ И ТРАНСЛЯЦИИ',
            disclaimer: 'Весь контент на этом сайте является вымышленным и создан исключительно в развлекательных целях.',
            latest: 'ПОСЛЕДНИЕ ВИДЕО', latestSubtitle: 'СМОТРИТЕ ПОСЛЕДНИЕ ВИДЕОРЕПОРТАЖИ',
            loading: 'Загрузка видео...', empty: 'Пока не опубликовано ни одного видео.',
            error: 'Не удалось загрузить видео. Обновите страницу.'
        },
        he: {
            back: 'חזרה למפה', title: 'סרטונים', subtitle: 'דיווחי וידאו ושידורים',
            disclaimer: 'כל התוכן באתר זה בדיוני ונוצר למטרות בידור בלבד.',
            latest: 'הסרטונים האחרונים', latestSubtitle: 'צפו בדיווחי הווידאו האחרונים',
            loading: 'הסרטונים נטענים...', empty: 'עדיין לא פורסמו סרטונים.',
            error: 'לא ניתן לטעון את הסרטונים. נא לרענן את הדף.'
        }
    };

    function getLanguage() {
        try {
            const settings = JSON.parse(localStorage.getItem('kiryatEmpireSettings') || '{}');
            const language = String(settings.language || 'en').toLowerCase();
            return translations[language] ? language : 'en';
        } catch (_) {
            return 'en';
        }
    }

    const language = getLanguage();
    const t = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
    document.getElementById('back-link').textContent = t.back;
    document.getElementById('page-title').textContent = t.title;
    document.getElementById('page-subtitle').textContent = t.subtitle;
    document.getElementById('page-disclaimer').textContent = t.disclaimer;
    document.getElementById('section-title').textContent = t.latest;
    document.getElementById('section-subtitle').textContent = t.latestSubtitle;

    const status = document.getElementById('videos-status');
    const list = document.getElementById('videos-list');
    status.textContent = t.loading;

    function getYouTubeVideoId(value) {
        try {
            const url = new URL(value);
            const host = url.hostname.toLowerCase().replace(/^www\./, '');
            let id = '';

            if (host === 'youtu.be') {
                id = url.pathname.split('/').filter(Boolean)[0] || '';
            } else if (['youtube.com', 'm.youtube.com', 'music.youtube.com'].includes(host)) {
                if (url.pathname === '/watch') id = url.searchParams.get('v') || '';
                else {
                    const parts = url.pathname.split('/').filter(Boolean);
                    if (['embed', 'shorts', 'live'].includes(parts[0])) id = parts[1] || '';
                }
            }

            return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
        } catch (_) {
            return null;
        }
    }

    function createVideoCard(video) {
        const card = document.createElement('article');
        card.className = 'video-card';

        const title = document.createElement('h3');
        title.textContent = video.title || '';
        card.appendChild(title);

        if (video.description) {
            const description = document.createElement('p');
            description.className = 'video-description';
            description.textContent = video.description;
            card.appendChild(description);
        }

        const videoId = getYouTubeVideoId(video.youtube_url || '');
        if (videoId) {
            const frame = document.createElement('div');
            frame.className = 'video-frame';

            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
            iframe.title = video.title || 'YouTube video';
            iframe.loading = 'lazy';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.allowFullscreen = true;

            frame.appendChild(iframe);
            card.appendChild(frame);
        }

        return card;
    }

    async function loadVideos() {
        try {
            if (!window.supabase || typeof window.supabase.createClient !== 'function') {
                throw new Error('Supabase library did not load');
            }

            const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
            const { data, error } = await client
                .from('videos')
                .select('id,title,description,youtube_url,created_at')
                .order('created_at', { ascending: false });

            if (error) throw error;

            list.replaceChildren();
            if (!data || data.length === 0) {
                status.textContent = t.empty;
                return;
            }

            const fragment = document.createDocumentFragment();
            data.forEach(video => fragment.appendChild(createVideoCard(video)));
            list.appendChild(fragment);
            status.hidden = true;
        } catch (error) {
            console.error('Videos loading error:', error);
            status.textContent = t.error;
        }
    }

    loadVideos();
})();
