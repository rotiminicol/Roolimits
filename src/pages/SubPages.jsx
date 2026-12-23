import React from 'react';
import {
  ABOUT_BRANDWORLDS,
  CULTURE_PHOTOS,
  FEATURED_PROJECTS,
  MOBILE_WORK_CARDS,
  WORK_FEATURED_CARDS,
  WORK_INVENTORY,
} from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';
import { Footer } from '../components/Footer';

function SubpageShell({ navigate, cartCount, onOpenCart, children }) {
  return (
    <div>
      <StickyHeader navigate={navigate} cartCount={cartCount} onOpenCart={onOpenCart} />
      <main className="subpage-container">{children}</main>
      <Footer />
    </div>
  );
}

export function ProjectDetailPage({ slug, navigate, cartCount, onOpenCart }) {
  const normalizedSlug = decodeURIComponent(slug || '');
  const featuredMatch =
    FEATURED_PROJECTS.find((p) => p.slug === normalizedSlug || p.slug === slug) ||
    WORK_FEATURED_CARDS.find((p) => p.slug === normalizedSlug || p.slug === slug) ||
    ABOUT_BRANDWORLDS.find((p) => p.slug === normalizedSlug || p.slug === slug);

  const inventoryMatch = WORK_INVENTORY.find(
    (item) => item.slug === normalizedSlug || item.slug === slug
  );
  const mobileMatch = MOBILE_WORK_CARDS.find(
    (item) => item.slug === normalizedSlug || item.slug === slug
  );

  const project = featuredMatch ||
    (inventoryMatch
      ? {
          title: inventoryMatch.title,
          tags: inventoryMatch.disciplines,
          year: inventoryMatch.year,
          client: inventoryMatch.title,
          image: inventoryMatch.previewImage || FEATURED_PROJECTS[0].image,
          summary: `${inventoryMatch.title} (${inventoryMatch.year}) — ${inventoryMatch.disciplines} crafted by Studio Merge.`,
        }
      : mobileMatch
        ? {
            title: mobileMatch.title,
            tags: 'Branding, Creative Direction',
            year: '2025',
            client: mobileMatch.title,
            image: mobileMatch.image,
            summary: `${mobileMatch.title} — tailored visual system and brandworld built by Studio Merge.`,
          }
        : FEATURED_PROJECTS[0]);

  return (
    <SubpageShell navigate={navigate} cartCount={cartCount} onOpenCart={onOpenCart}>
      <button
        type="button"
        className="btn-outline"
        style={{ marginBottom: '28px' }}
        onClick={() => navigate('/work')}
      >
        ← All Work
      </button>
      <h1 className="subpage-title">{project.title}</h1>
      <p style={{ color: '#8e9092', marginBottom: '28px', fontSize: '20px' }}>
        {project.tags} · {project.year} · {project.client}
      </p>
      <div style={{ width: '100%', maxHeight: '72vh', overflow: 'hidden', marginBottom: '36px' }}>
        <img
          src={project.image}
          alt={project.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <p style={{ maxWidth: '720px', fontSize: '28px', lineHeight: 1.15, letterSpacing: '-0.04em' }}>
        {project.summary}
      </p>
    </SubpageShell>
  );
}

export function MergeMagPage({ navigate, cartCount, onOpenCart }) {
  return (
    <SubpageShell navigate={navigate} cartCount={cartCount} onOpenCart={onOpenCart}>
      <h1 className="subpage-title">Merge — The Social Magazine</h1>
      <p style={{ maxWidth: '760px', fontSize: '30px', lineHeight: 1.15, letterSpacing: '-0.04em' }}>
        It all started with Merge — an independent editorial project uniting art, design, and
        cultural voices across borders.
      </p>
    </SubpageShell>
  );
}
