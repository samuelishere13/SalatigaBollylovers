import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Contact,
  Eye,
  FileImage,
  FileVideo,
  Images,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  COMMUNITY_VALUES,
  DEFAULT_ACTIVITIES,
  DEFAULT_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  STORAGE_KEYS,
  loadFromStorage,
  loadSiteConfig,
  saveToStorage,
  type ActivityItem,
  type CommunityValue,
  type GalleryItem,
  type SiteConfig,
} from '../data/siteDefaults';
import { resolveMediaUrl, saveMediaFile } from '../data/mediaStorage';

const PASSWORD_KEY = 'sbc_admin_password_hash_v1';
const SESSION_KEY = 'sbc_admin_session_v1';

type AdminTab = 'about' | 'activities' | 'gallery' | 'registration' | 'contact';

const TABS: Array<{ id: AdminTab; label: string; description: string; icon: React.ReactNode }> = [
  { id: 'about', label: 'Tentang Kami', description: 'Profil dan informasi komunitas', icon: <Users size={18} /> },
  { id: 'activities', label: 'Kegiatan', description: 'Daftar dokumentasi kegiatan', icon: <CalendarDays size={18} /> },
  { id: 'gallery', label: 'Galeri', description: 'Foto dan video komunitas', icon: <Images size={18} /> },
  { id: 'registration', label: 'Pendaftaran', description: 'Informasi kelas dan WhatsApp', icon: <ClipboardList size={18} /> },
  { id: 'contact', label: 'Kontak', description: 'Media sosial dan informasi kontak', icon: <Contact size={18} /> },
];

async function hashPassword(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function InputField({
  label,
  value,
  onChange,
  hint,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[#F3D98B]">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-sm border border-[#D4AF37]/30 bg-[#0B0809] px-3.5 py-3 text-sm text-[#F5EFE6] outline-none transition focus:border-[#F3D98B] focus:ring-2 focus:ring-[#D4AF37]/15"
      />
      {hint && <span className="block text-xs leading-relaxed text-[#AFA194]">{hint}</span>}
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  hint,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  rows?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-[#F3D98B]">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        className="w-full resize-y rounded-sm border border-[#D4AF37]/30 bg-[#0B0809] px-3.5 py-3 text-sm leading-relaxed text-[#F5EFE6] outline-none transition focus:border-[#F3D98B] focus:ring-2 focus:ring-[#D4AF37]/15"
      />
      {hint && <span className="block text-xs leading-relaxed text-[#AFA194]">{hint}</span>}
    </label>
  );
}


function MediaUploadField({
  label,
  value,
  onChange,
  kind,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  kind: 'image' | 'video';
  hint?: string;
}) {
  const [previewUrl, setPreviewUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    resolveMediaUrl(value)
      .then((url) => { if (active) setPreviewUrl(url); })
      .catch(() => { if (active) setPreviewUrl(''); });
    return () => { active = false; };
  }, [value]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    setError('');
    const maxBytes = kind === 'image' ? 15 * 1024 * 1024 : 100 * 1024 * 1024;
    if (kind === 'image' && !file.type.startsWith('image/')) {
      setError('Pilih file foto, misalnya JPG, PNG, atau WEBP.');
      input.value = '';
      return;
    }
    if (kind === 'video' && !['video/mp4', 'video/webm'].includes(file.type)) {
      setError('Pilih video berformat MP4 atau WEBM agar dapat diputar di website.');
      input.value = '';
      return;
    }
    if (file.size > maxBytes) {
      setError(kind === 'image' ? 'Ukuran foto maksimal 15 MB.' : 'Ukuran video maksimal 100 MB.');
      input.value = '';
      return;
    }

    setUploading(true);
    try {
      const mediaReference = await saveMediaFile(file);
      onChange(mediaReference);
      setFileName(file.name);
    } catch (uploadError) {
      const message = uploadError instanceof Error ? uploadError.message : 'Terjadi kesalahan saat mengunggah file.';
      setError(`${message} Pastikan ruang penyimpanan browser masih tersedia.`);
    } finally {
      setUploading(false);
      input.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-[#F3D98B]">{label}</span>
      <div className="rounded-sm border border-dashed border-[#D4AF37]/35 bg-black/20 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className={`inline-flex cursor-pointer items-center gap-2 rounded-sm bg-royal-gold px-4 py-2.5 text-sm font-semibold text-[#140C07] transition hover:brightness-110 ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
            {kind === 'image' ? <FileImage size={17} /> : <FileVideo size={17} />}
            {uploading ? 'Mengunggah…' : value ? 'Ganti file' : kind === 'image' ? 'Upload foto' : 'Upload video'}
            <input
              type="file"
              accept={kind === 'image' ? 'image/*' : 'video/mp4,video/webm'}
              onChange={handleFileChange}
              disabled={uploading}
              className="sr-only"
            />
          </label>
          {value && (
            <button
              type="button"
              onClick={() => { onChange(''); setFileName(''); setError(''); }}
              className="inline-flex items-center gap-1.5 text-xs text-red-300 hover:text-red-200"
            >
              <Trash2 size={14} /> Hapus file
            </button>
          )}
          {uploading && <span className="text-xs text-[#D7C8B5]">Menyimpan file ke browser…</span>}
        </div>

        {value && previewUrl && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            {kind === 'image' ? (
              <img src={previewUrl} alt="Pratinjau foto yang diunggah" className="h-32 w-32 rounded-sm border border-white/10 bg-black object-contain" />
            ) : (
              <video src={previewUrl} controls playsInline className="h-32 w-56 rounded-sm border border-white/10 bg-black object-contain" />
            )}
            <div className="min-w-0">
              <p className="break-all text-xs font-medium text-[#F5EFE6]">{fileName || 'Media terpilih'}</p>
              <p className="mt-1 text-xs text-emerald-300">File sudah diunggah. Klik “Simpan Perubahan” untuk menerapkannya.</p>
            </div>
          </div>
        )}
        {!value && <p className="mt-3 text-xs text-[#AFA194]">Belum ada file dipilih.</p>}
        {hint && <p className="mt-2 text-xs leading-relaxed text-[#AFA194]">{hint}</p>}
        <p className="mt-2 text-[11px] leading-relaxed text-[#887B71]">Foto maksimal 15 MB. Video MP4/WEBM maksimal 100 MB. File disimpan di penyimpanan browser ini.</p>
        {error && <p role="alert" className="mt-2 text-xs text-red-300">{error}</p>}
      </div>
    </div>
  );
}

function SectionCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-sm border border-[#D4AF37]/20 bg-[#130D0F] p-5 sm:p-6">
      <div className="mb-5 border-b border-[#D4AF37]/15 pb-4">
        <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">{title}</h3>
        {description && <p className="mt-1 text-xs leading-relaxed text-[#AFA194]">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export default function AdminApp() {
  const [passwordHash, setPasswordHash] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('about');
  const [config, setConfig] = useState<SiteConfig>(() => loadSiteConfig());
  const [aboutValues, setAboutValues] = useState<CommunityValue[]>(() =>
    loadFromStorage(STORAGE_KEYS.aboutValues, COMMUNITY_VALUES),
  );
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.activities, DEFAULT_ACTIVITIES),
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.gallery, DEFAULT_GALLERY_ITEMS),
  );
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const storedHash = window.localStorage.getItem(PASSWORD_KEY);
    setPasswordHash(storedHash);
    setIsAuthenticated(window.sessionStorage.getItem(SESSION_KEY) === '1');
    setCheckingAuth(false);
  }, []);

  const updateConfig = <K extends keyof SiteConfig>(key: K, value: SiteConfig[K]) => {
    setConfig((current) => ({ ...current, [key]: value }));
    setSaveMessage('');
  };

  const saveConfig = (successText: string) => {
    const ok = saveToStorage(STORAGE_KEYS.config, config);
    setSaveMessage(ok ? successText : 'Penyimpanan browser penuh. Coba kurangi ukuran data media.');
  };

  const saveAbout = () => {
    const configSaved = saveToStorage(STORAGE_KEYS.config, config);
    const valuesSaved = saveToStorage(STORAGE_KEYS.aboutValues, aboutValues);
    setSaveMessage(configSaved && valuesSaved
      ? 'Perubahan Tentang Kami tersimpan di browser ini.'
      : 'Gagal menyimpan. Periksa ruang penyimpanan browser.');
  };

  const updateAboutValue = (id: string, key: keyof CommunityValue, value: string) => {
    setAboutValues((current) => current.map((item) => item.number === id ? { ...item, [key]: value } : item));
    setSaveMessage('');
  };

  const saveActivities = () => {
    const ok = saveToStorage(STORAGE_KEYS.activities, activities);
    setSaveMessage(ok ? 'Perubahan Kegiatan tersimpan di browser ini.' : 'Gagal menyimpan. Periksa ruang penyimpanan browser.');
  };

  const saveGallery = () => {
    const ok = saveToStorage(STORAGE_KEYS.gallery, gallery);
    setSaveMessage(ok ? 'Perubahan Galeri tersimpan di browser ini.' : 'Gagal menyimpan. Periksa ruang penyimpanan browser.');
  };

  const updateActivity = (
    id: string,
    key: 'number' | 'title' | 'description' | 'imageUrl' | 'span',
    value: string,
  ) => {
    setActivities((current) => current.map((item) =>
      item.id === id ? ({ ...item, [key]: value } as ActivityItem) : item,
    ));
    setSaveMessage('');
  };

  const updateGallery = (
    id: string,
    key: 'title' | 'caption' | 'category' | 'mediaType' | 'mediaUrl' | 'posterUrl' | 'size' | 'dateLabel',
    value: string,
  ) => {
    setGallery((current) => current.map((item) =>
      item.id === id ? ({ ...item, [key]: value } as GalleryItem) : item,
    ));
    setSaveMessage('');
  };

  const addActivity = () => {
    setActivities((current) => [...current, {
      id: makeId('activity'),
      number: String(current.length + 1).padStart(2, '0'),
      title: 'Kegiatan Baru',
      description: 'Tuliskan keterangan kegiatan komunitas.',
      imageUrl: '',
      isPlaceholderVisual: false,
      span: 'normal',
    }]);
  };

  const addGalleryItem = () => {
    setGallery((current) => [...current, {
      id: makeId('gallery'),
      title: 'Dokumentasi Baru',
      caption: 'Tuliskan keterangan foto atau video.',
      category: 'Kebersamaan',
      mediaType: 'image',
      mediaUrl: '',
      posterUrl: '',
      size: 'standard',
      dateLabel: 'Dokumentasi komunitas',
      isPlaceholder: false,
    }]);
  };

  const handleCreatePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Kata sandi minimal 8 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Konfirmasi kata sandi belum sama.');
      return;
    }
    const hash = await hashPassword(password);
    window.localStorage.setItem(PASSWORD_KEY, hash);
    window.sessionStorage.setItem(SESSION_KEY, '1');
    setPasswordHash(hash);
    setIsAuthenticated(true);
    setPassword('');
    setConfirmPassword('');
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError('');
    const enteredHash = await hashPassword(password);
    if (enteredHash !== passwordHash) {
      setAuthError('Kata sandi tidak sesuai. Silakan coba lagi.');
      return;
    }
    window.sessionStorage.setItem(SESSION_KEY, '1');
    setIsAuthenticated(true);
    setPassword('');
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
    setPassword('');
  };

  const activeTabInfo = useMemo(() => TABS.find((tab) => tab.id === activeTab)!, [activeTab]);

  if (checkingAuth) {
    return <div className="min-h-screen bg-[#070606] text-[#F3D98B] grid place-items-center">Memuat panel admin…</div>;
  }

  if (!isAuthenticated) {
    const isSetup = !passwordHash;
    return (
      <main className="min-h-screen bg-[#070606] px-4 py-12 text-[#F5EFE6] grid place-items-center">
        <div className="w-full max-w-md rounded-sm border border-[#D4AF37]/35 bg-[#130D0F] p-7 sm:p-9 shadow-2xl shadow-black/40">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-[#D4AF37]/45 bg-[#460B14]/60 text-[#F3D98B]">
            {isSetup ? <ShieldCheck size={26} /> : <LockKeyhole size={26} />}
          </div>
          <p className="text-center text-xs tracking-[0.24em] text-[#D4AF37]">SALATIGA BOLLYLOVERS</p>
          <h1 className="mt-2 text-center font-display text-2xl font-semibold text-[#F5EFE6]">
            {isSetup ? 'Buat Akses Admin' : 'Admin Area'}
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-[#BFB2A5]">
            {isSetup
              ? 'Buat kata sandi admin untuk panel pengelolaan website ini. Gunakan minimal 8 karakter.'
              : 'Masukkan kata sandi untuk membuka pengelolaan konten website.'}
          </p>
          <form onSubmit={isSetup ? handleCreatePassword : handleLogin} className="mt-7 space-y-4">
            <InputField label="Kata sandi" value={password} onChange={setPassword} type="password" placeholder="Minimal 8 karakter" />
            {isSetup && <InputField label="Ulangi kata sandi" value={confirmPassword} onChange={setConfirmPassword} type="password" placeholder="Ketik ulang kata sandi" />}
            {authError && <p role="alert" className="text-sm text-red-300">{authError}</p>}
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-royal-gold px-5 py-3 text-sm font-bold text-[#150D08] transition hover:brightness-110">
              <KeyRound size={16} /> {isSetup ? 'Buat Kata Sandi' : 'Masuk ke Admin'}
            </button>
          </form>
          <a href="/" className="mt-6 inline-flex w-full items-center justify-center gap-2 text-sm text-[#C9BCAE] hover:text-[#F3D98B]">
            <ArrowLeft size={15} /> Kembali ke website utama
          </a>
          <p className="mt-6 border-t border-[#D4AF37]/15 pt-4 text-[11px] leading-relaxed text-[#8F8277]">
            Panel ini menyimpan akses dan perubahan konten di browser yang sedang digunakan. Untuk website publik, dibutuhkan autentikasi server dan basis data agar aman serta tersinkron ke semua pengunjung.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#080607] text-[#F5EFE6]">
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/20 bg-[#0C0809]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.25em] text-[#D4AF37]">SALATIGA BOLLYLOVERS COMMUNITY</p>
            <h1 className="mt-1 truncate font-display text-lg font-semibold text-[#F5EFE6] sm:text-xl">Panel Admin</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href="/" className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/35 px-3 py-2 text-xs text-[#F3D98B] transition hover:bg-[#460B14]/60 sm:text-sm">
              <Eye size={15} /> <span className="hidden sm:inline">Lihat Website</span><span className="sm:hidden">Website</span>
            </a>
            <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-sm border border-white/10 px-3 py-2 text-xs text-[#C9BCAE] transition hover:border-red-300/40 hover:text-red-200 sm:text-sm">
              <LogOut size={15} /><span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="h-fit rounded-sm border border-[#D4AF37]/20 bg-[#110B0D] p-3 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 px-3 pb-3 pt-2 text-xs tracking-[0.18em] text-[#D4AF37]">
            <LayoutDashboard size={15} /> MENU PENGELOLAAN
          </div>
          <nav className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
            {TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => { setActiveTab(tab.id); setSaveMessage(''); }}
                  className={`flex items-center gap-3 rounded-sm px-3 py-3 text-left transition ${selected ? 'border border-[#D4AF37]/35 bg-[#460B14]/65 text-[#F3D98B]' : 'border border-transparent text-[#C9BCAE] hover:bg-white/[0.04] hover:text-[#F5EFE6]'}`}
                >
                  <span className="shrink-0">{tab.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold sm:text-sm">{tab.label}</span>
                    <span className="hidden text-[10px] text-[#97897D] lg:block">{tab.description}</span>
                  </span>
                </button>
              );
            })}
          </nav>
          <div className="mt-4 hidden border-t border-[#D4AF37]/15 px-3 pt-4 text-xs leading-relaxed text-[#93877D] lg:block">
            Perubahan disimpan pada browser ini. Klik “Lihat Website” untuk memeriksa hasilnya.
          </div>
        </aside>

        <main className="min-w-0 space-y-6">
          <div className="flex flex-col justify-between gap-3 border-b border-[#D4AF37]/15 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs tracking-[0.2em] text-[#D4AF37]">PENGELOLAAN KONTEN</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5EFE6]">{activeTabInfo.label}</h2>
              <p className="mt-1 text-sm text-[#B6A99D]">{activeTabInfo.description}</p>
            </div>
            {saveMessage && (
              <p role="status" className="inline-flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 size={15} /> {saveMessage}
              </p>
            )}
          </div>

          {activeTab === 'about' && (
            <div className="space-y-5">
              <SectionCard title="Identitas dan profil" description="Informasi ini ditampilkan pada bagian Home dan Tentang Kami.">
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField label="Nama komunitas" value={config.communityName} onChange={(v) => updateConfig('communityName', v)} />
                  <InputField label="Nama singkat" value={config.shortName} onChange={(v) => updateConfig('shortName', v)} />
                  <InputField label="Slogan" value={config.slogan} onChange={(v) => updateConfig('slogan', v)} />
                  <InputField label="Lokasi" value={config.location} onChange={(v) => updateConfig('location', v)} />
                  <InputField label="Fokus kegiatan" value={config.focus} onChange={(v) => updateConfig('focus', v)} />
                  <InputField label="Ragam kegiatan" value={config.activitiesSummary} onChange={(v) => updateConfig('activitiesSummary', v)} />
                </div>
                <div className="mt-4 space-y-4">
                  <TextField label="Deskripsi pada halaman Home" value={config.heroDescription} onChange={(v) => updateConfig('heroDescription', v)} rows={4} />
                  <TextField label="Cerita / deskripsi Tentang Kami" value={config.aboutDescription} onChange={(v) => updateConfig('aboutDescription', v)} rows={6} />
                  <InputField label="Alamat foto Tentang Kami" value={config.aboutImageUrl} onChange={(v) => updateConfig('aboutImageUrl', v)} hint="Contoh: /media/foto-tentang-kami.jpg" />
                </div>
              </SectionCard>
              <SectionCard title="Nilai-nilai komunitas" description="Edit prinsip yang ditampilkan pada bagian bawah Tentang Kami.">
                <div className="space-y-4">
                  {aboutValues.map((value) => (
                    <div key={value.number} className="grid gap-3 rounded-sm border border-white/10 bg-black/15 p-4 md:grid-cols-[1fr_1.5fr_auto]">
                      <div className="flex items-center text-xs tracking-widest text-[#D4AF37]">{value.number}</div>
                      <InputField label="Judul nilai" value={value.title} onChange={(v) => updateAboutValue(value.number, 'title', v)} />
                      <InputField label="Deskripsi" value={value.description} onChange={(v) => updateAboutValue(value.number, 'description', v)} />
                      <button type="button" onClick={() => setAboutValues((current) => current.filter((entry) => entry.number !== value.number))} className="inline-flex items-center gap-1 text-xs text-red-300 hover:text-red-200"><Trash2 size={14} /> Hapus</button>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => setAboutValues((current) => [...current, { number: String(Math.max(0, ...current.map((item) => Number(item.number) || 0)) + 1).padStart(2, '0'), title: 'Nilai Baru', description: 'Tuliskan penjelasan nilai komunitas.' }])} className="mt-4 inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/35 px-3 py-2 text-xs text-[#F3D98B] hover:bg-[#460B14]/45"><Plus size={14} /> Tambah nilai</button>
              </SectionCard>
              <SaveBar onSave={saveAbout} />
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#B6A99D]">Atur judul, keterangan, dan foto untuk setiap kartu Kegiatan.</p>
                <button type="button" onClick={addActivity} className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 px-4 py-2.5 text-sm text-[#F3D98B] hover:bg-[#460B14]/50"><Plus size={16} /> Tambah kegiatan</button>
              </div>
              {activities.map((item, index) => (
                <SectionCard key={item.id} title={`Kegiatan ${String(index + 1).padStart(2, '0')}`} description="Kartu ini tampil pada bagian Kegiatan di website utama.">
                  <div className="grid gap-4 md:grid-cols-2">
                    <InputField label="Judul kegiatan" value={item.title} onChange={(v) => updateActivity(item.id, 'title', v)} />
                    <InputField label="Nomor urut" value={item.number} onChange={(v) => updateActivity(item.id, 'number', v)} />
                  </div>
                  <div className="mt-4 space-y-4">
                    <TextField label="Deskripsi kegiatan" value={item.description} onChange={(v) => updateActivity(item.id, 'description', v)} rows={3} />
                    <MediaUploadField label="Foto kegiatan" kind="image" value={item.imageUrl} onChange={(v) => updateActivity(item.id, 'imageUrl', v)} hint="Pilih foto langsung dari laptop atau HP. Tidak perlu menyalin file ke folder proyek." />
                    <InputField label="Ukuran kartu" value={item.span || 'normal'} onChange={(v) => updateActivity(item.id, 'span', v)} hint="Gunakan wide atau normal." />
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button type="button" onClick={() => setActivities((current) => current.filter((entry) => entry.id !== item.id))} className="inline-flex items-center gap-2 text-xs text-red-300 hover:text-red-200"><Trash2 size={14} /> Hapus kegiatan</button>
                  </div>
                </SectionCard>
              ))}
              <SaveBar onSave={saveActivities} />
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#B6A99D]">Kelola foto dan video yang muncul pada galeri, termasuk kategorinya.</p>
                <button type="button" onClick={addGalleryItem} className="inline-flex items-center gap-2 rounded-sm border border-[#D4AF37]/40 px-4 py-2.5 text-sm text-[#F3D98B] hover:bg-[#460B14]/50"><Plus size={16} /> Tambah media</button>
              </div>
              {gallery.map((item, index) => (
                <SectionCard key={item.id} title={`Media ${String(index + 1).padStart(2, '0')}`} description="Media ini tampil pada bagian Galeri di website utama.">
                  <div className="grid gap-4 md:grid-cols-2">
                    <InputField label="Judul" value={item.title} onChange={(v) => updateGallery(item.id, 'title', v)} />
                    <InputField label="Label tanggal / keterangan" value={item.dateLabel} onChange={(v) => updateGallery(item.id, 'dateLabel', v)} />
                    <label className="block space-y-1.5">
                      <span className="text-sm font-medium text-[#F3D98B]">Kategori</span>
                      <select value={item.category} onChange={(e) => updateGallery(item.id, 'category', e.target.value)} className="w-full rounded-sm border border-[#D4AF37]/30 bg-[#0B0809] px-3.5 py-3 text-sm text-[#F5EFE6] outline-none focus:border-[#F3D98B]">
                        {GALLERY_CATEGORIES.filter((category) => category !== 'Semua').map((category) => <option key={category} value={category}>{category}</option>)}
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-sm font-medium text-[#F3D98B]">Jenis media</span>
                      <select value={item.mediaType} onChange={(e) => updateGallery(item.id, 'mediaType', e.target.value)} className="w-full rounded-sm border border-[#D4AF37]/30 bg-[#0B0809] px-3.5 py-3 text-sm text-[#F5EFE6] outline-none focus:border-[#F3D98B]">
                        <option value="image">Foto</option><option value="video">Video</option>
                      </select>
                    </label>
                  </div>
                  <div className="mt-4 space-y-4">
                    <TextField label="Keterangan" value={item.caption} onChange={(v) => updateGallery(item.id, 'caption', v)} rows={3} />
                    <MediaUploadField label={item.mediaType === 'video' ? 'Video galeri' : 'Foto galeri'} kind={item.mediaType} value={item.mediaUrl} onChange={(v) => updateGallery(item.id, 'mediaUrl', v)} hint="Pilih file langsung dari laptop atau HP. Tidak perlu membuka folder proyek." />
                    {item.mediaType === 'video' && <MediaUploadField label="Thumbnail video (opsional)" kind="image" value={item.posterUrl || ''} onChange={(v) => updateGallery(item.id, 'posterUrl', v)} hint="Upload foto sampul video agar tampil lebih menarik di galeri." />}
                    <label className="block space-y-1.5">
                      <span className="text-sm font-medium text-[#F3D98B]">Tata letak</span>
                      <select value={item.size} onChange={(e) => updateGallery(item.id, 'size', e.target.value)} className="w-full rounded-sm border border-[#D4AF37]/30 bg-[#0B0809] px-3.5 py-3 text-sm text-[#F5EFE6] outline-none focus:border-[#F3D98B]">
                        <option value="standard">Standar</option><option value="wide">Lebar</option><option value="tall">Tinggi</option><option value="featured">Unggulan</option>
                      </select>
                    </label>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button type="button" onClick={() => setGallery((current) => current.filter((entry) => entry.id !== item.id))} className="inline-flex items-center gap-2 text-xs text-red-300 hover:text-red-200"><Trash2 size={14} /> Hapus media</button>
                  </div>
                </SectionCard>
              ))}
              <SaveBar onSave={saveGallery} />
            </div>
          )}

          {activeTab === 'registration' && (
            <div className="space-y-5">
              <SectionCard title="Informasi kelas dan pendaftaran" description="Informasi ini akan tampil pada bagian Pendaftaran website utama.">
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField label="Judul kelas" value={config.classTitle} onChange={(v) => updateConfig('classTitle', v)} />
                  <InputField label="Biaya kelas" value={config.classFee} onChange={(v) => updateConfig('classFee', v)} />
                  <InputField label="Cara pendaftaran" value={config.classRegistration} onChange={(v) => updateConfig('classRegistration', v)} />
                  <InputField label="Jadwal" value={config.classSchedule} onChange={(v) => updateConfig('classSchedule', v)} />
                  <InputField label="Judul utama pendaftaran" value={config.classHeadline} onChange={(v) => updateConfig('classHeadline', v)} />
                  <InputField label="Nomor WhatsApp kelas tari" value={config.whatsappNumber} onChange={(v) => updateConfig('whatsappNumber', v)} />
                  <InputField label="Nomor WhatsApp komunitas" value={config.whatsappCommunityNumber} onChange={(v) => updateConfig('whatsappCommunityNumber', v)} />
                </div>
                <div className="mt-4 space-y-4">
                  <TextField label="Deskripsi pendaftaran" value={config.classDescription} onChange={(v) => updateConfig('classDescription', v)} rows={4} />
                  <TextField label="Pesan otomatis WhatsApp kelas tari" value={config.whatsappMessage} onChange={(v) => updateConfig('whatsappMessage', v)} rows={3} />
                  <TextField label="Pesan otomatis WhatsApp komunitas" value={config.whatsappCommunityMessage} onChange={(v) => updateConfig('whatsappCommunityMessage', v)} rows={3} />
                </div>
              </SectionCard>
              <SaveBar onSave={() => saveConfig('Perubahan Pendaftaran tersimpan di browser ini.')} />
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-5">
              <SectionCard title="Kontak dan media sosial" description="Informasi ini tampil pada bagian Kontak dan footer website utama.">
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField label="Judul bagian kontak" value={config.contactHeadline} onChange={(v) => updateConfig('contactHeadline', v)} />
                  <InputField label="Lokasi komunitas" value={config.location} onChange={(v) => updateConfig('location', v)} />
                  <InputField label="Nama akun TikTok" value={config.tiktokHandle} onChange={(v) => updateConfig('tiktokHandle', v)} />
                  <InputField label="URL TikTok" value={config.tiktokUrl} onChange={(v) => updateConfig('tiktokUrl', v)} />
                  <InputField label="Nama akun Instagram" value={config.instagramHandle} onChange={(v) => updateConfig('instagramHandle', v)} />
                  <InputField label="URL Instagram" value={config.instagramUrl} onChange={(v) => updateConfig('instagramUrl', v)} />
                  <InputField label="Nomor WhatsApp kelas tari" value={config.whatsappNumber} onChange={(v) => updateConfig('whatsappNumber', v)} />
                  <InputField label="Nomor WhatsApp komunitas" value={config.whatsappCommunityNumber} onChange={(v) => updateConfig('whatsappCommunityNumber', v)} />
                </div>
                <div className="mt-4">
                  <TextField label="Deskripsi footer" value={config.footerDescription} onChange={(v) => updateConfig('footerDescription', v)} rows={4} />
                </div>
              </SectionCard>
              <SaveBar onSave={() => saveConfig('Perubahan Kontak tersimpan di browser ini.')} />
            </div>
          )}

          <div className="rounded-sm border border-amber-300/20 bg-amber-300/[0.05] p-4 text-xs leading-relaxed text-[#C7B9A8]">
            <strong className="text-[#F3D98B]">Catatan penyimpanan:</strong> Isi konten disimpan di localStorage dan file foto/video yang diunggah disimpan di IndexedDB browser. Perubahan akan terlihat pada website yang dibuka menggunakan browser dan perangkat yang sama. Unggahan tidak otomatis tersedia bagi pengunjung dari perangkat lain; untuk website online yang dipakai bersama, konten perlu dihubungkan ke backend/database, penyimpanan media, dan autentikasi server.
          </div>
        </main>
      </div>
    </div>
  );
}

function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#D4AF37]/20 bg-[#10090B] p-4">
      <p className="text-xs text-[#9F9388]">Pastikan semua perubahan sudah benar sebelum disimpan.</p>
      <button type="button" onClick={onSave} className="inline-flex items-center gap-2 rounded-sm bg-royal-gold px-5 py-3 text-sm font-bold text-[#140C07] transition hover:brightness-110">
        <Save size={16} /> Simpan Perubahan
      </button>
    </div>
  );
}
