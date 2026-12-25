import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  Info,
  Plus,
  Check,
  Search,
  Download,
  X,
  Volume2,
  VolumeX,
  Settings,
  ThumbsUp,
  ChevronRight,
  ChevronLeft,
  Pause,
  Maximize,
  Minimize,
  Subtitles,
  Trash2,
  Film,
  Tv,
  Bookmark,
  Menu,
  Sparkles,
  Globe,
  BookOpen,
  Layers,
  Smartphone,
  Monitor,
} from 'lucide-react';

// Royalty-free sample video streams (HTML5 MP4)
const SAMPLE_VIDEOS = {
  sintel: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  bigBuck: 'https://media.w3.org/2010/05/bunny/movie.mp4',
  elephants: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  tears: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  forBigger: 'https://media.w3.org/2010/05/bunny/trailer.mp4',
  subaru: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
};

const INITIAL_LIBRARY = [
  {
    id: 'tears-of-steel',
    title: 'Tears of Steel',
    type: 'movie',
    featured: true,
    year: 2025,
    maturity: '16+',
    duration: '1h 52m',
    match: 98,
    top10Rank: 1,
    genres: ['Sci-Fi', 'Action', 'Cyberpunk'],
    synopsis:
      'In a dystopian Amsterdam, a group of warriors and scientists gather at the Oude Kerk to stage a crucial event from the past in a desperate attempt to rescue the world from destructive robots.',
    backdrop:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.tears,
    cast: ['Derek de Lint', 'Sergio Hasselbaink', 'Rogier Schippers'],
  },
  {
    id: 'sintel-chronicles',
    title: 'Sintel',
    type: 'movie',
    year: 2024,
    maturity: '13+',
    duration: '1h 38m',
    match: 95,
    top10Rank: 2,
    genres: ['Fantasy', 'Adventure', 'Drama'],
    synopsis:
      'A lonely young woman travels across harsh lands and snow-capped peaks in search of her lost baby dragon, uncovering a heartbreaking truth along the way.',
    backdrop:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.sintel,
    cast: ['Halina Reijn', 'Thom Hoffman'],
  },
  {
    id: 'neon-horizon',
    title: 'Neon Horizon',
    type: 'series',
    year: 2026,
    maturity: '18+',
    duration: '2 Seasons',
    match: 97,
    top10Rank: 3,
    genres: ['Thriller', 'Sci-Fi', 'Noir'],
    synopsis:
      'When an encrypted signal breaches the orbital ring, a rogue analyst and an underground courier race through megacity spires to stop an imminent blackout.',
    backdrop:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.elephants,
    cast: ['Elena Vance', 'Marcus Chen', 'Kira Sato'],
    episodes: [
      { id: 'nh-1', title: 'S1:E1 — Ghost Signal', duration: '46m', videoUrl: SAMPLE_VIDEOS.elephants },
      { id: 'nh-2', title: 'S1:E2 — Glass Spire', duration: '49m', videoUrl: SAMPLE_VIDEOS.tears },
      { id: 'nh-3', title: 'S1:E3 — Zero Hour', duration: '52m', videoUrl: SAMPLE_VIDEOS.forBigger },
    ],
  },
  {
    id: 'elephants-dream',
    title: 'Elephants Dream',
    type: 'movie',
    year: 2023,
    maturity: '13+',
    duration: '1h 24m',
    match: 91,
    top10Rank: 4,
    genres: ['Surreal', 'Sci-Fi', 'Mystery'],
    synopsis:
      'Two travelers explore the vast, shifting corridors of an enigmatic mechanical world where perception and reality collide.',
    backdrop:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.elephants,
    cast: ['Tygo Gernandt', 'Cas Jansen'],
  },
  {
    id: 'big-buck-bunny',
    title: 'Big Buck Bunny',
    type: 'movie',
    year: 2022,
    maturity: '7+',
    duration: '1h 12m',
    match: 89,
    top10Rank: 5,
    genres: ['Comedy', 'Family', 'Animation'],
    synopsis:
      'A gentle giant rabbit sets out to defend the peaceful forest floor after a trio of mischievous rodents push his patience too far.',
    backdrop:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.bigBuck,
    cast: ['Animated Ensemble'],
  },
  {
    id: 'solaris-drift',
    title: 'Solaris Drift',
    type: 'series',
    year: 2025,
    maturity: '16+',
    duration: '1 Season',
    match: 94,
    top10Rank: 6,
    genres: ['Space', 'Drama', 'Mystery'],
    synopsis:
      'A deep-space salvage crew discovers a derelict vessel orbiting a dying star—and its logs are stamped ten years in the future.',
    backdrop:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.forBigger,
    cast: ['Aria Patel', 'Jonas Lind'],
    episodes: [
      { id: 'sd-1', title: 'S1:E1 — Drift Vector', duration: '44m', videoUrl: SAMPLE_VIDEOS.forBigger },
      { id: 'sd-2', title: 'S1:E2 — Echoes', duration: '48m', videoUrl: SAMPLE_VIDEOS.subaru },
    ],
  },
  {
    id: 'midnight-summit',
    title: 'Midnight Summit',
    type: 'movie',
    year: 2024,
    maturity: '13+',
    duration: '1h 46m',
    match: 92,
    genres: ['Adventure', 'Documentary'],
    synopsis:
      'High above the clouds, three alpine climbers attempt a winter traverse across uncharted glacial ridges.',
    backdrop:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.subaru,
    cast: ['Lukas Berg', 'Nina K.'],
  },
  {
    id: 'cyber-blade-zero',
    title: 'Cyber Blade Zero',
    type: 'anime',
    year: 2026,
    maturity: '16+',
    duration: '12 Episodes',
    match: 99,
    top10Rank: 7,
    genres: ['Anime', 'Action', 'Mecha'],
    synopsis:
      'In Neo-Tokyo 2099, a rogue pilot bonds with a sentient blade-mech to dismantle the orbital syndicate controlling humanity.',
    backdrop:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.tears,
    cast: ['Ren Takahashi', 'Aoi Mori'],
    episodes: [
      { id: 'cb-1', title: 'Ep 1 — Awakening', duration: '24m', videoUrl: SAMPLE_VIDEOS.tears },
      { id: 'cb-2', title: 'Ep 2 — Iron Rain', duration: '24m', videoUrl: SAMPLE_VIDEOS.elephants },
      { id: 'cb-3', title: 'Ep 3 — Zero Protocol', duration: '24m', videoUrl: SAMPLE_VIDEOS.forBigger },
    ],
  },
  {
    id: 'crimson-horizon-manga',
    title: 'Crimson Horizon',
    type: 'manga',
    year: 2025,
    maturity: '13+',
    duration: '48 Chapters',
    match: 96,
    genres: ['Manga', 'Fantasy', 'Shonen'],
    synopsis:
      'A young cartographer discovers a forbidden atlas that reshapes the real world every time a page is inked.',
    backdrop:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.sintel,
    cast: ['K. Sato (Author)'],
    episodes: [
      { id: 'ch-1', title: 'Ch. 1 — The Blank Map', duration: '32 pages', videoUrl: SAMPLE_VIDEOS.sintel },
      { id: 'ch-2', title: 'Ch. 2 — Ink of Storms', duration: '28 pages', videoUrl: SAMPLE_VIDEOS.subaru },
    ],
  },
  {
    id: 'echoes-of-aether',
    title: 'Echoes of Aether',
    type: 'novel',
    year: 2026,
    maturity: '13+',
    duration: '6 Volumes',
    match: 93,
    genres: ['Light Novel', 'Sci-Fi', 'Mystery'],
    synopsis:
      'Across a drifting archipelago above the clouds, an archivist decodes memory crystals left behind by a vanished civilization.',
    backdrop:
      'https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&w=1600&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&w=780&q=80',
    videoUrl: SAMPLE_VIDEOS.forBigger,
    cast: ['H. Tanaka (Author)'],
    episodes: [
      { id: 'ea-1', title: 'Vol 1: Ch. 1 — Skyfall Archive', duration: '18 min read', videoUrl: SAMPLE_VIDEOS.forBigger },
      { id: 'ea-2', title: 'Vol 1: Ch. 2 — Crystal Voices', duration: '22 min read', videoUrl: SAMPLE_VIDEOS.elephants },
    ],
  },
];

// Safe localStorage helpers
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  // Core library & user data
  const [library, setLibrary] = useState(() => loadStorage('cinebox_library', INITIAL_LIBRARY));
  const [myList, setMyList] = useState(() => loadStorage('cinebox_mylist', ['tears-of-steel', 'neon-horizon']));
  const [likedIds, setLikedIds] = useState(() => loadStorage('cinebox_likes', []));
  const [continueWatching, setContinueWatching] = useState(() => loadStorage('cinebox_continue', {}));
  const [downloads, setDownloads] = useState(() => loadStorage('cinebox_downloads', []));

  // Navigation & UI state
  const [activeNav, setActiveNav] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [billboardMuted, setBillboardMuted] = useState(true);
  const [toast, setToast] = useState(null);

  // Live Online Catalog (TMDB) state
  const [tmdbApiKey, setTmdbApiKey] = useState(() =>
    loadStorage('cinebox_tmdb_key', '433540e93be93355d726d1b1baa4c1ed')
  );
  const [tmdbSettingsOpen, setTmdbSettingsOpen] = useState(false);
  const [tmdbKeyInput, setTmdbKeyInput] = useState('');
  const [onlineItems, setOnlineItems] = useState([]);
  const [isFetchingOnline, setIsFetchingOnline] = useState(false);
  const [jikanItems, setJikanItems] = useState([]);
  const [isFetchingJikan, setIsFetchingJikan] = useState(false);

  // Modals & Drawers
  const [infoModal, setInfoModal] = useState(null);
  const [addMediaOpen, setAddMediaOpen] = useState(false);
  const [downloadsOpen, setDownloadsOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [apkGuideOpen, setApkGuideOpen] = useState(false);
  const [pcGuideOpen, setPcGuideOpen] = useState(false);
  const [sources, setSources] = useState(() =>
    loadStorage('cinebox_sources', [
      { id: 'src-tmdb', name: 'TMDB Live Catalog', type: 'API', enabled: true },
      { id: 'src-local', name: 'Local MP4 / Archive Vault', type: 'Local', enabled: true },
    ])
  );
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceType, setNewSourceType] = useState('Archive (.rar/.cbz)');
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('movie');
  const [newYear, setNewYear] = useState(2026);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newGenres, setNewGenres] = useState('');
  const [newSynopsis, setNewSynopsis] = useState('');
  const [watchedEpisodes, setWatchedEpisodes] = useState(() => loadStorage('cinebox_watched_eps', []));
  const [playerItem, setPlayerItem] = useState(null);
  const [playerEpisode, setPlayerEpisode] = useState(null);
  const [playerTrailerKey, setPlayerTrailerKey] = useState(null);
  const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);
  const [activeServer, setActiveServer] = useState('trailer');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [subtitlesOn, setSubtitlesOn] = useState(false);
  const [playerSettingsOpen, setPlayerSettingsOpen] = useState(false);
  const [playerControlsVisible, setPlayerControlsVisible] = useState(true);
  const [playerError, setPlayerError] = useState(false);
  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Helper to resolve the active stream URL for custom/built-in servers
  const activeServerUrl = useMemo(() => {
    if (!playerItem) return null;
    if (activeServer === 'trailer') {
      return playerTrailerKey
        ? `https://www.youtube.com/embed/${playerTrailerKey}?autoplay=1&rel=0&playsinline=1`
        : null;
    }
    if (activeServer === 'direct') {
      return (playerEpisode && playerEpisode.videoUrl) || playerItem.videoUrl;
    }
    const customSrc = sources.find((s) => s.id === activeServer && s.enabled && s.urlTemplate);
    if (customSrc) {
      const rawId = playerItem.id.replace(/^(tmdb-|jikan-anime-|jikan-manga-)/, '');
      const mediaType = playerItem.type === 'series' ? 'tv' : 'movie';
      return customSrc.urlTemplate
        .replace('{id}', encodeURIComponent(rawId))
        .replace('{type}', mediaType);
    }
    return null;
  }, [activeServer, playerItem, playerEpisode, playerTrailerKey, sources]);

  const openPlayer = async (item, episode = null) => {
    setInfoModal(null);
    setPlayerItem(item);
    setPlayerEpisode(episode || (item.episodes && item.episodes[0]) || null);
    setPlayerTrailerKey(null);
    setActiveServer(item.id && (item.id.startsWith('tmdb-') || item.id.startsWith('jikan-')) ? 'trailer' : 'direct');
    setIsPlaying(true);
    setPlayerError(false);
    setPlayerControlsVisible(true);
    setPlaybackRate(1);
    setPlayerSettingsOpen(false);

    // Fetch real official trailer from TMDB API
    if (item.id && item.id.startsWith('tmdb-') && tmdbApiKey.trim()) {
      const tmdbId = item.id.replace('tmdb-', '');
      const mediaType = item.type === 'series' ? 'tv' : 'movie';
      setIsLoadingTrailer(true);
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${tmdbId}/videos?api_key=${encodeURIComponent(tmdbApiKey.trim())}`
        );
        if (res.ok) {
          const data = await res.json();
          const trailer =
            (data.results || []).find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
            (data.results || []).find((v) => v.site === 'YouTube');
          if (trailer?.key) {
            setPlayerTrailerKey(trailer.key);
          }
        }
      } catch {
        // Fallback to direct videoUrl
      } finally {
        setIsLoadingTrailer(false);
      }
      return;
    }

    // Fetch real official trailer from Jikan (MyAnimeList) API
    if (item.id && item.id.startsWith('jikan-anime-')) {
      const malId = item.id.replace('jikan-anime-', '');
      setIsLoadingTrailer(true);
      try {
        const res = await fetch(`https://api.jikan.moe/v4/anime/${malId}`);
        if (res.ok) {
          const data = await res.json();
          const ytId = data?.data?.trailer?.youtube_id;
          if (ytId) {
            setPlayerTrailerKey(ytId);
          }
        }
      } catch {
        // Fallback to direct videoUrl
      } finally {
        setIsLoadingTrailer(false);
      }
    }
  };

  const closePlayer = () => {
    if (playerItem && duration > 0 && currentTime > 2) {
      const pct = Math.min(98, Math.round((currentTime / duration) * 100));
      setContinueWatching((prev) => ({ ...prev, [playerItem.id]: pct }));
    }
    setPlayerItem(null);
    setPlayerEpisode(null);
    setPlayerTrailerKey(null);
    setIsLoadingTrailer(false);
  };

  // Scroll listener for navbar transition
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle Android hardware/gesture back button via browser history
  const hasOverlayOpen = Boolean(
    playerItem ||
      infoModal ||
      addMediaOpen ||
      downloadsOpen ||
      sourcesOpen ||
      tmdbSettingsOpen ||
      apkGuideOpen ||
      pcGuideOpen ||
      mobileMenuOpen
  );

  useEffect(() => {
    if (hasOverlayOpen) {
      window.history.pushState({ cineboxOverlay: true }, '');
    }
  }, [hasOverlayOpen]);

  useEffect(() => {
    const onPopState = () => {
      if (playerItem) {
        closePlayer();
      } else if (infoModal) {
        setInfoModal(null);
      } else if (addMediaOpen) {
        setAddMediaOpen(false);
      } else if (downloadsOpen) {
        setDownloadsOpen(false);
      } else if (sourcesOpen) {
        setSourcesOpen(false);
      } else if (tmdbSettingsOpen) {
        setTmdbSettingsOpen(false);
      } else if (apkGuideOpen) {
        setApkGuideOpen(false);
      } else if (pcGuideOpen) {
        setPcGuideOpen(false);
      } else if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [
    playerItem,
    infoModal,
    addMediaOpen,
    downloadsOpen,
    sourcesOpen,
    tmdbSettingsOpen,
    apkGuideOpen,
    pcGuideOpen,
    mobileMenuOpen,
  ]);

  // Auto-rotate to landscape when video player opens, unlock when closed
  useEffect(() => {
    if (playerItem) {
      try {
        playerContainerRef.current?.requestFullscreen?.().catch(() => {});
        screen.orientation?.lock?.('landscape').catch(() => {});
      } catch {
        // Ignore on unsupported devices
      }
    } else {
      try {
        screen.orientation?.unlock?.();
      } catch {
        // Ignore on unsupported devices
      }
    }
  }, [playerItem]);

  // Persist to localStorage
  useEffect(() => saveStorage('cinebox_library', library), [library]);
  useEffect(() => saveStorage('cinebox_mylist', myList), [myList]);
  useEffect(() => saveStorage('cinebox_likes', likedIds), [likedIds]);
  useEffect(() => saveStorage('cinebox_continue', continueWatching), [continueWatching]);
  useEffect(() => saveStorage('cinebox_downloads', downloads), [downloads]);
  useEffect(() => saveStorage('cinebox_tmdb_key', tmdbApiKey), [tmdbApiKey]);
  useEffect(() => saveStorage('cinebox_sources', sources), [sources]);
  useEffect(() => saveStorage('cinebox_watched_eps', watchedEpisodes), [watchedEpisodes]);
  useEffect(() => {
    if (!tmdbApiKey.trim()) {
      setOnlineItems([]);
      return;
    }
    let cancelled = false;
    const fetchOnline = async () => {
      setIsFetchingOnline(true);
      try {
        const endpoint = searchQuery.trim()
          ? `https://api.themoviedb.org/3/search/multi?api_key=${encodeURIComponent(tmdbApiKey.trim())}&query=${encodeURIComponent(searchQuery.trim())}`
          : `https://api.themoviedb.org/3/trending/all/week?api_key=${encodeURIComponent(tmdbApiKey.trim())}`;
        const res = await fetch(endpoint);
        if (!res.ok) throw new Error('Invalid TMDB API key or network error');
        const data = await res.json();
        const mapped = (data.results || [])
          .filter((r) => r.media_type === 'movie' || r.media_type === 'tv' || !r.media_type)
          .filter((r) => r.backdrop_path || r.poster_path)
          .slice(0, 20)
          .map((r, idx) => {
            const samplePool = Object.values(SAMPLE_VIDEOS);
            return {
              id: `tmdb-${r.id}`,
              title: r.title || r.name || 'Untitled',
              type: r.media_type === 'tv' ? 'series' : 'movie',
              year: Number((r.release_date || r.first_air_date || '2026').slice(0, 4)) || 2026,
              maturity: r.adult ? '18+' : '13+',
              duration: r.media_type === 'tv' ? 'Series' : 'Feature',
              match: Math.min(99, Math.max(70, Math.round((r.vote_average || 7.5) * 10))),
              genres: ['Online', r.media_type === 'tv' ? 'TV Show' : 'Movie'],
              synopsis: r.overview || 'Fetched live from the online TMDB catalog.',
              backdrop: r.backdrop_path
                ? `https://image.tmdb.org/t/p/w1280${r.backdrop_path}`
                : `https://image.tmdb.org/t/p/w780${r.poster_path}`,
              thumbnail: r.backdrop_path
                ? `https://image.tmdb.org/t/p/w780${r.backdrop_path}`
                : `https://image.tmdb.org/t/p/w500${r.poster_path}`,
              videoUrl: samplePool[idx % samplePool.length],
              top10Rank: idx < 10 ? idx + 1 : undefined,
              cast: ['TMDB Live Catalog'],
            };
          });
        if (!cancelled) setOnlineItems(mapped);
      } catch {
        if (!cancelled) showToast('Could not load online catalog. Check your TMDB key.');
      } finally {
        if (!cancelled) setIsFetchingOnline(false);
      }
    };
    const timer = setTimeout(fetchOnline, searchQuery.trim() ? 350 : 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [tmdbApiKey, searchQuery]);

  // Free, No-API-Key Live Anime & Manga Catalog (Jikan / MyAnimeList)
  useEffect(() => {
    let cancelled = false;
    const fetchJikan = async () => {
      setIsFetchingJikan(true);
      try {
        const samplePool = Object.values(SAMPLE_VIDEOS);
        const animeUrl = searchQuery.trim()
          ? `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(searchQuery.trim())}&limit=8`
          : `https://api.jikan.moe/v4/top/anime?limit=10`;
        const mangaUrl = searchQuery.trim()
          ? `https://api.jikan.moe/v4/manga?q=${encodeURIComponent(searchQuery.trim())}&limit=6`
          : `https://api.jikan.moe/v4/top/manga?limit=8`;

        const [animeRes, mangaRes] = await Promise.all([fetch(animeUrl), fetch(mangaUrl)]);
        const animeData = animeRes.ok ? await animeRes.json() : { data: [] };
        const mangaData = mangaRes.ok ? await mangaRes.json() : { data: [] };

        const mappedAnime = (animeData.data || []).map((a, idx) => ({
          id: `jikan-anime-${a.mal_id}`,
          title: a.title_english || a.title || 'Untitled Anime',
          type: 'anime',
          year: a.year || (a.aired?.prop?.from?.year) || 2026,
          maturity: a.rating?.includes('17') || a.rating?.includes('R') ? '16+' : '13+',
          duration: a.episodes ? `${a.episodes} Episodes` : 'Ongoing',
          match: Math.min(99, Math.max(70, Math.round((a.score || 7.8) * 10))),
          genres: (a.genres || []).map((g) => g.name).slice(0, 3),
          synopsis: a.synopsis || 'Fetched live from MyAnimeList via Jikan API.',
          backdrop: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
          thumbnail: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
          videoUrl: samplePool[idx % samplePool.length],
          cast: (a.studios || []).map((s) => s.name),
        }));

        const mappedManga = (mangaData.data || []).map((m, idx) => ({
          id: `jikan-manga-${m.mal_id}`,
          title: m.title_english || m.title || 'Untitled Manga',
          type: m.type === 'Light Novel' ? 'novel' : 'manga',
          year: m.published?.prop?.from?.year || 2025,
          maturity: '13+',
          duration: m.chapters ? `${m.chapters} Chapters` : 'Publishing',
          match: Math.min(99, Math.max(70, Math.round((m.score || 8.0) * 10))),
          genres: (m.genres || []).map((g) => g.name).slice(0, 3),
          synopsis: m.synopsis || 'Fetched live from MyAnimeList via Jikan API.',
          backdrop: m.images?.jpg?.large_image_url || m.images?.jpg?.image_url,
          thumbnail: m.images?.jpg?.large_image_url || m.images?.jpg?.image_url,
          videoUrl: samplePool[idx % samplePool.length],
          cast: (m.authors || []).map((au) => au.name),
        }));

        if (!cancelled) setJikanItems([...mappedAnime, ...mappedManga]);
      } catch {
        // Silently fail if rate-limited or offline
      } finally {
        if (!cancelled) setIsFetchingJikan(false);
      }
    };
    const timer = setTimeout(fetchJikan, searchQuery.trim() ? 450 : 100);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  // Combined library (merges live TMDB + free Jikan Anime/Manga items)
  const combinedLibrary = useMemo(() => {
    const existingIds = new Set(library.map((m) => m.id));
    const tmdbFiltered = onlineItems.filter((m) => !existingIds.has(m.id));
    const jikanFiltered = jikanItems.filter((m) => !existingIds.has(m.id));
    return [...tmdbFiltered, ...jikanFiltered, ...library];
  }, [library, onlineItems, jikanItems]);

  const featuredItem = useMemo(() => {
    return combinedLibrary.find((m) => m.featured) || combinedLibrary[0];
  }, [combinedLibrary]);

  const filteredItems = useMemo(() => {
    let items = combinedLibrary;
    if (activeNav === 'movies') items = items.filter((m) => m.type === 'movie');
    if (activeNav === 'series') items = items.filter((m) => m.type === 'series');
    if (activeNav === 'anime') items = items.filter((m) => m.type === 'anime');
    if (activeNav === 'manga') items = items.filter((m) => m.type === 'manga' || m.type === 'novel');
    if (activeNav === 'mylist') items = items.filter((m) => myList.includes(m.id));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q)) ||
          m.synopsis.toLowerCase().includes(q)
      );
    }
    return items;
  }, [combinedLibrary, activeNav, myList, searchQuery]);

  const top10Items = useMemo(
    () => combinedLibrary.filter((m) => m.top10Rank).sort((a, b) => a.top10Rank - b.top10Rank).slice(0, 10),
    [combinedLibrary]
  );

  const continueItems = useMemo(
    () =>
      Object.entries(continueWatching)
        .map(([id, progress]) => {
          const item = combinedLibrary.find((m) => m.id === id);
          return item ? { ...item, progress } : null;
        })
        .filter(Boolean),
    [continueWatching, combinedLibrary]
  );

  // Actions
  const toggleMyList = (id, e) => {
    if (e) e.stopPropagation();
    setMyList((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from My List' : 'Added to My List');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const toggleLike = (id, e) => {
    if (e) e.stopPropagation();
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Like removed' : 'Rated thumbs up');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const queueDownload = (item, e) => {
    if (e) e.stopPropagation();
    setDownloads((prev) => {
      if (prev.some((d) => d.id === item.id)) {
        showToast('Already in Offline Queue');
        return prev;
      }
      showToast(`Queued "${item.title}" for offline viewing`);
      return [{ id: item.id, title: item.title, thumbnail: item.thumbnail, duration: item.duration }, ...prev];
    });
  };

  const handleAddMedia = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newVideoUrl.trim()) {
      showToast('Please enter a title and a valid video URL');
      return;
    }
    const item = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      type: newType,
      year: Number(newYear) || 2026,
      maturity: '13+',
      duration: newType === 'series' ? 'Series' : 'Feature',
      match: 96,
      genres: newGenres
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean),
      synopsis: newSynopsis.trim() || 'Added to your personal CineBox library.',
      backdrop:
        newThumbnail.trim() ||
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
      thumbnail:
        newThumbnail.trim() ||
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=780&q=80',
      videoUrl: newVideoUrl.trim(),
      cast: ['Personal Library'],
    };
    setLibrary((prev) => [item, ...prev]);
    setNewTitle('');
    setNewVideoUrl('');
    setNewThumbnail('');
    setNewSynopsis('');
    setAddMediaOpen(false);
    showToast(`Added "${item.title}" to CineBox`);
  };

  // Player controls
  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const formatTime = (sec) => {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const renderCarousel = (title, items, showRank = false, showProgress = false) => {
    if (!items || items.length === 0) return null;
    return (
      <section className="px-4 sm:px-8 md:px-12 mb-10">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-3 text-white flex items-center gap-2">
          <span>{title}</span>
          <ChevronRight className="w-4 h-4 text-[#E50914]" />
        </h2>
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {items.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setInfoModal(item)}
              className={`group relative flex-shrink-0 snap-start cursor-pointer transition-transform duration-300 hover:scale-[1.04] hover:z-20 ${
                showRank ? 'w-[210px] sm:w-[250px] flex items-end' : 'w-[200px] sm:w-[240px] md:w-[260px]'
              }`}
            >
              {showRank && (
                <span
                  className="text-7xl sm:text-8xl font-black leading-none select-none -mr-4 z-0 text-transparent"
                  style={{ WebkitTextStroke: '2px rgba(255,255,255,0.45)' }}
                >
                  {idx + 1}
                </span>
              )}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden liquid-glass border border-white/15 shadow-xl z-10">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Hover Action Bar */}
                <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openPlayer(item);
                        }}
                        className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition-colors cursor-pointer"
                        title="Play"
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </button>
                      <button
                        onClick={(e) => toggleMyList(item.id, e)}
                        className="w-7 h-7 rounded-full liquid-glass-pill text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                        title={myList.includes(item.id) ? 'Remove from My List' : 'Add to My List'}
                      >
                        {myList.includes(item.id) ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={(e) => toggleLike(item.id, e)}
                        className={`w-7 h-7 rounded-full liquid-glass-pill flex items-center justify-center hover:bg-white/25 cursor-pointer ${
                          likedIds.includes(item.id) ? 'text-[#E50914]' : 'text-white'
                        }`}
                        title="Like"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={(e) => queueDownload(item, e)}
                      className="w-7 h-7 rounded-full liquid-glass-pill text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                      title="Download for Offline"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">{item.title}</div>
                  <div className="flex items-center gap-2 text-[10px] text-neutral-300">
                    <span className="text-emerald-400 font-semibold">{item.match}% Match</span>
                    <span>{item.year}</span>
                    <span className="border border-white/25 px-1 rounded text-[9px]">{item.maturity}</span>
                  </div>
                  {showProgress && item.progress && (
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-0.5">
                      <div
                        className="h-full bg-[#E50914] rounded-full"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white font-sans selection:bg-[#E50914] selection:text-white overflow-x-hidden">
      {/* Liquid Glass Utility Styles */}
      <style>{`
        .liquid-glass {
          background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%);
          backdrop-filter: blur(22px) saturate(160%);
          -webkit-backdrop-filter: blur(22px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.16);
          box-shadow: 0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.22);
        }
        .liquid-glass-dark {
          background: linear-gradient(145deg, rgba(28,28,32,0.82) 0%, rgba(16,16,18,0.9) 100%);
          backdrop-filter: blur(28px) saturate(170%);
          -webkit-backdrop-filter: blur(28px) saturate(170%);
          border: 1px solid rgba(255,255,255,0.14);
          box-shadow: 0 24px 64px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .liquid-glass-pill {
          background: rgba(255,255,255,0.11);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.18);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.25);
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* STICKY LIQUID GLASS NAVBAR */}
      <header
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 sm:px-8 md:px-12 pb-3 flex items-center justify-between ${
          isScrolled ? 'liquid-glass border-x-0 border-t-0' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
        }`}
      >
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveNav('home')}
            className="text-2xl sm:text-3xl font-black tracking-tighter text-[#E50914] cursor-pointer select-none"
          >
            CINEBOX
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
            {[
              { id: 'home', label: 'Home' },
              { id: 'anime', label: 'Anime' },
              { id: 'manga', label: 'Manga & LN' },
              { id: 'series', label: 'TV Shows' },
              { id: 'movies', label: 'Movies' },
              { id: 'mylist', label: 'My List' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`transition-colors cursor-pointer ${
                  activeNav === item.id ? 'text-white font-bold' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Expanding Search Pill */}
          <div
            className={`flex items-center liquid-glass-pill rounded-full transition-all duration-300 overflow-hidden ${
              searchExpanded || searchQuery ? 'w-40 sm:w-64 px-3 py-1.5' : 'w-9 h-9 justify-center'
            }`}
          >
            <button
              onClick={() => setSearchExpanded(true)}
              className="text-white cursor-pointer flex-shrink-0"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            {(searchExpanded || searchQuery) && (
              <>
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, genres..."
                  className="bg-transparent text-xs sm:text-sm text-white placeholder-neutral-300 outline-none ml-2 w-full"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-neutral-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            )}
          </div>

          {/* Offline Downloads Drawer Trigger */}
          <button
            onClick={() => setDownloadsOpen(true)}
            title="Offline Downloads"
            className="relative liquid-glass-pill p-2 rounded-full text-white hover:bg-white/20 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {downloads.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E50914] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {downloads.length}
              </span>
            )}
          </button>

          {/* Source & Archive Manager */}
          <button
            onClick={() => setSourcesOpen(true)}
            title="Sources & Archives (AnymeX)"
            className="liquid-glass-pill p-2 rounded-full text-white hover:bg-white/20 transition-all cursor-pointer"
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Build Android APK Guide */}
          <button
            onClick={() => setApkGuideOpen(true)}
            title="Export as Android APK"
            className="hidden sm:flex items-center gap-1 liquid-glass-pill px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-400 hover:bg-white/20 transition-all cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>APK</span>
          </button>

          {/* Build PC Desktop App Guide */}
          <button
            onClick={() => setPcGuideOpen(true)}
            title="Export as PC Desktop App (.exe / .dmg)"
            className="hidden sm:flex items-center gap-1 liquid-glass-pill px-3 py-1.5 rounded-full text-xs font-semibold text-sky-400 hover:bg-white/20 transition-all cursor-pointer"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>PC</span>
          </button>

          {/* Online Catalog API Settings */}
          <button
            onClick={() => {
              setTmdbKeyInput(tmdbApiKey);
              setTmdbSettingsOpen(true);
            }}
            title="Connect Online Catalog (TMDB)"
            className={`liquid-glass-pill p-2 rounded-full transition-all cursor-pointer ${
              tmdbApiKey ? 'text-emerald-400 hover:bg-white/20' : 'text-white hover:bg-white/20'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* + Add Media Button */}
          <button
            onClick={() => setAddMediaOpen(true)}
            className="hidden sm:flex items-center gap-1.5 bg-[#E50914] hover:bg-[#f40612] text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Media</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden liquid-glass-pill p-2 rounded-full text-white cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div
          style={{ top: 'calc(3.75rem + env(safe-area-inset-top))' }}
          className="fixed right-4 z-50 w-48 liquid-glass-dark rounded-2xl p-2 flex flex-col gap-1 md:hidden"
        >
          {[
            { id: 'home', label: 'Home' },
            { id: 'anime', label: 'Anime' },
            { id: 'manga', label: 'Manga & LN' },
            { id: 'series', label: 'TV Shows' },
            { id: 'movies', label: 'Movies' },
            { id: 'mylist', label: 'My List' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3 py-2 rounded-xl text-sm ${
                activeNav === item.id ? 'bg-white/15 font-bold' : 'text-neutral-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setAddMediaOpen(true);
              setMobileMenuOpen(false);
            }}
            className="text-left px-3 py-2 rounded-xl text-sm bg-[#E50914] font-bold text-white mt-1"
          >
            + Add Media
          </button>
        </div>
      )}

      {/* HERO BILLBOARD */}
      {featuredItem && activeNav === 'home' && !searchQuery.trim() && (
        <div className="relative w-full h-[72vh] sm:h-[82vh] flex items-end pb-14 sm:pb-20 overflow-hidden mb-4">
          <img
            src={featuredItem.backdrop}
            alt={featuredItem.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/35 to-transparent" />

          <div className="relative z-10 px-4 sm:px-8 md:px-12 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 liquid-glass-pill px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              <span>{tmdbApiKey ? 'Live Online Spotlight' : 'Featured in Your Library'}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight drop-shadow-2xl">
              {featuredItem.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-200 line-clamp-3 drop-shadow">
              {featuredItem.synopsis}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => openPlayer(featuredItem)}
                className="flex items-center gap-2 bg-white hover:bg-neutral-200 text-black font-bold px-6 py-2.5 rounded-full shadow-xl transition-all cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Play</span>
              </button>
              <button
                onClick={() => setInfoModal(featuredItem)}
                className="flex items-center gap-2 liquid-glass-pill hover:bg-white/25 text-white font-bold px-6 py-2.5 rounded-full transition-all cursor-pointer"
              >
                <Info className="w-5 h-5" />
                <span>More Info</span>
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 absolute right-0 bottom-16 z-10">
            <button
              onClick={() => setBillboardMuted((m) => !m)}
              className="liquid-glass-pill p-2.5 rounded-full text-white hover:bg-white/25 cursor-pointer"
              title="Toggle Mute"
            >
              {billboardMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <div className="liquid-glass-pill border-r-0 border-l-2 border-l-white pl-3 pr-6 py-1.5 text-xs font-bold">
              {featuredItem.maturity}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT ROWS */}
      <main
        style={{ paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))' }}
        className={activeNav === 'home' && !searchQuery.trim() ? 'relative z-10 -mt-8' : 'pt-28'}
      >
        {searchQuery.trim() ? (
          <section className="px-4 sm:px-8 md:px-12">
            <h2 className="text-xl font-bold mb-5">
              Results for &ldquo;{searchQuery}&rdquo;{' '}
              {(isFetchingOnline || isFetchingJikan) && (
                <span className="text-xs text-emerald-400 ml-2">Searching live catalogs...</span>
              )}
            </h2>
            {filteredItems.length === 0 ? (
              <p className="text-neutral-400 text-sm">No matching titles found.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setInfoModal(item)}
                    className="group relative aspect-video rounded-xl overflow-hidden liquid-glass cursor-pointer hover:scale-[1.03] transition-transform"
                  >
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-sm font-bold truncate">{item.title}</div>
                      <div className="text-[11px] text-neutral-300">
                        {item.year} • {item.type === 'series' ? 'Series' : 'Movie'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : activeNav === 'home' ? (
          <>
            {continueItems.length > 0 && renderCarousel('Continue Watching', continueItems, false, true)}
            {top10Items.length > 0 && renderCarousel('Top 10 in Your Library', top10Items, true, false)}
            {onlineItems.length > 0 && renderCarousel('Trending Online (TMDB)', onlineItems)}
            {renderCarousel(
              'Anime',
              combinedLibrary.filter((m) => m.type === 'anime')
            )}
            {renderCarousel(
              'Manga & Light Novels',
              combinedLibrary.filter((m) => m.type === 'manga' || m.type === 'novel')
            )}
            {renderCarousel(
              'Movies',
              combinedLibrary.filter((m) => m.type === 'movie')
            )}
            {renderCarousel(
              'TV Shows & Series',
              combinedLibrary.filter((m) => m.type === 'series')
            )}
            {renderCarousel(
              'My List',
              combinedLibrary.filter((m) => myList.includes(m.id))
            )}
          </>
        ) : (
          renderCarousel(
            activeNav === 'movies'
              ? 'Movies'
              : activeNav === 'series'
              ? 'TV Shows'
              : activeNav === 'anime'
              ? 'Anime'
              : activeNav === 'manga'
              ? 'Manga & Light Novels'
              : 'My List',
            filteredItems
          )
        )}
      </main>

      {/* MORE INFO MODAL */}
      {infoModal && (
        <div
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto liquid-glass-dark rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full">
              <img src={infoModal.backdrop} alt={infoModal.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-black/30 to-transparent" />
              <button
                onClick={() => setInfoModal(null)}
                className="absolute top-4 right-4 liquid-glass-pill p-2 rounded-full text-white hover:bg-white/25 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 space-y-3">
                <h2 className="text-3xl sm:text-4xl font-black">{infoModal.title}</h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => openPlayer(infoModal)}
                    className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2 rounded-full hover:bg-neutral-200 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Play</span>
                  </button>
                  <button
                    onClick={(e) => toggleMyList(infoModal.id, e)}
                    className="liquid-glass-pill p-2.5 rounded-full hover:bg-white/25 cursor-pointer"
                  >
                    {myList.includes(infoModal.id) ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={(e) => toggleLike(infoModal.id, e)}
                    className={`liquid-glass-pill p-2.5 rounded-full hover:bg-white/25 cursor-pointer ${
                      likedIds.includes(infoModal.id) ? 'text-[#E50914]' : 'text-white'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => queueDownload(infoModal, e)}
                    className="liquid-glass-pill p-2.5 rounded-full hover:bg-white/25 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5 text-sm">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="text-emerald-400 font-bold">{infoModal.match}% Match</span>
                <span>{infoModal.year}</span>
                <span className="border border-white/25 px-1.5 py-0.5 rounded">{infoModal.maturity}</span>
                <span>{infoModal.duration}</span>
              </div>
              <p className="text-neutral-200 leading-relaxed">{infoModal.synopsis}</p>
              <div className="text-xs text-neutral-400">
                <span className="text-neutral-200 font-semibold">Genres: </span>
                {infoModal.genres.join(', ')}
              </div>
              {infoModal.cast && (
                <div className="text-xs text-neutral-400">
                  <span className="text-neutral-200 font-semibold">Cast: </span>
                  {infoModal.cast.join(', ')}
                </div>
              )}

              {infoModal.episodes && infoModal.episodes.length > 0 && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  <h3 className="text-base font-bold">
                    {infoModal.type === 'manga' || infoModal.type === 'novel' ? 'Chapters' : 'Episodes'}
                  </h3>
                  {infoModal.episodes.map((ep) => {
                    const isWatched = watchedEpisodes.includes(ep.id);
                    return (
                      <div
                        key={ep.id}
                        onClick={() => openPlayer(infoModal, ep)}
                        className="flex items-center justify-between p-3 rounded-xl liquid-glass hover:bg-white/15 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Play className="w-4 h-4 text-[#E50914] fill-current" />
                          <span className={`font-medium ${isWatched ? 'text-neutral-400 line-through' : ''}`}>
                            {ep.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-neutral-400">{ep.duration}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setWatchedEpisodes((prev) =>
                                prev.includes(ep.id) ? prev.filter((x) => x !== ep.id) : [...prev, ep.id]
                              );
                            }}
                            className={`p-1 rounded-full border cursor-pointer ${
                              isWatched
                                ? 'bg-emerald-500 border-emerald-500 text-black'
                                : 'border-white/30 text-transparent hover:border-white'
                            }`}
                            title="Mark watched/read"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN HTML5 VIDEO PLAYER */}
      {playerItem && (
        <div
          ref={playerContainerRef}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-center"
        >
          {isLoadingTrailer && activeServer === 'trailer' ? (
            <div className="flex flex-col items-center justify-center gap-3 text-white">
              <div className="w-10 h-10 border-4 border-[#E50914] border-t-transparent rounded-full animate-spin" />
              <div className="text-sm font-semibold text-neutral-300">Loading stream from API...</div>
            </div>
          ) : activeServer === 'trailer' && playerTrailerKey ? (
            <iframe
              src={activeServerUrl}
              title={playerItem.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0 bg-black"
            />
          ) : activeServer !== 'direct' && activeServer !== 'trailer' && activeServerUrl ? (
            <iframe
              src={activeServerUrl}
              title={playerItem.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0 bg-black"
            />
          ) : (
            <video
              ref={videoRef}
              src={(playerEpisode && playerEpisode.videoUrl) || playerItem.videoUrl}
              poster={playerItem.backdrop || playerItem.thumbnail}
              autoPlay
              playsInline
              preload="metadata"
              muted={isMuted}
              onClick={() => setPlayerControlsVisible((v) => !v)}
              onPlay={() => {
                setIsPlaying(true);
                setPlayerError(false);
              }}
              onPause={() => setIsPlaying(false)}
              onError={() => {
                setPlayerError(true);
                showToast('Stream could not play inside WebView.');
              }}
              onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
              onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
              className="w-full h-full object-contain cursor-pointer bg-black"
            />
          )}

          {/* Error Fallback Overlay */}
          {!playerTrailerKey && !isLoadingTrailer && playerError && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 px-6 text-center space-y-4">
              <div className="text-lg font-bold text-white">Couldn&apos;t play this video</div>
              <p className="text-xs text-neutral-300 max-w-xs">
                Android WebView couldn&apos;t load the remote stream. Check your internet connection or open it in your phone&apos;s browser/player.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setPlayerError(false);
                    videoRef.current?.load();
                    videoRef.current?.play().catch(() => {});
                  }}
                  className="bg-white text-black font-bold text-xs px-5 py-2.5 rounded-full cursor-pointer"
                >
                  Retry
                </button>
                <a
                  href={(playerEpisode && playerEpisode.videoUrl) || playerItem.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill text-white font-bold text-xs px-5 py-2.5 rounded-full"
                >
                  Open Externally
                </a>
              </div>
            </div>
          )}

          {/* Top Bar */}
          {playerControlsVisible && (
            <div
              style={{ paddingTop: 'max(1.25rem, env(safe-area-inset-top))' }}
              className="absolute top-0 inset-x-0 px-5 pb-5 flex flex-col gap-3 bg-gradient-to-b from-black/85 to-transparent z-30"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={closePlayer}
                    className="liquid-glass-pill p-2 rounded-full text-white hover:bg-white/25 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <div className="font-bold text-sm sm:text-base">{playerItem.title}</div>
                    {playerEpisode && <div className="text-xs text-neutral-300">{playerEpisode.title}</div>}
                  </div>
                </div>
                <button
                  onClick={closePlayer}
                  className="liquid-glass-pill p-2 rounded-full text-white hover:bg-white/25 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Multi-Server Switcher Bar */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider flex-shrink-0">
                  Server:
                </span>
                <button
                  onClick={() => setActiveServer('trailer')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 transition-all cursor-pointer ${
                    activeServer === 'trailer'
                      ? 'bg-[#E50914] text-white'
                      : 'liquid-glass-pill text-neutral-200 hover:bg-white/20'
                  }`}
                >
                  Official Trailer
                </button>
                <button
                  onClick={() => setActiveServer('direct')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 transition-all cursor-pointer ${
                    activeServer === 'direct'
                      ? 'bg-[#E50914] text-white'
                      : 'liquid-glass-pill text-neutral-200 hover:bg-white/20'
                  }`}
                >
                  Direct MP4
                </button>
                {sources
                  .filter((s) => s.enabled && s.urlTemplate)
                  .map((src) => (
                    <button
                      key={src.id}
                      onClick={() => setActiveServer(src.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 transition-all cursor-pointer ${
                        activeServer === src.id
                          ? 'bg-[#E50914] text-white'
                          : 'liquid-glass-pill text-neutral-200 hover:bg-white/20'
                      }`}
                    >
                      {src.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Floating Liquid Glass Controls Dock */}
          {!playerTrailerKey && !isLoadingTrailer && playerControlsVisible && (
            <div className="absolute bottom-5 inset-x-4 sm:inset-x-10 liquid-glass rounded-2xl p-3 sm:p-4 space-y-2 z-30">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={(e) => {
                  const t = Number(e.target.value);
                  if (videoRef.current) videoRef.current.currentTime = t;
                  setCurrentTime(t);
                }}
                className="w-full accent-[#E50914] h-1.5 cursor-pointer"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button onClick={togglePlayPause} className="p-1.5 hover:bg-white/15 rounded-full cursor-pointer">
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>
                  <button onClick={toggleMute} className="p-1.5 hover:bg-white/15 rounded-full cursor-pointer">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <span className="text-xs text-neutral-300 tabular-nums">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-2 relative">
                  <button
                    onClick={() => setSubtitlesOn((s) => !s)}
                    className={`p-1.5 rounded-full cursor-pointer ${
                      subtitlesOn ? 'text-[#E50914] bg-white/15' : 'hover:bg-white/15'
                    }`}
                    title="Subtitles"
                  >
                    <Subtitles className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setPlayerSettingsOpen((v) => !v)}
                    className="p-1.5 hover:bg-white/15 rounded-full cursor-pointer"
                    title="Speed"
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                  {playerSettingsOpen && (
                    <div className="absolute bottom-11 right-8 liquid-glass-dark rounded-xl p-2 flex flex-col gap-1 min-w-[110px]">
                      {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => {
                            if (videoRef.current) videoRef.current.playbackRate = rate;
                            setPlaybackRate(rate);
                            setPlayerSettingsOpen(false);
                          }}
                          className={`text-xs px-3 py-1.5 rounded-lg text-left cursor-pointer ${
                            playbackRate === rate ? 'bg-[#E50914] text-white font-bold' : 'hover:bg-white/15'
                          }`}
                        >
                          {rate}x Speed
                        </button>
                      ))}
                    </div>
                  )}
                  <button onClick={toggleFullscreen} className="p-1.5 hover:bg-white/15 rounded-full cursor-pointer">
                    {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ADD CUSTOM MEDIA MODAL */}
      {addMediaOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAddMediaOpen(false)}
        >
          <form
            onSubmit={handleAddMedia}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md liquid-glass-dark rounded-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 className="text-lg font-bold">Add Custom Media</h3>
              <button
                type="button"
                onClick={() => setAddMediaOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 text-neutral-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Title *"
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400"
              />
              <div className="flex gap-3">
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="flex-1 liquid-glass rounded-lg px-3 py-2 text-white bg-neutral-900 outline-none"
                >
                  <option value="movie">Movie</option>
                  <option value="series">TV Series</option>
                  <option value="anime">Anime</option>
                  <option value="manga">Manga</option>
                  <option value="novel">Light Novel</option>
                </select>
                <input
                  type="number"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  placeholder="Year"
                  className="w-28 liquid-glass rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <input
                type="url"
                required
                value={newVideoUrl}
                onChange={(e) => setNewVideoUrl(e.target.value)}
                placeholder="Direct MP4 / WebM Stream URL *"
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400"
              />
              <input
                type="url"
                value={newThumbnail}
                onChange={(e) => setNewThumbnail(e.target.value)}
                placeholder="Poster / Backdrop URL (optional)"
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400"
              />
              <input
                type="text"
                value={newGenres}
                onChange={(e) => setNewGenres(e.target.value)}
                placeholder="Genres (comma separated)"
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400"
              />
              <textarea
                rows={2}
                value={newSynopsis}
                onChange={(e) => setNewSynopsis(e.target.value)}
                placeholder="Short synopsis..."
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400 resize-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddMediaOpen(false)}
                  className="liquid-glass-pill px-4 py-2 rounded-full text-xs font-bold hover:bg-white/20 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#E50914] hover:bg-[#f40612] text-white px-5 py-2 rounded-full text-xs font-bold shadow-lg cursor-pointer"
                >
                  Add to Library
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* OFFLINE DOWNLOADS DRAWER */}
      {downloadsOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex justify-end"
          onClick={() => setDownloadsOpen(false)}
        >
          <div
            className="w-full max-w-sm h-full liquid-glass-dark border-l border-white/10 p-6 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-[#E50914]" />
                <h3 className="text-lg font-bold">Offline Downloads</h3>
              </div>
              <button
                onClick={() => setDownloadsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {downloads.length === 0 ? (
                <p className="text-sm text-neutral-400 text-center py-8">
                  No offline downloads queued yet.
                </p>
              ) : (
                downloads.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center gap-3 liquid-glass p-2.5 rounded-xl"
                  >
                    <img
                      src={d.thumbnail}
                      alt={d.title}
                      className="w-20 aspect-video object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate">{d.title}</div>
                      <div className="text-xs text-neutral-400">{d.duration} • Ready</div>
                    </div>
                    <button
                      onClick={() =>
                        setDownloads((prev) => prev.filter((item) => item.id !== d.id))
                      }
                      className="p-1.5 rounded-full hover:bg-white/15 text-neutral-400 hover:text-red-400 cursor-pointer"
                      title="Remove download"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* SOURCE & ARCHIVE MANAGER MODAL */}
      {sourcesOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSourcesOpen(false)}
        >
          <div
            className="w-full max-w-md liquid-glass-dark rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#E50914]" />
                <h3 className="text-lg font-bold">Source & Archive Manager</h3>
              </div>
              <button
                onClick={() => setSourcesOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {sources.map((src) => (
                  <div
                    key={src.id}
                    className="flex items-center justify-between liquid-glass px-3 py-2.5 rounded-xl"
                  >
                    <div>
                      <div className="font-semibold text-xs">{src.name}</div>
                      <div className="text-[10px] text-neutral-400">{src.type}</div>
                    </div>
                    <button
                      onClick={() =>
                        setSources((prev) =>
                          prev.map((s) => (s.id === src.id ? { ...s, enabled: !s.enabled } : s))
                        )
                      }
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer ${
                        src.enabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-neutral-400'
                      }`}
                    >
                      {src.enabled ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newSourceName.trim()) return;
                  setSources((prev) => [
                    ...prev,
                    { id: `src-${Date.now()}`, name: newSourceName.trim(), type: newSourceType, enabled: true },
                  ]);
                  setNewSourceName('');
                  showToast('Added custom source');
                }}
                className="space-y-2 pt-2 border-t border-white/10"
              >
                <input
                  type="text"
                  value={newSourceName}
                  onChange={(e) => setNewSourceName(e.target.value)}
                  placeholder="Add source or archive vault..."
                  className="w-full liquid-glass rounded-lg px-3 py-2 text-xs text-white outline-none placeholder-neutral-400"
                />
                <div className="flex gap-2">
                  <select
                    value={newSourceType}
                    onChange={(e) => setNewSourceType(e.target.value)}
                    className="flex-1 liquid-glass rounded-lg px-2 py-1.5 text-xs text-white bg-neutral-900 outline-none"
                  >
                    <option>Archive (.rar/.cbz)</option>
                    <option>M3U / Stream List</option>
                    <option>Custom API</option>
                  </select>
                  <button
                    type="submit"
                    className="bg-[#E50914] hover:bg-[#f40612] text-white px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TMDB ONLINE CATALOG API SETTINGS MODAL */}
      {tmdbSettingsOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTmdbSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md liquid-glass-dark rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-400" />
                <h3 className="text-lg font-bold">Online Catalog API (TMDB)</h3>
              </div>
              <button
                onClick={() => setTmdbSettingsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const cleaned = tmdbKeyInput.trim();
                setTmdbApiKey(cleaned);
                setTmdbSettingsOpen(false);
                showToast(
                  cleaned
                    ? 'TMDB API key saved! Loading live catalog...'
                    : 'Disconnected from TMDB online catalog.'
                );
              }}
              className="p-6 space-y-4 text-sm"
            >
              <p className="text-xs text-neutral-300 leading-relaxed">
                Enter your free <strong>TMDB v3 API Key</strong> to fetch live trending movies, TV shows, and search results directly inside CineBox.
              </p>
              <input
                type="password"
                value={tmdbKeyInput}
                onChange={(e) => setTmdbKeyInput(e.target.value)}
                placeholder="Paste your TMDB API key..."
                className="w-full liquid-glass rounded-lg px-3 py-2 text-white outline-none placeholder-neutral-400 font-mono text-xs"
              />
              <div className="flex items-center justify-between pt-2">
                {tmdbApiKey ? (
                  <button
                    type="button"
                    onClick={() => {
                      setTmdbApiKey('');
                      setTmdbKeyInput('');
                      setOnlineItems([]);
                      setTmdbSettingsOpen(false);
                      showToast('TMDB API key removed');
                    }}
                    className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                  >
                    Disconnect
                  </button>
                ) : (
                  <span className="text-[11px] text-neutral-400">Stored locally in browser</span>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTmdbSettingsOpen(false)}
                    className="liquid-glass-pill px-4 py-2 rounded-full text-xs font-bold hover:bg-white/20 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2 rounded-full text-xs font-bold shadow-lg cursor-pointer"
                  >
                    Save & Connect
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPORT TO ANDROID APK GUIDE MODAL */}
      {apkGuideOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setApkGuideOpen(false)}
        >
          <div
            className="w-full max-w-md liquid-glass-dark rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <h3 className="text-lg font-bold">Build Android APK</h3>
              </div>
              <button
                onClick={() => setApkGuideOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-xs text-neutral-300 leading-relaxed">
              <p>Package this CineBox web app into an installable Android <strong>.apk</strong> using Capacitor:</p>
              <div className="liquid-glass rounded-xl p-3 font-mono text-[11px] text-emerald-300 space-y-1">
                <div>npm install @capacitor/core @capacitor/cli @capacitor/android</div>
                <div>npx cap init CineBox com.cinebox.app</div>
                <div>npm run build &amp;&amp; npx cap add android</div>
                <div>npx cap copy &amp;&amp; npx cap open android</div>
              </div>
              <p>In Android Studio, click <strong>Build → Build Bundle(s) / APK(s) → Build APK(s)</strong> to generate your debug or release APK.</p>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT TO PC DESKTOP APP GUIDE MODAL */}
      {pcGuideOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPcGuideOpen(false)}
        >
          <div
            className="w-full max-w-md liquid-glass-dark rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-sky-400" />
                <h3 className="text-lg font-bold">Build PC Desktop App</h3>
              </div>
              <button
                onClick={() => setPcGuideOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-xs text-neutral-300 leading-relaxed">
              <p>Package CineBox into a native <strong>Windows (.exe)</strong>, <strong>macOS (.dmg)</strong>, or <strong>Linux (.AppImage)</strong> desktop app:</p>
              <div className="text-[11px] font-semibold text-sky-300">Option 1: Tauri (Tiny, fast Rust app)</div>
              <div className="liquid-glass rounded-xl p-3 font-mono text-[11px] text-sky-300 space-y-1">
                <div>npm install -D @tauri-apps/cli</div>
                <div>npx tauri init</div>
                <div>npx tauri build</div>
              </div>
              <div className="text-[11px] font-semibold text-emerald-300 pt-1">Option 2: Electron (Easy JS wrapper)</div>
              <div className="liquid-glass rounded-xl p-3 font-mono text-[11px] text-emerald-300 space-y-1">
                <div>npm install -D electron electron-builder</div>
                <div>npx electron-builder --win --x64</div>
              </div>
              <p>Your compiled installer will appear in the <strong>dist/</strong> or <strong>src-tauri/target/release/bundle/</strong> folder.</p>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] liquid-glass px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
