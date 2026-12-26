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
  Home,
  Bookmark,
  User,
  Star,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react';

// Working public HTML5 MP4 test streams
const SAMPLE_VIDEOS = {
  sintel: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  bigBuck: 'https://media.w3.org/2010/05/bunny/movie.mp4',
  flower: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  bunnyTrailer: 'https://media.w3.org/2010/05/bunny/trailer.mp4',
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
    rating: '8.8',
    match: 98,
    genres: ['Sci-Fi', 'Action'],
    synopsis:
      'In a dystopian Amsterdam, warriors and scientists gather to stage a crucial event from the past and rescue the world from destructive robots.',
    backdrop:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    videoUrl: SAMPLE_VIDEOS.sintel,
    cast: ['Derek de Lint', 'Sergio Hasselbaink'],
  },
  {
    id: 'sintel-chronicles',
    title: 'Sintel',
    type: 'movie',
    year: 2024,
    maturity: '13+',
    duration: '1h 38m',
    rating: '8.5',
    match: 95,
    genres: ['Fantasy', 'Adventure'],
    synopsis:
      'A young woman travels across harsh lands in search of her lost baby dragon, uncovering a heartbreaking truth.',
    backdrop:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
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
    rating: '9.1',
    match: 97,
    genres: ['Thriller', 'Sci-Fi'],
    synopsis:
      'When an encrypted signal breaches the orbital ring, a rogue analyst races through megacity spires to stop an imminent blackout.',
    backdrop:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    videoUrl: SAMPLE_VIDEOS.flower,
    cast: ['Elena Vance', 'Marcus Chen'],
    episodes: [
      { id: 'nh-1', title: 'S1:E1 — Ghost Signal', duration: '46m', videoUrl: SAMPLE_VIDEOS.flower },
      { id: 'nh-2', title: 'S1:E2 — Glass Spire', duration: '49m', videoUrl: SAMPLE_VIDEOS.sintel },
      { id: 'nh-3', title: 'S1:E3 — Zero Hour', duration: '52m', videoUrl: SAMPLE_VIDEOS.bunnyTrailer },
    ],
  },
  {
    id: 'cyber-blade-zero',
    title: 'Cyber Blade Zero',
    type: 'anime',
    year: 2026,
    maturity: '16+',
    duration: '12 Episodes',
    rating: '9.4',
    match: 99,
    genres: ['Anime', 'Mecha'],
    synopsis:
      'In Neo-Tokyo 2099, a rogue pilot bonds with a sentient blade-mech to dismantle the orbital syndicate.',
    backdrop:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    videoUrl: SAMPLE_VIDEOS.sintel,
    cast: ['Ren Takahashi', 'Aoi Mori'],
    episodes: [
      { id: 'cb-1', title: 'Ep 1 — Awakening', duration: '24m', videoUrl: SAMPLE_VIDEOS.sintel },
      { id: 'cb-2', title: 'Ep 2 — Iron Rain', duration: '24m', videoUrl: SAMPLE_VIDEOS.flower },
    ],
  },
  {
    id: 'crimson-horizon-manga',
    title: 'Crimson Horizon',
    type: 'manga',
    year: 2025,
    maturity: '13+',
    duration: '48 Chapters',
    rating: '8.9',
    match: 96,
    genres: ['Manga', 'Fantasy'],
    synopsis:
      'A young cartographer discovers a forbidden atlas that reshapes the real world every time a page is inked.',
    backdrop:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    thumbnail:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    videoUrl: SAMPLE_VIDEOS.bunnyTrailer,
    cast: ['K. Sato'],
    episodes: [
      { id: 'ch-1', title: 'Ch. 1 — The Blank Map', duration: '32 pages', videoUrl: SAMPLE_VIDEOS.bunnyTrailer },
    ],
  },
];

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
    // ignore
  }
}

export default function App() {
  const [library, setLibrary] = useState(() => loadStorage('cinebox_library', INITIAL_LIBRARY));
  const [myList, setMyList] = useState(() => loadStorage('cinebox_mylist', ['tears-of-steel', 'neon-horizon']));
  const [likedIds, setLikedIds] = useState(() => loadStorage('cinebox_likes', []));
  const [continueWatching, setContinueWatching] = useState(() => loadStorage('cinebox_continue', {}));
  const [downloads, setDownloads] = useState(() => loadStorage('cinebox_downloads', []));
  const [watchedEpisodes, setWatchedEpisodes] = useState(() => loadStorage('cinebox_watched_eps', []));

  // Mobile app tabs: home | search | watchlist | settings
  const [activeTab, setActiveTab] = useState('home');
  const [categoryFilter, setCategoryFilter] = useState('all'); // all | movie | series | anime | manga
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Live APIs
  const [tmdbApiKey, setTmdbApiKey] = useState(() =>
    loadStorage('cinebox_tmdb_key', '433540e93be93355d726d1b1baa4c1ed')
  );
  const [tmdbKeyInput, setTmdbKeyInput] = useState('');
  const [onlineItems, setOnlineItems] = useState([]);
  const [isFetchingOnline, setIsFetchingOnline] = useState(false);
  const [jikanItems, setJikanItems] = useState([]);
  const [isFetchingJikan, setIsFetchingJikan] = useState(false);

  // Sources / Custom Servers
  const [sources, setSources] = useState(() =>
    loadStorage('cinebox_sources', [
      { id: 'src-tmdb', name: 'TMDB Catalog', type: 'API', enabled: true },
      { id: 'src-jikan', name: 'Jikan Anime/Manga', type: 'API', enabled: true },
    ])
  );
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceTemplate, setNewSourceTemplate] = useState('');

  // Sheets & Player
  const [detailItem, setDetailItem] = useState(null);
  const [addMediaOpen, setAddMediaOpen] = useState(false);
  const [downloadsOpen, setDownloadsOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  // Add Media Form
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('movie');
  const [newYear, setNewYear] = useState(2026);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newGenres, setNewGenres] = useState('');
  const [newSynopsis, setNewSynopsis] = useState('');

  // Player State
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

  // Android Systemwide Gesture States
  const [edgeSwipeX, setEdgeSwipeX] = useState(0);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [seekFeedback, setSeekFeedback] = useState(null); // { dir: 'left' | 'right', text: string }
  const gestureRef = useRef({
    startX: 0,
    startY: 0,
    dx: 0,
    isEdge: false,
    startTime: 0,
    lastTap: 0,
    lastTapSide: null,
  });

  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  // Persist local data
  useEffect(() => saveStorage('cinebox_library', library), [library]);
  useEffect(() => saveStorage('cinebox_mylist', myList), [myList]);
  useEffect(() => saveStorage('cinebox_likes', likedIds), [likedIds]);
  useEffect(() => saveStorage('cinebox_continue', continueWatching), [continueWatching]);
  useEffect(() => saveStorage('cinebox_downloads', downloads), [downloads]);
  useEffect(() => saveStorage('cinebox_tmdb_key', tmdbApiKey), [tmdbApiKey]);
  useEffect(() => saveStorage('cinebox_sources', sources), [sources]);
  useEffect(() => saveStorage('cinebox_watched_eps', watchedEpisodes), [watchedEpisodes]);

  // Fetch TMDB live movies & series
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
        if (!res.ok) throw new Error('TMDB error');
        const data = await res.json();
        const samplePool = Object.values(SAMPLE_VIDEOS);
        const mapped = (data.results || [])
          .filter((r) => r.media_type === 'movie' || r.media_type === 'tv' || !r.media_type)
          .filter((r) => r.poster_path || r.backdrop_path)
          .slice(0, 20)
          .map((r, idx) => ({
            id: `tmdb-${r.id}`,
            title: r.title || r.name || 'Untitled',
            type: r.media_type === 'tv' ? 'series' : 'movie',
            year: Number((r.release_date || r.first_air_date || '2026').slice(0, 4)) || 2026,
            maturity: r.adult ? '18+' : '13+',
            duration: r.media_type === 'tv' ? 'Series' : 'Movie',
            rating: (r.vote_average || 7.5).toFixed(1),
            match: Math.min(99, Math.max(70, Math.round((r.vote_average || 7.5) * 10))),
            genres: [r.media_type === 'tv' ? 'TV Show' : 'Movie', 'TMDB'],
            synopsis: r.overview || 'Fetched live from TMDB.',
            backdrop: r.backdrop_path
              ? `https://image.tmdb.org/t/p/w1280${r.backdrop_path}`
              : `https://image.tmdb.org/t/p/w780${r.poster_path}`,
            thumbnail: r.poster_path
              ? `https://image.tmdb.org/t/p/w500${r.poster_path}`
              : `https://image.tmdb.org/t/p/w780${r.backdrop_path}`,
            videoUrl: samplePool[idx % samplePool.length],
            cast: ['TMDB Catalog'],
          }));
        if (!cancelled) setOnlineItems(mapped);
      } catch {
        // silent fail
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

  // Fetch Jikan (MyAnimeList) live Anime & Manga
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
          year: a.year || a.aired?.prop?.from?.year || 2026,
          maturity: a.rating?.includes('17') || a.rating?.includes('R') ? '16+' : '13+',
          duration: a.episodes ? `${a.episodes} Eps` : 'Ongoing',
          rating: (a.score || 8.0).toFixed(1),
          match: Math.min(99, Math.max(70, Math.round((a.score || 7.8) * 10))),
          genres: (a.genres || []).map((g) => g.name).slice(0, 2),
          synopsis: a.synopsis || 'Fetched live from MyAnimeList.',
          backdrop: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
          thumbnail: a.images?.jpg?.large_image_url || a.images?.jpg?.image_url,
          videoUrl: samplePool[idx % samplePool.length],
          cast: (a.studios || []).map((s) => s.name),
        }));

        const mappedManga = (mangaData.data || []).map((m, idx) => ({
          id: `jikan-manga-${m.mal_id}`,
          title: m.title_english || m.title || 'Untitled Manga',
          type: 'manga',
          year: m.published?.prop?.from?.year || 2025,
          maturity: '13+',
          duration: m.chapters ? `${m.chapters} Ch` : 'Publishing',
          rating: (m.score || 8.1).toFixed(1),
          match: Math.min(99, Math.max(70, Math.round((m.score || 8.0) * 10))),
          genres: (m.genres || []).map((g) => g.name).slice(0, 2),
          synopsis: m.synopsis || 'Fetched live from MyAnimeList.',
          backdrop: m.images?.jpg?.large_image_url || m.images?.jpg?.image_url,
          thumbnail: m.images?.jpg?.large_image_url || m.images?.jpg?.image_url,
          videoUrl: samplePool[idx % samplePool.length],
          cast: (m.authors || []).map((au) => au.name),
        }));

        if (!cancelled) setJikanItems([...mappedAnime, ...mappedManga]);
      } catch {
        // silent fail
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

  const combinedLibrary = useMemo(() => {
    const existingIds = new Set(library.map((m) => m.id));
    return [
      ...onlineItems.filter((m) => !existingIds.has(m.id)),
      ...jikanItems.filter((m) => !existingIds.has(m.id)),
      ...library,
    ];
  }, [library, onlineItems, jikanItems]);

  const heroItem = useMemo(() => {
    const pool =
      categoryFilter === 'all'
        ? combinedLibrary
        : combinedLibrary.filter((m) => m.type === categoryFilter);
    return pool[0] || combinedLibrary[0];
  }, [combinedLibrary, categoryFilter]);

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

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return combinedLibrary.slice(0, 18);
    const q = searchQuery.toLowerCase();
    return combinedLibrary.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
    );
  }, [combinedLibrary, searchQuery]);

  const watchlistItems = useMemo(
    () => combinedLibrary.filter((m) => myList.includes(m.id)),
    [combinedLibrary, myList]
  );

  // Active player stream URL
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
    setDetailItem(null);
    setPlayerItem(item);
    setPlayerEpisode(episode || (item.episodes && item.episodes[0]) || null);
    setPlayerTrailerKey(null);
    setActiveServer(
      item.id && (item.id.startsWith('tmdb-') || item.id.startsWith('jikan-')) ? 'trailer' : 'direct'
    );
    setIsPlaying(true);
    setPlayerError(false);
    setPlayerControlsVisible(true);
    setPlaybackRate(1);
    setPlayerSettingsOpen(false);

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
          if (trailer?.key) setPlayerTrailerKey(trailer.key);
        }
      } catch {
        // fallback
      } finally {
        setIsLoadingTrailer(false);
      }
      return;
    }

    if (item.id && item.id.startsWith('jikan-anime-')) {
      const malId = item.id.replace('jikan-anime-', '');
      setIsLoadingTrailer(true);
      try {
        const res = await fetch(`https://api.jikan.moe/v4/anime/${malId}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.data?.trailer?.youtube_id) {
            setPlayerTrailerKey(data.data.trailer.youtube_id);
          }
        }
      } catch {
        // fallback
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

  // Android Back Gesture Handling
  const hasOverlayOpen = Boolean(
    playerItem || detailItem || addMediaOpen || downloadsOpen || sourcesOpen
  );

  const handleGlobalBack = () => {
    if (playerItem) {
      closePlayer();
    } else if (detailItem) {
      setDetailItem(null);
    } else if (addMediaOpen) {
      setAddMediaOpen(false);
    } else if (downloadsOpen) {
      setDownloadsOpen(false);
    } else if (sourcesOpen) {
      setSourcesOpen(false);
    } else if (activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  useEffect(() => {
    if (hasOverlayOpen) {
      window.history.pushState({ cineboxOverlay: true }, '');
    }
  }, [hasOverlayOpen]);

  useEffect(() => {
    const onPopState = () => {
      handleGlobalBack();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [playerItem, detailItem, addMediaOpen, downloadsOpen, sourcesOpen, activeTab]);

  // Systemwide Left-Edge Swipe-to-Go-Back Gesture
  const onAppTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    const isLeftEdge = touch.clientX <= 44;
    gestureRef.current = {
      ...gestureRef.current,
      startX: touch.clientX,
      startY: touch.clientY,
      dx: 0,
      isEdge: isLeftEdge,
      startTime: Date.now(),
    };
  };

  const onAppTouchMove = (e) => {
    if (!gestureRef.current.isEdge) return;
    const touch = e.touches[0];
    if (!touch) return;
    const dx = Math.max(0, touch.clientX - gestureRef.current.startX);
    const dy = Math.abs(touch.clientY - gestureRef.current.startY);
    if (dx > 8 && dx > dy * 1.2) {
      gestureRef.current.dx = dx;
      setEdgeSwipeX(Math.min(dx, 140));
    } else if (dy > dx * 1.5) {
      // User is scrolling vertically—cancel edge swipe
      gestureRef.current.isEdge = false;
      gestureRef.current.dx = 0;
      setEdgeSwipeX(0);
    }
  };

  const onAppTouchEnd = () => {
    if (gestureRef.current.isEdge && gestureRef.current.dx > 60) {
      handleGlobalBack();
    }
    gestureRef.current.isEdge = false;
    gestureRef.current.dx = 0;
    setEdgeSwipeX(0);
  };

  // Swipe-Down-to-Dismiss for Detail & Bottom Sheets
  const onSheetTouchStart = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    gestureRef.current.startY = touch.clientY;
  };

  const onSheetTouchMove = (e) => {
    const touch = e.touches[0];
    if (!touch) return;
    const dy = touch.clientY - gestureRef.current.startY;
    if (dy > 0 && e.currentTarget.scrollTop <= 0) {
      setSheetDragY(Math.min(dy, 220));
    }
  };

  const onSheetTouchEnd = (closeFn) => {
    if (sheetDragY > 110) {
      closeFn();
    }
    setSheetDragY(0);
  };

  // Video Player Double-Tap Seek (-10s / +10s) & Swipe-Down to Close
  const onPlayerTouchEnd = (e) => {
    const v = videoRef.current;
    const touch = e.changedTouches?.[0];
    if (!touch || !v) return;
    const now = Date.now();
    const width = window.innerWidth;
    const side = touch.clientX < width * 0.4 ? 'left' : touch.clientX > width * 0.6 ? 'right' : 'center';

    if (side !== 'center' && now - gestureRef.current.lastTap < 300 && gestureRef.current.lastTapSide === side) {
      const delta = side === 'right' ? 10 : -10;
      v.currentTime = Math.max(0, Math.min(v.duration || 0, (v.currentTime || 0) + delta));
      setSeekFeedback({ dir: side, text: delta > 0 ? '+10s' : '-10s' });
      setTimeout(() => setSeekFeedback(null), 650);
    }
    gestureRef.current.lastTap = now;
    gestureRef.current.lastTapSide = side;
  };

  // Auto-rotate landscape on play
  useEffect(() => {
    if (playerItem) {
      try {
        playerContainerRef.current?.requestFullscreen?.().catch(() => {});
        screen.orientation?.lock?.('landscape').catch(() => {});
      } catch {
        // ignore
      }
    } else {
      try {
        screen.orientation?.unlock?.();
      } catch {
        // ignore
      }
    }
  }, [playerItem]);

  const toggleMyList = (id, e) => {
    if (e) e.stopPropagation();
    setMyList((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from Watchlist' : 'Saved to Watchlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const toggleLike = (id, e) => {
    if (e) e.stopPropagation();
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Unliked' : 'Liked!');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const queueDownload = (item, e) => {
    if (e) e.stopPropagation();
    setDownloads((prev) => {
      if (prev.some((d) => d.id === item.id)) {
        showToast('Already downloaded');
        return prev;
      }
      showToast(`Saved "${item.title}" offline`);
      return [{ id: item.id, title: item.title, thumbnail: item.thumbnail, duration: item.duration }, ...prev];
    });
  };

  const handleAddMedia = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newVideoUrl.trim()) {
      showToast('Enter a title and video URL');
      return;
    }
    const item = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      type: newType,
      year: Number(newYear) || 2026,
      maturity: '13+',
      duration: newType === 'series' ? 'Series' : 'Movie',
      rating: '9.0',
      match: 96,
      genres: newGenres.split(',').map((g) => g.trim()).filter(Boolean),
      synopsis: newSynopsis.trim() || 'Added to your CineBox library.',
      backdrop:
        newThumbnail.trim() ||
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
      thumbnail:
        newThumbnail.trim() ||
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',
      videoUrl: newVideoUrl.trim(),
      cast: ['Custom'],
    };
    setLibrary((prev) => [item, ...prev]);
    setNewTitle('');
    setNewVideoUrl('');
    setNewThumbnail('');
    setNewGenres('');
    setNewSynopsis('');
    setAddMediaOpen(false);
    showToast(`Added "${item.title}"`);
  };

  const formatTime = (sec) => {
    if (!sec || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Vertical 2:3 Poster Row (Netflix / Crunchyroll mobile style)
  const renderPosterRow = (title, items) => {
    if (!items || items.length === 0) return null;
    return (
      <section className="mb-7">
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="text-base font-bold text-white tracking-tight">{title}</h2>
          <ChevronRight className="w-4 h-4 text-neutral-500" />
        </div>
        <div className="flex gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide snap-x snap-mandatory">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => setDetailItem(item)}
              className="w-[116px] flex-shrink-0 snap-start text-left active:scale-95 transition-transform"
            >
              <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/10">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur-md px-1.5 py-0.5 rounded-md flex items-center gap-0.5 text-[10px] font-bold text-amber-400">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <span>{item.rating || '8.0'}</span>
                </div>
              </div>
              <div className="mt-1.5 text-xs font-semibold text-white truncate">{item.title}</div>
              <div className="text-[10px] text-neutral-400 truncate">
                {item.year} • {item.genres?.[0] || item.type}
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div
      onTouchStart={onAppTouchStart}
      onTouchMove={onAppTouchMove}
      onTouchEnd={onAppTouchEnd}
      className="min-h-screen bg-black text-white font-sans overflow-x-clip"
    >
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          background: #000;
          overflow-y: auto;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Native Android Edge Back Gesture Pill Indicator */}
      {edgeSwipeX > 10 && (
        <div
          style={{
            transform: `translate(${Math.min(edgeSwipeX * 0.45, 42) - 42}px, -50%)`,
            opacity: Math.min(1, edgeSwipeX / 75),
          }}
          className="fixed left-0 top-1/2 z-[150] w-11 h-16 rounded-r-full bg-white/90 text-black flex items-center justify-center shadow-2xl pointer-events-none"
        >
          <ChevronLeft className="w-6 h-6" />
        </div>
      )}

      {/* HOME TAB */}
      {activeTab === 'home' && (
        <div style={{ paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}>
          {/* Minimal Mobile Top Bar */}
          <header
            style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
            className="fixed top-0 inset-x-0 z-40 px-4 pb-3 bg-gradient-to-b from-black/95 via-black/70 to-transparent"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="text-xl font-black tracking-tighter text-[#E50914]">CINEBOX</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDownloadsOpen(true)}
                  className="relative w-9 h-9 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform"
                >
                  <Download className="w-4 h-4 text-white" />
                  {downloads.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-[#E50914] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {downloads.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform"
                >
                  <Settings className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {[
                { id: 'all', label: 'All' },
                { id: 'movie', label: 'Movies' },
                { id: 'series', label: 'TV Shows' },
                { id: 'anime', label: 'Anime' },
                { id: 'manga', label: 'Manga' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 transition-all ${
                    categoryFilter === cat.id
                      ? 'bg-white text-black'
                      : 'bg-white/10 text-neutral-300 border border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </header>

          {/* Featured Vertical Poster Hero (Reference Style) */}
          {heroItem && (
            <div
              style={{ paddingTop: 'calc(6.75rem + env(safe-area-inset-top))' }}
              className="relative px-4 pb-6"
            >
              {/* Soft Blurred Backdrop */}
              <div className="absolute inset-0 overflow-hidden -z-10 opacity-35">
                <img src={heroItem.backdrop} alt="" className="w-full h-full object-cover blur-2xl scale-110" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black" />
              </div>

              <div
                onClick={() => setDetailItem(heroItem)}
                className="relative w-full max-w-[300px] mx-auto aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border border-white/15 active:scale-[0.98] transition-transform"
              >
                <img src={heroItem.thumbnail} alt={heroItem.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                <div className="absolute top-3 right-3 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-amber-400">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{heroItem.rating || '8.8'}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-center space-y-2.5">
                  <div className="inline-flex items-center gap-1 bg-[#E50914]/90 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>Spotlight</span>
                  </div>
                  <h1 className="text-2xl font-black tracking-tight leading-tight line-clamp-2">
                    {heroItem.title}
                  </h1>
                  <div className="text-xs text-neutral-300">
                    {heroItem.year} • {heroItem.genres?.slice(0, 2).join(' • ')}
                  </div>
                  <div className="flex items-center justify-center gap-2.5 pt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openPlayer(heroItem);
                      }}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-white text-black font-bold text-xs py-2.5 rounded-full active:scale-95 transition-transform"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Play</span>
                    </button>
                    <button
                      onClick={(e) => toggleMyList(heroItem.id, e)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-white/15 backdrop-blur-md text-white font-bold text-xs py-2.5 rounded-full border border-white/15 active:scale-95 transition-transform"
                    >
                      {myList.includes(heroItem.id) ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>My List</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Continue Watching Row */}
          {continueItems.length > 0 && (
            <section className="mb-7">
              <div className="flex items-center justify-between px-4 mb-3">
                <h2 className="text-base font-bold text-white">Continue Watching</h2>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </div>
              <div className="flex gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide">
                {continueItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => openPlayer(item)}
                    className="w-[180px] flex-shrink-0 text-left active:scale-95 transition-transform"
                  >
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-white/10">
                      <img src={item.backdrop || item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-9 h-9 rounded-full bg-white/90 text-black flex items-center justify-center">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/25">
                        <div className="h-full bg-[#E50914]" style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                    <div className="mt-1.5 text-xs font-semibold truncate">{item.title}</div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Category-filtered Poster Rows */}
          {(categoryFilter === 'all' || categoryFilter === 'movie') &&
            renderPosterRow('Trending Movies', combinedLibrary.filter((m) => m.type === 'movie'))}
          {(categoryFilter === 'all' || categoryFilter === 'series') &&
            renderPosterRow('Popular TV Shows', combinedLibrary.filter((m) => m.type === 'series'))}
          {(categoryFilter === 'all' || categoryFilter === 'anime') &&
            renderPosterRow('Top Anime', combinedLibrary.filter((m) => m.type === 'anime'))}
          {(categoryFilter === 'all' || categoryFilter === 'manga') &&
            renderPosterRow('Manga & Light Novels', combinedLibrary.filter((m) => m.type === 'manga'))}
        </div>
      )}

      {/* SEARCH TAB */}
      {activeTab === 'search' && (
        <div
          style={{
            paddingTop: 'max(1rem, env(safe-area-inset-top))',
            paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))',
          }}
          className="px-4"
        >
          <h1 className="text-xl font-black mb-4">Search</h1>
          <div className="flex items-center gap-2.5 bg-neutral-900 border border-white/10 rounded-2xl px-4 py-3 mb-5">
            <Search className="w-4 h-4 text-neutral-400 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Movies, TV shows, anime, manga..."
              className="bg-transparent text-sm text-white placeholder-neutral-500 outline-none w-full"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')}>
                <X className="w-4 h-4 text-neutral-400" />
              </button>
            )}
          </div>

          {(isFetchingOnline || isFetchingJikan) && (
            <div className="text-xs text-emerald-400 mb-3">Searching live catalogs...</div>
          )}

          <div className="grid grid-cols-3 gap-3">
            {searchResults.map((item) => (
              <button
                key={item.id}
                onClick={() => setDetailItem(item)}
                className="text-left active:scale-95 transition-transform"
              >
                <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/10">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-1 right-1 bg-black/70 px-1 py-0.5 rounded text-[9px] font-bold text-amber-400">
                    {item.rating || '8.0'}
                  </div>
                </div>
                <div className="mt-1 text-[11px] font-semibold truncate">{item.title}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* WATCHLIST TAB */}
      {activeTab === 'watchlist' && (
        <div
          style={{
            paddingTop: 'max(1rem, env(safe-area-inset-top))',
            paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))',
          }}
          className="px-4"
        >
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-xl font-black">My Watchlist</h1>
            <button
              onClick={() => setAddMediaOpen(true)}
              className="flex items-center gap-1 bg-[#E50914] text-white text-xs font-bold px-3 py-1.5 rounded-full"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
          {watchlistItems.length === 0 ? (
            <div className="text-center py-20 text-neutral-500 text-sm">
              Your watchlist is empty. Tap <span className="text-white font-semibold">+ My List</span> on any title!
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {watchlistItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setDetailItem(item)}
                  className="text-left active:scale-95 transition-transform"
                >
                  <div className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/10">
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-1 text-[11px] font-semibold truncate">{item.title}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SETTINGS TAB */}
      {activeTab === 'settings' && (
        <div
          style={{
            paddingTop: 'max(1rem, env(safe-area-inset-top))',
            paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))',
          }}
          className="px-4 space-y-4"
        >
          <h1 className="text-xl font-black mb-2">Settings</h1>

          {/* TMDB API Key Card */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTmdbApiKey(tmdbKeyInput.trim());
              showToast(tmdbKeyInput.trim() ? 'TMDB API Key saved!' : 'TMDB key cleared');
            }}
            className="bg-neutral-900/90 border border-white/10 rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>TMDB Live Catalog Key</span>
            </div>
            <input
              type="password"
              value={tmdbKeyInput || tmdbApiKey}
              onChange={(e) => setTmdbKeyInput(e.target.value)}
              placeholder="Paste TMDB v3 API key..."
              className="w-full bg-black border border-white/15 rounded-xl px-3 py-2.5 text-xs font-mono text-white outline-none"
            />
            <button
              type="submit"
              className="w-full bg-emerald-500 text-black font-bold text-xs py-2.5 rounded-xl"
            >
              Save API Key
            </button>
          </form>

          {/* Action Rows */}
          <button
            onClick={() => setSourcesOpen(true)}
            className="w-full flex items-center justify-between bg-neutral-900/90 border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#E50914]" />
              <div className="text-left">
                <div className="text-sm font-bold">Servers & Sources</div>
                <div className="text-[11px] text-neutral-400">Add custom stream URL templates</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500" />
          </button>

          <button
            onClick={() => setDownloadsOpen(true)}
            className="w-full flex items-center justify-between bg-neutral-900/90 border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5 text-sky-400" />
              <div className="text-left">
                <div className="text-sm font-bold">Offline Downloads</div>
                <div className="text-[11px] text-neutral-400">{downloads.length} saved items</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500" />
          </button>

          <button
            onClick={() => setAddMediaOpen(true)}
            className="w-full flex items-center justify-between bg-neutral-900/90 border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <Plus className="w-5 h-5 text-amber-400" />
              <div className="text-left">
                <div className="text-sm font-bold">Add Custom Media</div>
                <div className="text-[11px] text-neutral-400">Add direct MP4 stream links</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500" />
          </button>
        </div>
      )}

      {/* FLOATING BOTTOM NAVIGATION BAR (Mobile App Core) */}
      <nav
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        className="fixed bottom-0 inset-x-0 z-40 px-4 pt-2 bg-gradient-to-t from-black via-black/95 to-transparent"
      >
        <div className="flex items-center justify-around bg-neutral-900/90 backdrop-blur-xl border border-white/10 rounded-full py-2 px-3 shadow-2xl">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'search', label: 'Search', icon: Search },
            { id: 'watchlist', label: 'My List', icon: Bookmark },
            { id: 'settings', label: 'Settings', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-full transition-all ${
                  active ? 'text-white' : 'text-neutral-500'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-[#E50914]' : ''}`} />
                <span className="text-[10px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* FULL-SCREEN MOBILE DETAIL SHEET */}
      {detailItem && (
        <div
          onTouchStart={onSheetTouchStart}
          onTouchMove={onSheetTouchMove}
          onTouchEnd={() => onSheetTouchEnd(() => setDetailItem(null))}
          style={{
            transform: sheetDragY ? `translateY(${sheetDragY}px)` : undefined,
            transition: sheetDragY ? 'none' : 'transform 0.22s ease-out',
          }}
          className="fixed inset-0 z-[70] bg-black overflow-y-auto overscroll-contain"
        >
          <div className="relative w-full h-[55vh]">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-10 h-1 rounded-full bg-white/40 pointer-events-none" />
            <img
              src={detailItem.backdrop || detailItem.thumbnail}
              alt={detailItem.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
            <button
              style={{ top: 'max(0.75rem, env(safe-area-inset-top))' }}
              onClick={() => setDetailItem(null)}
              className="absolute left-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => openPlayer(detailItem)}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/90 text-black flex items-center justify-center shadow-2xl active:scale-90 transition-transform"
            >
              <Play className="w-7 h-7 fill-current ml-1" />
            </button>
          </div>

          <div
            style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}
            className="px-5 -mt-8 relative z-10 space-y-4"
          >
            <h2 className="text-3xl font-black tracking-tight">{detailItem.title}</h2>
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-300">
              <span className="bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                {detailItem.rating || '8.5'}
              </span>
              <span>{detailItem.year}</span>
              <span className="border border-white/25 px-1.5 py-0.5 rounded">{detailItem.maturity}</span>
              <span>{detailItem.duration}</span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={() => openPlayer(detailItem)}
                className="flex-1 flex items-center justify-center gap-2 bg-white text-black font-bold text-sm py-3 rounded-full"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Now</span>
              </button>
              <button
                onClick={(e) => toggleMyList(detailItem.id, e)}
                className="w-12 h-12 rounded-full bg-neutral-900 border border-white/15 flex items-center justify-center"
              >
                {myList.includes(detailItem.id) ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
              <button
                onClick={(e) => toggleLike(detailItem.id, e)}
                className={`w-12 h-12 rounded-full bg-neutral-900 border border-white/15 flex items-center justify-center ${
                  likedIds.includes(detailItem.id) ? 'text-[#E50914]' : 'text-white'
                }`}
              >
                <ThumbsUp className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => queueDownload(detailItem, e)}
                className="w-12 h-12 rounded-full bg-neutral-900 border border-white/15 flex items-center justify-center"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">{detailItem.synopsis}</p>

            {detailItem.episodes && detailItem.episodes.length > 0 && (
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <h3 className="text-base font-bold">
                  {detailItem.type === 'manga' ? 'Chapters' : 'Episodes'}
                </h3>
                {detailItem.episodes.map((ep) => {
                  const watched = watchedEpisodes.includes(ep.id);
                  return (
                    <div
                      key={ep.id}
                      onClick={() => openPlayer(detailItem, ep)}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-900 border border-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <Play className="w-4 h-4 text-[#E50914] fill-current" />
                        <span className={`text-sm font-medium ${watched ? 'text-neutral-500 line-through' : ''}`}>
                          {ep.title}
                        </span>
                      </div>
                      <span className="text-xs text-neutral-400">{ep.duration}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* FULLSCREEN VIDEO PLAYER */}
      {playerItem && (
        <div
          ref={playerContainerRef}
          onTouchEnd={onPlayerTouchEnd}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-center touch-manipulation"
        >
          {seekFeedback && (
            <div
              className={`absolute top-1/2 -translate-y-1/2 z-40 px-4 py-2 rounded-full bg-black/75 backdrop-blur-md text-white text-sm font-bold pointer-events-none ${
                seekFeedback.dir === 'left' ? 'left-8' : 'right-8'
              }`}
            >
              {seekFeedback.text}
            </div>
          )}
          {isLoadingTrailer && activeServer === 'trailer' ? (
            <div className="flex flex-col items-center justify-center gap-3 text-white">
              <div className="w-10 h-10 border-4 border-[#E50914] border-t-transparent rounded-full animate-spin" />
              <div className="text-sm text-neutral-300">Loading stream...</div>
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
              onError={() => setPlayerError(true)}
              onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
              onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
              className="w-full h-full object-contain bg-black"
            />
          )}

          {playerError && !playerTrailerKey && !isLoadingTrailer && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 px-6 text-center space-y-4">
              <div className="text-base font-bold">Couldn&apos;t play this video</div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setPlayerError(false);
                    videoRef.current?.load();
                    videoRef.current?.play().catch(() => {});
                  }}
                  className="bg-white text-black font-bold text-xs px-5 py-2.5 rounded-full"
                >
                  Retry
                </button>
                <a
                  href={(playerEpisode && playerEpisode.videoUrl) || playerItem.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-neutral-800 text-white font-bold text-xs px-5 py-2.5 rounded-full"
                >
                  Open Externally
                </a>
              </div>
            </div>
          )}

          {playerControlsVisible && (
            <div
              style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
              className="absolute top-0 inset-x-0 px-4 pb-4 bg-gradient-to-b from-black/90 to-transparent z-30 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={closePlayer}
                    className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="font-bold text-sm truncate max-w-[200px]">{playerItem.title}</div>
                </div>
                <button
                  onClick={closePlayer}
                  className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setActiveServer('trailer')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                    activeServer === 'trailer' ? 'bg-[#E50914] text-white' : 'bg-white/15 text-neutral-200'
                  }`}
                >
                  Official Trailer
                </button>
                <button
                  onClick={() => setActiveServer('direct')}
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                    activeServer === 'direct' ? 'bg-[#E50914] text-white' : 'bg-white/15 text-neutral-200'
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
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                        activeServer === src.id ? 'bg-[#E50914] text-white' : 'bg-white/15 text-neutral-200'
                      }`}
                    >
                      {src.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {!playerTrailerKey && !isLoadingTrailer && playerControlsVisible && (
            <div
              style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
              className="absolute bottom-0 inset-x-0 px-4 pt-6 bg-gradient-to-t from-black/95 to-transparent z-30 space-y-2"
            >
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
                className="w-full accent-[#E50914] h-1.5"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      if (!videoRef.current) return;
                      if (videoRef.current.paused) {
                        videoRef.current.play();
                        setIsPlaying(true);
                      } else {
                        videoRef.current.pause();
                        setIsPlaying(false);
                      }
                    }}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>
                  <button
                    onClick={() => {
                      if (!videoRef.current) return;
                      videoRef.current.muted = !isMuted;
                      setIsMuted(!isMuted);
                    }}
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <span className="text-xs text-neutral-300 tabular-nums">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setSubtitlesOn((s) => !s)}>
                    <Subtitles className={`w-5 h-5 ${subtitlesOn ? 'text-[#E50914]' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      if (!playerContainerRef.current) return;
                      if (!document.fullscreenElement) {
                        playerContainerRef.current.requestFullscreen?.();
                        setIsFullscreen(true);
                      } else {
                        document.exitFullscreen?.();
                        setIsFullscreen(false);
                      }
                    }}
                  >
                    {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SERVERS & SOURCES MODAL */}
      {sourcesOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 flex items-end sm:items-center justify-center p-4"
          onClick={() => setSourcesOpen(false)}
        >
          <div
            className="w-full max-w-md bg-neutral-900 border border-white/10 rounded-3xl p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Servers & Sources</h3>
              <button onClick={() => setSourcesOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {sources.map((src) => (
                <div
                  key={src.id}
                  className="flex items-center justify-between bg-black/60 px-3 py-2.5 rounded-xl"
                >
                  <div>
                    <div className="text-xs font-bold">{src.name}</div>
                    <div className="text-[10px] text-neutral-400 truncate max-w-[200px]">
                      {src.urlTemplate || src.type}
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setSources((prev) =>
                        prev.map((s) => (s.id === src.id ? { ...s, enabled: !s.enabled } : s))
                      )
                    }
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      src.enabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-neutral-400'
                    }`}
                  >
                    {src.enabled ? 'ON' : 'OFF'}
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
                  {
                    id: `src-${Date.now()}`,
                    name: newSourceName.trim(),
                    type: 'Custom Server',
                    urlTemplate: newSourceTemplate.trim(),
                    enabled: true,
                  },
                ]);
                setNewSourceName('');
                setNewSourceTemplate('');
                showToast('Server added!');
              }}
              className="space-y-2.5 pt-2 border-t border-white/10"
            >
              <input
                type="text"
                value={newSourceName}
                onChange={(e) => setNewSourceName(e.target.value)}
                placeholder="Server name (e.g. Server 1)"
                className="w-full bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white outline-none"
              />
              <input
                type="url"
                value={newSourceTemplate}
                onChange={(e) => setNewSourceTemplate(e.target.value)}
                placeholder="Embed URL with {type} and {id}"
                className="w-full bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white outline-none"
              />
              <button
                type="submit"
                className="w-full bg-[#E50914] text-white font-bold text-xs py-2.5 rounded-xl"
              >
                Add Server
              </button>
            </form>
          </div>
        </div>
      )}

      {/* OFFLINE DOWNLOADS SHEET */}
      {downloadsOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 flex items-end justify-center"
          onClick={() => setDownloadsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-neutral-900 border-t border-white/10 rounded-t-3xl p-5 max-h-[75vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Offline Downloads</h3>
              <button onClick={() => setDownloadsOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {downloads.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No downloads saved yet.</p>
            ) : (
              downloads.map((d) => (
                <div key={d.id} className="flex items-center gap-3 bg-black/60 p-2.5 rounded-2xl">
                  <img src={d.thumbnail} alt={d.title} className="w-12 h-16 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{d.title}</div>
                    <div className="text-xs text-neutral-400">{d.duration}</div>
                  </div>
                  <button
                    onClick={() => setDownloads((prev) => prev.filter((item) => item.id !== d.id))}
                    className="p-2 text-neutral-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ADD CUSTOM MEDIA SHEET */}
      {addMediaOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 flex items-end justify-center"
          onClick={() => setAddMediaOpen(false)}
        >
          <form
            onSubmit={handleAddMedia}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-neutral-900 border-t border-white/10 rounded-t-3xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-lg font-bold">Add Custom Media</h3>
              <button type="button" onClick={() => setAddMediaOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Title *"
              className="w-full bg-black border border-white/15 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
            <div className="flex gap-2">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="flex-1 bg-black border border-white/15 rounded-xl px-3 py-2.5 text-sm outline-none"
              >
                <option value="movie">Movie</option>
                <option value="series">TV Show</option>
                <option value="anime">Anime</option>
                <option value="manga">Manga</option>
              </select>
              <input
                type="number"
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                className="w-24 bg-black border border-white/15 rounded-xl px-3 py-2.5 text-sm outline-none"
              />
            </div>
            <input
              type="url"
              required
              value={newVideoUrl}
              onChange={(e) => setNewVideoUrl(e.target.value)}
              placeholder="Direct MP4 URL *"
              className="w-full bg-black border border-white/15 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
            <input
              type="url"
              value={newThumbnail}
              onChange={(e) => setNewThumbnail(e.target.value)}
              placeholder="Poster URL (optional)"
              className="w-full bg-black border border-white/15 rounded-xl px-3 py-2.5 text-sm outline-none"
            />
            <button
              type="submit"
              className="w-full bg-[#E50914] text-white font-bold text-sm py-3 rounded-full"
            >
              Add to Library
            </button>
          </form>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div
          style={{ bottom: 'calc(5rem + env(safe-area-inset-bottom))' }}
          className="fixed left-1/2 -translate-x-1/2 z-[120] bg-neutral-800 border border-white/15 px-5 py-2 rounded-full text-xs font-semibold text-white shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
