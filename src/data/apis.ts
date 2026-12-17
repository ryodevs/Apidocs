/**
 * ============================================================
 *  apis.ts — File konfigurasi API NoyaAPI
 * ============================================================
 *  Cara nambahin endpoint baru:
 *  1. Tambah object baru ke array `endpoints` di bawah
 *  2. Isi semua field (id, method, path, title, category, dst.)
 *  3. responseType: 'text' untuk teks biasa, 'image' untuk endpoint
 *     yang result-nya URL gambar (auto tampil preview pas di-execute)
 *  4. Simpan file → langsung ke-render di halaman Docs
 * ============================================================
 */

export interface EndpointParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
  placeholder?: string;
}

export interface Endpoint {
  id: string;
  method: 'GET' | 'POST';
  path: string;
  title: string;
  category: string;
  description: string;
  responseType: 'text' | 'image';
  params: EndpointParam[];
  example: { request: string; response: object };
}

export const endpoints: Endpoint[] = [
  // ── Image Tools ───────────────────────────────────────────
  {
    id: 'brat',
    method: 'GET',
    path: '/api/brat',
    title: 'Brat Maker',
    category: 'Image Tools',
    responseType: 'image',
    description:
      'Generate a brat-style image with custom text. Returns a brat aesthetic image with your text — popular for memes and social media content.',
    params: [
      { name: 'text', type: 'string', required: true, description: 'Text to display on the brat image', placeholder: 'brat summer' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/brat?text=brat%20summer`,
      response: {
        status: 200,
        creator: 'NoyaAPI',
        result: 'data:image/svg+xml;base64,...',
      },
    },
  },
  {
    id: 'font',
    method: 'GET',
    path: '/api/font',
    title: 'Font Generator',
    category: 'Image Tools',
    responseType: 'text',
    description:
      'Convert text to different Unicode font styles (script, bold, normal). Perfect for social media bios, captions, and creative text.',
    params: [
      { name: 'text', type: 'string', required: true, description: 'Text to convert to fancy font', placeholder: 'Hello World' },
      { name: 'style', type: 'string', required: false, description: 'Font style: normal, script, or bold', placeholder: 'script' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/font?text=Hello%20World&style=script`,
      response: { status: 200, creator: 'NoyaAPI', result: '𝗛𝗲𝗹𝗹𝗼 𝗪𝗼𝗿𝗹𝗱', style: 'script', original: 'Hello World' },
    },
  },
  {
    id: 'meme',
    method: 'GET',
    path: '/api/meme',
    title: 'Meme Generator',
    category: 'Image Tools',
    responseType: 'image',
    description: 'Generate meme image with top and bottom text using memegen.link templates.',
    params: [
      { name: 'top', type: 'string', required: false, description: 'Top text', placeholder: 'when you' },
      { name: 'bottom', type: 'string', required: false, description: 'Bottom text', placeholder: 'code works' },
      { name: 'template', type: 'string', required: false, description: 'Template id (drake, distracted, etc)', placeholder: 'drake' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/meme?top=when%20you&bottom=code%20works`,
      response: { status: 200, creator: 'NoyaAPI', result: 'data:image/png;base64,...' },
    },
  },
  {
    id: 'pet',
    method: 'GET',
    path: '/api/pet',
    title: 'Random Pet',
    category: 'Image Tools',
    responseType: 'image',
    description:
      'Get a random pet image (cat or dog). Useful for cute content or testing image endpoints.',
    params: [{ name: 'type', type: 'string', required: false, description: 'Pet type: cat or dog', placeholder: 'dog' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/pet?type=dog`,
      response: { status: 200, creator: 'NoyaAPI', result: 'data:image/png;base64,....' },
    },
  },

  // ── Tools ────────────────────────────────────────────────
  {
    id: 'exchange',
    method: 'GET',
    path: '/api/exchange',
    title: 'Currency Exchange',
    category: 'Tools',
    responseType: 'text',
    description:
      'Convert between different currencies. Uses open.er-api.com (free, no API key required). Formerly exchangerate.host.',
    params: [
      { name: 'from', type: 'string', required: true, description: 'Source currency code (e.g. usd, idr, eur)', placeholder: 'usd' },
      { name: 'to', type: 'string', required: true, description: 'Target currency code (e.g. usd, idr, eur)', placeholder: 'idr' },
      { name: 'amount', type: 'string', required: false, description: 'Amount to convert', placeholder: '1' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/exchange?from=usd&to=idr&amount=1`,
      response: { status: 200, creator: 'NoyaAPI', result: 18392.3963, from: 'usd', to: 'idr', amount: 1, date: 'Thu, 17 Dec 2026 00:02:32 +0000' },
    },
  },
  {
    id: 'geolocation',
    method: 'GET',
    path: '/api/geolocation',
    title: 'Geolocation',
    category: 'Tools',
    responseType: 'text',
    description:
      'Get geolocation information (country, city, ISP) from an IP address. Defaults to visitor IP if not specified.',
    params: [{ name: 'ip', type: 'string', required: false, description: 'IP address to lookup. Default: visitor IP', placeholder: '8.8.8.8' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/geolocation?ip=8.8.8.8`,
      response: { status: 200, creator: 'NoyaAPI', result: { ip: '8.8.8.8', country: 'United States', region: 'Virginia', city: 'Ashburn', lat: 39.03, lon: -77.5, isp: 'Google LLC', timezone: 'America/New_York' } },
    },
  },
  {
    id: 'hadith',
    method: 'GET',
    path: '/api/hadith',
    title: 'Hadith',
    category: 'Islamic',
    responseType: 'text',
    description: 'Get hadith by book and number. Books: bukhari, muslim, abu-daud, tirmidzi, nasai, ibn-majah, ahmad.',
    params: [
      { name: 'book', type: 'string', required: false, description: 'Hadith book', placeholder: 'bukhari' },
      { name: 'number', type: 'string', required: false, description: 'Hadith number', placeholder: '1' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/hadith?book=bukhari&number=1`,
      response: { status: 200, creator: 'NoyaAPI', result: { book: 'bukhari', number: '1', arab: 'Narrated \'Umar bin Al-Khattab: I heard Allah\'s Messenger (ﷺ) saying, "The reward of deeds depends upon the intentions', indonesian: 'Bal amaliya biiniyat." } },
    },
  },
  {
    id: 'metadata',
    method: 'GET',
    path: '/api/metadata',
    title: 'URL Metadata',
    category: 'Tools',
    responseType: 'text',
    description:
      'Extract title, description, and image from any URL (useful for link previews).',
    params: [{ name: 'url', type: 'string', required: true, description: 'URL to scrape metadata from', placeholder: 'https://example.com' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/metadata?url=https://example.com`,
      response: { status: 200, creator: 'NoyaAPI', result: { title: 'Example Domain', description: '', image: '', type: '', url: 'https://example.com' } },
    },
  },
  {
    id: 'news',
    method: 'GET',
    path: '/api/news',
    title: 'News Search',
    category: 'Tools',
    responseType: 'text',
    description: 'Search latest news by keyword. Returns Indonesian news or HackerNews fallback.',
    params: [{ name: 'q', type: 'string', required: false, description: 'Search query', placeholder: 'teknologi' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/news?q=teknologi`,
      response: { status: 200, creator: 'NoyaAPI', result: [{ title: 'AirNav Indonesia perkuat lalu lintas penerbangan jelang nataru', link: 'https://www.antaranews.com/berita/5925923/airnav-indonesia-perkuat-lalu-lintas-penerbangan-jelang-nataru', points: 0, author: 'Antara' }] },
    },
  },
  {
    id: 'proxy',
    method: 'GET',
    path: '/api/proxy',
    title: 'Proxy',
    category: 'Tools',
    responseType: 'text',
    description:
      'Proxy endpoint that fetches any URL with custom headers. Useful for bypassing CORS or accessing remote resources.',
    params: [{ name: 'url', type: 'string', required: true, description: 'URL to proxy', placeholder: 'https://example.com' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/proxy?url=https://example.com/favicon.ico`,
      response: { status: 200, creator: 'NoyaAPI', result: 'data:... (buffer contents)' },
    },
  },
  {
    id: 'qr',
    method: 'GET',
    path: '/api/qr',
    title: 'QR Code Generator',
    category: 'Image Tools',
    responseType: 'image',
    description: 'Generate a QR code image from any text or URL. Returns a direct link to the generated QR code image.',
    params: [{ name: 'text', type: 'string', required: true, description: 'Text or URL to encode in the QR code', placeholder: 'https://ryodev.my.id' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/qr?text=https://ryodev.my.id`,
      response: { status: 200, creator: 'NoyaAPI', result: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsAQMAAABDsxw2AAAABlBMVEX///8AAABVwtN+AAAACXBIWXMAAA7EAAAOxAGVKw4bAAABOElEQVRoge3avRGDMAwFYOVcuGSEjMJoMF' },
    },
  },
  {
    id: 'quran',
    method: 'GET',
    path: '/api/quran',
    title: 'Al-Quran',
    category: 'Islamic',
    responseType: 'text',
    description: 'Get Quran chapter info or specific ayah with translation and audio. Use surah (1-114) and optional ayah.',
    params: [
      { name: 'surah', type: 'string', required: true, description: 'Surah number 1-114', placeholder: '1' },
      { name: 'ayah', type: 'string', required: false, description: 'Ayah number (empty = surah info)', placeholder: '5' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/quran?surah=1&ayah=1`,
      response: { status: 200, creator: 'NoyaAPI', result: { surah: 1, ayah: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', translation: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.', audio: 'https://api.ryodev.my.id/api/quran?surah=1' } },
    },
  },
  {
    id: 'shortlink',
    method: 'GET',
    path: '/api/shortlink',
    title: 'URL Shortener',
    category: 'Tools',
    responseType: 'text',
    description: 'Shorten any long URL using is.gd and tinyurl fallback. Returns short URL.',
    params: [{ name: 'url', type: 'string', required: true, description: 'Long URL to shorten', placeholder: 'https://example.com/very/long/url' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/shortlink?url=https://example.com`,
      response: { status: 200, creator: 'NoyaAPI', result: { original: 'https://example.com', short: 'https://tinyurl.com/peakb' } },
    },
  },
  {
    id: 'spotify',
    method: 'GET',
    path: '/api/spotify',
    title: 'Spotify Info',
    category: 'Downloader',
    responseType: 'text',
    description: 'Get Spotify track metadata (title, artist, thumbnail, embed) from a Spotify URL. Uses public oEmbed, no API key required.',
    params: [{ name: 'url', type: 'string', required: true, description: 'Spotify track/album/playlist URL', placeholder: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/spotify?url=https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT`,
      response: { status: 200, creator: 'NoyaAPI', result: { id: '4cOdK2wGLETKBW3PvgPWqT', url: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT', type: 'rich', title: 'Never Gonna Give You Up', provider_name: 'Spotify', provider_url: 'https://open.spotify.com', thumbnail_url: 'https://i.scdn.co/image/ab67656300002095635716bb3066a512d05b55f3751a4dd8ea75a', thumbnail_width: 300, thumbnail_height: 300, width: null, height: null, html: null } },
    },
  },
  {
    id: 'tts',
    method: 'GET',
    path: '/api/tts',
    title: 'Text to Speech',
    category: 'Audio Tools',
    responseType: 'text',
    description: 'Convert text to speech audio (Google TTS). Supports lang codes: id, en, ja, ko, etc. Returns base64 audio.',
    params: [
      { name: 'text', type: 'string', required: true, description: 'Text to convert', placeholder: 'Halo dunia' },
      { name: 'lang', type: 'string', required: false, description: 'Language code', placeholder: 'id' },
    ],
    example: {
      request: `GET https://api.ryodev.my.id/api/tts?text=Halo%20dunia&lang=id`,
      response: { status: 200, creator: 'NoyaAPI', result: 'data:audio/mpeg;base64,//OExAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' },
    },
  },
  {
    id: 'twitter',
    method: 'GET',
    path: '/api/twitter',
    title: 'Twitter / X Downloader',
    category: 'Downloader',
    responseType: 'text',
    description: 'Fetch tweet data and download media (photos and videos) from Twitter/X posts. Supports both twitter.com and x.com URLs.',
    params: [{ name: 'url', type: 'string', required: true, description: 'Tweet URL', placeholder: 'https://x.com/jack/status/20' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/twitter?url=https://x.com/jack/status/20`,
      response: { status: 200, creator: 'NoyaAPI', result: { id: '20', url: 'https://x.com/jack/status/20', text: 'just setting up my twttr', author: { name: 'jack', screen_name: 'jack', url: 'https://x.com/jack', avatar: null }, replies: 0, retweets: 0, likes: 0, created_at: 'Mon Jan 26 20:19:24 +0000 2009', photos: [], videos: [] } },
    },
  },
  {
    id: 'upload',
    method: 'POST',
    path: '/api/upload',
    title: 'Image to URL',
    category: 'Image Tools',
    responseType: 'text',
    description: 'Upload an image from your device and receive a permanent shareable URL. Uses tmpfiles.org and catbox.moe fallbacks.',
    params: [],
    example: {
      request: `POST https://api.ryodev.my.id/api/upload\nContent-Type: multipart/form-data\n\nfile=<image file>`,
      response: { status: 200, creator: 'NoyaAPI', result: 'https://files.catbox.moe/3b9ocu.txt' },
    },
  },
  {
    id: 'youtube',
    method: 'GET',
    path: '/api/youtube',
    title: 'YouTube Downloader',
    category: 'Downloader',
    responseType: 'text',
    description: 'Get YouTube video metadata and download links. Supports shorts and regular videos.',
    params: [{ name: 'url', type: 'string', required: true, description: 'YouTube URL or video ID', placeholder: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }],
    example: {
      request: `GET https://api.ryodev.my.id/api/youtube?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ`,
      response: { status: 200, creator: 'NoyaAPI', result: { title: 'Rick Astley - Never Gonna Give You Up (Official Video) (4K Remaster)', author: 'Rick Astley', thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg' } },
    },
  },

  // ── Endpoint yang sudah dihapus dari routing (akan 404) ──────
  // Endpoint berikut ini sudah DISERAP dari HANDLERS di backend NoyaAPI:
  // dan kini mengembalikan 404 "Endpoint not found" jika dipanggil:
  // - ai-image
  // - anime
  // - facebook
  // - gemini
  // - gpt
  // - instagram
  // - summarize
  // - translator
  // - tiktok
  // - weather
  // - remini
];