import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { GallerySection } from './components/GallerySection';
import { RegistrationSection } from './components/RegistrationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GalleryLightbox } from './components/GalleryLightbox';
import {
  COMMUNITY_VALUES,
  DEFAULT_ACTIVITIES,
  DEFAULT_GALLERY_ITEMS,
  STORAGE_KEYS,
  loadFromStorage,
  loadSiteConfig,
  type ActivityItem,
  type CommunityValue,
  type GalleryItem,
} from './data/siteDefaults';
import { resolveMediaUrl } from './data/mediaStorage';

export default function App() {
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null);
  const [config] = useState(() => loadSiteConfig());
  const [aboutValues] = useState<CommunityValue[]>(() =>
    loadFromStorage(STORAGE_KEYS.aboutValues, COMMUNITY_VALUES),
  );
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.activities, DEFAULT_ACTIVITIES),
  );
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.gallery, DEFAULT_GALLERY_ITEMS),
  );

  useEffect(() => {
    let active = true;
    const hydrateMedia = async () => {
      const safeResolve = async (reference: string | undefined) => {
        try {
          return await resolveMediaUrl(reference);
        } catch {
          return '';
        }
      };

      const [resolvedActivities, resolvedGallery] = await Promise.all([
        Promise.all(activities.map(async (item) => ({
          ...item,
          imageUrl: await safeResolve(item.imageUrl),
        }))),
        Promise.all(galleryItems.map(async (item) => ({
          ...item,
          mediaUrl: await safeResolve(item.mediaUrl),
          posterUrl: await safeResolve(item.posterUrl),
        }))),
      ]);

      if (active) {
        setActivities(resolvedActivities);
        setGalleryItems(resolvedGallery);
      }
    };

    void hydrateMedia();
    return () => { active = false; };
  }, []);

  return (
    <div className="min-h-screen bg-[#070606] text-[#F5EFE6]">
      <Navbar config={config} />

      <main>
        <HeroSection config={config} />
        <AboutSection config={config} values={aboutValues} />
        <ActivitiesSection activities={activities} />
        <GallerySection
          items={galleryItems}
          onSelectItem={(item) => setLightboxItemId(item.id)}
        />
        <RegistrationSection config={config} />
        <ContactSection config={config} />
      </main>

      <Footer config={config} />
      <FloatingWhatsApp config={config} />
      <GalleryLightbox
        items={galleryItems}
        activeItemId={lightboxItemId}
        onClose={() => setLightboxItemId(null)}
        onNavigate={(id) => setLightboxItemId(id)}
      />
    </div>
  );
}
