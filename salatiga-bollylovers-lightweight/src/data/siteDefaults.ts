export interface SiteConfig {
  communityName: string;
  shortName: string;
  slogan: string;
  heroDescription: string;
  location: string;
  focus: string;
  activitiesSummary: string;
  aboutDescription: string;
  logoUrl: string;
  logoIsCustom: boolean;
  heroBackdropUrl: string;
  aboutImageUrl: string;
  whatsappNumber: string;
  whatsappMessage: string;
  whatsappCommunityNumber: string;
  whatsappCommunityMessage: string;
  tiktokHandle: string;
  tiktokUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  classTitle: string;
  classFee: string;
  classRegistration: string;
  classSchedule: string;
  classHeadline: string;
  classDescription: string;
  contactHeadline: string;
  footerDescription: string;
}

export interface ActivityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  imageUrl: string;
  isPlaceholderVisual?: boolean;
  span?: 'wide' | 'normal';
}

export type GalleryCategory =
  | 'Latihan Tari'
  | 'Penampilan'
  | 'Anggota'
  | 'Kebersamaan'
  | 'Kostum India'
  | 'Video';

export type GallerySize = 'featured' | 'wide' | 'tall' | 'standard';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  posterUrl?: string;
  size: GallerySize;
  dateLabel: string;
  isPlaceholder: boolean;
}

export interface CommunityValue {
  number: string;
  title: string;
  description: string;
}

export const ASSET_PATHS = {
  logo: '/src/assets/images/sbc_royal_logo_1796631650200.jpg',
  heroStage: '/src/assets/images/hero_bollywood_stage_1796631652900.jpg',
  aboutArch: '/src/assets/images/about_community_arch_1796631653772.jpg',
  practice: '/src/assets/images/activity_dance_practice_1796631654326.jpg',
  performance: '/src/assets/images/activity_stage_performance_1796631655623.jpg',
  costume: '/src/assets/images/activity_indian_costume_1796631656137.jpg',
} as const;

export const WHATSAPP_PLACEHOLDER = '[MASUKKAN NOMOR WHATSAPP ADMIN]';
export const INSTAGRAM_PLACEHOLDER = '[MASUKKAN LINK INSTAGRAM KOMUNITAS]';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  communityName: 'SALATIGA BOLLYLOVERS COMMUNITY',
  shortName: 'Salatiga Bollylovers',
  slogan: 'One Community, One Passion, Endless Dance.',
  heroDescription:
    'Selamat datang di Salatiga Bollylovers Community. Wadah kebersamaan bagi para pecinta budaya India dan seni tari Bollywood untuk belajar, berkarya, mengekspresikan diri, serta mempererat persaudaraan melalui tarian.',
  location: 'Kota Salatiga, Jawa Tengah',
  focus: 'Seni tari Bollywood dan pengenalan budaya India',
  activitiesSummary: 'Latihan tari, kelas tari, penampilan, dan dokumentasi kegiatan komunitas',
  aboutDescription:
    'Salatiga Bollylovers Community merupakan komunitas yang dibentuk atas dasar kecintaan terhadap budaya India, khususnya seni tari Bollywood. Komunitas ini menjadi tempat bagi masyarakat untuk menyalurkan minat dan bakat, belajar menari, menjalin hubungan sosial, serta mengembangkan kreativitas dalam suasana kekeluargaan.',
  logoUrl: ASSET_PATHS.logo,
  logoIsCustom: false,
  heroBackdropUrl: ASSET_PATHS.heroStage,
  aboutImageUrl: ASSET_PATHS.aboutArch,
  whatsappNumber: '081228472306',
  whatsappMessage:
    'Halo Admin Salatiga Bollylovers Community. Saya tertarik untuk mengikuti kelas tari Bollywood. Saya ingin mengetahui informasi lebih lanjut mengenai jadwal dan pendaftaran kelas tari. Terima kasih.',
  whatsappCommunityNumber: '082322778440',
  whatsappCommunityMessage:
    'Halo Admin Salatiga Bollylovers Community. Saya tertarik untuk bergabung menjadi anggota komunitas Salatiga Bollylovers Community. Saya ingin mengetahui informasi lebih lanjut mengenai pendaftaran dan kegiatan komunitas. Terima kasih.',
  tiktokHandle: 'Bollylovers_Salatiga (@bollylovers_salatiga1)',
  tiktokUrl: 'https://www.tiktok.com/@bollylovers_salatiga1?_r=1&_t=ZS-9C1vyeYWemd',
  instagramHandle: '@bollylovers_salatiga',
  instagramUrl: 'https://www.instagram.com/bollylovers_salatiga?lqvp=MTdyYXMwZTNteTB3aw==',
  classTitle: 'Kelas Tari Bollywood',
  classFee: 'Rp25.000 per pertemuan',
  classRegistration: 'Melalui WhatsApp admin',
  classSchedule: 'Hubungi admin untuk informasi jadwal terbaru',
  classHeadline: "LET'S DANCE WITH US!",
  classDescription:
    'Ingin belajar tari Bollywood dan menjadi bagian dari keluarga Salatiga Bollylovers Community? Kami terbuka bagi siapa saja yang ingin belajar, mengembangkan bakat, dan menikmati keseruan menari bersama.',
  contactHeadline: 'Follow Us and Be Part of Our Journey!',
  footerDescription:
    'Komunitas pecinta budaya India dan seni tari Bollywood di Kota Salatiga, Jawa Tengah. Belajar, berkarya, dan mempererat persaudaraan melalui keindahan gerak tari.',
};

export const COMMUNITY_VALUES: CommunityValue[] = [
  {
    number: '01',
    title: 'Kekeluargaan',
    description: 'Suasana hangat dan saling mendukung bagi setiap anggota, baik pemula maupun berpengalaman.',
  },
  {
    number: '02',
    title: 'Kebersamaan',
    description: 'Tumbuh dan berkarya bersama melalui latihan rutin serta berbagai momen komunitas.',
  },
  {
    number: '03',
    title: 'Kreativitas',
    description: 'Ruang berekspresi dalam koreografi, busana, dan pertunjukan Bollywood yang artistik.',
  },
  {
    number: '04',
    title: 'Solidaritas',
    description: 'Saling menghargai, menjaga kekompakan tim, dan mempererat persaudaraan lintas latar belakang.',
  },
  {
    number: '05',
    title: 'Cinta Budaya',
    description: 'Melestarikan apresiasi terhadap kekayaan musik, busana, dan seni tari India.',
  },
];

export const DEFAULT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    number: '01',
    title: 'Latihan dan Persiapan Tari',
    description:
      'Dokumentasi anggota Salatiga Bollylovers Community dalam kegiatan tari dan persiapan bersama.',
    imageUrl: '/media/latihan-komunitas.jpg',
    isPlaceholderVisual: false,
    span: 'wide',
  },
  {
    id: 'act-2',
    number: '02',
    title: 'Kebersamaan Komunitas',
    description:
      'Momen kebersamaan anggota dalam kegiatan komunitas di ruang terbuka.',
    imageUrl: '/media/kebersamaan-komunitas.jpg',
    isPlaceholderVisual: false,
    span: 'normal',
  },
  {
    id: 'act-3',
    number: '03',
    title: 'Penampilan dan Busana Bollywood',
    description:
      'Dokumentasi anggota dengan busana penuh warna dalam kegiatan seni dan budaya.',
    imageUrl: '/media/kostum-bollywood.jpg',
    isPlaceholderVisual: false,
    span: 'normal',
  },
  {
    id: 'act-4',
    number: '04',
    title: 'Potret Anggota Komunitas',
    description:
      'Potret anggota Salatiga Bollylovers Community dalam kegiatan bersama.',
    imageUrl: '/media/anggota-komunitas.jpg',
    isPlaceholderVisual: false,
    span: 'normal',
  },
  {
    id: 'act-5',
    number: '05',
    title: 'Dokumentasi Kebersamaan Anggota',
    description:
      'Momen kebersamaan anggota yang terdokumentasi di depan Klinik Pratama Bening’s.',
    imageUrl: '/media/komunitas-di-klinik-bening.jpg',
    isPlaceholderVisual: false,
    span: 'normal',
  },
];

export const GALLERY_CATEGORIES: Array<'Semua' | GalleryCategory> = [
  'Semua',
  'Latihan Tari',
  'Penampilan',
  'Anggota',
  'Kebersamaan',
  'Kostum India',
  'Video',
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Latihan dan Kegiatan Tari',
    caption:
      'Dokumentasi anggota Salatiga Bollylovers Community dalam kegiatan tari dan persiapan bersama.',
    category: 'Latihan Tari',
    mediaType: 'image',
    mediaUrl: '/media/latihan-komunitas.jpg',
    size: 'featured',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-2',
    title: 'Penampilan dan Busana Bollywood',
    caption:
      'Dokumentasi anggota dengan busana Bollywood dalam kegiatan seni dan budaya.',
    category: 'Kostum India',
    mediaType: 'image',
    mediaUrl: '/media/kostum-bollywood.jpg',
    size: 'tall',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-3',
    title: 'Potret Anggota Komunitas',
    caption:
      'Potret anggota Salatiga Bollylovers Community dalam kegiatan bersama.',
    category: 'Anggota',
    mediaType: 'image',
    mediaUrl: '/media/anggota-komunitas.jpg',
    size: 'standard',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-4',
    title: 'Kebersamaan di Area Taman',
    caption:
      'Momen anggota Salatiga Bollylovers Community berkumpul dan berfoto bersama di area taman.',
    category: 'Kebersamaan',
    mediaType: 'image',
    mediaUrl: '/media/kebersamaan-taman.jpg',
    size: 'tall',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-7',
    title: 'Kebersamaan di Ruang Terbuka',
    caption:
      'Dokumentasi kebersamaan anggota di area terbuka dengan suasana yang hangat dan akrab.',
    category: 'Kebersamaan',
    mediaType: 'image',
    mediaUrl: '/media/kebersamaan-area-terbuka.jpg',
    size: 'tall',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-5',
    title: 'Dokumentasi Penampilan Komunitas',
    caption:
      'Foto dokumentasi anggota Salatiga Bollylovers Community di depan Klinik Pratama Bening’s.',
    category: 'Penampilan',
    mediaType: 'image',
    mediaUrl: '/media/komunitas-di-klinik-bening.jpg',
    size: 'standard',
    dateLabel: 'Dokumentasi komunitas',
    isPlaceholder: false,
  },
  {
    id: 'gal-6',
    title: 'Video Dokumentasi Penampilan',
    caption:
      'Video dokumentasi penampilan Salatiga Bollylovers Community.',
    category: 'Video',
    mediaType: 'video',
    mediaUrl: '/media/video-dokumentasi-penampilan.mp4',
    posterUrl: '/media/poster-video-penampilan.jpg',
    size: 'standard',
    dateLabel: 'Video dokumentasi',
    isPlaceholder: false,
  },
];

export const STORAGE_KEYS = {
  config: 'sbc_site_config_v1',
  aboutValues: 'sbc_about_values_v1',
  activities: 'sbc_activities_v1',
  gallery: 'sbc_gallery_v1',
} as const;

export function buildWhatsAppUrl(rawNumber: string, message: string): {
  url: string;
  isConfigured: boolean;
  displayNumber: string;
} {
  const digits = rawNumber.replace(/\D/g, '');
  const isConfigured = digits.length >= 9 && !rawNumber.includes('MASUKKAN');
  const encoded = encodeURIComponent(message);

  if (!isConfigured) {
    return {
      url: `https://wa.me/?text=${encoded}`,
      isConfigured: false,
      displayNumber: WHATSAPP_PLACEHOLDER,
    };
  }

  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const localDigits = normalized.startsWith('62') ? `0${normalized.slice(2)}` : digits;
  const displayNumber =
    localDigits.length === 12
      ? `${localDigits.slice(0, 4)}-${localDigits.slice(4, 8)}-${localDigits.slice(8)}`
      : localDigits.length === 11
        ? `${localDigits.slice(0, 4)}-${localDigits.slice(4, 7)}-${localDigits.slice(7)}`
        : localDigits;

  return {
    url: `https://wa.me/${normalized}?text=${encoded}`,
    isConfigured: true,
    displayNumber,
  };
}

export function isInstagramConfigured(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes('MASUKKAN') &&
    (trimmed.startsWith('http://') || trimmed.startsWith('https://'))
  );
}

export function parseYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        return url;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
      }
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSiteConfig(): SiteConfig {
  const saved = loadFromStorage<Partial<SiteConfig>>(STORAGE_KEYS.config, {});
  const merged: SiteConfig = { ...DEFAULT_SITE_CONFIG, ...saved };

  if (!merged.whatsappNumber || merged.whatsappNumber.includes('MASUKKAN')) {
    merged.whatsappNumber = DEFAULT_SITE_CONFIG.whatsappNumber;
  }
  if (!merged.whatsappCommunityNumber || merged.whatsappCommunityNumber.includes('MASUKKAN')) {
    merged.whatsappCommunityNumber = DEFAULT_SITE_CONFIG.whatsappCommunityNumber;
  }
  if (!merged.whatsappCommunityMessage) {
    merged.whatsappCommunityMessage = DEFAULT_SITE_CONFIG.whatsappCommunityMessage;
  }
  if (!merged.instagramUrl || merged.instagramUrl.includes('MASUKKAN')) {
    merged.instagramUrl = DEFAULT_SITE_CONFIG.instagramUrl;
  }
  if (saved.tiktokUrl === 'https://www.tiktok.com/@bollylovers_salatiga1') {
    merged.tiktokUrl = DEFAULT_SITE_CONFIG.tiktokUrl;
    merged.tiktokHandle = DEFAULT_SITE_CONFIG.tiktokHandle;
  }

  return merged;
}

export function saveToStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
